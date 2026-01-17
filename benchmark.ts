import { BoundedDeque } from "./bounded-deque/bounded-deque-array-based";
// import { BoundedDeque } from "./bounded-deque/bounded-deque-doubly-linked-list";
// import { BoundedDeque } from "./bounded-deque/bounded-deque-ring-buffer";

const benchmark = (name: string, fn: () => void): void => {
  const start = process.hrtime.bigint();
  fn();
  const end = process.hrtime.bigint();

  const durationNs = Number(end - start);
  console.log(`${(durationNs / 1e6).toFixed(2)} total ms - ${name}`);
};

const benchmarkPushBackAndPopBack = (
  capacity: number,
  iterations: number
): void => {
  const deque = new BoundedDeque<number>(capacity);

  benchmark(
    `(1 pushBack + 1 popBack) * ${iterations}`,
    () => {
      for (let i = 0; i < iterations; i++) {
        deque.pushBack(i);
        deque.popBack();
      }
    }
  );
};

const benchmarkPushBack = (
  capacity: number,
  iterations: number
): void => {
  const deque = new BoundedDeque<number>(capacity);

  benchmark(
    `(pushBack) * ${iterations}`,
    () => {
      for (let i = 0; i < iterations; i++) {
        deque.pushBack(i);
      }
    }
  );
};

// Warm-up
(() => {
  const capacity = 1_234;
  const iterations = 12_345;

  const deque = new BoundedDeque<number>(capacity);

  benchmark("---#########---", () => {
    for (let i = 0; i < iterations; i++) {
      deque.pushBack(i);
      deque.popBack();
    }
  });
})();

const ITERATIONS = 100_000_000;

// Test scenarios
const capacities = [
  100,
  1_000,
  5_000,
  10_000,
  20_000,
  50_000
];

capacities.forEach((capacity, index) => {
  console.log(`------- ${index + 1} -------`);

  benchmarkPushBackAndPopBack(capacity, ITERATIONS);
  benchmarkPushBack(capacity, ITERATIONS);
});
