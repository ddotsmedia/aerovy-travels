import { test } from "node:test";
import assert from "node:assert/strict";
import { PAGE_DEFAULTS, hiddenPaths, isHidden, mergePages } from "./pages";

test("defaults merge with stored edits by id and keep the fixed path", () => {
  const pages = mergePages([{ id: "honeymoon", visible: false, title_en: "Edited" } as never]);
  const h = pages.find((p) => p.id === "honeymoon")!;
  assert.equal(h.visible, false);
  assert.equal(h.title_en, "Edited");
  assert.equal(h.path, "/honeymoon");
  assert.equal(pages.length, PAGE_DEFAULTS.length);
});

test("unknown stored ids are ignored", () => {
  const pages = mergePages([{ id: "evil", path: "/x", visible: true } as never]);
  assert.equal(
    pages.some((p) => p.id === "evil"),
    false,
  );
});

test("umrah and departures are hidden by default, others visible", () => {
  const hidden = hiddenPaths(mergePages());
  assert.deepEqual(hidden.sort(), ["/group-departures", "/umrah"]);
});

test("hidden path matching covers children, not look-alikes", () => {
  assert.equal(isHidden("/visa", ["/visa"]), true);
  assert.equal(isHidden("/visa/oman-visa-for-uae-residents", ["/visa"]), true);
  assert.equal(isHidden("/visa/", ["/visa"]), true);
  assert.equal(isHidden("/visas", ["/visa"]), false);
  assert.equal(isHidden("/", ["/visa"]), false);
  assert.equal(isHidden("/visa?x=1", ["/visa"]), true);
});
