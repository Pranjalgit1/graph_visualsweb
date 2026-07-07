import type { Graph } from '../graph/Graph';
import { nodeStep, edgeStep, type Step } from '../step/Step';

const INF = 99999;

export function runFloydWarshall(graph: Graph): Step[] {
  const steps: Step[] = [];

  const vertices = graph.getVertices();
  const V = vertices.length;

  const idToIndex = new Map<number, number>();
  vertices.forEach((v, i) => idToIndex.set(v, i));

  const dist: number[][] = Array.from({ length: V }, (_, i) =>
    Array.from({ length: V }, (_, j) => (i === j ? 0 : INF)),
  );

  for (const u of vertices) {
    const ui = idToIndex.get(u)!;
    for (const neighbor of graph.getNeighbors(u)) {
      const vi = idToIndex.get(neighbor.to)!;
      dist[ui][vi] = neighbor.weight;
    }
  }

  for (let k = 0; k < V; k++) {
    const kVertex = vertices[k];
    steps.push(nodeStep('VISIT_NODE', kVertex));

    for (let i = 0; i < V; i++) {
      for (let j = 0; j < V; j++) {
        if (i === j || i === k || j === k) continue;

        const iVertex = vertices[i];
        const jVertex = vertices[j];

        steps.push(edgeStep('EXPLORE_EDGE', iVertex, jVertex));

        if (dist[i][k] !== INF && dist[k][j] !== INF && dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j];
          steps.push(edgeStep('RELAX_EDGE', iVertex, jVertex));
        } else {
          steps.push(edgeStep('NO_UPDATE', iVertex, jVertex));
        }
      }
    }

    steps.push(nodeStep('PROCESS_NODE', kVertex));
  }

  return steps;
}
