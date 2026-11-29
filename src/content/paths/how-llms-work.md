---
title: "How large language models work"
summary: "From text to tokens to a trained model that answers questions, step by step."
level: intermediate
estimatedMinutes: 75
steps:
  - { ref: concept/neural-network, why: "The basic building block: layers of simple units whose connection strengths are learned." }
  - { ref: concept/gradient-descent, why: "How a network learns: nudge every weight a little in the direction that reduces error." }
  - { ref: concept/tokenization, why: "Text is split into tokens before a model ever sees it." }
  - { ref: concept/embeddings, why: "Each token becomes a vector of numbers that captures something of its meaning." }
  - { ref: concept/attention, why: "Each token gathers information from the others it depends on." }
  - { ref: concept/positional-encoding, why: "Attention ignores order, so position is added separately." }
  - { ref: concept/transformer, why: "Attention and feed-forward layers stacked into one architecture." }
  - { ref: concept/next-token-prediction, why: "The single training objective behind the whole model." }
  - { ref: concept/scaling-laws, why: "Why bigger models trained on more data kept getting better, and how predictably." }
  - { ref: concept/in-context-learning, why: "Large models can pick up a task from examples in the prompt, without retraining." }
  - { ref: concept/rlhf, why: "How a raw text predictor is turned into a helpful assistant." }
  - { ref: concept/hallucination, why: "Why fluent output can still be false, and what that says about how the model works." }
editorial: {"status": "draft", "authors": ["phani"], "created": "2026-11-28"}
---

This path follows the inside of a language model, from how text is turned into numbers to how a trained model is shaped into an assistant. It assumes no maths; the deeper pages each have optional technical sections.
