"use strict";

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const fmtMaxLength = Number(/id="fmtIn"[^>]*maxlength="(\d+)"/.exec(html)[1]);

// app.js ist ein klassisches Browser-Script ohne Exporte. Es laeuft hier in
// einem eigenen vm-Kontext; das Stub-DOM deckt nur ab, was app.js beim Laden
// und Wuerfeln anfasst.
function loadApp() {
  const element = () => ({
    style: {},
    maxLength: fmtMaxLength,
    dataset: {},
    append() {},
    appendChild() {},
    setAttribute() {},
    addEventListener() {},
  });
  // Gleiche id, gleiches Element: so lassen sich Anzeigen wie #bitsVal auslesen.
  const elements = new Map();
  const document = {
    getElementById: (id) => elements.get(id) ?? elements.set(id, element()).get(id),
    createElement: element,
    querySelectorAll: () => [],
  };
  const context = vm.createContext({ document, crypto: globalThis.crypto });
  vm.runInContext(fs.readFileSync(path.join(root, "app.js"), "utf8"), context);
  // Top-level const/let sind keine Kontext-Properties, per Ausdruck aber erreichbar.
  return (expr) => vm.runInContext(expr, context);
}

test("app.js laedt und wuerfelt zehn Passphrasen mit fuenf Woertern", () => {
  const app = loadApp();
  assert.equal(app("phrases.length"), 10);
  assert.equal(app("phrases[0].parts.length"), 5);
});

test("randInt lehnt max 0 ab", () => {
  const app = loadApp();
  assert.throws(() => app("randInt(0)"), { name: "RangeError" });
});

test("showPhrase nennt, wie viele Zeichen zu lang sind", () => {
  const app = loadApp();
  const show = (max, text) =>
    app(`(() => {
      state.maxLength = ${max};
      const n = { dataset: { over: "alt" }, append() {} };
      showPhrase(n, ${JSON.stringify(text)});
      return n.dataset.over;
    })()`);
  assert.equal(show(3, "Adler"), "2 Zeichen zu lang");
  // Emoji aus der Endung zaehlt als ein Zeichen.
  assert.equal(show(3, "ab\u{1F600}cd"), "2 Zeichen zu lang");
  assert.equal(show(5, "Adler"), undefined);
  assert.equal(show(0, "Adler"), undefined);
});

test("roll wuerfelt mit Maximallaenge nur Phrasen, die passen", () => {
  const app = loadApp();
  const lengths = app(`(() => {
    state.maxLength = 25;
    roll();
    return phrases.map((phrase) => [...phraseString(phrase)].length);
  })()`);
  assert.equal(lengths.length, 10);
  for (const length of lengths) {
    assert.ok(length <= 25, `Phrase hat ${length} Zeichen`);
  }
});

test("Entropie zaehlt mit Maximallaenge nur die passenden Phrasen", () => {
  const app = loadApp();
  const bits = () => app(`document.getElementById("bitsVal").textContent`);
  // Ohne Grenze: 5 Woerter aus 946 (49,4 Bit) plus Endung !## (10 Bit).
  assert.equal(bits(), "59,4");
  // 3 Woerter, Trenner "-", keine Endung, 11 Zeichen: nur die 29 Woerter mit 3 Buchstaben.
  const words = app(`(() => {
    state.words = 3;
    state.format = "";
    state.maxLength = 11;
    roll();
    return phrases.flatMap((phrase) => phrase.parts);
  })()`);
  assert.ok(words.every((word) => word.length === 3));
  assert.equal(bits(), "14,6"); // 3 * log2(29)
  // Die Anzeige gehoert zu den gewuerfelten Phrasen, nicht zum Eingabefeld.
  app(`state.maxLength = 0; render();`);
  assert.equal(bits(), "14,6");
});

test("roll wuerfelt bei unerfuellbarer Maximallaenge frei weiter", () => {
  const app = loadApp();
  // 5 Woerter mit mindestens 3 Buchstaben passen nie in 5 Zeichen.
  app(`state.maxLength = 5; roll();`);
  assert.equal(app("phrases.length"), 10);
  assert.equal(app(`document.getElementById("bitsVal").textContent`), "59,4");
});
