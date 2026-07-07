/**
 * Minimal binary-heap priority queue. Graphs in this visualizer are small
 * (tens of nodes), so a straightforward heap is plenty fast.
 */
export class MinPQ<T> {
  private heap: T[] = [];
  private readonly priority: (item: T) => number;

  constructor(priority: (item: T) => number) {
    this.priority = priority;
  }

  get size(): number {
    return this.heap.length;
  }

  push(item: T): void {
    this.heap.push(item);
    let i = this.heap.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.priority(this.heap[parent]) <= this.priority(this.heap[i])) break;
      [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];
      i = parent;
    }
  }

  pop(): T | undefined {
    if (this.heap.length === 0) return undefined;
    const top = this.heap[0];
    const last = this.heap.pop()!;
    if (this.heap.length > 0) {
      this.heap[0] = last;
      let i = 0;
      for (;;) {
        const left = 2 * i + 1;
        const right = 2 * i + 2;
        let smallest = i;
        if (left < this.heap.length && this.priority(this.heap[left]) < this.priority(this.heap[smallest])) {
          smallest = left;
        }
        if (right < this.heap.length && this.priority(this.heap[right]) < this.priority(this.heap[smallest])) {
          smallest = right;
        }
        if (smallest === i) break;
        [this.heap[smallest], this.heap[i]] = [this.heap[i], this.heap[smallest]];
        i = smallest;
      }
    }
    return top;
  }

  get isEmpty(): boolean {
    return this.heap.length === 0;
  }
}
