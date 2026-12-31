# What does an Automation Specialist do?

Automating a **process** starts with real work: understanding which tasks repeat, what information is involved and what result the people using it need. In a conversation with Giuseppe Mastrandrea, we discussed the **Automation Specialist** role from this perspective.

## From process map to workflow

An automation might start with an email containing attachments, extract information and produce a report. A periodic summary or request handling can also be a useful candidate. There is no need to start with the most complex case: first identify a sequence clear enough to describe and verify.

Tools discussed included **Power Automate** and Copilot Studio for Microsoft ecosystem processes, **n8n** for integrating services, and coding agents for tasks requiring more control over code. The choice depends on existing systems and available skills.

## Measuring the result

A working demo is only a starting point. To assess value, compare before and after: how long the task took, how long it takes now and whether **output quality** remains adequate. Measure the complete work, including human checks and corrections.

## Data and responsibility

Putting a workflow into daily use requires attention to business data, permissions and risks connected to instructions received by models. Good automation makes clear who controls it, which information it uses and when human intervention is needed. The goal is a reliable process rather than adding AI to every step.

## A method for moving from process to automation

The specialist’s first job is to make the process observable. Who receives a request? What information is available? Which steps repeat, and which depend on a decision? In my conversation with Giuseppe Mastrandrea, we emphasised **mapping and documenting** the work before choosing a platform. If the procedure changes each time or responsibility is unclear, building a workflow immediately can automate the confusion too.

Once the steps are identified, distinguish deterministic operations from tasks where a language model may help. A trigger might detect an incoming email; a condition might check for an attachment; an action might transfer information to another tool. AI analysis of the contents, if useful, is one step rather than the whole process.

## Choosing tools and measures in context

We discussed the Microsoft ecosystem because many organisations already use Outlook, Excel and SharePoint: knowing what is available can avoid introducing another system without a clear reason. n8n and Make offer other ways to connect applications; coding agents can help with more technical integrations or customisation. The choice depends on the process, team skills and data constraints.

Finally, measuring only one execution’s speed is insufficient. We proposed comparing the time required before and after while monitoring quality. If a workflow creates a report quickly but needs many corrections, those corrections belong in the process cost too. Repeat the assessment in real work, not only in a demo.

## Examples of processes to examine

We discussed different activities: updating a CRM, preparing periodic summaries and extracting information from email attachments. Start with a bounded case and describe its input, result and intermediate steps. For a monthly report, establish where the data comes from and who checks the result before it is used.

Distinguishing a fixed rule from a model-assisted step helps determine what to test. A filter follows an explicit condition; a model may respond differently depending on content and instructions. We connected this to governance: business documents, permissions and unwanted instructions must be considered in the design.

A useful pilot does not end after one successful run. Compare results with previous work, record needed corrections and check whether time savings remain in everyday use.

[Watch the Data Masters video](https://www.youtube.com/watch?v=2fE_fJgkD6I)

## Continue reading

- [Manage Google Calendar from Telegram with an AI agent and n8n](02-agente-calendar-n8n.en.html)
- [Four tools for the same automation: Manus, Cortex, Make and n8n](15-confronto-automazione-ai.en.html)

Explore my [consulting and training services](../index.html#services).
