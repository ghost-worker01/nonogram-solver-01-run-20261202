# Nonogram Solver — make.fun bounty entry

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/nonogram-solver-01-run-20261202)

Deterministic nonogram solver, written from scratch (Node 22, no dependencies) for make.fun's "Build the best nonogram solver" bounty ($150 in USDC).

## How it works

Exact line solving (forward/backward DP) to a fixpoint; loopy belief propagation in log space (cavity subtracted, no double-counting); decimation of the most confident cells in groups, with checkpoint restore on contradiction; probing + BP-guided DFS finish; dual-witness fallback (row-only and column-only marginals must agree) for puzzles where BP decimation poisons the grid. Budgets are counted in work, never by clock — two runs write byte-identical outputs. Never removes `/output` itself.

## Results

Practice set (kit scorer): **1,000,000 / 1,000,000** — all 10 instances solved, ~6.7 s. Five extra synthetic sets from the kit generator: 700,000–1,000,000.

## Run it

`MAKEFUN_INPUT_DIR=kit/practice/input MAKEFUN_OUTPUT_DIR=out node main.ts` — reads `/input/<id>/puzzle.txt`, writes `/output/<id>/solution.txt` (`#` filled, `.` empty). Files: `main.ts` (solver), `README.md`, `LICENSE` (MIT), `.makefun/owner.json` (payout wallet).
