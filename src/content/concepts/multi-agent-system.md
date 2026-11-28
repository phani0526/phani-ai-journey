---
title: "Multi-agent system"
summary: "A system in which several agents, each with its own role, context or tools, work together or against each other on a task."
kind: "idea"
primaryTopic: "agentic-ai"
topics: ["agentic-ai", "classical-ai", "reinforcement-learning"]
aliases: ["MAS", "Multi-agent"]
levels: ["beginner", "intermediate"]
dependsOn: ["ai-agent"]
relations: []
depth: "standard"
editorial: {"status": "draft", "confidence": "medium", "volatility": "evolving", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "russell-norvig-2020", "locator": "ch. 18"}, {"ref": "anthropic-effective-agents-2024"}]
---
## What is it?

A **multi-agent system** contains more than one agent. The idea is old: classical AI and game theory have studied how many agents cooperate, compete and negotiate since the 1980s, and multi-agent [reinforcement learning](/topics/reinforcement-learning/) trains agents that learn alongside each other.

For systems built on language models, multi-agent usually means one of a few practical patterns:

- **Orchestrator and workers.** A lead agent splits a task and hands parts to sub-agents, each with a fresh context, then combines their reports.
- **Specialists.** Agents with different instructions or tools, such as a researcher, a coder and a reviewer.
- **Debate or critique.** Agents check or argue with each other's answers to catch mistakes.

## When it helps

Multiple agents help most when the work can be split into independent parts that run in parallel, such as researching several questions at once, or when a fresh context improves a subtask. They cost more, because every agent consumes model calls, and they add new failure modes: agents miscommunicate, duplicate work, or pass errors along. A single well-equipped agent is often the better starting point.
