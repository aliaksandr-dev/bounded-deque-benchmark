# BoundedDeque Benchmark

This repository demonstrates and benchmarks three different **BoundedDeque** implementations in TypeScript:

1. **Array-based**
2. **Doubly-linked-list-based**
3. **Ring-buffer-based**

The goal is to compare performance for common operations like `pushBack` and `popBack` across various capacities.

## Installation

Install dependencies:

```bash
npm install
```

## Running the Benchmark

Run the benchmark using ts-node:

```bash
npx ts-node benchmark.ts
```