---
title: "Deep Blue defeats Kasparov"
summary: "IBM's Deep Blue beat world chess champion Garry Kasparov 3½–2½ in a six-game match in New York, the first match loss by a reigning world champion to a computer under tournament conditions."
date: {"start": "1997-05-03", "end": "1997-05-11", "precision": "day"}
category: "competition"
eras: ["statistical-ml"]
lanes: ["symbolic-ai", "hardware"]
people: [{"ref": "garry-kasparov", "role": "opponent"}, {"ref": "feng-hsiung-hsu", "role": "developer"}, {"ref": "murray-campbell", "role": "developer"}]
organizations: [{"ref": "ibm", "role": "developer"}]
keyIdeas: ["game-tree-search"]
topics: ["classical-ai", "infrastructure"]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "ibm-deep-blue"}, {"ref": "russell-norvig-2020"}]
---
## What happened

In May 1997 in New York, IBM's Deep Blue won a six-game rematch against Garry Kasparov by 3½ points to 2½, having lost their first match in 1996.[^ibm]

## How it worked

Deep Blue relied on [game-tree search](/concepts/game-tree-search/): it looked ahead through enormous numbers of possible move sequences, around 200 million positions per second using custom chess chips, and scored positions with an evaluation function tuned with grandmaster input. It did not learn in the way later systems did.[^aima]

## Why it mattered

Chess had been treated as a benchmark of intelligence since the 1950s, and the result was a major public moment for AI. It also showed the limits of the comparison: Deep Blue won by specialised search and hardware, not by playing chess the way people do, and its methods did not transfer to other problems. The game of Go, where brute-force search was far less effective, remained out of reach until [AlphaGo](/events/alphago-defeats-lee-sedol-2016/) in 2016.

[^ibm]: IBM, "Deep Blue" (company history page).
[^aima]: Stuart Russell and Peter Norvig, *Artificial Intelligence: A Modern Approach*, 4th edition (2020), ch. 5.
