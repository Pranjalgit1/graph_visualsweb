import type { StepType } from './StepType';

export interface Step {
  type: StepType;
  node: number;
  fromNode: number;
  toNode: number;
}

export function nodeStep(type: StepType, node: number): Step {
  return { type, node, fromNode: -1, toNode: -1 };
}

export function edgeStep(type: StepType, from: number, to: number): Step {
  return { type, node: -1, fromNode: from, toNode: to };
}

export function stepDescription(step: Step): string {
  const { type, node, fromNode, toNode } = step;
  switch (type) {
    case 'VISIT_NODE':
      return `Visiting node ${node}`;
    case 'PROCESS_NODE':
      return `Finished processing node ${node}`;
    case 'ADD_TO_QUEUE':
      return `Adding node ${node} to queue`;
    case 'REMOVE_FROM_QUEUE':
      return `Removing node ${node} from queue`;
    case 'EXPLORE_EDGE':
      return `Exploring edge ${fromNode} → ${toNode}`;
    case 'EDGE_CONSIDERED':
      return `Considering edge ${fromNode} → ${toNode}`;
    case 'EDGE_SELECTED':
      return `Selected edge ${fromNode} → ${toNode} for MST`;
    case 'EDGE_REJECTED':
      return `Rejected edge ${fromNode} → ${toNode}`;
    case 'RELAX_EDGE':
      return `Relaxed edge ${fromNode} → ${toNode} (distance updated)`;
    case 'NO_UPDATE':
      return `Edge ${fromNode} → ${toNode} — no improvement`;
    case 'NEGATIVE_CYCLE':
      return `⚠ Negative cycle detected at node ${node}`;
    case 'UPDATE_CELL':
      return `Updated distance matrix for node ${node}`;
    case 'TSP_TOUR_EDGE':
      return `Tour edge: ${fromNode} → ${toNode}`;
    case 'TOPO_PUSH_STACK':
      return `Pushed node ${node} to topological order`;
    case 'REACH_DESTINATION':
      return `🏁 Destination node ${node} reached!`;
    default:
      return type;
  }
}
