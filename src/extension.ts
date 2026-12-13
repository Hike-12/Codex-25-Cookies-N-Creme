import * as vscode from "vscode";

const cream = "Cookies & Cream (Cream Light)";
const cookies = "Cookies & Cream (Cookies Dark)";
const toggleCommand = "cookiesAndCream.toggleTheme";
const fontFamily = "'IBM Plex Mono', 'JetBrains Mono', 'Cascadia Code', monospace";

function nextTheme(current: string | undefined) {
  if (current === cream) return cookies;
  if (current === cookies) return cream;

  const kind = vscode.window.activeColorTheme.kind;
  const isLight =
    kind === vscode.ColorThemeKind.Light || kind === vscode.ColorThemeKind.HighContrastLight;
  return isLight ? cookies : cream;
}

function themeState() {
  const workbench = vscode.workspace.getConfiguration("workbench");
  const active = workbench.get<string>("colorTheme");
  const theme = workbench.inspect<string>("colorTheme");
  const overridden = theme?.workspaceValue !== undefined;
  const next = nextTheme(overridden ? theme.globalValue : active);
  return { workbench, active, overridden, next };
}

async function toggleTheme() {
  const { workbench, overridden, next } = themeState();
  await workbench.update("colorTheme", next, vscode.ConfigurationTarget.Global);

  if (overridden) {
    void vscode.window.showInformationMessage(
      `Your global theme is now ${next}. This workspace has its own color theme.`,
    );
  }
}

async function applyTypography() {
  const choice = await vscode.window.showInformationMessage(
    "Apply the Cookies & Cream font settings to your user profile?",
    {
      modal: true,
      detail: `Font family: ${fontFamily}\nLine height: 1.6 × font size\nFont ligatures: on`,
    },
    "Apply",
  );
  if (choice !== "Apply") return;

  const editor = vscode.workspace.getConfiguration("editor", null);
  const settings = { fontFamily, lineHeight: 1.6, fontLigatures: true };
  const written = new Map<string, unknown>();
  try {
    for (const [key, value] of Object.entries(settings)) {
      const previous = editor.inspect(key)?.globalValue;
      if (previous === value) continue;
      await editor.update(key, value, vscode.ConfigurationTarget.Global);
      written.set(key, previous);
    }
  } catch (error) {
    // VS Code writes these settings separately. Restore earlier writes if a later one fails.
    const results = await Promise.allSettled(
      Array.from(written, ([key, previous]) =>
        editor.update(key, previous, vscode.ConfigurationTarget.Global),
      ),
    );
    if (results.some((result) => result.status === "rejected")) {
      throw new Error("Could not restore all font settings. Check your editor settings.");
    }
    throw error;
  }
}

export function activate(context: vscode.ExtensionContext) {
  const item = vscode.window.createStatusBarItem("mode", vscode.StatusBarAlignment.Left);
  item.name = "Cookies & Cream";
  item.command = toggleCommand;

  function refresh() {
    const { active, overridden, next } = themeState();
    item.text = active === cream ? "Cream" : active === cookies ? "Cookies" : "$(color-mode)";
    item.tooltip = overridden
      ? `Switch global theme to ${next}. This workspace has its own color theme.`
      : `Switch to ${next}`;
    item.accessibilityInformation = { label: item.tooltip, role: "button" };
  }

  // Queue writes so two quick presses still count as two switches.
  let pending = Promise.resolve();
  context.subscriptions.push(
    item,
    vscode.commands.registerCommand(toggleCommand, () => {
      const update = pending.then(toggleTheme);
      pending = update.catch(() => {});
      return update;
    }),
    vscode.commands.registerCommand("cookiesAndCream.applyTypography", applyTypography),
    vscode.window.onDidChangeActiveColorTheme(refresh),
    vscode.workspace.onDidChangeConfiguration((event) => {
      if (event.affectsConfiguration("workbench.colorTheme")) refresh();
    }),
  );
  refresh();
  item.show();
}
