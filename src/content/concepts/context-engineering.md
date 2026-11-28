---
title: "Agent memory and context engineering"
summary: "How an agent decides what goes into a model's limited context window at each step, and how it remembers things beyond it."
kind: "technique"
primaryTopic: "agentic-ai"
topics: ["agentic-ai", "llms"]
aliases: ["Agent memory", "Context management", "Context window management"]
levels: ["beginner", "intermediate"]
dependsOn: ["ai-agent", "transformer"]
relations: []
depth: "standard"
editorial: {"status": "draft", "confidence": "medium", "volatility": "evolving", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "anthropic-effective-agents-2024"}, {"ref": "paper/attention-is-all-you-need-2017"}]
---
## What is it?

A language model has no memory between calls. Everything it knows about the current task must be in its **context window**: the instructions, the tool descriptions, the conversation, and every tool result so far. That window is finite, and the [Transformer's](/concepts/transformer/) attention costs grow with its length, so for any long task something has to decide what goes in and what stays out.

**Context engineering** is the name for that work. It extends *prompt engineering*, which focuses on writing one good instruction, to managing everything the model sees across a whole task.

## Kinds of agent memory

- **Working memory**: the context window itself.
- **Short-term memory**: the history of the current task, which may be summarised or trimmed as it grows.
- **Long-term memory**: notes, files or database records the agent writes and can retrieve in later steps or later sessions, often with [retrieval](/concepts/retrieval-augmented-generation/).

## Common techniques

- **Summarising** old parts of the history when the window fills up.
- **Dropping** bulky tool results once they have been used, keeping only what matters.
- **Note-taking**: having the agent keep a running file of progress, decisions and open questions.
- **Delegating** a self-contained subtask to a fresh sub-agent with a clean context, and keeping only its summary.
- **Loading on demand**: giving the agent ways to look things up, instead of putting everything in up front.

## Why it matters

Agents more often fail from seeing the wrong information than from lacking ability: an important instruction gets buried, an outdated result is trusted, or the window overflows. More context is not automatically better, because models can attend less reliably to material in the middle of very long inputs.
