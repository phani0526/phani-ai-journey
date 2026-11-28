---
title: "Workflows and agents"
summary: "The design choice between fixing a system's steps in code (a workflow) and letting a model choose its own steps (an agent)."
kind: "idea"
primaryTopic: "agentic-ai"
topics: ["agentic-ai"]
aliases: ["Agentic workflow", "LLM workflow", "Prompt chaining"]
levels: ["beginner", "intermediate"]
dependsOn: ["ai-agent"]
relations: []
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "evolving", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "anthropic-effective-agents-2024"}]
---
## What is it?

Systems built around language models fall on a spectrum:

- A **workflow** follows a path written by a programmer. The model does the work inside each step, but the order of steps is fixed.
- An **[agent](/concepts/ai-agent/)** is given a goal and tools and decides the steps itself, in an [agent loop](/concepts/agent-loop/).

One widely cited guide draws exactly this line and recommends starting with the simplest option that works.[^effective]

## Common workflow patterns

The same guide names several patterns that recur in practice:[^effective]

- **Prompt chaining.** Split a task into fixed stages, each one a model call that uses the previous output, with checks between stages. Example: draft an outline, check it, then write the document.
- **Routing.** A first call classifies the input and sends it to the right specialised prompt or model.
- **Parallelisation.** Run several calls at once, either on different parts of a task or on the same task to compare or vote.
- **Orchestrator and workers.** One model breaks a task into subtasks and hands them to others, then combines the results.
- **Evaluator and optimiser.** One call produces a result and another critiques it, in a loop, until it is good enough.

## How to choose

| | Workflow | Agent |
|---|---|---|
| Steps known in advance? | Yes | No |
| Predictability | High | Lower |
| Cost and speed | Lower, bounded | Higher, varies |
| Handles surprises | Poorly | Well |

Customer-support triage with a few fixed categories suits a workflow. Debugging an unfamiliar codebase suits an agent.

[^effective]: Erik Schluntz and Barry Zhang, "Building effective agents", Anthropic (December 2024).
