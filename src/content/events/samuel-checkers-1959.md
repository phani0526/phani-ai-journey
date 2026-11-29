---
title: "Samuel's checkers program learns to play"
summary: "Arthur Samuel at IBM published a study of a checkers program that improved by playing against itself, and helped popularise the phrase \"machine learning\"."
date: {"start": "1959", "precision": "year"}
category: "publication"
eras: ["early-ai"]
lanes: ["statistical-ml", "reinforcement-learning"]
people: [{"ref": "arthur-samuel", "role": "author"}]
organizations: [{"ref": "ibm"}]
papers: ["samuel-1959"]
keyIdeas: ["machine-learning", "game-tree-search"]
topics: ["machine-learning", "reinforcement-learning"]
depth: "standard"
editorial: {"status": "draft", "confidence": "medium", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "paper/samuel-1959"}, {"ref": "nilsson-2009"}]
---
## What happened

Arthur Samuel, an IBM engineer and Dartmouth participant, had been developing a checkers-playing program since the early 1950s. His 1959 paper "Some Studies in Machine Learning Using the Game of Checkers" described how it improved through experience: it searched ahead through possible moves, scored positions with a weighted formula, and adjusted those weights based on the outcomes of play, including games against itself.[^s]

## Why it mattered

It was one of the first programs to show that a computer could learn to perform a task better than the person who programmed it, and the paper's title helped establish "[machine learning](/topics/machine-learning/)" as a name for the field. Its method of adjusting a position evaluation toward later, better-informed estimates anticipated temporal-difference learning in [reinforcement learning](/topics/reinforcement-learning/).[^nilsson]

[^s]: A. L. Samuel, *IBM Journal of Research and Development* 3(3), 1959, pp. 210–229.
[^nilsson]: Nils J. Nilsson, *The Quest for Artificial Intelligence* (2009), ch. 4.
