---
title: "Embeddings"
summary: "Lists of numbers (vectors) that represent words, tokens, images or other items so that similar items have similar vectors. They are how neural networks represent meaning."
kind: "idea"
primaryTopic: "deep-learning"
topics: ["deep-learning", "nlp", "llms", "agentic-ai"]
aliases: ["Word embeddings", "Vector representations"]
levels: ["beginner", "intermediate"]
relations: [{"type": "related_to", "target": "concept/word2vec"}, {"type": "related_to", "target": "concept/neural-language-model"}]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "stable", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "goodfellow-2016"}, {"ref": "d2l-2023"}]
---
## What is it?

A neural network cannot work with words directly; it needs numbers. An embedding maps each item, such as a word or token, to a vector of, say, a few hundred or a few thousand numbers. These vectors are learned during training so that items used in similar ways end up close together: "cat" near "dog", "Paris" near "London".

## Why it matters

Embeddings turn meaning into geometry. Similarity becomes distance, and some relationships become directions: in word2vec embeddings (2013), the vector from "man" to "woman" is roughly parallel to the one from "king" to "queen".

- In **language models**, the first layer of a [Transformer](/concepts/transformer/) converts each token into an embedding.
- In **search and retrieval**, documents and queries are embedded, and the closest documents are retrieved. This is the basis of retrieval-augmented generation in [Agentic AI](/topics/agentic-ai/).

## History

Learned word vectors appear in [Bengio](/people/yoshua-bengio/)'s neural language model (2003) and became widely used with [word2vec](/concepts/word2vec/) (Mikolov et al., 2013). In LLMs, embeddings are contextual: the representation of a word changes with the surrounding text as it moves through the layers.

## Limitations

Embeddings inherit patterns from their training data, including social biases, which has been documented since at least 2016.
