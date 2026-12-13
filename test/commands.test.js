const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const test = require("node:test");
const { runInNewContext } = require("node:vm");
const { contributes, main } = require("../package.json");

const bundle = readFileSync(require.resolve(`../${main}`), "utf8");
const [cream, cookies] = contributes.themes.map((theme) => theme.label);
const theme = "workbench.colorTheme";
const automatic = "window.autoDetectColorScheme";

// Exercise the bundled entry point without writing to a real user profile.
function activate(user = {}, workspace = {}) {
  const commands = new Map();
  const item = { show() {} };
  const writes = [];
  const prompt = {};
  let change;
  const settings = {
    get: (key) => workspace[key] ?? user[key],
    inspect: (key) => ({ globalValue: user[key], workspaceValue: workspace[key] }),
    async update(key, value, target) {
      assert.equal(target, "Global");
      await Promise.resolve();
      if (key === settings.fail) throw new Error("Write failed");
      if (value === undefined) delete user[key];
      else user[key] = value;
      writes.push([key, value]);
      change({ affectsConfiguration: (name) => key === name });
    },
  };
  const vscode = {
    ColorThemeKind: { Light: 1, Dark: 2, HighContrastLight: 4 },
    StatusBarAlignment: { Left: 1 },
    ConfigurationTarget: { Global: "Global" },
    commands: { registerCommand: (id, fn) => commands.set(id, fn) },
    window: {
      activeColorTheme: { kind: 2 },
      createStatusBarItem: () => item,
      onDidChangeActiveColorTheme() {},
      showInformationMessage: async () => prompt.choice,
    },
    workspace: {
      getConfiguration: () => settings,
      onDidChangeConfiguration(fn) {
        change = fn;
      },
    },
  };
  const module = { exports: {} };
  runInNewContext(bundle, {
    module,
    require: (id) => {
      assert.equal(id, "vscode");
      return vscode;
    },
  });
  module.exports.activate({ subscriptions: [] });
  assert.equal(writes.length, 0);
  assert.equal(item.command, "cookiesAndCream.toggleTheme");
  return {
    item,
    settings,
    user,
    prompt,
    writes,
    toggle: commands.get(item.command),
    font: commands.get("cookiesAndCream.applyTypography"),
  };
}

test("The theme shortcut wins while Code Runner is idle and leaves Stop available during runs", () => {
  const bindings = contributes.keybindings;
  const command = "cookiesAndCream.toggleTheme";
  const primary = bindings.findIndex(
    (rule) => rule.key === "ctrl+alt+m" && rule.command === command,
  );

  // VS Code weights extension defaults by position. Code Runner registers Stop fourth.
  assert.ok(primary >= 3, "Keep Ctrl+Alt+M at or after Code Runner's fourth binding");
  assert.equal(bindings[primary].when, "!isMac && !code-runner.codeRunning");
  for (const [key, when] of [
    ["ctrl+k ctrl+shift+m", "!isMac"],
    ["cmd+k cmd+shift+m", "isMac"],
    ["cmd+alt+m", "isMac"],
  ]) {
    assert.ok(
      bindings.some((rule) => rule.command === command && rule.key === key && rule.when === when),
    );
  }
});

test("A burst of toggles is ordered and a failed write does not block the next switch", async () => {
  const { toggle, writes, item, settings } = activate({ [theme]: "Other Dark" });
  await Promise.all([toggle(), toggle(), toggle(), toggle()]);
  assert.deepEqual(
    writes.map(([, value]) => value),
    [cream, cookies, cream, cookies],
  );
  assert.equal(item.text, "Cookies");
  assert.equal(item.accessibilityInformation.role, "button");
  assert.match(item.accessibilityInformation.label, /^Cookies\..*Cream Light/);
  settings.fail = theme;
  await assert.rejects(toggle(), /Write failed/);
  settings.fail = undefined;
  await toggle();
  assert.equal(item.text, "Cream");
});

test("A workspace pin survives global switches", async () => {
  const { toggle, item, user } = activate({ [theme]: cookies }, { [theme]: cream });
  await toggle();
  assert.equal(user[theme], cream);
  await toggle();
  assert.equal(user[theme], cookies);
  assert.equal(item.text, "Cream");
});

test("Following the system changes only after confirmation and preserves both presets", async () => {
  const original = {
    [automatic]: true,
    [theme]: "Other",
    "workbench.preferredLightColorTheme": cream,
    "workbench.preferredDarkColorTheme": cookies,
  };
  const { toggle, writes, item, prompt, user, settings } = activate({ ...original });
  assert.equal(item.text, "Cookies");
  await toggle();
  assert.equal(writes.length, 0);
  prompt.choice = "Switch Manually";
  settings.fail = automatic;
  await assert.rejects(toggle(), /Write failed/);
  assert.deepEqual(user, original);
  settings.fail = undefined;
  await toggle();
  assert.deepEqual(user, { ...original, [theme]: cream, [automatic]: false });
});

test("Typography is opt-in, rolls back partial writes and leaves font size alone", async () => {
  const original = { "editor.fontFamily": "Consolas", "editor.fontSize": 18 };
  const { font, user, writes, settings, prompt } = activate({ ...original });
  await font();
  assert.equal(writes.length, 0);
  prompt.choice = "Apply";
  settings.fail = "editor.fontLigatures";
  await assert.rejects(font(), /Write failed/);
  assert.deepEqual(user, original);
  settings.fail = undefined;
  await font();
  assert.deepEqual(user, {
    "editor.fontFamily": "'IBM Plex Mono', 'JetBrains Mono', 'Cascadia Code', monospace",
    "editor.fontLigatures": true,
    "editor.lineHeight": 1.6,
    "editor.letterSpacing": 0.2,
    "editor.fontSize": 18,
  });
  const count = writes.length;
  await font();
  assert.equal(writes.length, count);
});
