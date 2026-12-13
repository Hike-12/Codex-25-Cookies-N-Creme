# Cookies & Cream build prompts

## Pre-prompt

```text
Work inside the current repository. Inspect the working tree, Git remote, project
conventions, AGENTS.md and DESIGN.md before editing. Preserve existing user work.

Use Auto Engineer MCP to fetch the Karpathy guidelines, Ponytail, Matt Pocock’s
TypeScript guidance, pstack Poteto and the relevant Unslop and Impeccable design
reviews. Use Exa to check Microsoft’s VS Code theme color reference, semantic
highlighting, configuration targets, status bar API and @vscode/vsce packaging.
If a connector is unavailable, read the published sources directly.

Use native VS Code controls. Keep the implementation small and type-safe.
Give the editor the strongest contrast, keep the workbench quieter and make
keyboard focus, search matches, selections and errors distinct. Judge changes
on real code in both themes. Test settings changes in an isolated profile.
Commit and push verified milestones to the project's GitHub remote.
```

## Main prompt

```text
Build Cookies & Cream v0.1.0, a desktop VS Code extension with two warm color
themes and an immediate, one-click switch. Keep the visible separation between
the editor and sidebar from my Night Owl Dark reference. Use these exact values.

Role                     Cream Light       Cookies Dark
Editor / text            #f6f1e7 #2a211b   #171311 #eae2d6
Sidebar and panel        #ebe3d4           #0f0c0a
Activity bar             #e4dac8           #0b0907
Borders                  #dfd4c0           #27201c
Keywords                 #8c4a27           #e09f67
Strings                  #4d6b47           #a3be8c
Functions                #355c7d           #88b2cc
Types                    #6e4c73           #c29ec4
Italic comments          #8c8072           #7a6f66

Register Cookies & Cream (Cream Light) in themes/cream-light.json and
Cookies & Cream (Cookies Dark) in themes/cookies-dark.json from package.json.
Avoid pure white. Match TextMate and semantic highlighting for Python,
TypeScript, JavaScript, JSON, HTML, CSS and Markdown. Include the full ANSI
palette, Git decorations, gutters and diffs, six bracket colors, active lines,
selections, tabs, search, focus states, terminal and status bar.

Implement src/extension.ts and bundle it with esbuild.js. Register
cookiesAndCream.toggleTheme as “Cookies & Cream: Toggle Light / Dark” on
Ctrl+Alt+M or Cmd+Alt+M on macOS. Read workbench.colorTheme and switch it
globally. Show the current mode as Cream or Cookies in a clickable status item.
Keep it in sync with manual changes. Respect workspace overrides.

Register cookiesAndCream.applyTypography as “Cookies & Cream: Apply Recommended
Eye-Comfort Font”. Only after the user runs it and confirms, set editor.fontFamily
to "'IBM Plex Mono', 'JetBrains Mono', 'Cascadia Code', monospace",
editor.lineHeight to 1.6 and editor.fontLigatures to true. Leave user preferences
alone at installation and activation.

Create an original cookie sandwich icon as media/icon.svg and media/icon.png
at 128 × 128. Write a short README with real previews, palette, shortcuts and
font setup. Add a WCAG contrast test for the main surfaces and syntax, including
highlighted text. Report the two lower-contrast comments explicitly and give
higher-contrast overrides. Validate the actual shortcut, click, manual switching,
font cancellation and confirmation in VS Code. Run the test suite, Knip, formatter,
linter and type checker. Remove only proven dead code, then retest.

Package with npx @vscode/vsce package. Inspect the archive, install locally with
code --install-extension cookies-and-cream-0.1.0.vsix and verify version 0.1.0.
Report the VSIX path, test results, Git commit and any limitations.
```
