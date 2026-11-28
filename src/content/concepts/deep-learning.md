---
title: "Deep learning"
summary: "Machine learning with neural networks of many layers, which learn their own internal representations of data. Dominant in AI since the early 2010s."
kind: "field"
primaryTopic: "deep-learning"
topics: ["deep-learning", "machine-learning"]
levels: ["beginner", "intermediate"]
dependsOn: ["neural-network", "backpropagation"]
relations: [{"type": "part_of", "target": "concept/machine-learning"}]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "stable", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "goodfellow-2016"}, {"ref": "d2l-2023"}]
---
## What is it?

Deep learning trains [neural networks](/concepts/neural-network/) with many layers ("deep" refers to the number of layers). Each layer transforms the data into a slightly more abstract representation: in an image network, early layers might detect edges, later layers textures and parts, and the final layers whole objects. Crucially, nobody programs these features; the network learns them from data.[^g]

## Why it took off around 2012

The core ideas (neural networks, [backpropagation](/concepts/backpropagation/), [convolutional networks](/concepts/convolutional-neural-network/)) existed by the late 1980s. Three things changed:

1. **Data**: large labelled datasets such as [ImageNet](/events/imagenet-2009/) and the text of the web.
2. **Compute**: [GPUs](/concepts/gpu-computing/) made training large networks fast enough.
3. **Techniques**: better activation functions (ReLU), initialisation, regularisation (dropout) and later normalisation and residual connections.

[AlexNet's ImageNet win](/events/alexnet-imagenet-2012/) in 2012 is the usual marker of the change.

## What it made possible

Large improvements in image recognition, speech recognition, machine translation, game playing ([AlphaGo](/events/alphago-defeats-lee-sedol-2016/)), protein structure prediction and, with the [Transformer](/concepts/transformer/), [large language models](/concepts/large-language-model/).

## Limitations

Deep networks typically need large amounts of data and compute, can fail unpredictably on inputs unlike their training data, and are hard to interpret. Research on these limits continues in [Safety & Alignment](/topics/safety-and-alignment/) and [Data & Evaluation](/topics/data-and-evaluation/).

[^g]: Ian Goodfellow, Yoshua Bengio and Aaron Courville, *Deep Learning* (2016), ch. 1.
