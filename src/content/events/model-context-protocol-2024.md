---
title: "The Model Context Protocol is released"
shortTitle: "MCP released"
summary: "Anthropic open-sourced the Model Context Protocol, a standard way to connect AI applications to tools and data sources."
date: {"start": "2024-11-25", "precision": "day"}
category: "product"
eras: ["agentic-era"]
lanes: ["nlp", "organizations"]
organizations: [{"ref": "anthropic", "role": "developer"}]
keyIdeas: ["model-context-protocol", "tool-calling"]
topics: ["agentic-ai", "infrastructure"]
depth: "standard"
sources: [{"ref": "anthropic-mcp-2024"}]
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
---
## What happened

On 25 November 2024 Anthropic released the Model Context Protocol (MCP) as an open standard, with a specification, software development kits and a set of example servers for common systems.[^a]

## Why it matters

MCP replaced many one-off integrations with one protocol: a tool wrapped once as an MCP server can be used by any application that supports the protocol. Adoption by other AI developers during 2025 made it a common way to connect [agents](/concepts/ai-agent/) to tools. See [Model Context Protocol](/concepts/model-context-protocol/).

[^a]: Anthropic, "Introducing the Model Context Protocol" (25 November 2024).
