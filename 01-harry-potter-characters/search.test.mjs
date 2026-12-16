import test from "node:test";
import assert from "node:assert/strict";
import { characters, filterCharacters } from "./characters.ts";

test("empty search includes every card", () => assert.equal(filterCharacters("  ").length, characters.length));
test("search is case-insensitive and includes all input words", () => {
  assert.deepEqual(filterCharacters("  QUIDDITCH   Slytherin  ").map(c => c.id), ["draco"]);
  assert.deepEqual(filterCharacters("luna").map(c => c.id), ["luna"]);
});
test("unknown keywords return no cards", () => assert.deepEqual(filterCharacters("Not in Hogwarts"), []));
