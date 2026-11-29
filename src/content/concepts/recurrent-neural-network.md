---
title: "Recurrent neural network"
summary: "A neural network that processes a sequence one element at a time, carrying a hidden state forward as memory. The standard sequence model before the Transformer."
kind: "architecture"
primaryTopic: "deep-learning"
topics: ["deep-learning", "nlp", "speech-and-audio"]
aliases: ["RNN"]
levels: ["beginner", "intermediate"]
dependsOn: ["neural-network", "backpropagation"]
relations: [{"type": "related_to", "target": "concept/vanishing-gradient"}]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "stable", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "goodfellow-2016"}]
---
## What is it?

A recurrent neural network (RNN) reads a sequence step by step, such as one word at a time, and keeps a hidden state that summarises what it has seen so far. At each step it combines the new input with that state to produce an output and an updated state. The same weights are used at every step.

## Why it mattered

RNNs made it possible to apply neural networks to language, speech and time series of any length. The [LSTM](/concepts/long-short-term-memory/) variant (1997), which handles long-range dependencies much better, powered major advances in speech recognition and translation in the 2010s, including the first neural [sequence-to-sequence](/concepts/seq2seq/) translation systems.[^g]

## Limitations

- **Sequential processing**: each step depends on the previous one, which limits parallel training.
- **Long-range memory**: information must survive many steps, and plain RNNs suffer from [vanishing gradients](/concepts/vanishing-gradient/).

These limits motivated [attention](/concepts/attention/) and then the [Transformer](/concepts/transformer/), which replaced RNNs in most language tasks after 2017. Recurrent ideas have since returned in some efficient architectures for long sequences.

[^g]: Ian Goodfellow, Yoshua Bengio and Aaron Courville, *Deep Learning* (2016), ch. 10.
