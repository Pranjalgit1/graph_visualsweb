import type { Graph } from '../graph/Graph';
import { edgeStep, type Step } from '../step/Step';
import { DisjointSet } from './DisjointSet';

interface Edge {
  u: number;
  v: number;
  w: number;
}

export function runKruskal(graph: Graph): Step[] {
  const steps: Step[] = [];

  const edges: Edge[] = [];
  for (const u of graph.getVertices()) {
    for (const neighbor of graph.getNeighbors(u)) {
      const v = neighbor.to;
      if (u < v) {
        edges.push({ u, v, w: neighbor.weight });
      }
    }
  }

  edges.sort((a, b) => a.w - b.w);

  const vertices = graph.getVertices();
  const maxVertex = vertices.reduce((max, v) => Math.max(max, v), 0);
  const ds = new DisjointSet(maxVertex + 1);

  let selectedCount = 0;
  const totalVertices = vertices.length;

  for (const edge of edges) {
    const { u, v } = edge;

    steps.push(edgeStep('EDGE_CONSIDERED', u, v));

    if (ds.union(u, v)) {
      steps.push(edgeStep('EDGE_SELECTED', u, v));
      selectedCount++;

      if (selectedCount === totalVertices - 1) {
        break;
      }
    } else {
      steps.push(edgeStep('EDGE_REJECTED', u, v));
    }
  }

  return steps;
}
