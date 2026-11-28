---
title: "AlphaGo defeats Lee Sedol"
summary: "DeepMind's AlphaGo, combining deep neural networks, reinforcement learning and tree search, beat Go champion Lee Sedol 4–1 in Seoul."
date: {"start": "2016-03-09", "end": "2016-03-15", "precision": "day"}
category: "competition"
eras: ["deep-learning"]
lanes: ["reinforcement-learning", "neural-networks"]
people: [{"ref": "lee-sedol", "role": "opponent"}, {"ref": "david-silver", "role": "lead researcher"}, {"ref": "demis-hassabis", "role": "DeepMind co-founder"}]
organizations: [{"ref": "deepmind", "role": "developer"}]
papers: ["silver-2016-alphago"]
keyIdeas: ["reinforcement-learning", "monte-carlo-tree-search", "deep-learning"]
topics: ["reinforcement-learning", "deep-learning"]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "paper/silver-2016-alphago"}, {"ref": "russell-norvig-2020"}]
---
## What happened

In March 2016 in Seoul, DeepMind's AlphaGo beat Lee Sedol, one of the strongest Go players of the preceding decade, by four games to one. A few months earlier, in October 2015, it had beaten European champion Fan Hui 5–0, results published in *Nature* in January 2016.[^s]

## How it worked

Go has far too many possible positions for the brute-force search that worked for [Deep Blue](/events/deep-blue-defeats-kasparov-1997/). AlphaGo combined [Monte Carlo tree search](/concepts/monte-carlo-tree-search/) with two deep neural networks: a policy network that suggested promising moves and a value network that estimated who was winning. The networks were trained first on records of human games and then improved through [reinforcement learning](/topics/reinforcement-learning/) from games against itself.[^s]

## Why it mattered

Many experts had expected a machine to beat a top professional at Go to be at least a decade away. Move 37 of the second game, which commentators initially judged a mistake, became a symbol of a system finding strategies humans had not. Successors (AlphaGo Zero, 2017, and AlphaZero) learned without human game records.

[^s]: D. Silver et al., "Mastering the Game of Go with Deep Neural Networks and Tree Search", *Nature* 529 (2016), pp. 484–489.
