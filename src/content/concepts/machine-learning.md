---
title: "Machine learning"
summary: "The approach to AI in which systems improve at a task by learning patterns from data, instead of following rules written by a programmer."
kind: "field"
primaryTopic: "machine-learning"
topics: ["machine-learning"]
aliases: ["ML"]
levels: ["beginner", "intermediate"]
dependsOn: ["loss-function", "gradient-descent"]
relations: [{"type": "part_of", "target": "concept/artificial-intelligence"}, {"type": "contrasts_with", "target": "concept/symbolic-ai"}]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "stable", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "russell-norvig-2020"}, {"ref": "goodfellow-2016"}]
---
## What is it?

Instead of telling a computer *how* to recognise spam, you show it thousands of emails labelled "spam" or "not spam" and let it find the patterns. That is machine learning: algorithms that improve their performance on a task through experience, usually in the form of data.[^aima]

[Arthur Samuel's checkers program](/events/samuel-checkers-1959/) (1959) is an early landmark, and his paper helped popularise the name.

## Main kinds

- **[Supervised learning](/concepts/supervised-learning/)**: learn from examples with known answers (labelled data). Examples: classification, regression.
- **Unsupervised learning**: find structure in data without labels. Examples: clustering, dimensionality reduction.
- **Self-supervised learning**: create the labels from the data itself, for example by hiding a word and predicting it. This is how [large language models](/concepts/large-language-model/) are pretrained.
- **[Reinforcement learning](/topics/reinforcement-learning/)**: learn by acting and receiving rewards.

## The basic recipe

Choose a model with adjustable parameters, define a [loss function](/concepts/loss-function/) that measures how wrong it is, and use an optimisation method such as [gradient descent](/concepts/gradient-descent/) to adjust the parameters to reduce the loss on training data. The real test is **generalisation**: performing well on new data the model has not seen.

## Common misconceptions

- **"Machine learning and AI are the same thing."** Machine learning is one approach within AI, though it has been the dominant one since the 1990s.
- **"More data always fixes it."** Data quality, relevance and bias often matter more than quantity.
- **"The model learns what we meant."** It learns whatever patterns reduce the loss, which can include shortcuts and biases in the data.

[^aima]: Stuart Russell and Peter Norvig, *Artificial Intelligence: A Modern Approach*, 4th edition (2020), ch. 19.
