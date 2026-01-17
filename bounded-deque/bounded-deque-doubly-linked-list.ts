import { DoublyLinkedList } from '../double-linked-list/double-linked-list';
import type { IBoundedDeque } from './bounded-deque.interfaces';

// BoundedDeque (doubly-linked-list based)
export class BoundedDeque<T> implements IBoundedDeque<T> {
  private list = new DoublyLinkedList<T>();

  constructor(private readonly capacity: number) {}

  pushBack(item: T): void {
    if (this.list.size() === this.capacity) {
      this.list.removeFirst();
    }
    this.list.addLast(item);
  }

  popBack(): T | null {
    return this.list.removeLast();
  }
}
