// toolbar.js
import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div className="toolbar">
      <span className="toolbar-brand">Pipeline Builder</span>
      <div className="toolbar-nodes">
        <DraggableNode type='customInput' label='Input' colorKey='input' />
        <DraggableNode type='llm' label='LLM' colorKey='llm' />
        <DraggableNode type='customOutput' label='Output' colorKey='output' />
        <DraggableNode type='text' label='Text' colorKey='text' />
        <DraggableNode type='condition' label='Condition' colorKey='condition' />
        <DraggableNode type='delay' label='Delay' colorKey='delay' />
        <DraggableNode type='note' label='Note' colorKey='note' />
        <DraggableNode type='api' label='API' colorKey='api' />
        <DraggableNode type='math' label='Math' colorKey='math' />
      </div>
    </div>
  );
};