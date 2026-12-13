# Cookies & Cream

Two warm VS Code themes. **Cream Light** puts cocoa ink on paper. **Cookies Dark** pairs vanilla text with espresso. Both keep the sidebar darker than the editor.

**Ctrl+Alt+M** on Windows and Linux · **Cmd+Alt+M** on macOS

![Cream Light in VS Code with a biscuit sidebar, sage strings and a blue TypeScript function](media/cream-light.png)

![Cookies Dark in VS Code with a roasted sidebar and the same TypeScript function](media/cookies-dark.png)

## Switch themes

Click **Cream** or **Cookies** in the status bar, use the shortcut or run **Cookies & Cream: Toggle Light / Dark**. From another theme, click the light/dark icon to open the opposite mode.

The switch changes your user theme. Workspace overrides stay in place. If VS Code follows your system appearance, **Switch Manually** turns off automatic switching with your permission. Your preferred light and dark themes stay saved.

## Optional typography

Run **Cookies & Cream: Apply Recommended Eye-Comfort Font** and choose **Apply** to save the four settings below. Installation leaves your typography alone. The command keeps your font size.

```json
{
  "editor.fontFamily": "'IBM Plex Mono', 'JetBrains Mono', 'Cascadia Code', monospace",
  "editor.lineHeight": 1.6,
  "editor.letterSpacing": 0.2,
  "editor.fontLigatures": true
}
```

VS Code uses the first available font. Install [IBM Plex Mono](https://github.com/IBM/plex) for the first choice or put [JetBrains Mono](https://www.jetbrains.com/lp/mono/) first for programming ligatures. The previews use [Cascadia Code](https://github.com/microsoft/cascadia-code).

## Palette

| Role | Cream Light | Cookies Dark |
| --- | --- | --- |
| Editor | `#f6f1e7` | `#171311` |
| Text | `#2b2623` | `#eae2d6` |
| Sidebar | `#ebe3d4` | `#0f0c0a` |
| Activity and status bars | `#dfd0b8` | `#060302` |
| Panel and terminal | `#e6dccb` | `#0b0806` |
| Dividers | `#dfd4c0` | `#27201c` |
| Keywords | `#7b361a` | `#d9aa81` |
| Strings | `#305228` | `#aac496` |
| Functions | `#24496c` | `#96bbd4` |
| Types | `#613b70` | `#c6aacd` |
| Italic comments | `#5e5146` | `#b6aba2` |

On the editor background, primary syntax measures at least **7.77:1** in Cream and **8.75:1** in Cookies. Comments measure **6.80:1** and **8.21:1**. If you added comment overrides for 0.1.0, remove those entries to see the new defaults.

Git diffs pair blue additions and orange removals with VS Code’s plus and minus signs. Unused code keeps its color with an underline.

[Read the contrast checks and design notes](RESEARCH.md)

## Build and install

Use Node.js 22 or newer and the VS Code CLI.

```sh
npm ci
npm test
npm run package
code --install-extension cookies-and-cream-0.2.1.vsix
```

After packaging succeeds, `npm run package` removes older Cookies & Cream release VSIX files from the project root.
