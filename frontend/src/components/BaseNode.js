import { Handle, Position } from "reactflow";

export const BaseNode = ({
  id,
  title,
  children,
  inputs = [],
  outputs = [],
  width = 220,
}) => {
  return (
    <div
      style={{
        width,
        minHeight: 100,
        border: "1px solid #444",
        borderRadius: 8,
        padding: 10,
        background: "white",
        position: "relative",
      }}
    >
      {/* Left Handles */}
      {inputs.map((handle, index) => (
        <Handle
          key={handle.id}
          type="target"
          position={Position.Left}
          id={`${id}-${handle.id}`}
          style={{
            top: `${((index + 1) * 100) / (inputs.length + 1)}%`,
          }}
        />
      ))}

      {/* Right Handles */}
      {outputs.map((handle, index) => (
        <Handle
          key={handle.id}
          type="source"
          position={Position.Right}
          id={`${id}-${handle.id}`}
          style={{
            top: `${((index + 1) * 100) / (outputs.length + 1)}%`,
          }}
        />
      ))}

      <h4
        style={{
          margin: 0,
          marginBottom: 10,
        }}
      >
        {title}
      </h4>

      {children}
    </div>
  );
};