# VectorShift Frontend Technical Assessment

A visual pipeline builder that allows users to drag nodes onto a canvas,
connect them, and submit the resulting pipeline to a backend that analyzes
its structure by reporting the number of nodes, number of edges, and whether
the graph forms a valid Directed Acyclic Graph (DAG).

---

## Stack

- **Frontend:** React, React Flow (drag-and-drop canvas), Zustand (state management)
- **Backend:** FastAPI (Python)

---

## Running Locally

### Backend

```bash
cd backend
pip install fastapi uvicorn
uvicorn main:app --reload

cd proj dir
pip install requirements.txt
uvicorn main:app --reload
```

Runs on:

```
http://localhost:8000
```

### Frontend

```bash
cd frontend
npm install
npm start
```

Runs on:

```
http://localhost:3000
```

The frontend expects the backend to be running for the Submit button to
communicate with the API.

---

# Part 1 — Node Abstraction

All nodes are built on a reusable `BaseNode` component
(`frontend/src/components/BaseNode.js`), which encapsulates the common card
layout, title, styling, and handle rendering.

Each node only defines the properties that make it unique:

```jsx
<BaseNode
  id={id}
  title="Input"
  accent={NODE_COLORS.input}
  inputs={[]}
  outputs={[{ id: "value" }]}
>
  {/* node-specific content */}
</BaseNode>
```

`inputs` and `outputs` are arrays describing the node's handles.
`BaseNode` automatically spaces handles evenly along the left and right
edges using their index relative to the total number of handles.

This removes the need for node-specific positioning logic such as manually
setting `top: 33%` or `top: 66%`, making it straightforward to create new
node types with any number of connections.

### Implemented Node Types

| Node | Inputs | Outputs | Description |
|------|-------:|--------:|-------------|
| Input | 0 | 1 | Pipeline entry point |
| Output | 1 | 0 | Pipeline output |
| LLM | 2 (system, prompt) | 1 (response) | Language model node |
| Text | Dynamic | 1 | Generates input handles from detected variables |
| Condition | 1 | 2 (true, false) | Demonstrates branching |
| Math | 2 (a, b) | 1 | Demonstrates multiple inputs |
| Delay | 1 | 1 | Delay using a numeric parameter |
| API | 1 | 1 | HTTP endpoint configuration |
| Note | 0 | 0 | Annotation-only node |

The five additional nodes (Condition, Math, Delay, API, and Note) were
chosen to demonstrate different combinations of input/output handles rather
than multiple variations of the same structure, showcasing the flexibility
of the abstraction.

---

# Part 2 — Styling

The application was redesigned with a consistent visual theme while
preserving the overall appearance of the starter project.

Each node type is assigned its own accent color
(`frontend/src/nodes/nodeColors.js`), which is used for:

- the node's top border
- the header indicator
- the corresponding toolbar button

This allows users to identify node types visually without relying solely on
their titles.

The remaining interface uses the existing dark navy toolbar (`#1C2536`) from
the starter project together with:

- white node cards
- subtle shadows
- rounded corners
- Inter typography
- muted input fields and labels

This keeps the interface uncluttered while allowing node colors and
connections to remain the primary visual focus.

---

# Part 3 — Dynamic Text Node

The Text node provides functionality beyond a standard text input.

### Automatic resizing

The textarea automatically grows vertically by resetting its height to
`auto` and using its `scrollHeight` on every update.

The node's width also expands according to the longest line of text while
remaining constrained between **220px** and **400px**.

### Variable detection

The node continuously scans its content using the regular expression:

```javascript
/\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g
```

Every valid placeholder matching:

```
{{variableName}}
```

creates a new input handle on the left side of the node.

Duplicate variables are removed using a `Set`, ensuring each variable
produces only one handle while preserving the order of first appearance.

---

# Part 4 — Backend Integration

The backend exposes:

```
POST /pipelines/parse
```

The frontend submits the current pipeline (`nodes` and `edges`) as a JSON
string inside a `multipart/form-data` field named `pipeline`.

Example response:

```json
{
  "num_nodes": 4,
  "num_edges": 2,
  "is_dag": true
}
```

The original starter project exposed this endpoint as a `GET` request.
Since pipeline data must be transmitted in the request body, it was updated
to use `POST`.

CORS middleware was added to allow communication between the React
development server (`localhost:3000`) and the FastAPI backend
(`localhost:8000`).

### DAG Detection

The backend determines whether the pipeline forms a Directed Acyclic Graph
using a depth-first search with three-color marking:

- **White** – unvisited
- **Gray** – currently being explored
- **Black** – fully processed

Encountering a gray node during traversal indicates a back-edge and
therefore a cycle, meaning the graph is **not** a DAG.

### Frontend Integration

The Submit button retrieves the current nodes and edges from the Zustand
store, sends them to the backend, and displays:

- number of nodes
- number of edges
- DAG status

If the backend is unavailable, the request is gracefully handled and a
user-friendly error message is displayed instead of failing silently.

---

# Notes

- CORS is enabled only for local development
  (`localhost:3000` → `localhost:8000`). A production deployment should
  restrict allowed origins appropriately.

- The Input and Output node "Type" dropdown (Text/File/Image) is retained
  from the original starter project. Since the assessment did not require
  implementing behavior for these options, they were intentionally left as
  placeholders.

- `node_modules`, `.git`, and Python virtual environments are excluded from
  the submission archive.