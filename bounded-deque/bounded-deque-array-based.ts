import type { IBoundedDeque } from './bounded-deque.interfaces';

// BoundedDeque (array based)
export class BoundedDeque<T> implements IBoundedDeque<T> {
  private items: T[] = [];

  constructor(private readonly capacity: number) {}

  pushBack(item: T): void {
    if (this.items.length === this.capacity) {
      this.items.shift();
    }
    this.items.push(item);
  }

  popBack(): T | null {
    return this.items.length > 0 ? this.items.pop()! : null;
  }
}
