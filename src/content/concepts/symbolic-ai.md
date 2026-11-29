---
title: "Symbolic AI"
summary: "The approach to AI that represents knowledge with human-readable symbols and rules and produces intelligent behaviour by manipulating them through logic and search."
kind: "field"
primaryTopic: "classical-ai"
topics: ["classical-ai"]
aliases: ["Good old-fashioned AI", "GOFAI"]
levels: ["beginner", "intermediate"]
dependsOn: ["search-algorithms", "knowledge-representation"]
relations: [{"type": "contrasts_with", "target": "concept/connectionism"}]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "stable", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "russell-norvig-2020"}, {"ref": "nilsson-2009"}]
---
## What is it?

Symbolic AI builds intelligence out of explicit symbols: words, facts and rules that a person can read. A symbolic system might store "all birds can fly" and "a penguin is a bird", and use logic to draw conclusions, or search through possible sequences of actions to reach a goal.

It was the dominant approach from the [Dartmouth workshop](/events/dartmouth-summer-research-project-1956/) in 1956 to the late 1980s, and is sometimes called "good old-fashioned AI" (GOFAI), a term coined by the philosopher John Haugeland in 1985.

## How it works

- **[Knowledge representation](/concepts/knowledge-representation/)**: facts and rules in formal languages such as logic, semantic networks or [frames](/concepts/frames/).
- **Reasoning**: deriving new facts from known ones with rules of inference.
- **[Search](/concepts/search-algorithms/)**: exploring possible states or actions, guided by heuristics, as in the [Logic Theorist](/concepts/logic-theorist/) and game-playing programs.

The underlying bet was the [physical symbol system hypothesis](/concepts/physical-symbol-system-hypothesis/): that symbol manipulation is sufficient for general intelligence.

## Strengths and limits

Symbolic systems are transparent, can explain their reasoning, and work well where knowledge can be written down precisely, as in theorem proving, planning, scheduling and [expert systems](/concepts/expert-system/). They struggle with perception, ambiguity, and the vast amount of common-sense knowledge people take for granted. Hand-writing that knowledge proved to be the main bottleneck.[^aima]

## Its later place

Symbolic methods did not disappear. Search, planning, logic and knowledge graphs remain in wide use, and combining them with neural networks ("neuro-symbolic" AI) is an active research direction. LLM-based agents that call tools, follow explicit plans or check results with formal verifiers combine both traditions. See [Agentic AI](/topics/agentic-ai/).

[^aima]: Stuart Russell and Peter Norvig, *Artificial Intelligence: A Modern Approach*, 4th edition (2020), ch. 1–3.
