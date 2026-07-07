export interface SampleEdge {
  from: number;
  to: number;
  weight: number;
}

export interface SampleGraph {
  label: string;
  nodeCount: number;
  directed: boolean;
  edges: SampleEdge[];
}

const e = (from: number, to: number, weight: number): SampleEdge => ({ from, to, weight });

export const SAMPLE_GRAPHS: Record<string, SampleGraph> = {
  simple: {
    label: 'Simple (6 nodes) — General purpose',
    nodeCount: 6,
    directed: false,
    edges: [e(0, 1, 4), e(0, 3, 11), e(1, 2, 8), e(1, 4, 2), e(2, 5, 7), e(3, 4, 9), e(4, 5, 6)],
  },
  tree: {
    label: 'Small Tree (4 nodes) — BFS / DFS',
    nodeCount: 4,
    directed: false,
    edges: [e(0, 1, 3), e(0, 2, 5), e(1, 3, 2)],
  },
  complete: {
    label: "Complete K5 (5 nodes) — Kruskal / Prim's / TSP",
    nodeCount: 5,
    directed: false,
    edges: [
      e(0, 1, 2),
      e(0, 2, 6),
      e(0, 3, 3),
      e(0, 4, 7),
      e(1, 2, 4),
      e(1, 3, 8),
      e(1, 4, 5),
      e(2, 3, 1),
      e(2, 4, 9),
      e(3, 4, 3),
    ],
  },
  negative: {
    label: 'Negative Edges (5 nodes) — Bellman-Ford',
    nodeCount: 5,
    directed: true,
    edges: [e(0, 1, 6), e(0, 3, 7), e(1, 2, 5), e(1, 3, 8), e(1, 4, -4), e(2, 1, -2), e(3, 2, -3)],
  },
  dag: {
    label: 'DAG (6 nodes) — Topological Sort',
    nodeCount: 6,
    directed: true,
    edges: [e(5, 2, 1), e(5, 0, 1), e(4, 0, 1), e(4, 1, 1), e(2, 3, 1), e(3, 1, 1)],
  },
  disconnected: {
    label: 'Disconnected (6 nodes) — Edge cases',
    nodeCount: 6,
    directed: false,
    edges: [e(0, 1, 3), e(1, 2, 4), e(3, 4, 5), e(4, 5, 2)],
  },
  large: {
    label: 'Large Graph (15 nodes) — Stress test',
    nodeCount: 15,
    directed: false,
    edges: [
      e(0, 1, 4), e(1, 2, 7), e(2, 3, 3), e(3, 4, 6), e(4, 5, 9), e(5, 6, 2), e(6, 7, 8),
      e(7, 8, 5), e(8, 9, 11), e(9, 10, 3), e(10, 11, 7), e(11, 12, 4), e(12, 13, 6), e(13, 14, 5),
      e(0, 4, 12), e(0, 7, 18), e(1, 5, 10), e(2, 8, 14), e(3, 9, 8),
      e(4, 10, 15), e(5, 11, 6), e(6, 12, 9), e(7, 13, 11), e(8, 14, 7),
      e(0, 14, 25), e(1, 10, 16), e(3, 12, 13), e(5, 13, 10),
    ],
  },
};
