import type { Graph } from '../graph/Graph';
import { nodeStep, edgeStep, type Step } from '../step/Step';

/** Run BFS from start. Pass dest = -1 to explore the full component. */
export function runBFS(graph: Graph, start: number, dest = -1): Step[] {
  const steps: Step[] = [];
  const visited = new Set<number>();
  const queue: number[] = [];

  visited.add(start);
  queue.push(start);
  steps.push(nodeStep('ADD_TO_QUEUE', start));

  while (queue.length > 0) {
    const current = queue.shift()!;
    steps.push(nodeStep('REMOVE_FROM_QUEUE', current));
    steps.push(nodeStep('VISIT_NODE', current));

    if (dest !== -1 && current === dest) {
      steps.push(nodeStep('REACH_DESTINATION', current));
      return steps;
    }

    for (const neighbor of graph.getNeighbors(current)) {
      const next = neighbor.to;
      steps.push(edgeStep('EXPLORE_EDGE', current, next));

      if (!visited.has(next)) {
        visited.add(next);
        queue.push(next);
        steps.push(nodeStep('ADD_TO_QUEUE', next));
      }
    }

    steps.push(nodeStep('PROCESS_NODE', current));
  }

  return steps;
}
