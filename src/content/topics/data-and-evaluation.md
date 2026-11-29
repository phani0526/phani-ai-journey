---
title: "Data & Evaluation"
summary: "Datasets, benchmarks, scaling laws and how AI systems are measured."
order: 140
startHere: ["benchmark-dataset", "scaling-laws", "benchmark-contamination"]
openQuestions: ["How do we evaluate systems whose abilities exceed existing benchmarks?", "How can we detect when test data has leaked into training data?"]
related: ["machine-learning", "safety-and-alignment"]
editorial: {"status": "draft", "volatility": "evolving", "authors": ["phani"], "created": "2026-11-28"}
---

Models are only as good as their data, and progress is only as real as its measurement. This area covers **datasets** (how they are collected, labelled and documented), **benchmarks** (shared tests for comparing systems), **scaling laws** (how performance changes with data, model size and compute), and **evaluation methodology**.

[ImageNet](/events/imagenet-2009/) showed how a single dataset can redirect a field. Benchmarks also go wrong: they saturate, leak into training data, or reward narrow tricks rather than real ability.
