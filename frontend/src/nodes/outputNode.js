// outputNode.js
import { useState } from "react";
import { BaseNode } from "../components/BaseNode";
import { NODE_COLORS } from "./nodeColors";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_")
  );
  const [outputType, setOutputType] = useState(data?.outputType || "Text");

  return (
    <BaseNode id={id} title="Output" accent={NODE_COLORS.output} inputs={[{ id: "value" }]} outputs={[]}>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label>
          Name:
          <input type="text" value={currName} onChange={(e) => setCurrName(e.target.value)} />
        </label>
        <label>
          Type:
          <select value={outputType} onChange={(e) => setOutputType(e.target.value)}>
            <option value="Text">Text</option>
            <option value="File">Image</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};