import type { Step } from '../step/Step';
import {
  COLOR_VISIT,
  COLOR_PROCESS,
  COLOR_IN_QUEUE,
  COLOR_EXPLORE_EDGE,
  COLOR_EDGE_SELECT,
  COLOR_EDGE_REJECT,
  COLOR_EDGE_CONSIDER,
  COLOR_RELAX_EDGE,
  COLOR_NO_UPDATE_EDGE,
  COLOR_NEGATIVE_CYCLE,
  COLOR_UPDATE_CELL,
  COLOR_TSP_TOUR_EDGE,
  COLOR_TOPO_PUSH,
  COLOR_REACH_FILL,
  COLOR_REACH_STROKE,
} from '../data/colors';

export interface NodeVisual {
  fill: string;
  stroke?: string;
  strokeWidth?: number;
}

export interface EdgeVisual {
  stroke: string;
  strokeWidth: number;
}

export interface VisualState {
  nodes: Map<number, NodeVisual>;
  edges: Map<string, EdgeVisual>;
}

export function edgeKey(u: number, v: number): string {
  return `${u}-${v}`;
}

/** Mirrors StepAnimator.processStep, replayed cumulatively over steps[0..index]. */
export function computeVisualState(steps: Step[], index: number): VisualState {
  const nodes = new Map<number, NodeVisual>();
  const edges = new Map<string, EdgeVisual>();

  for (let i = 0; i <= index && i < steps.length; i++) {
    const step = steps[i];
    switch (step.type) {
      case 'VISIT_NODE':
        nodes.set(step.node, { fill: COLOR_VISIT });
        break;
      case 'PROCESS_NODE':
        nodes.set(step.node, { fill: COLOR_PROCESS });
        break;
      case 'ADD_TO_QUEUE':
        nodes.set(step.node, { fill: COLOR_IN_QUEUE });
        break;
      case 'REMOVE_FROM_QUEUE':
        nodes.set(step.node, { fill: COLOR_VISIT });
        break;
      case 'EXPLORE_EDGE':
        edges.set(edgeKey(step.fromNode, step.toNode), { stroke: COLOR_EXPLORE_EDGE, strokeWidth: 3.5 });
        break;
      case 'EDGE_CONSIDERED':
        edges.set(edgeKey(step.fromNode, step.toNode), { stroke: COLOR_EDGE_CONSIDER, strokeWidth: 4 });
        break;
      case 'EDGE_SELECTED':
        edges.set(edgeKey(step.fromNode, step.toNode), { stroke: COLOR_EDGE_SELECT, strokeWidth: 4 });
        break;
      case 'EDGE_REJECTED':
        edges.set(edgeKey(step.fromNode, step.toNode), { stroke: COLOR_EDGE_REJECT, strokeWidth: 3 });
        break;
      case 'RELAX_EDGE':
        edges.set(edgeKey(step.fromNode, step.toNode), { stroke: COLOR_RELAX_EDGE, strokeWidth: 4 });
        break;
      case 'NO_UPDATE':
        edges.set(edgeKey(step.fromNode, step.toNode), { stroke: COLOR_NO_UPDATE_EDGE, strokeWidth: 2 });
        break;
      case 'NEGATIVE_CYCLE':
        nodes.set(step.node, { fill: COLOR_NEGATIVE_CYCLE });
        break;
      case 'UPDATE_CELL':
        nodes.set(step.node, { fill: COLOR_UPDATE_CELL });
        break;
      case 'TSP_TOUR_EDGE':
        edges.set(edgeKey(step.fromNode, step.toNode), { stroke: COLOR_TSP_TOUR_EDGE, strokeWidth: 4.5 });
        break;
      case 'TOPO_PUSH_STACK':
        nodes.set(step.node, { fill: COLOR_TOPO_PUSH });
        break;
      case 'REACH_DESTINATION':
        nodes.set(step.node, { fill: COLOR_REACH_FILL, stroke: COLOR_REACH_STROKE, strokeWidth: 5 });
        break;
    }
  }

  return { nodes, edges };
}

/** Looks up an edge's visual by either endpoint order, mirroring GraphRenderer.getEdgeLine. */
export function lookupEdgeVisual(edges: Map<string, EdgeVisual>, u: number, v: number): EdgeVisual | undefined {
  return edges.get(edgeKey(u, v)) ?? edges.get(edgeKey(v, u));
}
