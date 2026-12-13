const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const test = require("node:test");
const { contributes } = require("../package.json");

function rgb(hex) {
  assert.match(hex, /^#[\da-f]{6}([\da-f]{2})?$/i);
  return hex
    .slice(1)
    .match(/../g)
    .map((value) => Number.parseInt(value, 16));
}

function overlay(color, background) {
  const channels = rgb(color);
  const alpha = (channels[3] ?? 255) / 255;
  return background.map((base, i) => channels[i] * alpha + base * (1 - alpha));
}

// WCAG relative luminance uses linear sRGB, after blending any highlight over the paper.
function luminance(channels) {
  const [r, g, b] = channels.map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(foreground, background) {
  const a = luminance(rgb(foreground));
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

assert.equal(contributes.themes.length, 2);
for (const entry of contributes.themes) {
  const source = readFileSync(resolve(__dirname, "..", entry.path), "utf8");
  const theme = JSON.parse(source);
  const { colors, semanticTokenColors, tokenColors } = theme;
  const paper = colors["editor.background"];
  const light = entry.uiTheme === "vs";

  test(`${entry.label} has a valid, consistent palette`, () => {
    assert.equal(theme.name, entry.label);
    assert.equal(theme.type, light ? "light" : "dark");
    assert.equal(theme.semanticHighlighting, true);
    if (light) assert.doesNotMatch(source, /#ffffff/i);
    for (const value of Object.values(colors)) rgb(value);
    assert.equal(Object.keys(colors).filter((key) => key.startsWith("terminal.ansi")).length, 16);
    assert.equal(colors["panel.background"], colors["sideBar.background"]);
    assert.notEqual(paper, colors["sideBar.background"]);
    assert.notEqual(colors["sideBar.background"], colors["activityBar.background"]);
    for (const [role, scope] of Object.entries({
      keyword: "keyword",
      string: "string",
      function: "entity.name.function",
      type: "entity.name.type",
    })) {
      const match = tokenColors.find((rule) => [rule.scope].flat().includes(scope));
      assert.equal(match.settings.foreground, semanticTokenColors[role], role);
    }
  });

  test(`${entry.label} text and controls meet their contrast targets`, (t) => {
    function check(name, foreground, background, min = 4.5) {
      const ratio = contrast(foreground, background);
      assert.ok(ratio >= min, `${name} measures ${ratio.toFixed(2)}:1, expected at least ${min}:1`);
      return ratio;
    }
    const ink = check("Editor text", colors["editor.foreground"], rgb(paper), 7);
    t.diagnostic(`Editor text ${ink.toFixed(2)}:1`);

    for (const part of [
      "sideBar",
      "activityBar",
      "statusBar",
      "terminal",
      "input",
      "button",
      "badge",
      "editorWidget",
      "quickInput",
      "notifications",
    ]) {
      check(part, colors[`${part}.foreground`], rgb(colors[`${part}.background`]));
    }
    for (const state of [
      "tab.active",
      "tab.inactive",
      "list.activeSelection",
      "list.inactiveSelection",
      "list.hover",
      "list.focus",
      "button.secondary",
      "quickInputList.focus",
    ]) {
      check(state, colors[`${state}Foreground`], rgb(colors[`${state}Background`]));
    }
    for (const [key, value] of Object.entries(colors)) {
      if (key.startsWith("terminal.ansi")) check(key, value, rgb(colors["terminal.background"]));
      if (key.startsWith("gitDecoration.")) {
        check(key, value, rgb(colors["sideBar.background"]));
        check(key, value, rgb(colors["list.activeSelectionBackground"]));
      }
      if (key.startsWith("editorBracketHighlight.") || key.startsWith("editorLineNumber.")) {
        check(key, value, rgb(paper));
      }
      if (/^editorGutter\.(added|modified|deleted)Background$/.test(key)) {
        check(key, value, rgb(paper), 3);
      }
    }
    check("Keyboard focus", colors.focusBorder, rgb(colors["sideBar.background"]), 3);
    const backgrounds = new Map();
    for (const key of [
      "editor.background",
      "editor.lineHighlightBackground",
      "editor.selectionBackground",
      "editor.findMatchBackground",
      "editor.findMatchHighlightBackground",
    ]) {
      backgrounds.set(key, overlay(colors[key], rgb(paper)));
    }
    // VS Code draws changed words over the diff line tint, even on the active line.
    for (const change of ["inserted", "removed"]) {
      const line = colors[`diffEditor.${change}LineBackground`];
      const word = colors[`diffEditor.${change}TextBackground`];
      for (const base of ["editor.background", "editor.lineHighlightBackground"]) {
        const surface = overlay(line, backgrounds.get(base));
        backgrounds.set(`${change} text on ${base}`, overlay(word, surface));
      }
    }
    const { comment, ...syntax } = semanticTokenColors;
    for (const [key, surface] of backgrounds) {
      check(`Higher-contrast comments on ${key}`, light ? "#6b5d50" : "#b7a89a", surface);
      for (const [role, value] of Object.entries(syntax)) {
        check(`${role} on ${key}`, value, surface);
      }
      for (const { name, settings } of tokenColors) {
        if (name === "Comments" || !settings.foreground) continue;
        check(`${name} on ${key}`, settings.foreground, surface);
      }
    }

    // Keep the specified muted comments explicit, separate from the AA checks above.
    const comments = tokenColors.find((rule) => rule.name === "Comments");
    assert.equal(comments.settings.fontStyle, "italic");
    assert.deepEqual(comment, { foreground: light ? "#8c8072" : "#7a6f66", italic: true });
    assert.equal(comments.settings.foreground, comment.foreground);
    const ratio = contrast(comment.foreground, rgb(paper));
    t.diagnostic(`Muted comments ${ratio.toFixed(2)}:1 (below AA for normal text)`);
  });
}
