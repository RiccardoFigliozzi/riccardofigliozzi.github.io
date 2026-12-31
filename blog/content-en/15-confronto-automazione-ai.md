# Four tools for the same automation: Manus, Cortex, Make and n8n

To compare **automation tools**, start with the same problem. In the live session with Giuseppe Mastrandrea we explored **Manus**, **Cortex**, **Make** and **n8n** through a case study: collecting information about restaurants and preparing personalised email drafts.

## From data to draft

The process started with data gathered through an external service and organised in a CSV. One step filtered records with an email address; another used the information to generate text. In the demonstration, the emails were drafts for review.

Distinguish what the data says from what a model assumes: a personalised-sounding sentence is not necessarily a verified fact about a business. **Human review** can correct generic content and unsupported assumptions before use.

## Interfaces and control

The tools took different approaches. Manus and Cortex were shown with request- and agent-oriented interfaces; Make and n8n exposed more explicit workflows and steps. In n8n, the record loop and prompt for the drafts were part of the visible configuration.

The choice depends on the control needed, available integrations and setup work. Data handling matters too: when third-party services are involved, understand where information travels and which conditions apply.

## The same request across tools

The use case started with local-business information collected through an external service. In the Cortex test I uploaded a CSV and requested only records with an email address before creating drafts. In n8n the process was expressed as steps, including a loop over records and a prompt using available fields.

The prompt described the audience, problem and proposed action. This gives drafts structure but does not guarantee a generated sentence is true of a business: check each reference against the collected data.

The Make discussion also distinguished **workflow operations from model usage**: processing many records and calling a model can affect consumption differently depending on the plan and services. Before scaling to many contacts, test a few cases and check actual results and costs.

[Watch the Data Masters video](https://www.youtube.com/watch?v=Ony7sNkwvKM)

## Continue reading

- [What does an Automation Specialist do?](04-automation-specialist.en.html)
- [Manage Google Calendar from Telegram with an AI agent and n8n](02-agente-calendar-n8n.en.html)

Explore my [consulting and training services](../index.html#services).
