---
title: "On Computable Numbers, with an Application to the Entscheidungsproblem"
summary: "Turing's 1936 paper that defined computation with the Turing machine, described a universal machine, and proved that some mathematical problems cannot be decided mechanically."
authors: ["alan-turing"]
year: 1936
venue: "Proceedings of the London Mathematical Society, series 2, vol. 42 (1936–37), pp. 230–265"
identifiers: {"doi": "10.1112/plms/s2-42.1.230"}
links: {"original": "https://doi.org/10.1112/plms/s2-42.1.230"}
introduces: ["turing-machine", "computability", "halting-problem"]
topics: ["foundations"]
problem: "Hilbert's Entscheidungsproblem: is there a mechanical method to decide whether any statement of first-order logic is provable?"
contribution: "A precise model of mechanical computation, the universal machine, and a proof that no general decision method exists."
sources: [{"ref": "paper/on-computable-numbers-1936"}, {"ref": "copeland-2004"}]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
---
## In one sentence

To show that some mathematical questions cannot be settled by any mechanical procedure, Turing first defined precisely what a mechanical procedure is, and in doing so invented the theoretical computer.

## The main ideas

- **The [Turing machine](/concepts/turing-machine/)**, a minimal model of step-by-step computation.
- **The universal machine**, which can simulate any Turing machine from a description of it: the idea of a programmable, stored-program computer.
- **Uncomputability**: some well-defined problems, such as deciding whether a given machine will ever stop (now called the [halting problem](/concepts/halting-problem/)), cannot be solved by any machine. From this, Turing showed the Entscheidungsproblem has no solution.

Alonzo Church reached the same negative answer independently using the lambda calculus, published slightly earlier in 1936; Turing added an appendix showing the two notions of computability are equivalent.

## Why it mattered

It is a founding document of computer science. For AI, it established both the power of general-purpose computation and its absolute limits. See [Alan Turing](/people/alan-turing/).
