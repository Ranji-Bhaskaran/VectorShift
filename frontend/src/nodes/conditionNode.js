// conditionNode.js
import { useState } from "react";
import { BaseNode } from "../components/BaseNode";
import { NODE_COLORS } from "./nodeColors";

export const ConditionNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || "");

  return (
    <BaseNode
      id={id}
      title="Condition"
      accent={NODE_COLORS.condition}
      inputs={[{ id: "input" }]}
      outputs={[{ id: "true" }, { id: "false" }]}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label>
          Condition:
          <input type="text" placeholder="e.g. value > 10" value={condition} onChange={(e) => setCondition(e.target.value)} />
        </label>
      </div>
    </BaseNode>
  );
};