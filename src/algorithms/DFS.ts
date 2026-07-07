import type { Graph } from '../graph/Graph';
import { nodeStep, edgeStep, type Step } from '../step/Step';

/** Run DFS from start. Pass dest = -1 to explore the full component. */
export function runDFS(graph: Graph, start: number, dest = -1): Step[] {
  const steps: Step[] = [];
  const visited = new Set<number>();
  const found = { value: false };
  dfsRecurse(graph, start, dest, visited, steps, found);
  return steps;
}

function dfsRecurse(
  graph: Graph,
  current: number,
  dest: number,
  visited: Set<number>,
  steps: Step[],
  found: { value: boolean },
): void {
  if (found.value) return;

  visited.add(current);
  steps.push(nodeStep('VISIT_NODE', current));

  if (dest !== -1 && current === dest) {
    steps.push(nodeStep('REACH_DESTINATION', current));
    found.value = true;
    return;
  }

  for (const neighbor of graph.getNeighbors(current)) {
    if (found.value) return;
    const next = neighbor.to;
    steps.push(edgeStep('EXPLORE_EDGE', current, next));

    if (!visited.has(next)) {
      dfsRecurse(graph, next, dest, visited, steps, found);
    }
  }

  if (!found.value) {
    steps.push(nodeStep('PROCESS_NODE', current));
  }
}
