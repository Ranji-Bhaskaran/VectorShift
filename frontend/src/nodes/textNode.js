// textNode.js
import { useState, useMemo, useRef, useLayoutEffect } from "react";
import { BaseNode } from "../components/BaseNode";
import { NODE_COLORS } from "./nodeColors";

const VARIABLE_PATTERN = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

function extractVariables(text) {
  const seen = new Set();
  const ordered = [];
  let match;
  VARIABLE_PATTERN.lastIndex = 0;
  while ((match = VARIABLE_PATTERN.exec(text)) !== null) {
    const name = match[1];
    if (!seen.has(name)) {
      seen.add(name);
      ordered.push(name);
    }
  }
  return ordered;
}

const MIN_WIDTH = 220;
const MAX_WIDTH = 400;

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || "{{input}}");
  const textareaRef = useRef(null);

  const variables = useMemo(() => extractVariables(text), [text]);

  // Auto-grow the textarea to fit its content.
  useLayoutEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [text]);

  // Widen the node with the longest line, within sane bounds.
  const nodeWidth = useMemo(() => {
    const longestLine = text.split("\n").reduce((max, line) => Math.max(max, line.length), 0);
    return Math.min(Math.max(longestLine * 7 + 70, MIN_WIDTH), MAX_WIDTH);
  }, [text]);

  const inputs = variables.map((name) => ({ id: name }));

  return (
    <BaseNode
      id={id}
      title="Text"
      accent={NODE_COLORS.text}
      width={nodeWidth}
      inputs={inputs}
      outputs={[{ id: "output" }]}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label>Text:</label>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={1}
          style={{ overflow: "hidden" }}
        />
      </div>
      {variables.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "6px" }}>
          {variables.map((name) => (
            <span
              key={name}
              style={{
                fontFamily: "monospace",
                fontSize: "10px",
                background: "#FEF3C7",
                color: "#92400E",
                padding: "2px 6px",
                borderRadius: "4px",
              }}
            >
              {`{{${name}}}`}
            </span>
          ))}
        </div>
      )}
    </BaseNode>
  );
};