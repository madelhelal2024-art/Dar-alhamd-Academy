// A lesson's words: what the teacher types, and the flip cards made from it.
export type Word = { word: string; meaning: string };
export const MAX_WORDS = 60;
export const MAX_WORD = 80;
export const MAX_MEANING = 200;

// One word per line, "word = meaning". A tab works too, so two columns can
// be pasted straight from a spreadsheet. `bad` holds the numbers of the lines
// that are not a word with its meaning.
export function readWords(text: string) {
  const words: Word[] = [],
    bad: number[] = [];
  text.split("\n").forEach((line, i) => {
    if (!line.trim()) return;
    const at = line.search(/[=\t]/);
    const word = at < 0 ? "" : line.slice(0, at).trim();
    const meaning = at < 0 ? "" : line.slice(at + 1).trim();
    if (word && meaning && word.length <= MAX_WORD && meaning.length <= MAX_MEANING && words.length < MAX_WORDS)
      words.push({ word, meaning });
    else bad.push(i + 1);
  });
  return { words, bad };
}
export const writeWords = (words: Word[] = []) => words.map((w) => w.word + " = " + w.meaning).join("\n");
