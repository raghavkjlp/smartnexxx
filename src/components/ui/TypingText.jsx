import { useState, useEffect } from "react";

export default function TypingText({ words }) {
  const [wordIdx,  setWordIdx]  = useState(0);
  const [text,     setText]     = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIdx(i => (i + 1) % words.length);
    } else {
      timeout = setTimeout(() => {
        setText(deleting
          ? current.slice(0, text.length - 1)
          : current.slice(0, text.length + 1)
        );
      }, deleting ? 55 : 90);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIdx, words]);

  return (
    <span
      style={{
        background: "linear-gradient(135deg,#00d4ff,#4488ff)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      {text}
      <span
        style={{
          display: "inline-block", width: 3, height: "0.8em",
          background: "#00d4ff", marginLeft: 4, verticalAlign: "middle",
          animation: "blink 0.75s step-end infinite",
        }}
      />
    </span>
  );
}
