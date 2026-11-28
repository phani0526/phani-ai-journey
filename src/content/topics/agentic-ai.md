---
title: "Agentic AI"
summary: "Systems that use models to plan, call tools and act toward goals, and how to build them reliably."
order: 160
startHere: ["large-language-model", "tool-calling", "agent-loop", "ai-agent", "agent-workflow", "retrieval-augmented-generation", "context-engineering", "model-context-protocol", "human-in-the-loop", "multi-agent-system", "agent-evaluation"]
openQuestions: ["How can agents be made reliable over long, multi-step tasks?", "How much autonomy should agents have, and where should humans stay in the loop?", "How do we evaluate agents, whose behaviour depends on their environment?"]
related: ["llms", "security", "reinforcement-learning"]
editorial: {"status": "draft", "volatility": "evolving", "authors": ["phani"], "created": "2026-11-28"}
---

An AI agent uses a model, usually an LLM, to pursue a goal over multiple steps: it decides what to do, calls tools such as search, code execution or other software, observes the results, and continues until the task is done. This area explains how agents work, how they differ from fixed workflows, and how to build them reliably.

The idea of an agent is old. AI textbooks have defined the field around agents since the 1990s. What changed in the 2020s is that language models made general-purpose agents practical. Their power to take actions also creates new risks, covered in [AI Security](/topics/security/).
