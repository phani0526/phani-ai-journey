# 0004. Tools as an entity type; durability rules

Date: 2026-11-28 · Status: accepted

**Decision.** Add a `tools` collection for software, frameworks and platforms (PyTorch, CUDA and
similar). Add `editorial.volatility` to every entity, with default review intervals per class.
Enforce "no floating time words" with `scripts/lint-time-words.mjs`. Deliver the "AI from 2035"
idea through design and voice, with no narrator persona (owner's choice).

**Why.** The owner expanded the scope to a Wikipedia-scale encyclopedia that must stay relevant for
5 to 10 years. Tools have lifecycles that concepts do not, and undated present-tense claims are the
main way reference content goes stale. ARCHITECTURE.md section 13.
