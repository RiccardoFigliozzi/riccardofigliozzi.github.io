# Local AI agents: where to start

Running an **AI agent** on your own computer lets you experiment with models and tools without necessarily relying on a remote service for every step. In the live session I demonstrated tests with agents and **local models**, comparing them with cloud tools.

## A model and an agent are different

A model generates responses; an agent can use it with tools to perform a sequence of actions. In the example, the agent could read files and retain session memory. The chosen model needs to support the requested operations, including tool use where applicable.

One tool presented was Hermes Agent, which can use local models. I also discussed **persistent memory** and connecting the agent to messaging channels, for example by installing it on a server. A remote server differs from running on your own computer: assess where data resides based on the actual configuration.

## The practical constraint: resources

Model choice depends on **hardware** and available time. In one test, a larger model became so slow that waiting for completion was not useful. Test your own use case: a model fitting into memory is not necessarily fast enough for daily work.

## One experiment at a time

Start with a bounded task, inspect which files and tools are accessible, and compare quality and speed with other solutions. Local execution may provide greater control over the environment, but **permissions**, connections and configured services remain part of the design.

## Compare the same task across models

In the live session I gave an agent documents to read for an operational brief. The flow showed a file-reading tool and task planning before the output. Repeating a similar request across models helps compare not only final text but also speed and tool-use capability.

The machine matters: available memory, GPU and disk space affect which models can load and how quickly they respond. I stopped a test with a larger model after a long wait. The test is useful because it exposes an operational limit rather than only the best result.

We also discussed **plugins** for capabilities such as web search. They are additional components, so their source and permissions deserve attention; being able to install one does not mean every project needs it.

[Watch the Data Masters video](https://www.youtube.com/watch?v=A8IH7335DGc)

## Continue reading

- [Query a database with an AI agent in n8n](03-agente-database-n8n.en.html)
- [OpenClaw and AI agents: autonomy, integrations and security](12-openclaw-agenti-sicurezza.en.html)

Explore my [consulting and training services](../index.html#services).
