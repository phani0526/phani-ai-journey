---
title: "Toolformer: Language Models Can Teach Themselves to Use Tools"
summary: "Trained a language model to decide for itself when to call simple tools such as a calculator, search engine or calendar, using only a handful of demonstrations per tool."
authors: ["timo-schick"]
year: 2023
firstAvailable: "2023-02"
venue: "NeurIPS 2023"
identifiers: {"arxiv": "2302.04761"}
links: {"original": "https://arxiv.org/abs/2302.04761"}
organizations: ["meta-ai"]
introduces: ["tool-calling"]
topics: ["agentic-ai", "llms"]
problem: "Language models struggle with arithmetic, fresh facts and other things simple tools do easily."
contribution: "A self-supervised method: the model proposes API calls in its training text, keeps only those that make the following text easier to predict, and is fine-tuned on the result."
sources: [{"ref": "paper/toolformer-2023"}]
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
depth: "standard"
---
## In one sentence

A model can learn when a tool would help by checking whether the tool's answer makes the rest of the text easier to predict.

## Why it mattered

Toolformer showed that tool use could be learned by the model rather than scripted around it, an early step toward [tool calling](/concepts/tool-calling/) as a trained, built-in skill.
