# VectorShift Frontend Technical Assessment

A visual pipeline builder: drag nodes onto a canvas, wire them together, and
submit the pipeline to a backend that reports its shape (node/edge counts,
and whether it forms a valid DAG).

## Stack

- **Frontend**: React, [React Flow](https://reactflow.dev/) for the
  drag-and-drop canvas, Zustand for state.
- **Backend**: FastAPI (Python), single endpoint for pipeline analysis.

## Running locally

**Backend**
```bash
cd backend
pip install fastapi uvicorn
uvicorn main:app --reload
```
Runs on `http://localhost:8000`.

**Frontend**
```bash
cd frontend
npm install
npm start
```
Runs on `http://localhost:3000` and expects the backend above to be running
for the Submit button to work.

## Part 1 — Node abstraction

All nodes are built on a single `BaseNode` component
(`frontend/src/components/BaseNode.js`), which owns the card, title, and
handle rendering. A node describes only what makes it different:

```jsx
<BaseNode
  id={id}
  title="Input"
  inputs={[]}
  outputs={[{ id: 'value' }]}
>
  {/* node-specific fields */}
</BaseNode>
```

`inputs`/`outputs` are arrays of handle configs; `BaseNode` evenly spaces
however many are passed on the left/right edges, so a node can declare zero,
one, or several handles without any manual positioning math.

**Node types included:**

| Node | Inputs | Outputs | Notes |
|---|---|---|---|
| Input | 0 | 1 | |
| Output | 1 | 0 | |
| LLM | 2 (system, prompt) | 1 (response) | |
| Text | 0 (static) / dynamic | 1 | See Part 3 |
| Condition | 1 | 2 (true/false) | Demonstrates fan-out |
| Math | 2 (a, b) | 1 | Demonstrates fan-in |
| Delay | 1 | 1 | Numeric field |
| API | 1 | 1 | Text + dropdown field |
| Note | 0 | 0 | Demonstrates a node with no wiring at all |

## Part 2 — Styling

*(fill in once you've done the styling pass — a sentence or two on the
direction you chose)*

## Part 3 — Text node behavior

The Text node has two behaviors beyond a plain text field:

- **Auto-resize**: the textarea grows to fit its content as you type.
- **Variable detection**: any `{{ variableName }}` token in the text becomes
  a new input handle on the left edge, named after the variable, in the
  order it first appears.

## Part 4 — Backend integration

`POST /pipelines/parse` accepts the current pipeline (`nodes`, `edges`) and
returns:
```json
{ "num_nodes": 0, "num_edges": 0, "is_dag": true }
```
The DAG check is a depth-first search with three-color marking (white/gray/
black) to detect cycles. The frontend's Submit button gathers the current
pipeline from the Zustand store and displays the result in an alert.

## Notes

- CORS is enabled on the backend for local development
  (`localhost:3000` → `localhost:8000`).
- `node_modules`, `.git`, and Python virtual environments are excluded from
  the submission zip.