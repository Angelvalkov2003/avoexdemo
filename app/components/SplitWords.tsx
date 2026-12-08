import { Fragment } from "react";

/** Renders text word by word so each word can rise in on its own beat (see .split-word). */
export default function SplitWords({ text, delay = 0, step = 0.07 }: { text: string; delay?: number; step?: number }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="split-word-mask">
            <span className="split-word" style={{ animationDelay: `${delay + i * step}s` }}>
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}
