---
title: "Expert system"
summary: "A program that captures the knowledge of human specialists as if-then rules and uses it to give advice or make decisions in a narrow domain. The main commercial form of AI in the 1980s."
kind: "system"
primaryTopic: "classical-ai"
topics: ["classical-ai"]
levels: ["beginner", "intermediate"]
dependsOn: ["knowledge-representation", "symbolic-ai"]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "russell-norvig-2020"}, {"ref": "nilsson-2009"}]
---
## What is it?

An expert system has two parts: a **knowledge base** of facts and if-then rules obtained by interviewing experts ("if the infection is gram-negative and … then suggest …"), and an **inference engine** that chains rules together to reach conclusions and can explain which rules it used.

## History

Research systems in the 1970s, such as DENDRAL (chemistry) and MYCIN (diagnosis of blood infections) at Stanford, showed the approach could match specialists on narrow tasks. [R1/XCON](/events/xcon-expert-system-1980/), used by Digital Equipment Corporation from 1980, made expert systems a business, and by the mid-1980s many large companies had built them.[^nilsson]

## Why they declined

Building and maintaining the rules by hand (the "knowledge acquisition bottleneck") was slow and expensive, and systems failed abruptly on cases their rules did not cover. These problems contributed to the [second AI winter](/events/second-ai-winter-1987/) from 1987.[^aima]

## Legacy

Rule-based systems are still widely used in business software, often without the "AI" label. The lesson that knowledge cannot easily be hand-coded pushed the field toward [machine learning](/concepts/machine-learning/).

[^nilsson]: Nils J. Nilsson, *The Quest for Artificial Intelligence* (2009), ch. 22.
[^aima]: Stuart Russell and Peter Norvig, *Artificial Intelligence: A Modern Approach*, 4th edition (2020), section 1.3.
