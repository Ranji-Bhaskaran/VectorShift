from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware
import json

app = FastAPI()

# Allow the React dev server (localhost:3000) to call this API.
# Without this, the browser blocks the request before it even reaches here.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get('/')
def read_root():
    return {'Ping': 'Pong'}


def is_dag(node_ids, edges):
    """
    Depth-first search with three-color marking:
      white = untouched, gray = currently on the DFS path, black = fully explored.
    Revisiting a gray node means we've found a back-edge -> a cycle -> not a DAG.
    """
    adjacency = {node_id: [] for node_id in node_ids}
    for edge in edges:
        source = edge.get('source')
        target = edge.get('target')
        if source in adjacency and target is not None:
            adjacency[source].append(target)

    WHITE, GRAY, BLACK = 0, 1, 2
    color = {node_id: WHITE for node_id in node_ids}

    def visit(node):
        color[node] = GRAY
        for neighbor in adjacency.get(node, []):
            if neighbor not in color:
                # Edge points to a node we weren't told about; ignore defensively.
                continue
            if color[neighbor] == GRAY:
                return False
            if color[neighbor] == WHITE and not visit(neighbor):
                return False
        color[node] = BLACK
        return True

    for node_id in node_ids:
        if color[node_id] == WHITE:
            if not visit(node_id):
                return False
    return True


@app.post('/pipelines/parse')
def parse_pipeline(pipeline: str = Form(...)):
    try:
        data = json.loads(pipeline)
    except json.JSONDecodeError:
        return {'num_nodes': 0, 'num_edges': 0, 'is_dag': False}

    nodes = data.get('nodes', [])
    edges = data.get('edges', [])

    node_ids = [node.get('id') for node in nodes if node.get('id') is not None]

    return {
        'num_nodes': len(node_ids),
        'num_edges': len(edges),
        'is_dag': is_dag(node_ids, edges),
    }