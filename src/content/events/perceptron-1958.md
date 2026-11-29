---
title: "Rosenblatt introduces the perceptron"
summary: "Frank Rosenblatt at the Cornell Aeronautical Laboratory described the perceptron, a neuron-like model that learns its weights from examples, and demonstrated it on an IBM 704 computer."
date: {"start": "1958", "precision": "year"}
category: "research"
eras: ["early-ai"]
lanes: ["neural-networks"]
people: [{"ref": "frank-rosenblatt", "role": "inventor"}]
organizations: [{"ref": "cornell-aeronautical-laboratory", "role": "host"}]
papers: ["rosenblatt-1958"]
keyIdeas: ["perceptron"]
topics: ["deep-learning", "machine-learning"]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "paper/rosenblatt-1958"}, {"ref": "nilsson-2009"}]
---
## What happened

In 1958 Frank Rosenblatt published "The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain".[^r] The [perceptron](/concepts/perceptron/) adds learning to the McCulloch–Pitts neuron: it adjusts its connection weights whenever it misclassifies an example, and Rosenblatt proved that this procedure finds a correct set of weights whenever one exists. He demonstrated a simulation on an IBM 704 in 1958, and a dedicated machine, the Mark I Perceptron, was built to recognise simple images.[^nilsson]

## Why it mattered

It was the first widely publicised machine that *learned* rather than being programmed, and press coverage at the time promised far more than it could deliver. It established the connectionist approach to AI, a parallel thread to the [symbolic AI](/concepts/symbolic-ai/) that emerged from Dartmouth.

## What followed

In 1969 Minsky and Papert's book [*Perceptrons*](/events/perceptrons-book-1969/) analysed the limits of single-layer perceptrons. Research on neural networks declined, then revived in the 1980s with [backpropagation](/events/backpropagation-popularised-1986/), which made it practical to train networks with hidden layers.

[^r]: F. Rosenblatt, *Psychological Review* 65(6), 1958, pp. 386–408.
[^nilsson]: Nils J. Nilsson, *The Quest for Artificial Intelligence* (2009), ch. 4.
