# Claude Cowork and Design: from data to a dashboard and prototype

In the live session I explored two activities: using **Claude Cowork** to work on data and documents, and using **Claude Design** to set up an interface. Both turn a request into a sequence of work that can be checked.

## Analysing files with Cowork

I gave Cowork a folder containing data and requested analysis, a report and a **dashboard**. The result included filters and activities displayed as a **Kanban board**. The system worked in stages, making its steps visible during execution.

Even an apparently complete output needs checking: which files were read? Do the metrics reflect the data? Do the filters work? Return to the conversation with specific corrections and inspect the new version.

## Preparing the environment

During a test I encountered **environment** setup problems. I showed how to check available disk space and verify that the environment needed for the work could be used. An initial check can avoid repeated attempts and wasted resources.

## Designing with Design

Design addresses a visual problem: defining interface structure, components and appearance. Initial questions help clarify context before generating a proposal. Whether the output is a report or mockup, work does not end at the first generation: inspect it, explain what does not work and iterate.

## Prepare the folder and inspect the plan

I gave Cowork a local folder containing CSV files. Before access, the interface warned that the application could perform operations on the folder’s files. This affects preparation: know which documents are included and which permissions are granted. I showed the choice between approving an individual operation and allowing more automatic behaviour.

The request included data analysis, a report and a subsequent dashboard. Cowork organised the task into steps. A plan reveals what the system intends to do, but needs to be read alongside results: if a report uses an unexpected indicator or a filter returns surprising values, revisit the request and check the source data.

## Iterate on the dashboard and handle errors

After the report, I requested a dashboard with year and metric filters, such as revenue and orders. Later I requested a Kanban view to organise activities over coming months. This illustrates an iterative advantage: begin with analysis, review findings, then add an interface when the information to display is clear.

During the test the execution environment was not ready. I showed checks for available disk space and whether the environment could use the necessary libraries. If an application repeats attempts without progress, stopping to check those conditions can be more useful than merely requesting another output.

## What to request and verify

In the CSV test, the report needed to explain analysis steps and findings; I requested a dashboard only afterwards. Separating requests permits review before adding filters, charts and operational views. A reader must understand which data and period revenue and order measures cover.

The Kanban view was added later, with activities distributed over time. A generated proposal is not an approved plan: check activities, priorities and dates before use. The Design demonstration concerned interface appearance, a separate phase from verifying report data.

Environment checks illustrated another point: insufficient space or an unready environment can stop work before analysis. Check prerequisites and folder permissions to distinguish configuration issues from problems in the request.

[Watch the Data Masters video](https://www.youtube.com/watch?v=qyRQ-9vISag)

## Continue reading

- [Claude Chat, Cowork, Code and Design: how workflows differ](06-ecosistema-claude.en.html)
- [Lovable and Claude Code: two ways to go from idea to app](08-lovable-claude-code.en.html)

Explore my [consulting and training services](../index.html#services).
