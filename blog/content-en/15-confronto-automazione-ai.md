# Four tools for the same automation: Manus, Cortex, Make and n8n

To compare **automation tools**, start with the same problem. In the live session with Giuseppe Mastrandrea we explored **Manus**, **Cortex**, **Make** and **n8n** through a case study: collecting information about restaurants and preparing personalised email drafts.

## From data to draft

The process started with data gathered through an external service and organised in a CSV. One step filtered records with an email address; another used the information to generate text. In the demonstration, the emails were drafts for review.

Distinguish what the data says from what a model assumes: a personalised-sounding sentence is not necessarily a verified fact about a business. **Human review** can correct generic content and unsupported assumptions before use.

## Interfaces and control

The tools took different approaches. Manus and Cortex were shown with request- and agent-oriented interfaces; Make and n8n exposed more explicit workflows and steps. In n8n, the record loop and prompt for the drafts were part of the visible configuration.

The choice depends on the control needed, available integrations and setup work. Data handling matters too: when third-party services are involved, understand where information travels and which conditions apply.

## How the case study was prepared

The test used restaurant-business information to prepare personalised automation proposals. Data from an external service could include business name, additional information and, where available, an email address. Before generating drafts, decide which records contain the minimum information to process.

The Manus comparison exposed a concrete limitation of the configuration shown: a direct connector to the collection service was unavailable in the interface used. Passing data as a file, uploaded to the conversation or accessible through Drive, was discussed instead. The demo created Gmail drafts through an integration; creating a draft differs from sending it and permits review.

## Comparing control and consumption

With Cortex I showed CSV upload and filtering for records with email addresses. In n8n the loop, fields and model instructions were visible steps. The prompt requested a proposal adapted to the recipient, but the text still needed review: vague information or unsupported assumptions can sound persuasive without being correct.

In the Make discussion we also considered the cost of operations across records and model usage. This is not a permanent price comparison: plans and rates change. The useful method is to measure a small sample, inspect the output and identify the human work that remains.

## What differs across the four tools

In the Manus demo, one challenge was getting collected data into the system because the direct connector was unavailable in the shown interface. A file could be uploaded or made accessible through Drive. Gmail integration created drafts: distinguish that step from text generation and from any later send.

Cortex received the CSV and filtered records with email addresses. In Giuseppe’s Make test, integrations and execution/error visibility offered more control. In n8n I showed a loop passing each business’s data to the model with instructions about audience and proposal content.

The comparison reflects the configurations and versions shown. For your own process, repeat the same task on a small sample: check data access, draft quality, required intervention and operations consumed. A generic ranking reveals less than a test of the actual workflow.

[Watch the Data Masters video](https://www.youtube.com/watch?v=Ony7sNkwvKM)

## Continue reading

- [What does an Automation Specialist do?](04-automation-specialist.en.html)
- [Manage Google Calendar from Telegram with an AI agent and n8n](02-agente-calendar-n8n.en.html)

Explore my [consulting and training services](../index.html#services).
