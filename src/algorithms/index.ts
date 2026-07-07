import type { Graph } from '../graph/Graph';
import type { Step } from '../step/Step';
import { runBFS } from './BFS';
import { runDFS } from './DFS';
import { runDijkstra } from './Dijkstra';
import { runBellmanFord } from './BellmanFord';
import { runFloydWarshall } from './FloydWarshall';
import { runKruskal } from './Kruskal';
import { runPrims } from './Prims';
import { runTopologicalSort } from './TopologicalSort';
import { runTSP } from './TSP';

export const ALGORITHM_IDS = [
  'BFS',
  'DFS',
  'Dijkstra',
  "Kruskal",
  "Prim's",
  'Bellman-Ford',
  'Floyd-Warshall',
  'Topo Sort',
  'TSP',
] as const;

export type AlgorithmId = (typeof ALGORITHM_IDS)[number];

/** Mirrors MainApp.runSelectedAlgorithm's switch dispatch. */
export function runAlgorithm(
  algorithm: AlgorithmId,
  graph: Graph,
  sourceNode: number,
  destinationNode: number,
): Step[] {
  switch (algorithm) {
    case 'BFS':
      return runBFS(graph, sourceNode, destinationNode);
    case 'DFS':
      return runDFS(graph, sourceNode, destinationNode);
    case 'Dijkstra':
      return runDijkstra(graph, sourceNode, destinationNode);
    case 'Kruskal':
      return runKruskal(graph);
    case "Prim's":
      return runPrims(graph, sourceNode);
    case 'Bellman-Ford':
      return runBellmanFord(graph, sourceNode);
    case 'Floyd-Warshall':
      return runFloydWarshall(graph);
    case 'Topo Sort':
      return runTopologicalSort(graph);
    case 'TSP':
      return runTSP(graph, sourceNode);
  }
}

export const MST_ALGORITHMS: ReadonlySet<AlgorithmId> = new Set(['Kruskal', "Prim's"]);
export const TRAVERSAL_ALGORITHMS: ReadonlySet<AlgorithmId> = new Set([
  'BFS',
  'DFS',
  'Dijkstra',
  'Bellman-Ford',
  'Topo Sort',
  'TSP',
]);
