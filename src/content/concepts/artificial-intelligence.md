---
title: "Artificial intelligence"
summary: "The field that studies and builds machines able to perform tasks that would require intelligence if people did them, such as reasoning, learning, perceiving and using language."
kind: "field"
primaryTopic: "classical-ai"
topics: ["classical-ai", "agi-and-future", "machine-learning"]
aliases: ["AI"]
levels: ["beginner", "intermediate"]
introducedIn: "dartmouth-proposal-1955"
relations: [{"type": "contrasts_with", "target": "concept/machine-learning", "note": "machine learning is one approach within AI"}]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "stable", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "russell-norvig-2020"}, {"ref": "paper/dartmouth-proposal-1955"}]
---
## What is it?

Artificial intelligence (AI) is both a goal and a field of research. The goal is to build machines that can do things we associate with intelligence: solve problems, learn from experience, understand language, recognise what they see, and act sensibly in the world. The field is everything people have tried in pursuit of that goal since the term was coined in 1955.[^dart]

There is no single agreed definition. Textbooks distinguish four ways of framing it: systems that *think like humans*, *act like humans*, *think rationally* or *act rationally*. The most widely used modern textbook adopts the last: AI is the study of agents that act to achieve the best expected outcome.[^aima]

## Main approaches

- **[Symbolic AI](/concepts/symbolic-ai/)**: represent knowledge as symbols and rules, and reason with them. Dominant from the 1950s to the 1980s.
- **[Machine learning](/concepts/machine-learning/)**: let systems learn patterns from data instead of being programmed with rules. Dominant from the 1990s.
- **[Neural networks](/concepts/neural-network/) and [deep learning](/topics/deep-learning/)**: a family of machine learning methods loosely inspired by the brain, dominant since about 2012.

These are not strictly successive; they developed in parallel and are often combined. See the [history](/history/).

## Narrow and general

Almost all AI systems built so far are *narrow*: good at specific tasks. Whether and how to build *general* intelligence, comparable to human flexibility, is the subject of [AGI & the Future](/topics/agi-and-future/).

## Common misconceptions

- **"AI means robots."** Most AI is software. Robotics is one area of AI.
- **"AI is one technology."** It is a family of very different methods.
- **The "AI effect."** Once a problem is solved (chess, route planning, spam filtering), it is often no longer called AI, which makes the field's progress look smaller than it is.

[^dart]: McCarthy, Minsky, Rochester and Shannon, "A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence" (1955).
[^aima]: Stuart Russell and Peter Norvig, *Artificial Intelligence: A Modern Approach*, 4th edition (2020), ch. 1.
