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
  return background.map((base, i) => Math.round(channels[i] * alpha + base * (1 - alpha)));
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
  const a = luminance(overlay(foreground, background));
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function check(label, foreground, background, minimum = 4.5) {
  const ratio = contrast(foreground, background);
  assert.ok(
    ratio >= minimum,
    `${label} (${foreground} on rgb(${background})) measures ${ratio.toFixed(3)}:1, expected ${minimum}:1`,
  );
  return ratio;
}

function saturation(color) {
  const values = rgb(color);
  const min = Math.min(...values);
  const max = Math.max(...values);
  return (max - min) / (255 - Math.abs(max + min - 255));
}

const themes = contributes.themes.map(({ path }) =>
  JSON.parse(readFileSync(resolve(__dirname, "..", path), "utf8")),
);
const [cream, cookies] = themes;

const declarationRule = cream.tokenColors.find(
  (r) => r.name === "Function and method declarations",
);
const declarationRoles = [
  "function.declaration",
  "method.declaration",
  "function.definition",
  "method.definition",
];

test("Cream distinguishes definitions, calls, arguments and the other primary syntax roles", () => {
  const tokens = cream.semanticTokenColors;
  const ink = declarationRule.settings.foreground;
  assert.equal(declarationRule.settings.fontStyle, "bold");
  assert.ok(declarationRule.scope.includes("entity.name.function.python"));
  for (const role of declarationRoles) {
    assert.deepEqual(tokens[role], { foreground: ink, bold: true });
  }
  assert.equal(tokens.method, tokens.function);
  assert.equal(tokens["variable.classMember:python"], tokens.property);
  const properties = cream.tokenColors.find((r) => r.name === "Properties");
  assert.ok(properties.scope.includes("meta.attribute.python"));
  const colors = [
    ink,
    tokens.function,
    tokens.parameter,
    tokens.variable,
    tokens.operator,
    tokens.keyword,
    tokens.type,
    tokens.number,
    tokens.string,
    tokens.property,
    tokens.enumMember,
    tokens.comment.foreground,
  ];
  assert.equal(new Set(colors).size, colors.length);
});

test("Both palettes cover the same base roles and keep dark accents subdued", () => {
  assert.equal(themes.length, 2);
  assert.deepEqual(Object.keys(cream.colors), Object.keys(cookies.colors));
  for (const rule of cookies.tokenColors) {
    const lightRule = cream.tokenColors.find((r) => r.name === rule.name);
    for (const scope of [rule.scope].flat()) {
      assert.ok([lightRule.scope].flat().includes(scope), scope);
    }
  }
  for (const role of Object.keys(cookies.semanticTokenColors)) {
    assert.ok(Object.hasOwn(cream.semanticTokenColors, role), role);
  }
  for (const role of [
    "keyword",
    "string",
    "function",
    "type",
    "property",
    "number",
    "enumMember",
  ]) {
    const reduction =
      1 -
      saturation(cookies.semanticTokenColors[role]) / saturation(cream.semanticTokenColors[role]);
    assert.ok(
      reduction >= 0.15 && reduction <= 0.2,
      `${role} HSL saturation reduced by ${(100 * reduction).toFixed(1)}%`,
    );
  }
});

