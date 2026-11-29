---
title: "McCulloch and Pitts model the neuron as logic"
summary: "Neurophysiologist Warren McCulloch and logician Walter Pitts showed that networks of simplified on/off neurons can compute logical functions, the first mathematical model of a neural network."
date: {"start": "1943", "precision": "year"}
category: "publication"
eras: ["foundations"]
lanes: ["neural-networks"]
people: [{"ref": "warren-mcculloch"}, {"ref": "walter-pitts"}]
papers: ["mcculloch-pitts-1943"]
keyIdeas: ["artificial-neuron"]
topics: ["mind-and-brain", "deep-learning"]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "paper/mcculloch-pitts-1943"}, {"ref": "nilsson-2009"}]
---
## What happened

In 1943 Warren McCulloch and Walter Pitts published "A Logical Calculus of the Ideas Immanent in Nervous Activity". They modelled a neuron as a simple unit that either fires or does not, depending on whether enough of its inputs are active, and showed that networks of such units can represent any expression of propositional logic.[^mp]

## Why it mattered

It was the first mathematical model of a neural network and an early statement that thinking might be understood as computation. Every [artificial neuron](/concepts/artificial-neuron/) in modern deep learning descends from this idea, although modern units output continuous values and learn their weights, which the 1943 model did not.[^nilsson]

## What followed

The model influenced John von Neumann's description of digital computers, Donald Hebb's 1949 theory of learning in the brain, and Frank Rosenblatt's [perceptron](/events/perceptron-1958/) of 1958, which added learning.

[^mp]: W. S. McCulloch and W. Pitts, *Bulletin of Mathematical Biophysics* 5 (1943), pp. 115–133.
[^nilsson]: Nils J. Nilsson, *The Quest for Artificial Intelligence* (2009), ch. 2.
