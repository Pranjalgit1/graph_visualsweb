import type { Graph } from '../graph/Graph';
import { nodeStep, edgeStep, type Step } from '../step/Step';

const INF = 99999;

interface Edge {
  u: number;
  v: number;
  w: number;
}

export function runBellmanFord(graph: Graph, start: number): Step[] {
  const steps: Step[] = [];

  const dist = new Map<number, number>();
  const vertices = graph.getVertices();
  const V = vertices.length;

  for (const v of vertices) {
    dist.set(v, INF);
  }
  dist.set(start, 0);
  steps.push(nodeStep('VISIT_NODE', start));

  const allEdges: Edge[] = [];
  for (const u of vertices) {
    for (const neighbor of graph.getNeighbors(u)) {
      allEdges.push({ u, v: neighbor.to, w: neighbor.weight });
    }
  }

  for (let pass = 0; pass < V - 1; pass++) {
    for (const edge of allEdges) {
      const { u, v, w } = edge;

      steps.push(edgeStep('EXPLORE_EDGE', u, v));

      const du = dist.get(u)!;
      if (du !== INF && du + w < dist.get(v)!) {
        dist.set(v, du + w);
        steps.push(edgeStep('RELAX_EDGE', u, v));
        steps.push(nodeStep('VISIT_NODE', v));
      } else {
        steps.push(edgeStep('NO_UPDATE', u, v));
      }
    }

    steps.push(nodeStep('PROCESS_NODE', pass < V ? vertices[pass] : start));
  }

  let hasNegativeCycle = false;
  for (const edge of allEdges) {
    const { u, v, w } = edge;
    const du = dist.get(u)!;
    if (du !== INF && du + w < dist.get(v)!) {
      steps.push(nodeStep('NEGATIVE_CYCLE', v));
      hasNegativeCycle = true;
    }
  }

  if (!hasNegativeCycle) {
    for (const v of vertices) {
      steps.push(nodeStep('PROCESS_NODE', v));
    }
  }

  return steps;
}
