import type { Graph } from '../graph/Graph';
import { nodeStep, edgeStep, type Step } from '../step/Step';
import { MinPQ } from './MinPQ';

interface Entry {
  weight: number;
  u: number;
  v: number;
}

export function runPrims(graph: Graph, start: number): Step[] {
  const steps: Step[] = [];

  const inMST = new Set<number>();
  const pq = new MinPQ<Entry>((e) => e.weight);

  inMST.add(start);
  steps.push(nodeStep('VISIT_NODE', start));

  for (const neighbor of graph.getNeighbors(start)) {
    pq.push({ weight: neighbor.weight, u: start, v: neighbor.to });
    steps.push(nodeStep('ADD_TO_QUEUE', neighbor.to));
  }

  while (!pq.isEmpty) {
    const curr = pq.pop()!;
    const { u, v } = curr;

    steps.push(edgeStep('EDGE_CONSIDERED', u, v));

    if (inMST.has(v)) {
      steps.push(edgeStep('EDGE_REJECTED', u, v));
      continue;
    }

    inMST.add(v);
    steps.push(edgeStep('EDGE_SELECTED', u, v));
    steps.push(nodeStep('VISIT_NODE', v));

    for (const neighbor of graph.getNeighbors(v)) {
      if (!inMST.has(neighbor.to)) {
        pq.push({ weight: neighbor.weight, u: v, v: neighbor.to });
        steps.push(nodeStep('ADD_TO_QUEUE', neighbor.to));
      }
    }

    if (inMST.size === graph.getVertices().length) {
      break;
    }
  }

  return steps;
}
