---
title: "Sequence-to-sequence models"
summary: "Neural networks with an encoder that reads an input sequence and a decoder that generates an output sequence, introduced for machine translation in 2014."
kind: "architecture"
primaryTopic: "nlp"
topics: ["nlp", "deep-learning"]
aliases: ["Seq2seq", "Encoder–decoder"]
levels: ["beginner", "intermediate"]
dependsOn: ["recurrent-neural-network"]
relations: [{"type": "improves_on", "target": "concept/recurrent-neural-network"}]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "stable", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "d2l-2023"}, {"ref": "goodfellow-2016"}]
---
## What is it?

Many tasks turn one sequence into another: translation (English to French), summarisation (article to summary), speech recognition (audio to text). A sequence-to-sequence model handles these with two parts: an **encoder** that reads the input and builds a representation of it, and a **decoder** that generates the output one element at a time.

## History

In 2014 two groups independently showed that neural encoder–decoder models built from [recurrent networks](/concepts/recurrent-neural-network/) could translate well: Sutskever, Vinyals and Le at Google, and Cho and colleagues in Montreal. Adding [attention](/concepts/attention/) (Bahdanau, Cho and Bengio, 2014) let the decoder look back at the whole input rather than one compressed vector, and neural translation soon replaced statistical systems in production.

## Legacy

The [Transformer](/concepts/transformer/) kept the encoder–decoder framework but replaced recurrence with attention. Later language models often use only the decoder.
