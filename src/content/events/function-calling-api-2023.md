---
title: "Function calling arrives in a major model API"
shortTitle: "Function calling API"
summary: "OpenAI added function calling to its API, letting developers describe functions that models could choose to call with structured arguments. Tool use became a standard model feature."
date: {"start": "2023-06-13", "precision": "day"}
category: "product"
eras: ["generative-era"]
lanes: ["nlp", "organizations"]
organizations: [{"ref": "openai", "role": "developer"}]
keyIdeas: ["tool-calling"]
topics: ["agentic-ai", "llms"]
depth: "standard"
sources: [{"ref": "openai-function-calling-2023"}]
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
---
## What happened

On 13 June 2023 OpenAI announced function calling in its API. Developers could describe functions using JSON Schema, and models fine-tuned for the purpose would decide when a function was needed and reply with JSON arguments for it, instead of prose.[^o]

## Why it matters

Research had already shown language models could use tools. Function calling made it a reliable, everyday building block, and other model providers offered equivalents soon afterward. It is a step from chat assistants toward [agents](/concepts/ai-agent/). See [tool calling](/concepts/tool-calling/).

[^o]: OpenAI, "Function calling and other API updates" (13 June 2023).
