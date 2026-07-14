// BaseNode.js
import { Handle, Position } from "reactflow";

export const BaseNode = ({
  id,
  title,
  children,
  inputs = [],
  outputs = [],
  width = 220,
  accent = "#3B82F6",
}) => {
  return (
    <div
      style={{
        width,
        minHeight: 100,
        border: "1px solid #E2E8F0",
        borderTop: `3px solid ${accent}`,
        borderRadius: 10,
        padding: 0,
        background: "white",
        position: "relative",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        boxShadow: "0 1px 2px rgba(15,23,42,0.05), 0 1px 3px rgba(15,23,42,0.08)",
      }}
    >
      {inputs.map((handle, index) => (
        <Handle
          key={handle.id}
          type="target"
          position={Position.Left}
          id={`${id}-${handle.id}`}
          style={{
            top: `${((index + 1) * 100) / (inputs.length + 1)}%`,
            background: accent,
            width: 8,
            height: 8,
            border: "2px solid white",
          }}
        />
      ))}

      {outputs.map((handle, index) => (
        <Handle
          key={handle.id}
          type="source"
          position={Position.Right}
          id={`${id}-${handle.id}`}
          style={{
            top: `${((index + 1) * 100) / (outputs.length + 1)}%`,
            background: accent,
            width: 8,
            height: 8,
            border: "2px solid white",
          }}
        />
      ))}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "8px 10px",
          borderBottom: "1px solid #F1F5F9",
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: accent,
            flexShrink: 0,
          }}
        />
        <h4
          style={{
            margin: 0,
            fontSize: 11.5,
            fontWeight: 600,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            color: "#334155",
          }}
        >
          {title}
        </h4>
      </div>

      <div className="node-body" style={{ padding: 10 }}>{children}</div>
    </div>
  );
};