// noteNode.js
import { useState } from "react";
import { BaseNode } from "../components/BaseNode";

export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(data?.note || "Leave a note...");

  return (
    <BaseNode id={id} title="Note" inputs={[]} outputs={[]}>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={3}
        style={{ width: "100%", resize: "none" }}
      />
    </BaseNode>
  );
};