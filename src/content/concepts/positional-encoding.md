---
title: "Positional encoding"
summary: "Information added to token embeddings to tell a Transformer where each token sits in the sequence, since attention on its own ignores order."
kind: "technique"
primaryTopic: "deep-learning"
topics: ["deep-learning", "llms"]
levels: ["beginner", "intermediate"]
introducedIn: "attention-is-all-you-need-2017"
dependsOn: ["embeddings"]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "stable", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "paper/attention-is-all-you-need-2017"}, {"ref": "d2l-2023"}]
---
## What is it?

Self-[attention](/concepts/attention/) treats its input as a set: shuffle the words and each word's attention calculation is unchanged. But order matters ("dog bites man" versus "man bites dog"). Positional encoding fixes this by adding a position-dependent vector to each token's [embedding](/concepts/embeddings/) before it enters the [Transformer](/concepts/transformer/).

## How it works

The original Transformer used fixed sinusoidal patterns: each dimension of the position vector oscillates at a different frequency, so each position gets a unique signature and relative offsets are easy for the model to detect.[^v] Later models use other schemes, such as learned position embeddings or rotary position embeddings, which encode relative position inside the attention calculation.

## Why it matters

How position is encoded affects how well a model handles inputs longer than those it was trained on, which matters for long documents and long agent sessions.

[^v]: Vaswani et al., "Attention Is All You Need" (2017), section 3.5.
