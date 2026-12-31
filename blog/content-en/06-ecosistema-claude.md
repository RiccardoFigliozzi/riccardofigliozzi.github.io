# Claude Chat, Cowork, Code and Design: how workflows differ

The **Claude** ecosystem includes interfaces for different tasks: conversation, working with files, developing code and designing interfaces. In the video I compared them through practical examples.

## From conversation to working with files

Chat is useful for discussing a problem and producing content through an exchange of messages. In the **Cowork** example, I gave access to a folder of CSV files and asked it to analyse them, create a **dashboard** and document results in a report. The system organised work into tasks and produced files in the working folder.

This autonomy makes checking **permissions** essential: changing files is useful, but you need to know which folders are accessible and verify the outputs. Using an application on your computer does not automatically mean the model processes everything locally.

## Code and Design

With **Claude Code** I showed another example: starting from a report and creating a simple local Kanban board in HTML, CSS and JavaScript. Such a prototype can organise tasks, but should be checked and improved before being entrusted with an important process.

Claude Design was presented as an environment for exploring interfaces and **mockups**, including through requests and clarification questions. The example was a language-learning platform.

The useful distinction lies in the desired result: an answer, a set of documents, an application or a visual prototype each calls for different ways of working and different checks.

## Chat and Cowork: differences in the request

A chat request can be enough to discuss a problem or ask for an explanation. In the Cowork example, the objective involved several outputs and steps: read a folder, analyse CSV files, clean data, build a dashboard and document the work. It was therefore useful to specify the files and report contents expected.

The distinction also appears in the plan: Cowork organised tasks and could add steps when it encountered something to investigate. This helps track progress, but the plan does not replace checking data or guarantee correct interpretation. Compare a few report measures with the source CSVs and test the dashboard filters.

## From dashboard to board

In the Claude Code example, the starting point was an e-commerce analysis report. I requested a local Kanban board for the identified activities, with columns and movable tasks. The prototype used HTML, CSS and JavaScript, so it could be opened and changed locally.

The Design demonstration had a different goal: explore the interface of a language-learning platform, starting with a mobile mockup. One deliverable was an operational tool; the other a visual proposal for review. Defining the deliverable helps choose the environment and prevents mistaking a mockup for a complete application.

## Skills, examples and checking the result

The demonstrated skill structured business-project tracking. During setup I was asked about a Word document and test examples. Those questions make the output format and evaluation method explicit, whereas “make a report” leaves them open.

I asked for more sections after the first version. Even with a reusable skill, compare the request with the output. The same applies to the CSV report: documenting cleaning steps reveals the transformations behind the dashboard.

In Claude Code the report became input for a task board. Moving Kanban tasks is a behaviour to test independently of appearance. This separates the generated file, its source analysis and the interface’s behaviour.

[Watch the Data Masters video](https://www.youtube.com/watch?v=rtrXKeGcCmM)

## Continue reading

- [Lovable and Claude Code: two ways to go from idea to app](08-lovable-claude-code.en.html)
- [Claude Cowork and Design: from data to a dashboard and prototype](11-claude-cowork-design.en.html)

Explore my [consulting and training services](../index.html#services).
