import test from "node:test";
import assert from "node:assert/strict";
import {
  getNextTheme,
  getThemeColorMeta,
  isThemeMode,
  resolveInitialTheme,
} from "./themeLogic";

test("isThemeMode validates only dark and light", () => {
  assert.equal(isThemeMode("dark"), true);
  assert.equal(isThemeMode("light"), true);
  assert.equal(isThemeMode("system"), false);
  assert.equal(isThemeMode(""), false);
  assert.equal(isThemeMode(null), false);
});

test("resolveInitialTheme prefers valid stored preference and defaults to dark", () => {
  assert.equal(resolveInitialTheme("light"), "light");
  assert.equal(resolveInitialTheme("dark"), "dark");
  assert.equal(resolveInitialTheme(null), "dark");
  assert.equal(resolveInitialTheme(undefined), "dark");
  assert.equal(resolveInitialTheme("invalid-value"), "dark");
  assert.equal(resolveInitialTheme(null, "light"), "light");
});

test("getNextTheme toggles symmetrically", () => {
  assert.equal(getNextTheme("dark"), "light");
  assert.equal(getNextTheme("light"), "dark");
});

test("getThemeColorMeta returns matching browser chrome color", () => {
  assert.equal(getThemeColorMeta("dark"), "#040b18");
  assert.equal(getThemeColorMeta("light"), "#f8fbfe");
});