for (const [index, theme] of themes.entries()) {
  const entry = contributes.themes[index];
  const { colors, semanticTokenColors, tokenColors } = theme;
  const paper = rgb(colors["editor.background"]);
  const active = overlay(colors["editor.lineHighlightBackground"], paper);
  const comment = semanticTokenColors.comment.foreground;

  test(`${theme.name} has distinct surfaces and consistent token styles`, () => {
    assert.equal(theme.name, entry.label);
    assert.equal(theme.type, entry.uiTheme === "vs" ? "light" : "dark");
    assert.equal(theme.semanticHighlighting, true);
    assert.doesNotMatch(JSON.stringify(theme), /#(?:ffffff|000000)/i);
    for (const value of Object.values(colors)) rgb(value);
    const surfaces = ["editor", "sideBar", "activityBar", "panel"].map(
      (part) => colors[`${part}.background`],
    );
    assert.equal(new Set(surfaces).size, surfaces.length);
    assert.deepEqual(
      surfaces.slice(0, 2),
      index === 0 ? ["#f6f1e7", "#ebe3d4"] : ["#171311", "#0f0c0a"],
    );
    assert.equal(colors["modernActivityBar.background"], colors["activityBar.background"]);
    assert.equal(colors["terminal.background"], colors["panel.background"]);
    // VS Code otherwise fades unused symbols after syntax coloring.
    assert.equal(rgb(colors["editorUnnecessaryCode.opacity"])[3], 255);
    check("Unused code underline", colors["editorUnnecessaryCode.border"], active, 3);
    for (const [role, scope] of Object.entries({
      keyword: "keyword",
      string: "string",
      function: "entity.name.function",
      type: "entity.name.type",
      number: "constant.numeric",
      property: "variable.other.property",
      parameter: "variable.parameter",
      operator: "keyword.operator",
    })) {
      const match = tokenColors.find((rule) => [rule.scope].flat().includes(scope));
      assert.equal(match.settings.foreground, semanticTokenColors[role], role);
    }
    assert.equal(semanticTokenColors.comment.italic, true);
    const comments = tokenColors.find((r) => [r.scope].flat().includes("comment"));
    assert.deepEqual(comments.settings, { foreground: comment, fontStyle: "italic" });
  });

  test(`${theme.name} keeps code and comments readable on highlights`, (t) => {
    const ink = check("Editor", colors["editor.foreground"], paper, 7);
    const syntax = new Set([
      colors["editor.foreground"],
      ...Object.entries(semanticTokenColors)
        .filter(([role]) => role !== "comment")
        .map(([, rule]) => rule.foreground ?? rule),
      ...tokenColors
        .filter((r) => r.name !== "Comments")
        .map((r) => r.settings.foreground)
        .filter(Boolean),
      ...Object.entries(colors)
        .filter(([key]) => key.startsWith("editorBracketHighlight."))
        .map(([, value]) => value),
    ]);
    const minimum = (label, bg, target) =>
      Math.min(...Array.from(syntax, (value) => check(label, value, bg, target)));
    const plain = minimum("Editor", paper, 7);
    const current = minimum("Active line", active, 7);
    const comments = check("Comments", comment, paper);
    t.diagnostic(
      `Text ${ink.toFixed(2)}:1, comments ${comments.toFixed(2)}:1, minimum syntax ${plain.toFixed(2)}:1 (${current.toFixed(2)}:1 on active line)`,
    );

    // Diff words sit on tinted lines. Check search and selection both above and below them.
    const highlights = [
      "selectionBackground",
      "inactiveSelectionBackground",
      "selectionHighlightBackground",
      "wordHighlightBackground",
      "wordHighlightStrongBackground",
      "wordHighlightTextBackground",
      "findMatchBackground",
      "findMatchHighlightBackground",
      "findRangeHighlightBackground",
      "rangeHighlightBackground",
      "hoverHighlightBackground",
      "linkedEditingBackground",
      "foldBackground",
    ];
    const surfaces = new Map();
    for (const [label, base] of [
      ["paper", paper],
      ["active", active],
    ]) {
      surfaces.set(label, base);
      for (const key of highlights)
        surfaces.set(`${label} ${key}`, overlay(colors[`editor.${key}`], base));
      for (const change of ["inserted", "removed"]) {
        const line = colors[`diffEditor.${change}LineBackground`];
        const word = colors[`diffEditor.${change}TextBackground`];
        const diff = (bg) => overlay(word, overlay(line, bg));
        surfaces.set(`${label} ${change}`, diff(base));
        for (const find of ["findMatchBackground", "findMatchHighlightBackground"]) {
          const match = colors[`editor.${find}`];
          const selection = colors["editor.selectionBackground"];
          const name = `${label} ${change} ${find}`;
          surfaces.set(name, overlay(match, diff(base)));
          surfaces.set(`${name} with selection`, overlay(selection, overlay(match, diff(base))));
          surfaces.set(`${name} above selection`, overlay(match, overlay(selection, diff(base))));
          surfaces.set(`${name} below diff`, diff(overlay(match, overlay(selection, base))));
        }
        surfaces.set(
          `${label} ${change} selected`,
          overlay(colors["editor.selectionBackground"], diff(base)),
        );
      }
    }
    let lowest = Infinity;
    for (const [label, surface] of surfaces) {
      lowest = Math.min(
        lowest,
        check(`Comment on ${label}`, comment, surface),
        minimum(label, surface, 4.5),
      );
    }
    t.diagnostic(`Minimum text contrast across ${surfaces.size} surfaces ${lowest.toFixed(2)}:1`);
  });

  test(`${theme.name} controls, focus and Git labels stay visible`, () => {
    function on(fg, bg, target) {
      const base = bg.startsWith("modernActivityBarItem.")
        ? colors["activityBar.background"]
        : colors["editor.background"];
      check(`${fg} on ${bg}`, colors[fg], overlay(colors[bg], rgb(base)), target);
    }
    // VS Code uses both "part.foreground" and "part.stateForeground".
    for (const key of Object.keys(colors)) {
      const bg = key.replace(/foreground$/, "background").replace(/Foreground$/, "Background");
      if (key !== bg && colors[bg]) on(key, bg);
    }
    for (const part of ["input", "dropdown", "checkbox"])
      on(`${part}.border`, `${part}.background`, 3);
    for (const part of [
      "sideBar",
      "activityBar",
      "editor",
      "panel",
      "statusBar",
      "input",
      "editorWidget",
      "quickInput",
    ])
      on("focusBorder", `${part}.background`, 3);
    on("list.focusAndSelectionOutline", "list.activeSelectionBackground", 3);
    on("statusBarItem.focusBorder", "statusBar.background", 3);
    on("statusBarItem.hoverForeground", "statusBarItem.activeBackground");
    on("input.placeholderForeground", "input.background");
    on("editor.foldPlaceholderForeground", "editor.background");
    on("button.foreground", "button.hoverBackground");
    on("button.secondaryForeground", "button.secondaryHoverBackground");
    on("button.secondaryBorder", "button.secondaryBackground", 3);
    on("button.secondaryBorder", "button.secondaryHoverBackground", 3);
    on("panelTitle.inactiveForeground", "panel.background");
    // VS Code renders the plus and minus icons at 70% opacity in both diff layouts.
    for (const change of ["inserted", "removed"]) {
      const gutter = overlay(colors[`diffEditorGutter.${change}LineBackground`], paper);
      check(`${change} marker`, `${colors["icon.foreground"]}b3`, gutter, 3);
      check(`${change} line number`, colors["editorLineNumber.foreground"], gutter);
    }
    for (const key of [
      "editorLineNumber.foreground",
      "editorLineNumber.activeForeground",
      "editorCodeLens.foreground",
      "editorGhostText.foreground",
    ]) {
      check(key, colors[key], active);
    }
    for (const key of Object.keys(colors)) {
      if (
        key.startsWith("gitDecoration.") ||
        /^list\.(error|warning|deemphasized)Foreground$/.test(key)
      ) {
        for (const surface of [
          "sideBar.background",
          "list.activeSelectionBackground",
          "list.inactiveSelectionBackground",
          "list.hoverBackground",
        ])
          on(key, surface);
      }
      if (/^editorGutter\.(added|modified|deleted)Background$/.test(key))
        check(key, colors[key], paper, 3);
    }
  });

  test(`${theme.name} terminal colors on plain, selected and searched text`, (t) => {
    const ansi = Object.keys(colors).filter((key) => key.startsWith("terminal.ansi"));
    assert.equal(ansi.length, 16);
    const terminal = rgb(colors["terminal.background"]);
    let lowest = Infinity;
    for (const key of [
      "background",
      "selectionBackground",
      "inactiveSelectionBackground",
      "findMatchBackground",
      "findMatchHighlightBackground",
    ]) {
      const bg = overlay(colors[`terminal.${key}`], terminal);
      for (const name of [...ansi, "terminal.foreground"]) {
        lowest = Math.min(lowest, check(`${name} on ${key}`, colors[name], bg));
      }
    }
    t.diagnostic(`Minimum terminal contrast ${lowest.toFixed(2)}:1`);
  });
}
