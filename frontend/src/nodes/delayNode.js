// delayNode.js
import { useState } from "react";
import { BaseNode } from "../components/BaseNode";
import { NODE_COLORS } from "./nodeColors";

export const DelayNode = ({ id, data }) => {
  const [duration, setDuration] = useState(data?.duration ?? 1000);

  return (
    <BaseNode id={id} title="Delay" accent={NODE_COLORS.delay} inputs={[{ id: "input" }]} outputs={[{ id: "output" }]}>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label>
          Duration (ms):
          <input type="number" min="0" value={duration} onChange={(e) => setDuration(e.target.value)} />
        </label>
      </div>
    </BaseNode>
  );
};