"use client";

import { useState } from "react";
import { wordStats } from "@/formulas/text";
import { useFormat } from "@/lib/currency";

export default function Calculator() {
  const { num: fmtNum } = useFormat();
  const [text, setText] = useState("");
  const s = wordStats(text);

  return (
    <>
      <textarea
        id="t"
        className="tool-textarea"
        placeholder="Start typing or paste your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="tool-stats">
        <div className="tool-stat"><div className="num" id="words">{fmtNum(s.words)}</div><div className="lbl">Words</div></div>
        <div className="tool-stat"><div className="num" id="chars">{fmtNum(s.chars)}</div><div className="lbl">Characters</div></div>
        <div className="tool-stat"><div className="num" id="charsns">{fmtNum(s.charsNoSpaces)}</div><div className="lbl">No spaces</div></div>
        <div className="tool-stat"><div className="num" id="sents">{s.sentences}</div><div className="lbl">Sentences</div></div>
        <div className="tool-stat"><div className="num" id="paras">{s.paragraphs}</div><div className="lbl">Paragraphs</div></div>
        <div className="tool-stat"><div className="num" id="read">{s.readingTime}</div><div className="lbl">Reading time</div></div>
      </div>
    </>
  );
}
