# Query a database with an AI agent in n8n

What happens when an **AI agent** is connected to a **database** and can also use APIs and **web search**? In the video I built an **n8n workflow** to explore the idea, starting from a chat and giving an agent a choice of tools.

The demonstration uses a public database related to RNA research. The principle applies elsewhere: give the agent access to structured information, explain its tools and observe how it uses them to respond.

## From chat to agent

The workflow starts with a message in n8n chat. The message goes to an AI Agent node connected to a language model and configured with a system prompt.

The prompt assigns the agent its database task and lists the available tools. This clarifies each tool’s role: the agent can request information from connected sources as well as generate an answer.

I began with an OpenAI model, then showed how to connect a local model through Ollama. Changing the model allows comparisons of behaviour and results, taking the computer’s available resources into account.

## Three database tools

I connected several **PostgreSQL** nodes with distinct jobs:

- list tables, excluding system tables;
- retrieve a table’s structure;
- execute an **SQL query** supplied by the agent.

This separation supports a step-by-step approach. Before querying a table, it helps to know what it contains and which fields are available. The agent can then use schema information to build a more relevant query.

The test also revealed a limitation: when asked to list all tables, the answer omitted some. Inspecting node outputs and comparing them with the final answer is useful, especially when completeness and accuracy matter.

## Add memory, APIs and web search

I added simple memory to retain a window of the conversation. Within the configured limits, this lets the agent take earlier messages into account in later questions.

The database was not the only source. I added an HTTP node for an API of the service used in the demonstration and a SerpApi web-search tool. The agent could then use different tools depending on the question.

A tool’s presence does not guarantee that the agent will use it: for example, it did not necessarily activate web search for an RNA question. Inspecting execution shows which sources were actually consulted rather than inferring this from the answer alone.

## What to check

The n8n interface lets you inspect inputs, outputs and tools involved in an execution. This helps establish whether an answer came from a query, an API or a search, and identify partial results or errors.

Generating SQL with a model makes the workflow flexible, but queries and results still need checking. The demonstration uses a public database; applying a similar workflow to business data requires careful design of the data and operations made available.

The experiment shows how to assemble an agentic system from separate components: chat, model, memory and tools with defined responsibilities. From there, test the questions the system should handle and compare results with the sources actually queried.

## A conversation that tests the schema

The first PostgreSQL-tool test asked which tables were available. The agent called the schema node, but its text response did not contain the complete list. I compared the summary with the execution output: a partial result can arise from how an agent summarises data even when the node returned more.

Memory retained part of the conversation history, allowing follow-up questions without repeating everything. It does not replace checking sources. Similarly, the source API and web-search tool were additional options: their presence does not mean they were called for every response.

Evaluate three separate levels: the submitted request, tools actually called and their outputs, and the final answer. This helps identify whether a problem originates in the source, query or agent summary.

**Reference video on Data Masters:** [Original YouTube video](https://www.youtube.com/watch?v=Z0VEhr8Jk00).

## Continue reading

- [Manage Google Calendar from Telegram with an AI agent and n8n](02-agente-calendar-n8n.en.html)
- [Analysing e-commerce with SQL and business intelligence](09-sql-ecommerce.en.html)

Explore my [consulting and training services](../index.html#services).
