export interface IBoundedDeque<T> {
  pushBack(item: T): void;
  popBack(): T | null;
}
