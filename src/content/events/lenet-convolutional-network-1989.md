---
title: "LeCun trains a convolutional network to read digits"
summary: "Yann LeCun and colleagues at Bell Labs used backpropagation to train a convolutional neural network to recognise handwritten ZIP code digits, the template for modern computer vision networks."
date: {"start": "1989", "precision": "year"}
category: "research"
eras: ["second-winter", "statistical-ml"]
lanes: ["neural-networks", "vision"]
people: [{"ref": "yann-lecun", "role": "lead author"}]
organizations: [{"ref": "bell-labs"}]
papers: ["lecun-1989"]
keyIdeas: ["convolutional-neural-network", "backpropagation"]
topics: ["computer-vision", "deep-learning"]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "paper/lecun-1989"}, {"ref": "goodfellow-2016"}]
---
## What happened

In 1989 Yann LeCun and colleagues at AT&T Bell Labs published "Backpropagation Applied to Handwritten Zip Code Recognition".[^l] Their network used **convolutions**: small sets of weights shared across every position of the image, so a feature detector learned in one place works everywhere. This built-in assumption made learning from images far more efficient.

## Why it mattered

It was a practical demonstration that neural networks trained end to end with [backpropagation](/concepts/backpropagation/) could solve a real perception problem. Later versions (LeNet-5, 1998) were deployed to read handwritten cheques. The [convolutional neural network](/concepts/convolutional-neural-network/) design returned at much larger scale with [AlexNet](/events/alexnet-imagenet-2012/) in 2012.[^g]

[^l]: Y. LeCun et al., *Neural Computation* 1(4), 1989, pp. 541–551.
[^g]: Ian Goodfellow, Yoshua Bengio and Aaron Courville, *Deep Learning* (2016), ch. 9.
