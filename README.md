# atto-state-machine-verification.atto

Atto state-machine examples checked for safety and liveness with the model checker.

## Proof of concept

Inject a bad transition and show the resulting counterexample trace.

## Status

This repository currently documents the proposed scope.

<!-- atto-poc-roadmap-v1 -->
## Implementation roadmap

**First executable demonstration:** Inject a bad queue transition and produce a counterexample.

### Architecture
- transition relation
- finite model
- invariant checker
- counterexample renderer

Keep state in explicit owners; use typed operations and bounded queues, with deterministic fixtures before real I/O.

### Milestones
1. Define state, operations, errors and a reference oracle; create an Atto package and runnable entry point if absent.
2. Implement the listed components and compare the demo with the oracle.
3. Add applicable actor isolation, cancellation, resource limits, and negative cases for invalid input, overload and duplicates.
4. Add applicable persistence and transport; test interruption, recovery, and deterministic replay.
5. Check the invariant below via property tests and bounded model checking/SMT where practical; document assumptions and counterexamples.
6. Qualify real guest execution and benchmark the fixed workload (throughput, p50/p95/p99 latency, peak memory, allocations).

### Acceptance criteria
- Safety checked within stated bounds; liveness conditional on fairness.
- Explicitly distinguish planned, implemented, and executed behavior; do not claim production readiness.
- Qualify applicable Java, Rust, LLVM, Forge, Cranelift, .NET, WASM and JS targets separately; AOT and zero-guest-GC where supported. Record pinned source/compiler SHA, command, runner and outcome; zero-step CI is NOT_EXECUTED and host-only tests do not certify guests.
- Keep negative tests, formal assumptions and reproducible workload fixtures. Report compiler/runtime/library gaps to canonical repositories.

Suggested layout: `src/` domain and adapters; `tests/` reference fixtures; `formal/` models; `bench/` workloads; `docs/` evidence. See [Atto specification](https://github.com/atto-lang/atto-spec) and [POC conformance](https://github.com/atto-poc/atto-poc-conformance).
<!-- /atto-poc-roadmap-v1 -->

<!-- atto-poc-implementation-v2 -->
## Detailed implementation design (proposed)

### Components and ownership
Transition relation, invariant library, state explorer, counterexample renderer. Expose typed requests/results and keep mutation inside explicit state owners.

### Algorithm and implementation order
Implement explicit BFS over canonical finite states with deterministic ordering and bounded depth; check invariant at every reachable state; report truncation as inconclusive; optionally translate bounded traces to SMT.

### Reproducible acceptance scenario
Model two clients competing for one reservation; assert exclusivity; add intentionally incorrect transition and produce shortest counterexample.

### Formal verification obligations
Validate explorer against exhaustive tiny graphs, distinguish safety from fairness-conditioned liveness and bound from unbounded proof. Document scope, assumptions, model bounds and counterexamples; a model is not compiled-guest evidence.

### Performance experiment
States/sec, frontier memory, trace length. Pin workload, toolchain, source and environment; record actual latency distributions, allocations and peak memory.

### Delivery gates
1. Pure deterministic Atto reference fixture and negative tests.
2. Real guest integration; bounded resources and relevant concurrency tests.
3. Property tests and formal checks, then applicable backend parity and measured AOT/zero-guest-GC qualification. Mark unsupported and NOT_EXECUTED explicitly; never substitute host-only evidence.
<!-- /atto-poc-implementation-v2 -->

## Executable foundation (PR qualification pending)

Two-client reservation finite state model, exhaustively checks four-operation histories and demonstrates a shortest two-step counterexample in an intentionally faulty reference transition. No real concurrency or liveness proof.

The exact-head workflow compiles and executes the Atto package with a pinned Java compiler and independently runs Z3. A successful model is not a refinement proof or a native AOT receipt.
