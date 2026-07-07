import type { Graph } from '../graph/Graph';
import { nodeStep, edgeStep, type Step } from '../step/Step';
import { MinPQ } from './MinPQ';

const INF = 99999;

interface Entry {
  node: number;
  dist: number;
}

/** Run Dijkstra from start. Pass dest = -1 to settle all reachable nodes. */
export function runDijkstra(graph: Graph, start: number, dest = -1): Step[] {
  const steps: Step[] = [];

  const dist = new Map<number, number>();
  const finalized = new Set<number>();
  const pq = new MinPQ<Entry>((e) => e.dist);

  for (const v of graph.getVertices()) {
    dist.set(v, INF);
  }

  dist.set(start, 0);
  pq.push({ node: start, dist: 0 });
  steps.push(nodeStep('ADD_TO_QUEUE', start));

  while (!pq.isEmpty) {
    const curr = pq.pop()!;
    const u = curr.node;
    const distU = curr.dist;

    steps.push(nodeStep('REMOVE_FROM_QUEUE', u));

    if (finalized.has(u)) {
      continue;
    }

    steps.push(nodeStep('VISIT_NODE', u));
    finalized.add(u);

    if (dest !== -1 && u === dest) {
      steps.push(nodeStep('REACH_DESTINATION', u));
      return steps;
    }

    for (const neighbor of graph.getNeighbors(u)) {
      const v = neighbor.to;
      const wt = neighbor.weight;

      steps.push(edgeStep('EXPLORE_EDGE', u, v));

      if (!finalized.has(v)) {
        const newDist = distU + wt;
        if (newDist < dist.get(v)!) {
          dist.set(v, newDist);
          pq.push({ node: v, dist: newDist });
          steps.push(nodeStep('ADD_TO_QUEUE', v));
        }
      }
    }

    steps.push(nodeStep('PROCESS_NODE', u));
  }

  return steps;
}
