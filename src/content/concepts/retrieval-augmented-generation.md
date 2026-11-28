---
title: "Retrieval-augmented generation (RAG)"
summary: "A technique that improves a language model's answers by first searching a collection of documents and putting the relevant passages into the model's input."
kind: "technique"
primaryTopic: "agentic-ai"
topics: ["agentic-ai", "llms", "nlp"]
aliases: ["RAG", "Retrieval augmentation"]
levels: ["beginner", "intermediate", "advanced"]
dependsOn: ["embeddings", "large-language-model"]
relations: [{"type": "responds_to", "target": "concept/hallucination"}]
depth: "standard"
introducedIn: "rag-2020"
editorial: {"status": "draft", "confidence": "high", "volatility": "stable", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "paper/rag-2020"}]
---
## What is it?

A language model answers from what it absorbed during training, which may be out of date, incomplete or wrong, and it can't tell you where an answer came from. **Retrieval-augmented generation** adds a lookup step: before answering, the system searches a trusted collection of documents for passages relevant to the question, and gives those passages to the model along with the question. The model then answers from the material in front of it and can cite it.

It is the difference between a closed-book and an open-book exam.

## How does it work?

1. **Prepare.** Split the documents into chunks and turn each chunk into an [embedding](/concepts/embeddings/), a vector that captures its meaning. Store them in an index.
2. **Retrieve.** Turn the user's question into an embedding and find the chunks with the most similar vectors. Many systems combine this with ordinary keyword search, and re-rank the results.
3. **Generate.** Put the best chunks into the prompt with an instruction such as "answer using only these sources, and cite them", and let the model answer.

## Origins

The name comes from a 2020 paper by Patrick Lewis and colleagues at Facebook AI Research, which joined a neural retriever to a sequence-to-sequence generator and trained them together for knowledge-heavy tasks such as open-domain question answering.[^rag] The term has since broadened to cover almost any system that retrieves text and puts it in a model's context, usually without joint training.

## In agents

In an [agent](/concepts/ai-agent/), retrieval is often just one tool among many: the model decides when to search, what to search for, and whether to search again after reading the results. This is sometimes called *agentic RAG*.

## Limitations

- **Garbage in, garbage out.** If retrieval misses the right passage, the model may answer from memory anyway, or say nothing useful.
- **Retrieval is an attack surface.** Retrieved documents are untrusted input. A document containing hidden instructions can hijack the model: [indirect prompt injection](/concepts/indirect-prompt-injection/).
- **It reduces, not removes, [hallucination](/concepts/hallucination/).** Models can still misread or misquote their sources.

[^rag]: P. Lewis et al., "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks", *Advances in Neural Information Processing Systems 33* (2020). arXiv:2005.11401.
