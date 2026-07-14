// llmNode.js
import { BaseNode } from "../components/BaseNode";
import { NODE_COLORS } from "./nodeColors";

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      accent={NODE_COLORS.llm}
      inputs={[{ id: "system" }, { id: "prompt" }]}
      outputs={[{ id: "response" }]}
    >
      <div>
        <span>This is a LLM.</span>
      </div>
    </BaseNode>
  );
};