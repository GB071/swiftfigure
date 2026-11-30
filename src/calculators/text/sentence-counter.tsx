"use client";

import { useState } from "react";
import { sentenceStats } from "@/formulas/text";

export default function Calculator() {
  const [text, setText] = useState("");
  const s = sentenceStats(text);

  return (
    <>
      <textarea id="t" className="tool-textarea" placeholder="Paste text..." value={text} onChange={(e) => setText(e.target.value)} />
      <div className="tool-stats">
        <div className="tool-stat"><div className="num" id="sents">{s.sentences}</div><div className="lbl">Sentences</div></div>
        <div className="tool-stat"><div className="num" id="paras">{s.paragraphs}</div><div className="lbl">Paragraphs</div></div>
        <div className="tool-stat"><div className="num" id="words">{s.words}</div><div className="lbl">Words</div></div>
        <div className="tool-stat"><div className="num" id="avgW">{s.avg}</div><div className="lbl">Avg words/sent</div></div>
        <div className="tool-stat"><div className="num" id="longest">{s.longest}</div><div className="lbl">Longest sent</div></div>
        <div className="tool-stat"><div className="num" id="shortest">{s.shortest}</div><div className="lbl">Shortest sent</div></div>
      </div>
    </>
  );
}
