import type { IDoublyLinkedList } from './double-linked-list.interfaces';

class Node<T> {
  constructor(public value: T, public prev: Node<T> | null = null, public next: Node<T> | null = null) { }
}

export class DoublyLinkedList<T> implements IDoublyLinkedList<T> {
  private head: Node<T> | null = null;
  private tail: Node<T> | null = null;
  private count = 0;

  size(): number {
    return this.count;
  }

  addLast(value: T): void {
    const node = new Node(value);

    if (!this.tail) {
      this.head = this.tail = node;
    } else {
      node.prev = this.tail;
      this.tail.next = node;
      this.tail = node;
    }

    this.count++;
  }

  removeFirst(): T | null {
    if (!this.head) {
      return null;
    }

    const value = this.head.value;

    if (this.head === this.tail) {
      this.head = this.tail = null;
    } else {
      this.head = this.head.next!;
      this.head.prev = null;
    }

    this.count--;
    return value;
  }

  removeLast(): T | null {
    if (!this.tail) {
      return null;
    }

    const value = this.tail.value;

    if (this.head === this.tail) {
      this.head = this.tail = null;
    } else {
      this.tail = this.tail.prev!;
      this.tail.next = null;
    }

    this.count--;
    return value;
  }
}
