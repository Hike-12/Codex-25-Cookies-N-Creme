# Cookies & Cream

**Cream Light** pairs cocoa ink with warm paper. **Cookies Dark** puts vanilla text on espresso. Both use a deeper sidebar, caramel keywords, sage strings and blue functions.

![Cream Light in VS Code, showing the biscuit sidebar and a TypeScript function](media/cream-light.png)

![Cookies Dark in VS Code, showing the roasted cocoa sidebar and the same function](media/cookies-dark.png)

## Switch themes

Press **Ctrl+Alt+M** on Windows or Linux, or **Cmd+Alt+M** on macOS. You can also click **Cream** or **Cookies** in the status bar, or run **Cookies & Cream: Toggle Light / Dark** from the Command Palette.

From another theme, the status bar shows a light/dark icon. The first toggle opens Cream from a dark theme and Cookies from a light one. The command changes your global theme. A workspace with its own color theme keeps that override.

## Editor font

Install **IBM Plex Mono** or **JetBrains Mono** on your computer. Run **Cookies & Cream: Apply Recommended Eye-Comfort Font** and choose **Apply** to save these three user settings. VS Code uses the first installed font in the list.

```json
{
  "editor.fontFamily": "'IBM Plex Mono', 'JetBrains Mono', 'Cascadia Code', monospace",
  "editor.lineHeight": 1.6,
  "editor.fontLigatures": true
}
```

## Palette

| Role | Cream Light | Cookies Dark |
| --- | --- | --- |
| Editor | `#f6f1e7` | `#171311` |
| Text | `#2a211b` | `#eae2d6` |
| Sidebar and panel | `#ebe3d4` | `#0f0c0a` |
| Activity bar | `#e4dac8` | `#0b0907` |
| Borders | `#dfd4c0` | `#27201c` |
| Keywords | `#8c4a27` | `#e09f67` |
| Strings | `#4d6b47` | `#a3be8c` |
| Functions | `#355c7d` | `#88b2cc` |
| Types | `#6e4c73` | `#c29ec4` |
| Italic comments | `#8c8072` | `#7a6f66` |

Editor text has a contrast ratio of **14.01:1** in Cream and **14.37:1** in Cookies. The muted comments measure **3.43:1** and **3.77:1**, below the [WCAG AA threshold for normal text](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

<details>
<summary>Use higher-contrast comments</summary>

Merge these entries into your user settings to raise comment contrast to **5.64:1** in Cream and **7.98:1** in Cookies. These colors also stay above 4.5:1 on selections and search matches.

```json
{
  "editor.tokenColorCustomizations": {
    "[Cookies & Cream (Cream Light)]": { "comments": "#6b5d50" },
    "[Cookies & Cream (Cookies Dark)]": { "comments": "#b7a89a" }
  },
  "editor.semanticTokenColorCustomizations": {
    "[Cookies & Cream (Cream Light)]": { "rules": { "comment": "#6b5d50" } },
    "[Cookies & Cream (Cookies Dark)]": { "rules": { "comment": "#b7a89a" } }
  }
}
```

</details>

## Build and install

With Node.js 22 or newer and the VS Code CLI on your path, run these commands in the project root.

```sh
npm ci
npm test
npx @vscode/vsce package
code --install-extension cookies-and-cream-0.1.0.vsix
```
