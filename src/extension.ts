import * as vscode from "vscode";

const cream = "Cookies & Cream (Cream Light)";
const cookies = "Cookies & Cream (Cookies Dark)";
const toggleCommand = "cookiesAndCream.toggleTheme";
const autoDetect = "window.autoDetectColorScheme";
const themeSetting = "workbench.colorTheme";
const preferredLight = "workbench.preferredLightColorTheme";
const preferredDark = "workbench.preferredDarkColorTheme";
const fontFamily = "'IBM Plex Mono', 'JetBrains Mono', 'Cascadia Code', monospace";

function themeState() {
  const settings = vscode.workspace.getConfiguration();
  const automatic = settings.get<boolean>(autoDetect);
  const kind = vscode.window.activeColorTheme.kind;
  const light =
    kind === vscode.ColorThemeKind.Light || kind === vscode.ColorThemeKind.HighContrastLight;
  const preferred = light ? preferredLight : preferredDark;
  const active = settings.get<string>(automatic ? preferred : themeSetting);
  const theme = settings.inspect<string>(themeSetting);
  const overridden = theme?.workspaceValue !== undefined;
  const current = overridden && !automatic ? theme.globalValue : active;
  const switchToDark = current === cream || (current !== cookies && light);
  return { active, automatic, overridden, next: switchToDark ? cookies : cream };
}

// VS Code writes settings one at a time. Restore prior values if any write fails.
async function applySettings(changes: Record<string, string | number | boolean>) {
  const settings = vscode.workspace.getConfiguration(undefined, null);
  const written = new Map<string, unknown>();
  try {
    for (const [key, value] of Object.entries(changes)) {
      const previous = settings.inspect(key)?.globalValue;
      if (previous === value) continue;
      await settings.update(key, value, vscode.ConfigurationTarget.Global);
      written.set(key, previous);
    }
  } catch (error) {
    const results = await Promise.allSettled(
      Array.from(written, ([key, previous]) =>
        settings.update(key, previous, vscode.ConfigurationTarget.Global),
      ),
    );
    if (results.some((result) => result.status === "rejected")) {
      throw new Error("Could not restore all changes. Check your user settings.");
    }
    throw error;
  }
}

async function toggleTheme() {
  const { automatic, overridden, next } = themeState();
  if (automatic) {
    if (vscode.workspace.getConfiguration().inspect(autoDetect)?.workspaceValue === true) {
      void vscode.window.showInformationMessage(
        "This workspace follows the system appearance. Turn off Window: Auto Detect Color Scheme in Workspace Settings to switch manually.",
      );
      return;
    }
    const choice = await vscode.window.showInformationMessage(
      `Switch to ${next} manually?`,
      {
        modal: true,
        detail:
          "This turns off automatic color scheme detection in your user profile. Your preferred light and dark themes will stay saved.",
      },
      "Switch Manually",
    );
    if (choice !== "Switch Manually") return;
    await applySettings({ [themeSetting]: next, [autoDetect]: false });
  } else {
    await applySettings({ [themeSetting]: next });
  }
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
      detail: `${fontFamily}\n\n1.6× line height, 0.2 px letter spacing and ligatures on. Your font size stays the same.`,
    },
    "Apply",
  );
  if (choice !== "Apply") return;
  await applySettings({
    "editor.fontFamily": fontFamily,
    "editor.lineHeight": 1.6,
    "editor.letterSpacing": 0.2,
    "editor.fontLigatures": true,
  });
}

export function activate(context: vscode.ExtensionContext) {
  const item = vscode.window.createStatusBarItem("mode", vscode.StatusBarAlignment.Left);
  item.name = "Cookies & Cream";
  item.command = toggleCommand;

  function refresh() {
    const { active, automatic, overridden, next } = themeState();
    const mode = active === cream ? "Cream" : active === cookies ? "Cookies" : undefined;
    item.text = mode ?? "$(color-mode)";
    item.tooltip = automatic
      ? `Switch manually to ${next}. VS Code follows your system appearance.`
      : overridden
        ? `Switch global theme to ${next}. This workspace has its own color theme.`
        : `Switch to ${next}`;
    item.accessibilityInformation = {
      label: mode ? `${mode}. ${item.tooltip}` : item.tooltip,
      role: "button",
    };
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
      if (
        [themeSetting, autoDetect, preferredLight, preferredDark].some((key) =>
          event.affectsConfiguration(key),
        )
      ) {
        refresh();
      }
    }),
  );
  refresh();
  item.show();
}
