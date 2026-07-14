// apiNode.js
import { useState } from "react";
import { BaseNode } from "../components/BaseNode";

export const APINode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || "");
  const [method, setMethod] = useState(data?.method || "GET");

  return (
    <BaseNode
      id={id}
      title="API"
      inputs={[{ id: "body" }]}
      outputs={[{ id: "response" }]}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label>
          URL:
          <input
            type="text"
            placeholder="https://api.example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </label>
        <label>
          Method:
          <select value={method} onChange={(e) => setMethod(e.target.value)}>
            <option>GET</option>
            <option>POST</option>
            <option>PUT</option>
            <option>DELETE</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};