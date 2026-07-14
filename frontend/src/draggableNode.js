// draggableNode.js
import { NODE_COLORS } from './nodes/nodeColors';

export const DraggableNode = ({ type, label, colorKey }) => {
  const accent = NODE_COLORS[colorKey] || '#3B82F6';

  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      style={{
        cursor: 'grab',
        minWidth: '80px',
        height: '52px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '8px',
        backgroundColor: '#1C2536',
        borderBottom: `3px solid ${accent}`,
        padding: '0 12px',
      }}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      draggable
    >
      <span style={{ color: '#E2E8F0', fontSize: '12.5px', fontWeight: 500 }}>{label}</span>
    </div>
  );
};