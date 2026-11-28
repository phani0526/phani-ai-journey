---
title: "SWE-bench: Can Language Models Resolve Real-World GitHub Issues?"
summary: "A benchmark of real software issues from open-source Python projects, scored by whether a model's code change makes the project's tests pass."
authors: ["carlos-jimenez", "karthik-narasimhan"]
year: 2023
firstAvailable: "2023-10"
venue: "ICLR 2024"
identifiers: {"arxiv": "2310.06770"}
links: {"original": "https://arxiv.org/abs/2310.06770"}
organizations: ["princeton-university"]
introduces: ["agent-evaluation"]
topics: ["agentic-ai", "data-and-evaluation"]
problem: "Coding benchmarks of short, self-contained puzzles say little about real software engineering."
contribution: "2,294 task instances drawn from GitHub issues and pull requests in 12 Python repositories, evaluated by running the repositories' own tests."
sources: [{"ref": "paper/swe-bench-2023"}]
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
depth: "standard"
---
## In one sentence

Give the model a real bug report and a real codebase, and see if the tests pass afterwards.

## Why it mattered

SWE-bench became a standard measure of coding [agents](/concepts/ai-agent/), and a model for [evaluating agents](/concepts/agent-evaluation/) by outcomes in realistic environments.
