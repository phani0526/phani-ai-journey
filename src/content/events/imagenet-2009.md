---
title: "ImageNet is introduced"
summary: "Fei-Fei Li and colleagues presented ImageNet, a dataset of millions of labelled images organised by the WordNet hierarchy. Its annual challenge became the proving ground for deep learning."
date: {"start": "2009", "precision": "year"}
category: "research"
eras: ["statistical-ml"]
lanes: ["vision"]
people: [{"ref": "fei-fei-li", "role": "project lead"}, {"ref": "jia-deng", "role": "lead author"}]
organizations: [{"ref": "princeton-university"}]
papers: ["deng-2009-imagenet"]
keyIdeas: ["benchmark-dataset"]
topics: ["computer-vision", "data-and-evaluation"]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "paper/deng-2009-imagenet"}, {"ref": "russell-norvig-2020"}]
---
## What happened

At the CVPR conference in 2009, Jia Deng, Fei-Fei Li and colleagues presented ImageNet, a database of images labelled with the categories of the WordNet lexical hierarchy. Labels were collected at large scale through Amazon Mechanical Turk. From 2010 a subset with 1,000 categories and over a million training images was used for the annual ImageNet Large Scale Visual Recognition Challenge (ILSVRC).[^d]

## Why it mattered

ImageNet shifted attention in computer vision from algorithms alone to **data at scale**. A large, shared [benchmark dataset](/concepts/benchmark-dataset/) let researchers compare methods directly, and it was big enough for large neural networks to learn from, which set the stage for [AlexNet](/events/alexnet-imagenet-2012/).

## Limitations

Later audits found problems with some ImageNet categories and labels, especially in its "person" subtree, which the maintainers addressed in 2019–2020. ImageNet is a useful case study in how datasets encode the choices and biases of their makers.

[^d]: J. Deng, W. Dong, R. Socher, L.-J. Li, K. Li and L. Fei-Fei, "ImageNet: A Large-Scale Hierarchical Image Database", CVPR 2009.
