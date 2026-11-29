---
title: "AlexNet wins ImageNet and deep learning takes off"
summary: "A deep convolutional network trained on GPUs by Krizhevsky, Sutskever and Hinton won the 2012 ImageNet challenge with a top-5 error of 15.3%, far ahead of the next entry at 26.2%."
date: {"start": "2012", "precision": "year"}
category: "competition"
eras: ["deep-learning"]
lanes: ["neural-networks", "vision", "hardware"]
people: [{"ref": "alex-krizhevsky", "role": "lead author"}, {"ref": "ilya-sutskever", "role": "author"}, {"ref": "geoffrey-hinton", "role": "author"}]
organizations: [{"ref": "university-of-toronto"}]
papers: ["krizhevsky-2012-alexnet"]
keyIdeas: ["convolutional-neural-network", "deep-learning", "gpu-computing"]
topics: ["computer-vision", "deep-learning", "infrastructure"]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "paper/krizhevsky-2012-alexnet"}, {"ref": "goodfellow-2016"}]
---
## What happened

At the 2012 ImageNet challenge, a team from the University of Toronto entered a [convolutional neural network](/concepts/convolutional-neural-network/) with eight learned layers and about 60 million parameters, trained on two NVIDIA GTX 580 GPUs. It achieved a top-5 error rate of 15.3%, compared with 26.2% for the second-best entry. The network became known as AlexNet, after its lead author.[^k]

## Why it mattered

The margin of victory convinced much of the computer vision community, and soon the wider AI field, that deep neural networks trained on large datasets with [GPU computing](/concepts/gpu-computing/) outperformed hand-engineered features. It is widely treated as the start of the [deep learning](/topics/deep-learning/) era. Its ingredients were not new (convolutions, backpropagation, ReLU activations, dropout), but their combination at this scale was.[^g]

## What followed

Within a few years deep networks dominated vision, speech recognition and then language. Technology companies hired heavily from academic neural network groups, and the demand for GPUs began to reshape the hardware industry.

[^k]: A. Krizhevsky, I. Sutskever and G. E. Hinton, "ImageNet Classification with Deep Convolutional Neural Networks", NIPS 2012.
[^g]: Ian Goodfellow, Yoshua Bengio and Aaron Courville, *Deep Learning* (2016), section 1.2.
