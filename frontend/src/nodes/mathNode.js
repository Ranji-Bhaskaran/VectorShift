// mathNode.js
import { useState } from "react";
import { BaseNode } from "../components/BaseNode";
import { NODE_COLORS } from "./nodeColors";

export const MathNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || "Add");

  return (
    <BaseNode id={id} title="Math" accent={NODE_COLORS.math} inputs={[{ id: "a" }, { id: "b" }]} outputs={[{ id: "result" }]}>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label>
          Operation:
          <select value={operation} onChange={(e) => setOperation(e.target.value)}>
            <option>Add</option>
            <option>Subtract</option>
            <option>Multiply</option>
            <option>Divide</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};