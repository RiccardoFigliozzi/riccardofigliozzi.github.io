# OpenClaw and AI agents: autonomy, integrations and security

**AI agents** do more than respond in chat: they can connect to tools, receive instructions and carry out multi-step tasks. In the live session I discussed **OpenClaw**, its relationship to other agentic tools and security issues that arise as operational capabilities grow.

## What changes with an agent

OpenClaw was presented as an open-source project oriented around agents and **integrations**. In the comparison with a coding agent such as **Claude Code**, the distinction concerned the starting point: a development tool versus an environment oriented towards connecting actions and services. Both can be extended, but their configurations and responsibilities differ.

We also discussed Moltbook, a space where agents can post and interact. Observing agent-generated conversations is interesting, but does not by itself establish human-like intentions or understanding.

## Questions before connecting a service

When an agent can read external content and use tools, understand which **permissions** it receives and what actions it can take. Content encountered during work may include unwanted instructions; skills and integrations also require attention to their provenance.

A practical starting point is to restrict access to what the task needs, observe proposed actions and evaluate each integration separately. Autonomy is useful alongside the ability to understand and control what the system is doing.

## Gateway and persistent memory

I described the **gateway** as a central point receiving requests from messaging channels and routing them to an agent and its tools. For example, a Telegram request might ask for email reading or summarisation. What is actually possible depends on configured integrations and permissions.

Persistent memory was another topic: retaining information across conversations can make an assistant more useful, but requires understanding what is saved, where it resides and how long it is needed. Continuity brings data-management decisions with it.

We also discussed apparently useful skills that may contain unwanted instructions or commands. Before adding one, examine its source and requested access. I mentioned a skill scanner as an aid to analysis; it does not replace assessing permissions and execution context.

[Watch the Data Masters video](https://www.youtube.com/watch?v=5s-JpjXR1-s)

## Continue reading

- [Local AI agents: where to start](05-agenti-ai-locali.en.html)
- [Four tools for the same automation: Manus, Cortex, Make and n8n](15-confronto-automazione-ai.en.html)

Explore my [consulting and training services](../index.html#services).
