---
title: "Agent loop"
summary: "The repeating cycle at the heart of an AI agent: the model decides on an action, the harness carries it out, and the result is fed back to the model."
kind: "technique"
primaryTopic: "agentic-ai"
topics: ["agentic-ai"]
aliases: ["Agentic loop", "Observe-think-act loop"]
levels: ["beginner", "intermediate"]
dependsOn: ["tool-calling"]
relations: [{"type": "part_of", "target": "concept/ai-agent"}]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "stable", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "anthropic-effective-agents-2024"}, {"ref": "paper/react-2022"}]
---
## What is it?

The agent loop is the small piece of ordinary code that turns a language model into an [agent](/concepts/ai-agent/). In outline:

```text
context = [instructions, tool descriptions, goal]
loop:
    reply = model(context)
    if reply is a final answer: stop
    for each tool call in reply:
        result = run_tool(call)        # the harness acts, not the model
        context.append(call, result)
    if a limit is reached: stop and report
```

The model is called again and again, each time with everything that has happened so far.

## Why it matters

Every property of an agent depends on choices made in this loop:

- **Stopping.** When is the task done? Agents need limits on steps, time and cost so a confused model can't run forever.
- **Permissions.** Before running a tool call, the harness can check it against rules, or ask a person. This is where [human-in-the-loop](/concepts/human-in-the-loop/) approval lives.
- **Context.** Each pass adds to the history. Once it grows too long, the loop has to summarise, trim or store parts of it elsewhere; see [context engineering](/concepts/context-engineering/).
- **Errors.** A failed tool call should come back to the model as an observation it can react to, not crash the loop.

## Origins

The cycle of perceive, decide and act is the classical definition of an agent in AI textbooks.[^aima] For language models, the ReAct paper (2022) made the pattern of alternating reasoning, actions and observations explicit.[^react]

[^aima]: Stuart Russell and Peter Norvig, *Artificial Intelligence: A Modern Approach*, 4th edition (2020), ch. 2.
[^react]: S. Yao et al., "ReAct: Synergizing Reasoning and Acting in Language Models", arXiv:2210.03629 (2022).
