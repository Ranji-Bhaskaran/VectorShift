// submit.js
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

const BACKEND_URL = 'http://localhost:8000/pipelines/parse';

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);

  const handleSubmit = async () => {
    const payload = new FormData();
    payload.append('pipeline', JSON.stringify({ nodes, edges }));

    try {
      const response = await fetch(BACKEND_URL, {
        method: 'POST',
        body: payload,
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      const result = await response.json();
      alert(
        `Pipeline analysis\n\n` +
        `Nodes: ${result.num_nodes}\n` +
        `Edges: ${result.num_edges}\n` +
        `Forms a DAG: ${result.is_dag ? 'Yes' : 'No'}`
      );
    } catch (error) {
      alert(`Could not reach the backend at ${BACKEND_URL}.\n${error.message}`);
    }
  };

  return (
    <div className="submit-bar">
      <button className="submit-btn" type="button" onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
};