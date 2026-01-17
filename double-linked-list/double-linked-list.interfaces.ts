export interface IDoublyLinkedList<T> {
  size(): number;

  addLast(item: T): void;

  removeFirst(): T | null;
  removeLast(): T | null;
}
