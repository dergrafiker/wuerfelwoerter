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
  const document = {
    getElementById: element,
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

test("splitAtMax teilt am Limit in passenden und zu langen Teil", () => {
  const app = loadApp();
  assert.deepEqual([...app('splitAtMax("Adler-Bach!12", 10)')], ["Adler-Bach", "!12"]);
  assert.deepEqual([...app('splitAtMax("Adler", 10)')], ["Adler", ""]);
  // Emoji aus der Endung zaehlt als ein Zeichen und wird nicht zerteilt.
  assert.deepEqual([...app('splitAtMax("ab\\u{1F600}c", 3)')], ["ab\u{1F600}", "c"]);
});

test("showPhrase nennt, wie viele Zeichen zu lang sind", () => {
  const app = loadApp();
  const show = (max) =>
    app(`(() => {
      state.maxLength = ${max};
      const n = { dataset: { over: "alt" }, append() {} };
      showPhrase(n, "Adler");
      return n.dataset.over;
    })()`);
  assert.equal(show(3), "2 Zeichen zu lang");
  assert.equal(show(5), undefined);
  assert.equal(show(0), undefined);
});
