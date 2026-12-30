# Four tools for the same automation: Manus, Cortex, Make and n8n

To compare **automation tools**, start with the same problem. In the live session with Giuseppe Mastrandrea we explored **Manus**, **Cortex**, **Make** and **n8n** through a case study: collecting information about restaurants and preparing personalised email drafts.

## From data to draft

The process started with data gathered through an external service and organised in a CSV. One step filtered records with an email address; another used the information to generate text. In the demonstration, the emails were drafts for review.

Distinguish what the data says from what a model assumes: a personalised-sounding sentence is not necessarily a verified fact about a business. **Human review** can correct generic content and unsupported assumptions before use.

## Interfaces and control

The tools took different approaches. Manus and Cortex were shown with request- and agent-oriented interfaces; Make and n8n exposed more explicit workflows and steps. In n8n, the record loop and prompt for the drafts were part of the visible configuration.

The choice depends on the control needed, available integrations and setup work. Data handling matters too: when third-party services are involved, understand where information travels and which conditions apply.

[Watch the Data Masters video](https://www.youtube.com/watch?v=Ony7sNkwvKM)

## Continue reading

- [What does an Automation Specialist do?](04-automation-specialist.en.html)
- [Manage Google Calendar from Telegram with an AI agent and n8n](02-agente-calendar-n8n.en.html)

Explore my [consulting and training services](../index.html#services).
