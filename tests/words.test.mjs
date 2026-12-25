import { test } from "node:test";
import assert from "node:assert/strict";
import { view, operate } from "../lib/domain.ts";
import { MAX_WORDS, readWords, writeWords } from "../lib/words.ts";

test("lesson words are read one per line, from = or a pasted tab", () => {
  const { words, bad } = readWords("كتاب = Book\n\nقلم\tPen\nبيت\n = House\nباب = ");
  assert.deepEqual(words, [{ word: "كتاب", meaning: "Book" }, { word: "قلم", meaning: "Pen" }]);
  assert.deepEqual(bad, [4, 5, 6]);
  assert.deepEqual(readWords(writeWords(words)).words, words);
  const long = readWords(Array(MAX_WORDS + 2).fill("a = b").join("\n"));
  assert.equal(long.words.length, MAX_WORDS);
  assert.deepEqual(long.bad, [MAX_WORDS + 1, MAX_WORDS + 2]);
});

function world() {
  const users = ["admin", "student"].map((role, i) => ({ id: crypto.randomUUID(), role, name: "W" + i, email: "w" + i + "@academy.test", enabled: true, epoch: 1 }));
  const s = { version: 0, users, rows: [] };
  const build = (lesson, extra = {}) =>
    operate(s, users[0], {
      action: "buildCourse", title: "Words course", program: "Arabic Language", mode: "Self-paced", status: "Published",
      units: [{ title: "U", lessons: [{ title: "L", mode: "Text", status: "Published", ...lesson }] }], ...extra,
    });
  return { s, admin: users[0], student: users[1], build };
}

test("the server keeps valid lesson words and refuses the rest", () => {
  const { s, build } = world();
  build({ words: [{ word: " كتاب ", meaning: "Book", extra: "x" }] });
  assert.deepEqual(s.rows.find((r) => r.kind === "lesson").words, [{ word: "كتاب", meaning: "Book" }]);
  for (const words of ["x", [{ word: "a" }], [null], [{ word: "a".repeat(81), meaning: "b" }], Array(61).fill({ word: "a", meaning: "b" })])
    assert.throws(() => world().build({ body: "x", words }));
  assert.throws(() => world().build({ words: [] }), /lesson text/);
});

test("words of a lesson that is not open yet stay with staff", () => {
  const { s, admin, student, build } = world();
  build({ words: [{ word: "كتاب", meaning: "Book" }], release: "date", opens: new Date(Date.now() + 864e5).toISOString() }, { drip: true });
  const course = s.rows.find((r) => r.kind === "course");
  operate(s, admin, { action: "create", kind: "enrollment", course: course.id, student: student.id });
  const seen = (u) => view(s, u).rows.find((r) => r.kind === "lesson");
  assert.equal(seen(student).locked, true);
  assert.deepEqual(seen(student).words, []);
  assert.equal(seen(admin).words.length, 1);
});
