"use client";
// Where the teacher types the lesson's words, one per line.
import { useState } from "react";
import { MAX_WORDS, readWords, writeWords, type Word } from "../lib/words";
import { tx } from "./i18n";

export default function WordsField({ value, onChange }: { value?: Word[]; onChange: (words: Word[]) => void }) {
  const [text, setText] = useState(() => writeWords(value));
  const { words, bad } = readWords(text);
  return (
    <label>
      {tx("Lesson words")} {tx("(optional)")}
      <textarea
        dir="auto"
        rows={5}
        value={text}
        placeholder={"كتاب = Book\nقلم = Pen"}
        onChange={(e) => {
          setText(e.target.value);
          onChange(readWords(e.target.value).words);
        }}
      />
      <small>
        {tx("One word per line, then = and its meaning. Learners get them as flip cards.")} ({words.length}/{MAX_WORDS})
      </small>
      {!!bad.length && (
        <small role="status" className="words-bad">
          {tx("These lines will not be saved:")} {bad.join(", ")}
        </small>
      )}
    </label>
  );
}
