import type { Graph } from '../graph/Graph';
import { nodeStep, edgeStep, type Step } from '../step/Step';

export function runTopologicalSort(graph: Graph): Step[] {
  const steps: Step[] = [];
  const visited = new Set<number>();

  for (const v of graph.getVertices()) {
    if (!visited.has(v)) {
      dfs(graph, v, visited, steps);
    }
  }

  return steps;
}

function dfs(graph: Graph, current: number, visited: Set<number>, steps: Step[]): void {
  visited.add(current);
  steps.push(nodeStep('VISIT_NODE', current));

  for (const neighbor of graph.getNeighbors(current)) {
    const next = neighbor.to;
    steps.push(edgeStep('EXPLORE_EDGE', current, next));

    if (!visited.has(next)) {
      dfs(graph, next, visited, steps);
    }
  }

  steps.push(nodeStep('TOPO_PUSH_STACK', current));
  steps.push(nodeStep('PROCESS_NODE', current));
}
