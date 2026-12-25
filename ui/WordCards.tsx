"use client";
// The lesson's words as flip cards: the word, then its meaning. A press,
// Enter or Space turns the card; the turn itself is CSS (.word-card).
import { useState } from "react";
import type { Word } from "../lib/words";
import { tx } from "./i18n";

export default function WordCards({ words }: { words: Word[] }) {
  const [at, setAt] = useState(0);
  const [turned, turn] = useState(false);
  const i = Math.min(at, words.length - 1);
  const w = words[i];
  if (!w) return null;
  const go = (n: number) => {
    turn(false);
    setAt(n);
  };
  return (
    <section className="word-cards" aria-label={tx("Lesson words")}>
      <div className="row between">
        <b>{tx("Lesson words")}</b>
        <small aria-live="polite">
          {i + 1} {tx("of")} {words.length}
        </small>
      </div>
      {/* A new card per word, so the next meaning never shows while it turns back. */}
      <button key={i} type="button" className={"word-card" + (turned ? " turned" : "")} aria-pressed={turned} onClick={() => turn(!turned)}>
        <span className="word-turn">
          <span className="word-face" aria-hidden={turned}>
            <b dir="auto">{w.word}</b>
            <small>{tx("Press to see the meaning")}</small>
          </span>
          <span className="word-face back" aria-hidden={!turned}>
            <b dir="auto">{w.meaning}</b>
          </span>
        </span>
      </button>
      {words.length > 1 && (
        <div className="row between">
          <button type="button" disabled={i === 0} onClick={() => go(i - 1)}>
            {tx("Previous word")}
          </button>
          <button type="button" className="primary" disabled={i === words.length - 1} onClick={() => go(i + 1)}>
            {tx("Next word")}
          </button>
        </div>
      )}
    </section>
  );
}
