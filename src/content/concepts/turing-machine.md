---
title: "Turing machine"
summary: "An abstract model of computation, introduced by Alan Turing in 1936: a device that reads and writes symbols on an unbounded tape according to a finite table of rules."
kind: "idea"
primaryTopic: "foundations"
topics: ["foundations"]
levels: ["beginner", "intermediate"]
introducedIn: "on-computable-numbers-1936"
relations: [{"type": "related_to", "target": "concept/halting-problem"}, {"type": "related_to", "target": "concept/computability"}]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "paper/on-computable-numbers-1936"}, {"ref": "copeland-2004"}]
---
## What is it?

A Turing machine is an imaginary device that captures what it means to compute by following rules. It has a tape divided into cells, a head that reads and writes one cell at a time, and a finite table of rules saying what to do next given the current state and the symbol under the head. [Alan Turing](/people/alan-turing/) described it in 1936 to answer a question in the foundations of mathematics.[^t]

## Why it matters

- **It defines computability.** The Church–Turing thesis holds that anything that can be computed by a step-by-step procedure can be computed by a Turing machine. This gives a precise boundary between what computers can and cannot do in principle.
- **It shows limits.** Turing proved that some problems, such as deciding whether an arbitrary program will ever stop (the [halting problem](/concepts/halting-problem/)), cannot be solved by any machine.
- **Universal machines.** One Turing machine can simulate any other if given its rules as input. This is the theoretical basis of the general-purpose, stored-program computer.[^c]

## Connection to AI

Every AI system runs on a computer and is therefore subject to the limits Turing identified. Debates about whether minds are computational, and whether machines can do everything minds do, start from this model.

[^t]: A. M. Turing, "On Computable Numbers, with an Application to the Entscheidungsproblem", *Proceedings of the London Mathematical Society* 2(42), 1936–37.
[^c]: B. Jack Copeland (ed.), *The Essential Turing* (2004).
