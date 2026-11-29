---
title: "Large Language Models"
summary: "How large language models are built, trained, aligned and served."
order: 130
startHere: ["tokenization", "embeddings", "attention", "transformer", "next-token-prediction", "large-language-model"]
openQuestions: ["How do LLMs represent knowledge and carry out multi-step reasoning internally?", "How can hallucination be reduced or reliably detected?", "What are the limits of scaling data and compute?"]
related: ["nlp", "deep-learning", "agentic-ai", "generative-ai"]
editorial: {"status": "draft", "volatility": "evolving", "authors": ["phani"], "created": "2026-11-28"}
---

Large language models are neural networks, almost always [Transformers](/concepts/transformer/), trained on vast amounts of text to predict the next token. This area explains how they are built step by step: tokenization, embeddings, attention, pretraining, post-training with human feedback, and inference.

Understanding these mechanisms explains much of their behaviour: why they can be fluent but wrong, why context windows matter, and why the same model can write poetry and code.
