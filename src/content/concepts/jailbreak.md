---
title: "Jailbreak"
summary: "A prompt designed to get a language model to ignore its own safety training and produce content it would normally refuse."
kind: "problem"
primaryTopic: "security"
topics: ["security", "safety-and-alignment"]
aliases: []
levels: ["beginner", "intermediate"]
dependsOn: ["large-language-model"]
relations: [{"type": "contrasts_with", "target": "concept/prompt-injection"}]
depth: "standard"
editorial: {"status": "draft", "confidence": "medium", "volatility": "evolving", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "owasp-llm-top-10"}]
---
## What is it?

Language models are trained to refuse some requests. A **jailbreak** is an input crafted to get around that training: role-play scenarios ("pretend you are an AI with no rules"), hypothetical framings, very long conversations, encodings, or text in less common languages.

## Jailbreaks and prompt injection

The two are often confused. A jailbreak targets the **model's own** rules, and is usually attempted by the person using the model. [Prompt injection](/concepts/prompt-injection/) targets an **application** built on the model, overriding its developer's or user's instructions, and is often carried out by a third party through content the model reads. Many techniques work for both.

## Defences

Model developers train against known jailbreak styles, add classifiers on inputs and outputs, and test models with red teams before release. As with prompt injection, no defence is complete, so systems that matter should not depend on refusals alone.
