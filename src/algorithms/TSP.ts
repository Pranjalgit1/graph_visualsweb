import type { Graph } from '../graph/Graph';
import { nodeStep, edgeStep, type Step } from '../step/Step';

const INF = 99999;

/** Nearest-neighbor heuristic — not an exact TSP solver. */
export function runTSP(graph: Graph, start: number): Step[] {
  const steps: Step[] = [];

  const visited = new Set<number>();
  const tour: number[] = [];

  let current = start;
  visited.add(current);
  tour.push(current);
  steps.push(nodeStep('VISIT_NODE', current));

  const totalVertices = graph.getVertices().length;

  while (visited.size < totalVertices) {
    let nearest = -1;
    let minWeight = INF;

    for (const neighbor of graph.getNeighbors(current)) {
      const next = neighbor.to;
      const weight = neighbor.weight;

      steps.push(edgeStep('EXPLORE_EDGE', current, next));

      if (!visited.has(next) && weight < minWeight) {
        nearest = next;
        minWeight = weight;
      }
    }

    if (nearest === -1) {
      break;
    }

    steps.push(edgeStep('TSP_TOUR_EDGE', current, nearest));
    steps.push(nodeStep('VISIT_NODE', nearest));
    steps.push(nodeStep('PROCESS_NODE', current));

    visited.add(nearest);
    tour.push(nearest);
    current = nearest;
  }

  if (tour.length > 1) {
    steps.push(edgeStep('TSP_TOUR_EDGE', current, start));
    steps.push(nodeStep('PROCESS_NODE', current));
    steps.push(nodeStep('PROCESS_NODE', start));
  }

  return steps;
}
