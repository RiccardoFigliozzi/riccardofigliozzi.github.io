# Microsoft Copilot: from research to custom agents

**Microsoft Copilot** can be used to converse, explore information and, in some environments, build agents connected to tools. In the live session I presented an overview, distinguishing a **personal account** from what is available in an organisation.

## Research and browser interaction

I used chat to formulate requests and explore a topic. I also showed integration with the **Edge browser** for interacting with pages and searches. As with any generated answer, important information should be checked against sources and the request’s context.

Features and availability may differ between personal and organisational accounts, licences and versions. Check what is actually enabled in your environment.

## An agent with a contact tool

In the **Copilot Studio** section I showed an **agent** able to answer questions about a catalogue and handle a request to contact a person. The tool configuration included a description of its purpose and data needed for the action, such as recipient, subject and message body.

The example highlights a practical distinction: answering a question and initiating an action are separate steps. When connecting an operation such as sending a message, verify when it is triggered, what data it uses and how its result is checked.

## What I showed in Copilot chat

The live session began with a personal-account chat and a research request on an AI topic. I compared the response with more in-depth modes in the demonstrated interface, noting that features and names can change. Even an organised, detailed response still needs source checking: open references and confirm they support the claim.

I also showed Copilot in the Edge browser. Context may include a visited page or search; usefulness depends on what the tool can access and how the question is phrased. Compare an answer about page content with the page itself.

## Configure a handoff to a person

The Copilot Studio example was a support agent answering questions about a training catalogue. Its setup included a role description, instructions and knowledge sources. I added a tool to handle a request to contact a person, using an email addressed to the team.

The tool description clarifies **when to invoke it**, while recipient, subject and body determine the operation’s data. I tested a request to speak to a person and inspected the agent’s path. To replicate the example, check your environment’s configuration, what content is passed to the message and connector permissions.

## Check which features are available

I used a personal account to explore chat and some generation features. In an image-edit test, the result retained an element I had asked to remove: a concrete example of a partially successful edit. Check even secondary details before using an output in a presentation or elsewhere.

With an organisational account I showed a notebook tied to a topic and reference content. I distinguished creating an agent in the available interface from using Copilot Studio for additional configurations and channels. Capabilities depended on the account demonstrated; check your own environment before replicating steps.

In the support test, asking about a course and requesting a person involved different needs. Inspecting the test path shows when the agent answers from available information and when it uses a contact tool with its configured data and permissions.

[Watch the Data Masters video](https://www.youtube.com/watch?v=4V08q3PAqWA)

## Continue reading

- [What does an Automation Specialist do?](04-automation-specialist.en.html)
- [Four tools for the same automation: Manus, Cortex, Make and n8n](15-confronto-automazione-ai.en.html)

Explore my [consulting and training services](../index.html#services).
