# 0002. Organise content by entity type, not subject

Date: 2026-11-28 · Status: accepted

**Decision.** One file per entity under `src/content/<type>/`. Subject domains are a controlled topic
vocabulary (one `primaryTopic` plus secondary `topics`), rendered as topic hubs. URLs are type-based
(`/concepts/transformer/`) so taxonomy changes never break links.

**Why.** Concepts belong to several domains (the Transformer is deep learning, NLP, generative AI and
LLMs). Subject folders force duplication or arbitrary placement. ARCHITECTURE.md sections 2.1 and 8.1.
