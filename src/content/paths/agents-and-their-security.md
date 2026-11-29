---
title: "Agents and how to keep them safe"
summary: "How AI agents work, how they are built, and the security problems that come with letting a model act."
level: intermediate
estimatedMinutes: 90
steps:
  - { ref: concept/large-language-model, why: "The engine inside almost every agent." }
  - { ref: concept/tool-calling, why: "How a model asks for something to be done." }
  - { ref: concept/agent-loop, why: "The cycle that turns a model into an agent." }
  - { ref: concept/ai-agent, why: "Putting it together: a model that chooses its own steps toward a goal." }
  - { ref: concept/agent-workflow, why: "When a fixed workflow beats an agent, and the common patterns for both." }
  - { ref: concept/retrieval-augmented-generation, why: "Grounding answers in documents, and the first source of untrusted text." }
  - { ref: concept/context-engineering, why: "Deciding what the model sees at each step of a long task." }
  - { ref: concept/model-context-protocol, why: "The open standard for connecting agents to tools." }
  - { ref: concept/prompt-injection, why: "The central security problem: text that hijacks the model." }
  - { ref: concept/indirect-prompt-injection, why: "The same attack, delivered through content the agent reads." }
  - { ref: concept/tool-poisoning, why: "The same attack again, delivered through the tools themselves." }
  - { ref: concept/excessive-agency, why: "Why the damage depends on what the agent is allowed to do." }
  - { ref: concept/least-privilege, why: "The oldest and most reliable defence." }
  - { ref: concept/human-in-the-loop, why: "Where people should stay in control, and where oversight breaks down." }
  - { ref: concept/agent-evaluation, why: "How to tell whether an agent actually works." }
editorial: {"status": "draft", "authors": ["phani"], "created": "2026-11-28"}
---

This path is for anyone building with AI agents or deciding whether to trust one. The first half explains how agents work; the second half explains what can go wrong when a model that follows written instructions is allowed to act, and the engineering habits that keep it safe.
