import type { Graph } from './Graph';

export interface VisualNode {
  id: number;
  x: number;
  y: number;
}

export interface VisualEdge {
  u: number;
  v: number;
  weight: number;
}

export interface GraphVisualData {
  nodeMap: Map<number, VisualNode>;
  edges: VisualEdge[];
}

/**
 * Ports GraphVisualData.buildFromGraph: single ring for <=12 nodes,
 * two-ring layout for 13-20, three-ring layout beyond that.
 */
export function buildFromGraph(
  graph: Graph,
  centerX: number,
  centerY: number,
  radius: number,
): GraphVisualData {
  const nodeMap = new Map<number, VisualNode>();
  const edges: VisualEdge[] = [];

  const vertices = graph.getVertices();
  const n = vertices.length;

  const addNode = (id: number, x: number, y: number) => {
    nodeMap.set(id, { id, x, y });
  };

  if (n <= 12) {
    for (let i = 0; i < n; i++) {
      const angle = (2 * Math.PI * i) / n - Math.PI / 2;
      addNode(vertices[i], centerX + radius * Math.cos(angle), centerY + radius * Math.sin(angle));
    }
  } else if (n <= 20) {
    const innerCount = Math.max(2, Math.floor(n / 3));
    const outerCount = n - innerCount;

    const innerR = radius * 0.38;
    const outerR = radius * 0.92;

    let idx = 0;

    for (let i = 0; i < innerCount && idx < n; i++, idx++) {
      const angle = (2 * Math.PI * i) / innerCount - Math.PI / 2;
      addNode(vertices[idx], centerX + innerR * Math.cos(angle), centerY + innerR * Math.sin(angle));
    }

    const outerOffset = Math.PI / outerCount;
    for (let i = 0; i < outerCount && idx < n; i++, idx++) {
      const angle = (2 * Math.PI * i) / outerCount - Math.PI / 2 + outerOffset;
      addNode(vertices[idx], centerX + outerR * Math.cos(angle), centerY + outerR * Math.sin(angle));
    }
  } else {
    const innerCount = Math.max(1, Math.floor(n / 6));
    const middleCount = Math.max(1, Math.floor(n / 3));
    const outerCount = n - innerCount - middleCount;

    const innerR = radius * 0.3;
    const middleR = radius * 0.62;
    const outerR = radius * 0.95;

    let idx = 0;

    for (let i = 0; i < innerCount && idx < n; i++, idx++) {
      const angle = (2 * Math.PI * i) / innerCount - Math.PI / 2;
      addNode(vertices[idx], centerX + innerR * Math.cos(angle), centerY + innerR * Math.sin(angle));
    }

    for (let i = 0; i < middleCount && idx < n; i++, idx++) {
      const angle = (2 * Math.PI * i) / middleCount - Math.PI / 2;
      addNode(vertices[idx], centerX + middleR * Math.cos(angle), centerY + middleR * Math.sin(angle));
    }

    for (let i = 0; i < outerCount && idx < n; i++, idx++) {
      const angle = (2 * Math.PI * i) / outerCount - Math.PI / 2;
      addNode(vertices[idx], centerX + outerR * Math.cos(angle), centerY + outerR * Math.sin(angle));
    }
  }

  for (const v of vertices) {
    for (const neighbor of graph.getNeighbors(v)) {
      const dest = neighbor.to;
      const weight = neighbor.weight;

      if (graph.isDirected()) {
        edges.push({ u: v, v: dest, weight });
      } else if (v < dest) {
        edges.push({ u: v, v: dest, weight });
      }
    }
  }

  return { nodeMap, edges };
}
