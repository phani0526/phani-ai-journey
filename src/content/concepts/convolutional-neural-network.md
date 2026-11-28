---
title: "Convolutional neural network"
summary: "A neural network that scans small learned filters across its input, so the same feature detector works everywhere in an image. The foundation of deep learning for vision."
kind: "architecture"
primaryTopic: "computer-vision"
topics: ["computer-vision", "deep-learning"]
aliases: ["CNN", "ConvNet"]
levels: ["beginner", "intermediate"]
introducedIn: "lecun-1989"
dependsOn: ["neural-network", "backpropagation"]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "stable", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "paper/lecun-1989"}, {"ref": "goodfellow-2016"}]
---
## What is it?

A convolutional neural network (CNN) processes images (and other grid-like data) with **filters**: small grids of weights, say 3×3 pixels, that slide across the whole image looking for a pattern such as an edge. Because the same filter is reused at every position, the network needs far fewer weights than a fully connected one, and something it learns in one corner of an image works everywhere.

Layers of convolutions, usually with pooling steps that shrink the image, build up from edges to textures to parts to whole objects.

## History

The design was inspired partly by studies of the visual cortex and by Kunihiko Fukushima's neocognitron (1980). [Yann LeCun](/people/yann-lecun/) and colleagues trained CNNs with backpropagation to [read handwritten digits](/events/lenet-convolutional-network-1989/) from 1989. Scaled up and trained on GPUs, a CNN won the [2012 ImageNet challenge](/events/alexnet-imagenet-2012/), launching the deep learning era.[^g]

## Later developments

CNNs dominated computer vision through the 2010s. Since the Vision Transformer (2020), attention-based models have become common too, and many systems combine both.

[^g]: Ian Goodfellow, Yoshua Bengio and Aaron Courville, *Deep Learning* (2016), ch. 9.
