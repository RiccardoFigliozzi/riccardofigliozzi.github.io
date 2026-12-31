# Local AI agents: where to start

Running an **AI agent** on your own computer lets you experiment with models and tools without necessarily relying on a remote service for every step. In the live session I demonstrated tests with agents and **local models**, comparing them with cloud tools.

## A model and an agent are different

A model generates responses; an agent can use it with tools to perform a sequence of actions. In the example, the agent could read files and retain session memory. The chosen model needs to support the requested operations, including tool use where applicable.

One tool presented was Hermes Agent, which can use local models. I also discussed **persistent memory** and connecting the agent to messaging channels, for example by installing it on a server. A remote server differs from running on your own computer: assess where data resides based on the actual configuration.

## The practical constraint: resources

Model choice depends on **hardware** and available time. In one test, a larger model became so slow that waiting for completion was not useful. Test your own use case: a model fitting into memory is not necessarily fast enough for daily work.

## One experiment at a time

Start with a bounded task, inspect which files and tools are accessible, and compare quality and speed with other solutions. Local execution may provide greater control over the environment, but **permissions**, connections and configured services remain part of the design.

## An operational brief as a test

To compare models I used three documents with different roles: a client brief, a technical plan and a risk register. The request was an **operational brief for internal review**, highlighting information, risks and actions. I first produced a reference result with a cloud tool, then repeated the task with the agent and local models.

This is more informative than a generic chat question. To compare outputs, check that both systems received the same documents, actually read them and did not miss an important source. The video showed the agent’s work plan and a file-reading operation. Fluent text alone does not establish that every document was interpreted correctly.

## Local models, components and integrations

“Local” needs to be considered for each component. The model may run on the computer while the agent uses plugins, connectors or services that communicate externally. Similarly, installing an agent on a VPS may make it available to a messaging bot, but moves execution to a remote server. Identify where the model, memory, files and connected services reside before choosing an architecture.

I also showed a small model-generated local CRM with contact operations and export. The comparison with another model’s result considered speed and output. This evaluates the whole task: not merely whether a model starts, but whether it completes the requested actions in an acceptable time and produces something verifiable.

## What to compare in the brief

In the three-document test, the reference and local result had the same task: read the client brief, technical plan and risk register for an internal review. Start with simple questions: are the documented risks identified? Are source statements distinguished from suggested actions? Can a reader return to the source?

I showed the agent planning and invoking a file-reading tool. Check that step before judging the summary: if an attachment was not read, even fluent text can be incomplete. Compare total time, including model loading.

The CRM experiment suggests another criterion: test the declared features. Adding, editing and exporting contacts are different operations; a visible button alone does not establish that each works.

[Watch the Data Masters video](https://www.youtube.com/watch?v=A8IH7335DGc)

## Continue reading

- [Query a database with an AI agent in n8n](03-agente-database-n8n.en.html)
- [OpenClaw and AI agents: autonomy, integrations and security](12-openclaw-agenti-sicurezza.en.html)

Explore my [consulting and training services](../index.html#services).
