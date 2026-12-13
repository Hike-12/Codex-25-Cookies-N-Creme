# Reading comfort in Cookies & Cream

## What the theme can control

- Use [7:1](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html) for primary syntax on the editor and active line. Keep comments and text on highlights at [4.5:1](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) or higher. Measure the combined background where highlights overlap.
- Check [control boundaries and focus indicators](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) at 3:1. Keep [other cues](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) such as Git markers and a named switch.
- Preserve the specified cream and espresso surfaces. The 5–8 point lightness step and 15–20% relative saturation reduction are palette preferences. Neither is a clinical threshold.
- Keep typography optional. [WCAG text spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) tests whether a layout survives spacing changes. Users choose their own size and spacing.

The ratios are design checks for the extension’s colors. VS Code, other extensions, terminal applications and user settings can change the result. A theme cannot guarantee a symptom-free workday. See the [clinical review](https://pmc.ncbi.nlm.nih.gov/articles/PMC9434525/) for factors beyond software.

## Changes in 0.2.2

Cream now uses separate colors for definitions and calls, and for parameters and operators. In the [Python example](media/cream-python.png), bold indigo marks the definition of `review_quote` and blue marks the calls inside it. The seven accent colors keep the relative HSL saturation difference between the two themes within 18.5–19.8%.

On Cream, primary syntax measures at least 7.80:1 on paper and 7.14:1 on the active line. Comments measure 6.96:1 on paper. The lowest result across the 68 editor backgrounds is 4.74:1. The terminal minimum is 4.87:1.

The Windows shortcut check includes Code Runner 0.12.2. Its fourth keybinding assigns Ctrl+Alt+M to Stop Code Run. VS Code uses an extension binding’s position to set priority. Test both idle and running states if you change the order. [Code Runner bindings](https://github.com/formulahendry/vscode-code-runner/blob/master/package.json#L66-L82) · [VS Code keybinding priority](https://github.com/microsoft/vscode/blob/main/src/vs/workbench/services/keybinding/browser/keybindingService.ts#L566-L622)

## Checks for 0.2.0

Run `npm test` to repeat the contrast checks. The test composites each translucent layer in sRGB, then calculates WCAG relative luminance. It compares unrounded ratios to the thresholds above.

| Text or minimum across a group | Cream Light | Cookies Dark |
| --- | ---: | ---: |
| Editor text | 13.28:1 | 14.37:1 |
| Italic comments | 6.80:1 | 8.21:1 |
| Primary syntax | 7.77:1 | 8.75:1 |
| Primary syntax on the active line | 7.18:1 | 8.06:1 |
| Code and comments across 68 backgrounds | 4.68:1 | 4.74:1 |
| Terminal text and 16 ANSI colors across five backgrounds | 4.87:1 | 5.23:1 |

Primary syntax includes TextMate rules, semantic tokens and bracket colors. The 68 backgrounds include search and selection on top of changed words in Git diffs. The terminal checks cover plain text, active and inactive selections, and current and other search matches.

Both themes keep the requested editor and sidebar colors. On a 0–100 OKLCH lightness scale, the sidebar is 4.1 points darker than the editor in Cream and 3.3 in Cookies. The sidebar to activity bar steps are 5.5 and 5.4. The editor to panel steps are 6.1 and 5.3. Across seven syntax roles, Cookies reduces HSL saturation by 16.2–18.7% relative to Cream.

A separate APCA check gave signed Lc values of +93.7 and −89.0 for editor text, +78.5 and −57.1 for comments. The sign indicates polarity. These readings depend on font size and weight for interpretation.

In VS Code on Windows, blue additions and orange removals stayed distinct in simulated protanopia, deuteranopia and tritanopia. The fills look similar in grayscale. The diff gutter’s plus and minus signs and the hatched gaps still show the direction of the change. Simulations cannot capture every reader’s experience.

### Desktop checks

I installed the VSIX in clean Windows profiles on VS Code 1.95.0 and 1.147.0. Both preserved the original settings at startup. I checked the shortcut, status button, Command Palette, two workspace overrides, system appearance and both paths through the font prompt. Four rapid shortcuts produced four alternating themes. The Windows tests used Cascadia Code at 16 px with 26 px line height and 0.2 px letter spacing after confirmation.

On 1.147.0 I also checked the classic and modern layouts, a narrow 800 px window, both diff layouts, the terminal palette and Find. VS Code draws the diff signs at 70% opacity. The tests include this when checking the signs against their gutter backgrounds. Unused TypeScript symbols kept full opacity with a dashed underline.

In eight shortcut trials per version, the workbench changed theme 103–211 ms after the key event. The test measured the change to the workbench theme class with GPU acceleration disabled. Rendering and machine load affect when you see the result.

## Source review

All 50 links were visited. The notes below distinguish design ideas from evidence about health. Numbers follow the original reading list.

Some publishers served the article separately from the page. I used the public article data for the JavaScript sites, Apple’s Markdown guides, and the authors’ Medium feeds for [6](https://medium.com/feed/@h_locke), [16](https://medium.com/feed/@samgus93) and [45](https://medium.com/feed/@silu.m). For 28 I used [Colleen Gratzer’s transcript](https://creative-boost.com/apca-contrast/). For 42 the live page showed a preview, so I used the indexed text through its references. The live member edition may differ. For 48 I used [Europe PMC’s full text](https://www.ebi.ac.uk/europepmc/webservices/rest/PMC9434525/fullTextXML), including the study tables.

### Dark surfaces and navigation

1. [NN/g on dark mode](https://www.nngroup.com/articles/dark-mode-users-issues/) — Mobile survey. Retain a visible manual switch and test overlays in both modes.
2. [Smashing Magazine on inclusive dark themes](https://www.smashingmagazine.com/2025/04/inclusive-dark-mode-designing-accessible-dark-themes/) — Keep the same layout, accessible names and keyboard actions in each mode.
3. [UX Planet on dark mode](https://uxplanet.org/designing-in-dark-mode-b696251c7483) — Check menus and prompts for large, glaring surfaces.
4. [RateMyUX on halation](https://www.ratemyux.com/blog/color-contrast-and-dark-mode-ux-rules) — Use warm near-black surfaces. Treat its contrast range as a design suggestion.
5. [The Dark Mode Delusion](https://medium.com/design-bootcamp/the-dark-mode-delusion-339d469296d9) — First-person account of blurry text. It gives no basis for a population-wide benefit.
6. [H Locke on accessibility](https://medium.com/@h_locke/why-dark-mode-causes-more-accessibility-issues-than-it-solves-54cddf6466f5) — Give users control over type and polarity. The author questions a widely repeated prevalence claim.
7. [LogRocket on dark interfaces](https://blog.logrocket.com/ux-design/dark-mode-ui-design-best-practices-and-examples/) — Name the switch destination and adapt each surface independently.
8. [Atmos on dark themes](https://atmos.style/blog/dark-mode-ui-best-practices) — Reduce saturation and inspect keyboard focus. Its recommended amount is a starting point.
9. [Designing for the Dark Mode Generation](https://ritesh-goswami.vercel.app/blogs/designing-dark-mode-interfaces) — Use lightness to separate surfaces. The page credits Sarah Chen and gives a 5–8% rule of thumb.
10. [Muzli on elevation](https://medium.muz.li/mastering-elevation-for-dark-ui-a-comprehensive-guide-04cc770dd0d6) — Keep a consistent direction for raised surfaces and reserve strong edges for focus.
11. [AccessibilityChecker](https://www.accessibilitychecker.org/blog/dark-mode-accessibility/) — Check hover, active and focus colors on the surfaces where they appear.
12. [Material 2 dark theme](https://m2.material.io/design/color/dark-theme.html) — Check foregrounds at each elevation. Keep bright accents small.
13. [Material on Android](https://m3.material.io/blog/android-dark-theme-tutorial) — Keep visual roles stable across both palettes and inspect text on popups.
14. [Google’s Material codelab](https://codelabs.developers.google.com/codelabs/design-material-darktheme) — Pair each tinted background with its own legible text color.
15. [Apple on Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode) — Aim for 7:1 on small custom text and review icons against both surfaces.

### Paper tones and display polarity

16. [Sam Gustafsson on off-white](https://medium.com/@samgus93/the-subtle-power-of-off-white-and-eggshell-colors-in-ux-design-f320dde01505) — Retain Cream’s warm paper as the main reading surface.
17. [Else UX on white alternatives](https://medium.com/design-bootcamp/alternative-colors-for-pure-white-in-ui-ux-design-f861ab5a33d7) — Check inputs and menus for stray white backgrounds.
18. [Flexoki](https://stephango.com/flexoki) — Use perceptual lightness alongside real code samples. Preserve differences between roles.
19. [Rondesignlab on screen fatigue](https://rondesignlab.com/blog/design-news/how-ui-ux-can-reduce-screen-fatigue-and-enhance-user-comfort) — Keep switching immediate and offer spacing changes explicitly.
20. [FavTray on coding environments](https://favtray.com/blog/dark-mode-vs-light-mode-coding-eye-strain) — Support changing light levels with a shortcut. Treat lux thresholds as suggestions.
21. [Built In on coding preferences](https://builtin.com/software-engineering-perspectives/dark-mode) — Leave both modes accessible for the same task. Preference varies.
22. [BenQ on IDEs](https://www.benq.com/en-us/knowledge-center/knowledge/dark-ide-vs-white-ide-which-is-better.html) — Check error markers in both modes. Monitor marketing carries little weight here.
23. [Thomas Steiner on dark mode](https://medium.com/dev-channel/hello-darkness-my-old-friend-48a97ab4379a) — Respect user changes and keep manual overrides available.
24. [Smartphone polarity study](https://www.researchgate.net/publication/408348634_Effects_of_Positive_and_Negative_Display_Polarity_on_Subjective_Visual_Fatigue_Near_Point_of_Convergence_Among_Smartphone_Users) — Participants used their less-preferred mode for 30 minutes in darkness. This does not establish an all-day desktop effect.

### Contrast and color vision

25. [WebAIM on contrast](https://webaim.org/articles/contrast/) — Composite transparent highlights over their actual surface before calculating luminance.
26. [WebAIM on evaluation](https://webaim.org/articles/contrast/evaluating) — Inspect live hover and focus states. Default colors alone miss important failures.
27. [WCAG 2.2 minimum contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) — Compare unrounded ratios to the threshold. A displayed 4.50 can still fall short.
28. [Andrew Somers on APCA](https://medium.com/@colleengratzer/how-apca-changes-accessible-contrast-with-andrew-somers-3d47627a5e16) — Use signed APCA values as a secondary check. Text polarity, weight and size matter.
29. [Inspo AI](https://www.inspoai.io/blogs/contrast-and-readability-in-ui-design) — Recalculate published examples. Its #333333 on white example measures 12.63:1 using WCAG, despite the stated 5.5:1.
30. [Color theory in UI](https://medium.com/design-bootcamp/understanding-color-theory-in-ui-design-a6824e421ce5) — Keep hue families consistent and tune lightness separately for each surface.
31. [Apple on color](https://developer.apple.com/design/human-interface-guidelines/color) — Keep roles stable. Supplement color with shape, text or position.
32. [Atmos on color vision](https://atmos.style/blog/color-blindness-in-ui-design) — Simulate red, green and blue deficiencies and inspect the controls in context.
33. [Adobe on accessibility](https://www.adobe.com/express/learn/blog/color-accessibility-guide) — Check the interface in grayscale and keep recognisable symbols for state.
34. [Arch on accessible palettes](https://wearearch.com/blog/color-blind-friendly-colours) — Contrast and category separation need separate checks. Try blue and orange with Git’s plus and minus signs.

### Editor and terminal

35. [Sarah Drasner on creating Night Owl](https://css-tricks.com/creating-a-vs-code-theme/) — Test real files and inspect computed styles. The high-separation sidebar is a user preference.
36. [Night Owl repository](https://github.com/sdras/night-owl-vscode-theme) — Make the deeper navigation surfaces the default here. Keep italics easy to override.
37. [Zell Liew on theme development](https://css-tricks.com/no-hassle-visual-studio-code-theming-building-an-extension/) — Use a small role palette and check grammar specificity where a color loses priority.
38. [VS Code syntax highlighting](https://code.visualstudio.com/api/language-extensions/syntax-highlight-guide) — Inspect both TextMate and semantic tokens. Language servers can recolor a document after opening.
39. [Brave Theme](https://braveprogrammer.in/blog/brave-theme-designing-a-vs-code-theme-for-better-readability) — Compare pairs of tokens on nested code. Keep variables close to the default foreground.
40. [Alabaster](https://github.com/tonsky/sublime-scheme-alabaster) — Treat comments as useful content. Leave common punctuation quiet.
41. [TNW on Solarized](https://thenextweb.com/news/solarized-color-schemes-help-you-code-longer) — Keep adjacent surfaces gentle and reserve stronger contrast for reading.
42. [ITNEXT on Solarized alternatives](https://itnext.io/solarized-meet-the-other-alternatives-8c2fc6ee8c62) — The studies cover different tasks and populations. Theme comparisons cannot predict individual comfort.
43. [GitKraken theme roundup](https://gitkraken.medium.com/10-popular-vs-code-color-themes-in-2024-5a0bfd43d52e) — Compare the same snippet in both modes. Font metrics are a separate choice.
44. [Linux Journal on terminal themes](https://www.linuxjournal.com/content/revolutionizing-command-line-interface-dynamic-themes) — Check all sixteen ANSI foregrounds on the terminal background and on selections.

### Typography and eye strain

45. [Silu on text accessibility](https://medium.com/@silu.m/text-font-and-accessibility-a78b29f1d5f2) — Offer spacing and keep settings adjustable. WCAG describes tolerance of user spacing overrides.
46. [Elegant Themes on programming fonts](https://www.elegantthemes.com/blog/wordpress/best-programming-fonts) — Check punctuation and ambiguous characters such as 0/O and 1/l/I at the user’s size.
47. [Prime Technologies on coding fonts](https://www.primetechnologiesglobal.com/blog/best-coding-fonts) — Keep a monospace fallback. Ligatures depend on the selected font.
48. [Kaur et al. on digital eye strain](https://pmc.ncbi.nlm.nih.gov/articles/PMC9434525/) — The review discusses blinking, near work, glare and individual vision. It identifies gaps in evidence for prevention.
49. [American Optometric Association](https://www.aoa.org/healthy-eyes/eye-and-vision-conditions/computer-vision-syndrome) — Room lighting, viewing distance and regular breaks matter independently of the editor.
50. [Mayo Clinic on eyestrain](https://www.mayoclinic.org/diseases-conditions/eyestrain/symptoms-causes/syc-20372397) — Symptoms can have other causes. Persistent discomfort warrants an eye exam.
