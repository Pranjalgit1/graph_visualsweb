import type { AlgorithmId } from '../algorithms';
import type { StepType } from '../step/StepType';

export interface AlgorithmInfo {
  name: string;
  timeComplexity: string;
  spaceComplexity: string;
  pseudocode: string[];
  stepToLine: Partial<Record<StepType, number>>;
}

export const ALGORITHM_INFO: Record<AlgorithmId, AlgorithmInfo> = {
  BFS: {
    name: 'BFS',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    pseudocode: [
      'BFS(G, source):',
      '  queue ← {source}',
      '  visited[source] ← true',
      '  while queue not empty:',
      '    u ← dequeue()',
      '    for each neighbor v of u:',
      '      if not visited[v]:',
      '        visited[v] ← true',
      '        enqueue(v)',
    ],
    stepToLine: {
      VISIT_NODE: 4,
      EXPLORE_EDGE: 5,
      ADD_TO_QUEUE: 8,
      PROCESS_NODE: 4,
      REMOVE_FROM_QUEUE: 4,
    },
  },
  DFS: {
    name: 'DFS',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    pseudocode: [
      'DFS(G, source):',
      '  stack ← {source}',
      '  while stack not empty:',
      '    u ← pop()',
      '    if not visited[u]:',
      '      visited[u] ← true',
      '      for each neighbor v of u:',
      '        push(v)',
    ],
    stepToLine: {
      VISIT_NODE: 5,
      EXPLORE_EDGE: 6,
      ADD_TO_QUEUE: 7,
      PROCESS_NODE: 5,
    },
  },
  Dijkstra: {
    name: 'Dijkstra',
    timeComplexity: 'O((V+E) log V)',
    spaceComplexity: 'O(V)',
    pseudocode: [
      'Dijkstra(G, source):',
      '  dist[source] ← 0',
      '  PQ ← {(0, source)}',
      '  while PQ not empty:',
      '    (d, u) ← extractMin()',
      '    for each edge (u,v,w):',
      '      if d + w < dist[v]:',
      '        dist[v] ← d + w',
      '        insert(PQ, (dist[v], v))',
    ],
    stepToLine: {
      VISIT_NODE: 4,
      REMOVE_FROM_QUEUE: 4,
      EXPLORE_EDGE: 5,
      RELAX_EDGE: 7,
      NO_UPDATE: 6,
      ADD_TO_QUEUE: 8,
      PROCESS_NODE: 4,
    },
  },
  Kruskal: {
    name: 'Kruskal',
    timeComplexity: 'O(E log E)',
    spaceComplexity: 'O(V)',
    pseudocode: [
      'Kruskal(G):',
      '  sort edges by weight',
      '  MST ← {}',
      '  for each edge (u,v,w):',
      '    if find(u) ≠ find(v):',
      '      MST ← MST ∪ {(u,v)}',
      '      union(u, v)',
      '    else: reject edge',
    ],
    stepToLine: {
      EDGE_CONSIDERED: 3,
      EDGE_SELECTED: 5,
      EDGE_REJECTED: 7,
    },
  },
  "Prim's": {
    name: "Prim's",
    timeComplexity: 'O((V+E) log V)',
    spaceComplexity: 'O(V)',
    pseudocode: [
      "Prim's(G, source):",
      '  key[source] ← 0',
      '  PQ ← {(0, source)}',
      '  while PQ not empty:',
      '    u ← extractMin()',
      '    inMST[u] ← true',
      '    for each edge (u,v,w):',
      '      if !inMST[v] && w < key[v]:',
      '        key[v] ← w, add to PQ',
    ],
    stepToLine: {
      VISIT_NODE: 4,
      EDGE_CONSIDERED: 6,
      EDGE_SELECTED: 8,
      EDGE_REJECTED: 7,
      PROCESS_NODE: 5,
    },
  },
  'Bellman-Ford': {
    name: 'Bellman-Ford',
    timeComplexity: 'O(V × E)',
    spaceComplexity: 'O(V)',
    pseudocode: [
      'BellmanFord(G, source):',
      '  dist[source] ← 0',
      '  repeat V-1 times:',
      '    for each edge (u,v,w):',
      '      if dist[u] + w < dist[v]:',
      '        dist[v] ← dist[u] + w',
      '  for each edge (u,v,w):',
      '    if dist[u]+w < dist[v]:',
      '      → negative cycle!',
    ],
    stepToLine: {
      VISIT_NODE: 3,
      EXPLORE_EDGE: 3,
      RELAX_EDGE: 5,
      NO_UPDATE: 4,
      NEGATIVE_CYCLE: 8,
      PROCESS_NODE: 3,
    },
  },
  'Floyd-Warshall': {
    name: 'Floyd-Warshall',
    timeComplexity: 'O(V³)',
    spaceComplexity: 'O(V²)',
    pseudocode: [
      'FloydWarshall(G):',
      '  dist[][] ← adjacency matrix',
      '  for k = 0 to V-1:',
      '    for i = 0 to V-1:',
      '      for j = 0 to V-1:',
      '        if dist[i][k]+dist[k][j]',
      '           < dist[i][j]:',
      '          dist[i][j] ← ',
      '            dist[i][k]+dist[k][j]',
    ],
    stepToLine: {
      VISIT_NODE: 2,
      UPDATE_CELL: 7,
      NO_UPDATE: 5,
      PROCESS_NODE: 2,
    },
  },
  'Topo Sort': {
    name: 'Topological Sort',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    pseudocode: [
      'TopologicalSort(G):',
      '  for each vertex v:',
      '    if not visited[v]:',
      '      dfs(v)',
      '  dfs(u):',
      '    visited[u] ← true',
      '    for each neighbor v of u:',
      '      if not visited[v]: dfs(v)',
      '    push u to stack',
    ],
    stepToLine: {
      VISIT_NODE: 5,
      EXPLORE_EDGE: 6,
      PROCESS_NODE: 5,
      TOPO_PUSH_STACK: 8,
    },
  },
  TSP: {
    name: 'TSP (Nearest Neighbor)',
    timeComplexity: 'O(V²)',
    spaceComplexity: 'O(V)',
    pseudocode: [
      'TSP-NearestNeighbor(G, src):',
      '  current ← src',
      '  visited[src] ← true',
      '  while unvisited nodes:',
      '    next ← nearest unvisited',
      '    tour ← tour + (cur,next)',
      '    current ← next',
      '  tour ← tour + (cur, src)',
    ],
    stepToLine: {
      VISIT_NODE: 4,
      EXPLORE_EDGE: 4,
      TSP_TOUR_EDGE: 5,
      PROCESS_NODE: 6,
    },
  },
};

export function getHighlightLine(algorithm: AlgorithmId, type: StepType): number {
  return ALGORITHM_INFO[algorithm].stepToLine[type] ?? -1;
}
