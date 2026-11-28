---
title: "Expert systems go to work: R1/XCON"
summary: "R1 (later XCON), built at Carnegie Mellon for Digital Equipment Corporation, configured computer orders using thousands of rules and became the best-known commercial success of the expert systems boom."
date: {"start": "1980", "precision": "year"}
category: "product"
eras: ["expert-systems"]
lanes: ["symbolic-ai", "organizations"]
people: [{"ref": "john-mcdermott", "role": "developer"}]
organizations: [{"ref": "carnegie-mellon-university", "role": "developer"}, {"ref": "digital-equipment-corporation", "role": "user"}]
keyIdeas: ["expert-system"]
topics: ["classical-ai"]
depth: "standard"
editorial: {"status": "draft", "confidence": "medium", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "nilsson-2009"}, {"ref": "russell-norvig-2020"}]
---
## What happened

John McDermott at Carnegie Mellon University built R1 to configure orders for Digital Equipment Corporation's VAX computers, a task that required knowing which of many components were compatible. The system encoded the knowledge of human experts as if-then rules. DEC began using it in 1980 under the name XCON, and over the following years it grew to thousands of rules.[^nilsson]

## Why it mattered

R1/XCON showed that narrow, knowledge-based AI could save a large company real money, and it helped launch the commercial [expert system](/concepts/expert-system/) boom of the 1980s. Earlier research systems such as MYCIN, developed at Stanford in the 1970s to recommend treatments for blood infections, had already shown the approach, but XCON made it a business.[^aima]

## What followed

By the late 1980s expert systems proved expensive to maintain: every new situation needed new hand-written rules, and they failed badly outside their narrow domain. Disappointment contributed to the [second AI winter](/events/second-ai-winter-1987/).

[^nilsson]: Nils J. Nilsson, *The Quest for Artificial Intelligence* (2009), ch. 22.
[^aima]: Stuart Russell and Peter Norvig, *Artificial Intelligence: A Modern Approach*, 4th edition (2020), section 1.3.
