export interface Neighbor {
  to: number;
  weight: number;
}

export class Graph {
  private adjacencyList = new Map<number, Neighbor[]>();
  readonly directed: boolean;

  constructor(directed: boolean) {
    this.directed = directed;
  }

  addVertex(v: number): void {
    if (!this.adjacencyList.has(v)) {
      this.adjacencyList.set(v, []);
    }
  }

  getVertices(): number[] {
    return Array.from(this.adjacencyList.keys());
  }

  hasVertex(v: number): boolean {
    return this.adjacencyList.has(v);
  }

  addEdge(u: number, v: number): void {
    this.addWeightedEdge(u, v, 1);
  }

  addWeightedEdge(u: number, v: number, w: number): void {
    this.addVertex(u);
    this.addVertex(v);

    this.adjacencyList.get(u)!.push({ to: v, weight: w });

    if (!this.directed) {
      this.adjacencyList.get(v)!.push({ to: u, weight: w });
    }
  }

  getNeighbors(v: number): Neighbor[] {
    return this.adjacencyList.get(v) ?? [];
  }

  isDirected(): boolean {
    return this.directed;
  }

  getEdgeCount(): number {
    let total = 0;
    for (const neighbors of this.adjacencyList.values()) {
      total += neighbors.length;
    }
    return this.directed ? total : total / 2;
  }
}
