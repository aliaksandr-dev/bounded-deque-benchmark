import type { IBoundedDeque } from './bounded-deque.interfaces';

// BoundedDeque (ring buffer)
export class BoundedDeque<T> implements IBoundedDeque<T> {
  private items: (T | undefined)[];
  private head = 0;
  private tail = 0;
  private count = 0;

  constructor(private readonly capacity: number) {
    this.items = new Array(capacity);
  }

  pushBack(item: T): void {
    if (this.count === this.capacity) {
      this.head = (this.head + 1) % this.capacity;
      this.count--;
    }

    this.items[this.tail] = item;
    this.tail = (this.tail + 1) % this.capacity;
    this.count++;
  }
  
  popBack(): T | null {
    if (this.count === 0) {
      return null;
    }

    this.tail = (this.tail - 1 + this.capacity) % this.capacity;
    const item = this.items[this.tail]!;
    this.items[this.tail] = undefined;
    this.count--;

    return item;
  }
}
