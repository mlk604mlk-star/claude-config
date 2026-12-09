---
name: intelligent-discovery
description: Use at the start of any vague, broad, or multi-part request ("help me grow X", "make content for Y", "figure out what we need"). Clarifies the goal, inventories available inputs, agents, skills and connectors, and produces a scoped plan before any work starts.
---

# Intelligent discovery

Goal: spend two minutes understanding the job so no one spends two hours on the wrong one.

## Steps
1. **Restate** the request as: outcome · audience · deadline · definition of done.
2. **Inventory what exists** (do these in parallel):
   - Project files: `.agents/product-marketing.md`, `research/`, `brand/`, previous outputs.
   - Handoffs: `~/.claude/projects/project-handoffs/*.md` matching this project.
   - Capabilities: agents in `~/.claude/agents/`, skills available this session, and which
     MCP connectors are actually connected (check `~/.claude/reports/integration-audit.md`,
     then trust the live session over the report).
3. **Find the gaps** that would change the plan. Ask at most 3 questions, each with a
   recommended default, in one message. If the defaults are safe, state them and proceed.
4. **Route** using the table in `~/.claude/CLAUDE.md`. For multi-department work, send the
   scoped request to `general-manager` for a plan.
5. **Confirm spend**: list any paid generations or external API calls the plan needs.

## Output
```
GOAL:
KNOWN / ASSUMED / MISSING:
CAPABILITIES AVAILABLE: (agents, skills, connectors - and which needed ones are down)
PLAN: (numbered; parallel groups marked)
NEXT ACTION:
```

Do not start production inside this skill. Its output is a plan.
