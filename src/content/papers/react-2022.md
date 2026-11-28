---
title: "ReAct: Synergizing Reasoning and Acting in Language Models"
summary: "Showed that language models solve multi-step tasks better when they interleave written reasoning with actions and observations."
authors: ["shunyu-yao", "karthik-narasimhan"]
year: 2022
firstAvailable: "2022-10"
venue: "ICLR 2023"
identifiers: {"arxiv": "2210.03629"}
links: {"original": "https://arxiv.org/abs/2210.03629"}
organizations: ["princeton-university", "google-research"]
introduces: ["agent-loop"]
topics: ["agentic-ai", "llms"]
problem: "Language models could reason step by step or act in an environment, but the two abilities were studied separately."
contribution: "A prompting method that alternates thoughts, actions and observations, improving results on question answering and interactive decision-making tasks."
sources: [{"ref": "paper/react-2022"}]
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
depth: "standard"
---
## In one sentence

Let the model think out loud, act, look at what happened, and think again.

## Why it mattered

ReAct gave a simple, general recipe for language-model [agents](/concepts/ai-agent/), and the reasoning–action–observation cycle it describes underlies the [agent loop](/concepts/agent-loop/) used by most agents since. The paper's authors were at Princeton University and Google.
