---
title: "Reinforcement Learning"
summary: "Learning to act by trial, error and reward, from early theory to game-playing systems and RLHF."
order: 70
startHere: ["markov-decision-process", "reinforcement-learning", "monte-carlo-tree-search"]
openQuestions: ["How can agents learn efficiently from few interactions, as people do?", "How do we specify rewards that capture what we actually want, without the agent exploiting loopholes (reward hacking)?"]
related: ["machine-learning", "agentic-ai", "safety-and-alignment"]
editorial: {"status": "draft", "volatility": "evolving", "authors": ["phani"], "created": "2026-11-28"}
---

Reinforcement learning (RL) is learning by doing. An agent takes actions in an environment, receives rewards, and learns a policy that maximises reward over time. It has roots in psychology and optimal control, and in early programs such as [Samuel's checkers player](/events/samuel-checkers-1959/).

Combined with deep networks, RL produced [AlphaGo](/events/alphago-defeats-lee-sedol-2016/). It is also central to modern language models: RLHF and related methods use rewards to shape model behaviour, and RL is used to train models to reason and act as agents.
