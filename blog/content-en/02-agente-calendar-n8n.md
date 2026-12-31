# Manage Google Calendar from Telegram with an AI agent and n8n

Creating an event, moving an appointment or adding a task can be quicker from a chat you already use. In the video I built an **n8n workflow** that receives text and voice messages on **Telegram**, passes them to an **AI agent** and lets it interact with **Google Calendar** and Google Tasks.

The idea is simple: I type or dictate a request, the agent determines the operation, and Telegram returns a confirmation. Behind the experience are several important steps, from voice transcription to managing **memory**.

## How the workflow works

The workflow starts with a Telegram trigger listening for messages to the bot. A conditional node separates two cases:

- voice messages are downloaded and transcribed;
- text messages are prepared directly for the agent.

Both paths must produce the same kind of input. In the video I encountered an error because message text and transcribed text arrived in different fields. Normalising both to a `text` field lets the agent receive the same format regardless of the source.

For transcription I demonstrated OpenAI and mentioned Gemini as an alternative. In the example, specifying Italian helps the service interpret the expected language. Node and model settings can change over time, so check the interface when building the workflow.

## The AI agent’s role

The agent receives the request and has several tools connected to the calendar:

1. create an event;
2. retrieve events;
3. update an event;
4. delete an event;
5. create a Google Tasks task.

Each tool has a description explaining its purpose. The agent can use it to choose the operation that fits the request. Connecting Calendar and Tasks requires configuring the relevant credentials and permissions in Google Cloud, as shown in the demonstration.

I connected a primary model and a **fallback model**. The latter can take over when the first cannot complete the request. In one test, the workflow continued using the alternative model.

## Memory and event references

Memory helps when requests refer to something that has just happened. After creating an appointment, I could write “move it to 6 p.m.” without repeating every detail. In the video I used the Telegram user ID as the memory key, associating the context with the conversation.

Updating or deleting an event also requires identifying the correct event and its ID. This deserves careful testing: a generic request is convenient but becomes ambiguous when the calendar contains several similar appointments.

The system prompt also included the current date, useful for interpreting expressions such as “tomorrow” or “the day after tomorrow”, and instructions about the available tools.

## The trade-off with missing information

In the video I configured the agent not to ask follow-up questions. In one test I requested an event without a time; the agent supplied a time anyway. That makes the workflow more immediate, but it also means accepting that the system may fill in unspecified details.

If avoiding assumed appointment details matters more for your use case, change the instruction so the agent asks for missing information. The same principle applies to updates and deletions: define behaviour appropriate to the consequences of a mistake.

## Telegram responses and testing

After the operation, the workflow sends a confirmation on Telegram. During development I encountered Markdown formatting errors and cleaned up characters to make the message compatible with the selected configuration.

In the demonstration I created an event, changed its time with a voice message, added a task and deleted the event. One useful detail: deleting the event did not automatically delete the task. That second operation would require a dedicated tool or a manual action.

Once the workflow is published, executions can be reviewed in the relevant n8n section. The project is a starting point to adapt: connect a simple interface such as Telegram to tools that perform real operations, keep the steps visible and verify the results.

## A test sequence for the workflow

I first sent text to create an appointment and checked that it appeared in the calendar. I then sent a voice message to change its time: this second test passed through download and transcription before reaching the update tool. Finally I requested a task and deletion of the event.

These steps test different behaviour. A chat confirmation is useful, but compare it with Calendar or Tasks to see what actually happened. Deleting the event, for example, did not also delete the associated task: the shown workflow handled the operations with separate tools.

After publication I used n8n’s **Executions** section to inspect runs. It shows which branch was taken and where an error occurred, even when the editor no longer displays nodes moving during the test.

**Reference video on Data Masters:** [Original YouTube video](https://www.youtube.com/watch?v=jHoNEI-oNH8).

## Continue reading

- [Query a database with an AI agent in n8n](03-agente-database-n8n.en.html)
- [What does an Automation Specialist do?](04-automation-specialist.en.html)

Explore my [consulting and training services](../index.html#services).
