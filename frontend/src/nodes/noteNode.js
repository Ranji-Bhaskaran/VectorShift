// noteNode.js
import { useState } from "react";
import { BaseNode } from "../components/BaseNode";
import { NODE_COLORS } from "./nodeColors";

export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(data?.note || "Leave a note...");

  return (
    <BaseNode id={id} title="Note" accent={NODE_COLORS.note} inputs={[]} outputs={[]}>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={3}
        style={{ width: "100%", resize: "none", border: "none", background: "transparent", fontStyle: "italic", color: "#64748B", outline: "none" }}
      />
    </BaseNode>
  );
};