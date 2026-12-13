# Cookies & Cream build prompts

## Pre-prompt

```text
Work inside the current repository. Inspect the working tree, Git remote, project
conventions, AGENTS.md and DESIGN.md before editing. Preserve existing user work.
Review RESEARCH.md for evidence, user preferences and access limits. Never
promise a theme can prevent eye strain.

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
Build Cookies & Cream v0.2.2 under the Aliqyaan publisher, a desktop VS Code extension with two warm color
themes and an immediate, one-click switch. Keep the visible separation between
the editor and sidebar from my Night Owl Dark reference. Use these exact values.

Role                     Cream Light       Cookies Dark
Editor / text            #f6f1e7 #2b2623   #171311 #eae2d6
Sidebar                  #ebe3d4           #0f0c0a
Activity / status bars   #dfd0b8           #060302
Panel / terminal         #e6dccb           #0b0806
Borders                  #dfd4c0           #27201c
Keywords                 #89271c           #d9aa81
Strings                  #285229           #aac496
Definitions              #30227c bold      #96bbd4
Calls                    #2f4395           #96bbd4
Parameters               #003d35           #cfc0b0
Properties               #1f4254           #8ecbc4
Operators                #474859           #cfc0b0
Numbers                  #7a2f55           #d5a6b5
Constants                #5f460f           #debd80
Types                    #5a386d           #c6aacd
Italic comments          #5b5046           #b6aba2

Register Cookies & Cream (Cream Light) in themes/cream-light.json and
Cookies & Cream (Cookies Dark) in themes/cookies-dark.json from package.json.
Avoid pure black and pure white. Match TextMate and semantic highlighting for Python,
TypeScript, JavaScript, JSON, HTML, CSS and Markdown. Include the full ANSI
palette, Git decorations, gutters and diffs, six bracket colors, active lines,
selections, tabs, search, focus states, terminal and status bar. Mark unused
symbols with an underline. Use blue for additions and orange for removals
alongside the usual Git symbols. Support modern and classic layouts.

Implement src/extension.ts and bundle it with esbuild.js. Register
cookiesAndCream.toggleTheme as “Cookies & Cream: Toggle Light / Dark” on
Ctrl+Alt+M or Cmd+Alt+M on macOS. Test with Code Runner installed. Let
Ctrl+Alt+M stop a running program and switch themes while idle. Support
Ctrl+K then Ctrl+Shift+M at any time, with Cmd on macOS. Check Python and
TypeScript with semantic highlighting on and off. Read workbench.colorTheme and switch it
globally. Show the current mode as Cream or Cookies in a clickable status item.
Keep it in sync with manual changes. Respect workspace overrides. If VS Code
follows the OS, ask before turning off automatic switching. Preserve both
preferred themes. Keep keyboard access and a descriptive button label.

Register cookiesAndCream.applyTypography as “Cookies & Cream: Apply Recommended
Eye-Comfort Font”. Only after the user runs it and confirms, set editor.fontFamily
to "'IBM Plex Mono', 'JetBrains Mono', 'Cascadia Code', monospace",
editor.lineHeight to 1.6, editor.letterSpacing to 0.2 and editor.fontLigatures
to true. Preserve font size. Leave all preferences alone on install and
activation. Roll back partial writes after an error.

Create an original cookie sandwich icon as media/icon.svg and media/icon.png
at 128 × 128. Write a short README with real previews, palette, shortcuts and
font setup. Add a WCAG contrast test for the main surfaces and syntax, including
highlights that overlap. Require 7:1 for primary code on the editor and the
active line, 4.5:1 for comments and highlighted text, and 3:1 for controls and
focus indicators. Reduce dark syntax saturation by 15–20% relative to Cream
in HSL. Verify the actual shortcut, click, manual switching,
font cancellation and confirmation in VS Code. Run the test suite, Knip, formatter,
linter and type checker. Remove only proven dead code, then retest.

Package with npm run package. After vsce package succeeds, remove older release
VSIX files for this extension from the project root. Inspect the archive, install
locally with code --install-extension cookies-and-cream-0.2.2.vsix and verify
version 0.2.2.
Report the VSIX path, test results, Git commit and any limitations.
```
