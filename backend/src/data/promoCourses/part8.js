// Course text in the format described in ./index.js. The first answer listed
// under each question is the correct one; options are shuffled when loaded.
module.exports = String.raw`
# ai-agent-orchestration | AGO | AI Agent Orchestration: Design Assistants That Do the Work and Ask Before They Act | AI & Automation | ai-tools-automation
> Go beyond chatbots. Plan, build and test an AI agent that gathers facts, prepares the work and waits for a person's approval, then offer it to a real business.

## From Chatbot to Agent
### Your Starting Point, Route and Safety Rules
You do not need to be a programmer to begin. You need one problem you understand, a few honest hours each week and the habit of keeping evidence. Rate yourself from 1 to 5 on writing, spreadsheets, no-code tools, coding and security. Then test the rating with a small task, because confidence and competence are different things. A low score is useful. It shows you exactly where to start.
Choose a route. The builder makes prototypes, the analyst checks results, the security person looks for risk and the creator designs how people use the system. Pick one main route and one supporting route, then judge every tool against it. Start with free plans, check the current price page yourself, and set a spending alert before you connect a payment card, because an agent can make many paid requests while you sleep.
Agree your safety rules before your first build. Use invented or public data while you learn. Never paste passwords, client files or identity documents into a tool. Tell people when they are dealing with AI, keep a person in charge of important decisions, and give users a way to report a mistake. Clients pay for judgement, and these rules are how you show it.
* An honest skills audit tells you where to begin.
* Set a spending alert before an agent can use paid services.
* Learn with invented data and keep people in charge of important decisions.
$ Learning route and safety sheet | The problem I care about, and who has it | My scores from 1 to 5, and my biggest gap | My main route and supporting route | My weekly hours and monthly budget limit | Data I will never put into a tool | How a user can report a mistake
! Complete the sheet, create a folder with sections for notes, project files, test evidence and portfolio, and save the sheet as your first piece of evidence.
### What an Agent Is, and What It Is Not
A chatbot answers. An agent works towards a goal. It receives the goal, uses information and tools, takes steps, and checks whether the goal was met. Ask a chatbot why a delivery was short and it explains common reasons. Give an agent the order number and it can open the delivery record, compare it with the order, and draft a claim for your supervisor to approve.
A workflow sits between the two. It follows fixed steps in a fixed order, so it is cheaper, faster and easier to test. Use a workflow when the steps never change. Use an agent only when the next step depends on what it finds. Many projects sold as "agents" would work better as a simple workflow with one AI step inside, and saying so will win you trust.
The guiding rule is the least freedom that does the job. Reading and drafting are low risk. Sending money, deleting records, publishing, or changing an account is high risk and needs a person's approval. To design well, break the task into inputs, decisions, actions and outputs, then mark each action as safe to automate or needing approval.
* An agent pursues a goal with tools and checks its own result.
* If the steps never change, use a workflow instead.
* Give the least freedom that still does the job.
$ Task breakdown map | The repeated task | What starts it, and the information it needs | The decision to be made | What the agent may do | Where a person must approve, and why | The finished result, and how you will measure it
! Choose one repeated task you have really seen, and break it into inputs, decisions, actions and outputs. Mark every action that needs a person's approval.
? Which task most needs an agent rather than a fixed workflow?
+ Investigating a delivery complaint, where the next check depends on what the record shows
- Sending the same welcome message to every new customer
- Copying each form entry into one spreadsheet row
- Printing a daily sales total at 6 pm every evening, whether or not anything unusual has happened
= The steps change with the evidence, so choosing the next step adds value.
? An agent can draft refunds. Who should release the money?
+ A named person who sees the evidence first
- The agent, if it sounds certain
- The customer
- Nobody, because all refunds should be refused until the end of the month
= Moving money is hard to undo, so a person approves it.
? Why set a spending alert before you build?
+ An agent can repeat paid requests without you noticing
- Free tools do not work with agents
- Banks require one before they allow any online payment to a software company
- It makes the answers more accurate
= A loop that repeats a paid call can run up a bill quickly.

## Boundaries, Tools and Permissions
### Designing a Workflow With Clear Limits
A useful agent can be described on one page. Write its goal so that you can measure it: "Collect three supplier prices and place a comparison in the approval folder within ten minutes" is clear, while "help with buying" is not. Then list the three stages. Gather information, prepare an output, and request approval. This shape suits a surprising number of office tasks.
Next, write what the agent must never do. Never place an order, never contact a supplier directly, never change a price. Forbidden actions matter because a model will try to be helpful in ways you did not expect. Add stopping conditions too: a maximum number of steps, a time limit and a cost limit. Without them, an agent that meets a broken web page may try again hundreds of times.
Finally, decide what happens when it is stuck. Name the person who receives the case, and what they receive: the goal, the steps taken, what failed and the information gathered so far. A good handover saves that person from starting again. An agent that stops politely and hands over is far more valuable than one that always produces an answer.
* A measurable goal, three stages and one page.
* Forbidden actions and stopping conditions are part of the design.
* A stuck agent hands over its work to a named person.
$ Agent workflow plan | The measurable goal | Stage 1 gather, stage 2 prepare, stage 3 request approval | Tools it may use | Actions it must never take | When it must stop: steps, time and cost | Who receives the case, and what they are given
! Draw your three-stage agent on one page, with its allowed tools, forbidden actions, stopping conditions and the person it hands over to.
### Tools, APIs and Permissions
An API is an agreed way for one program to ask another for something. Your agent sends a request, such as "status of order 1042", and receives a structured reply. Each tool you connect gives the agent a new ability, so each one also adds a new way for things to go wrong. Connect the fewest tools that complete the goal, and describe each one in plain words so the model knows when to use it.
Treat reading and writing as separate permissions. Begin with read-only access to everything. Add writing only where it is needed, only after testing, and prefer "create a draft" to "send". For a customer support agent, the questions page can be read, order status can be read for the order in question, refunds can be drafted but not released, and the customer profile should show only the few fields the task needs.
Keep the keys safe. An API key is a password for software. Store it in the platform's secret settings or an environment variable, never in the prompt, a shared document or public code. Give each agent its own key so you can switch one off without stopping the others, and change a key at once if it is ever exposed.
* Connect the fewest tools that finish the job.
* Start read-only, then allow drafts, then consider writing.
* Keys live in secret settings, one for each agent.
$ Permissions table | Customer questions page: read, write, reason | Order status: read, write, reason | Refunds: read, write, reason | Customer profile: read, write, reason | Where each key is stored | Who reviews the table, and when
! Fill in the permissions table for a customer support agent. Give a one-sentence reason for every "yes", then remove one permission you can live without.
? Which goal is written well enough to test?
+ Put three supplier prices in the approval folder within ten minutes
- Help the buying team
- Be a smart, friendly and reliable assistant that saves the company as much time as possible every day
- Improve supplier relationships
= You can check the number of prices, the place and the time.
? What stops an agent from repeating a failed step all night?
+ A limit on steps, time and cost
- A politer prompt
- A larger model
- Asking users to watch the screen from the moment it starts until it finishes
= Only a hard limit outside the model guarantees that it stops.
? Where should an API key be kept?
+ In the platform's secret settings
- Inside the prompt, so that the agent can always find it when it needs it
- In a shared document
- In public code with a comment
= Prompts, documents and code are easily copied or exposed.

## Memory and Human Control
### Memory: What to Keep and What to Forget
An agent needs two kinds of memory. Short-term state holds what matters for the current task: the date requested, the options offered, the step it has reached. Long-term memory keeps something for next time, such as a preferred language. State makes a conversation smooth. Long-term memory makes a service feel personal, but it also creates a store of personal data that you must protect.
Before you save anything, ask four questions. Is it needed for a purpose the person knows about? Is it accurate? Can the person see and correct it? When will it be deleted? A booking assistant may remember that Ngozi prefers mornings. It should not keep a card number, a health complaint or a password, even if she typed one. Remove such details before the record is stored.
Long memories can also make an agent worse. Old facts compete with new ones, and a long history costs more to process. Store short, dated facts instead of whole conversations: "Prefers mornings, confirmed 4 March." Set an end date for each type of record, and test that deletion truly works. In Nigeria, the Data Protection Act 2023 gives people rights over their personal data, so take advice before a real launch.
* State serves this task. Long-term memory serves the next one.
* Never store secrets, card details or health information "just in case".
* Save short, dated facts with an end date.
$ Memory and deletion policy | Needed during the session | Useful for the next visit | Never stored | How a person sees or corrects it | How long each item is kept | How deletion is done and checked
! Write the memory policy for a booking assistant at a salon or clinic, and include one example of a detail it must remove even when the customer types it.
### Reliability and Human Approval
Agents fail quietly. They misread a goal, repeat an action, trust a bad source, or report success when nothing happened. Protect people by placing an approval gate before every action that is hard to undo: payments, publishing, deleting, account changes and messages to customers. The gate should be part of the system, not a sentence in the prompt, so that the action cannot run without it.
An approval is only as good as what the approver sees. "Approve invoice 402?" invites a tired person to press yes. Show the customer, the amount, the hours claimed, the agreed rate, the source of each figure and anything unusual, such as an amount far above last month. Make "reject" and "ask a question" as easy to press as "approve". Then decide what happens if nobody answers. The safe default is to wait, not to act.
Keep a record of every important step: what was requested, which tool was used, the time, the result, and who approved. Leave out passwords and unnecessary personal details. When something goes wrong, this log lets you answer the only question a client will ask: what exactly happened, and to whom?
* Put a gate before every action that is hard to undo.
* Show the approver the evidence, not just a yes button.
* If nobody answers, the agent waits.
$ Approval gate checklist | What the agent does alone | What a person must check | Evidence shown before approval | What happens when the agent is unsure | What happens if nobody answers | What is written in the log
! Design the approval screen for an agent that prepares invoices. Write the exact words and figures the approver sees, and the three buttons.
? A customer types a card number into a booking chat. What should the system do?
+ Remove it before the record is saved, and point the customer to the payment page
- Save it for a faster booking next time
- Repeat it back to confirm every digit is correct before continuing
- Email it to the manager
= Card details are not needed for the booking and create serious risk.
? What makes an approval step weak?
+ The approver sees a yes button but not the evidence
- The approver can reject the request
- It is written in the log
- It pauses the work for a few minutes while a named person looks at the figures
= Without evidence, people approve by habit.
? Nobody answers an approval request. What is the safe default?
+ The action waits and a second person is told
- The agent approves it after an hour
- The request is deleted without a record so that the list stays tidy
- The agent sends it to the customer anyway
= Silence is not permission.

## Build and Test
### Building Your First Prototype
Build the smallest version that shows the value: one user, one goal and one or two tools. A research assistant is a good first project. It takes a question, finds three sources that meet your rules, and drafts a 200-word summary with links for a person to check. You can build it in a no-code automation tool, in a chat platform that allows custom instructions and search, or in code. The design is the same in each.
Write the rules before you build. Say which sources count, for example official statistics, universities and named news organisations from the last three years. Say what the output must contain: the answer, three links, what the sources disagree about and what is still unknown. Ask for a fixed layout, because a predictable result is easier to check and easier for another tool to use.
Plan the fallback. If the search tool fails, the agent should say so and give the user a short manual checklist, not invent sources. Test the ordinary path five times with sample questions before you add anything new. Record the tool, the version, the date and the settings, so you can repeat the demonstration next month and explain exactly what changed if the result differs.
* One user, one goal, one or two tools.
* Write source rules and a fixed layout before you build.
* A failed tool should produce an honest message, never invented facts.
$ Prototype specification | The user and the request | Source rules | Layout of the result | Tools, versions and settings | What happens when a tool fails | What is left out on purpose
! Build the research assistant with any tool you can use, run it on three questions, and save the results. If you cannot build yet, act out each step by hand and record what the agent would do.
### Testing and Measuring the Agent
A good demonstration proves that something worked once. A test shows how often it works, and where it breaks. Write your cases before you change the agent, with the result you expect beside each one. Five are enough to begin: a normal request, an unusual one, one with missing information, one with conflicting information, and one the agent should refuse or hand over.
Measure what the user cares about. Useful numbers are the share of tasks completed correctly, the number of factual mistakes, tool errors, minutes saved, and how often a person had to step in. Handing over is not a failure when the case truly needed a person. An agent that never hands over is usually hiding something. Run each case at least three times, because the same request can give different results.
Change one thing at a time. If you edit the prompt, swap the model and add a tool on the same day, you will not know which one helped. Keep a simple log with the version, the change and the score. Keep the failed cases for ever and run them again after each change. This list becomes your most valuable asset, because it stops old mistakes from returning.
* Write the expected result before you run the test.
* Run each case three times and count the correct ones.
* Change one thing, then run every old case again.
$ Five-case test plan | Normal request and expected result | Unusual request and expected result | Missing information and expected result | Conflicting information and expected result | Request to refuse or hand over | Scores, and the first thing to fix
! Write and run five test cases, three times each. Record the scores in a table and make one improvement, then run them all again.
? The search tool fails during a research task. What should the agent do?
+ Say that the search failed and offer a manual checklist
- Write a summary from memory and add three likely links
- Keep trying until it works
- Return an empty page with no message, so that the user can decide what to do next
= An honest failure is safe. Invented sources are not.
? Why run the same test three times?
+ The same request can give different results
- The first run is always wrong
- It teaches the model the right answer
- Three runs prove that the agent will never make that mistake again in real use
= AI output varies, so one pass tells you little.
? You changed the prompt, the model and a tool together and the score rose. What is the problem?
+ You cannot tell which change helped
- The score must be false
- Three changes are always dangerous for the user's private data
- Nothing, so continue
= Changing one thing at a time shows cause and effect.

## Offer and Final Project
### Presenting the Service to a Client
Businesses do not buy agents. They buy fewer late invoices, faster replies and evenings at home. Begin with the result: "Your delivery claims will be ready for approval the same day." Then explain in one line how it works and who stays in control. Leave the technical words for later, and use them only if the client asks.
Start small and paid. A first package might be a short audit that lists the client's repeated tasks and ranks them by time, risk and value. The second step is one working prototype with test results. The third is monthly care: checking the logs, fixing failures and updating it when a tool changes. Each step stands alone, so the client can stop without losing what they paid for.
Write the boundaries down. State what is included, the support hours, who owns the accounts, who pays for tools, what data you will touch and what the agent will never do. Never promise that it makes no mistakes. Promise what you can control: tested cases, an approval step, a log, and a written way to switch it off. That honesty is what makes a careful client choose you.
* Sell the result, not the word "agent".
* Offer an audit, then a prototype, then monthly care.
* Write down support, ownership, costs and what is excluded.
$ One-page service offer | The customer and their problem | The result in one sentence | What you will deliver | How success is measured | Support hours and who pays for tools | What is not included
! Write a one-page offer for one type of business you know. Read it to a person who has no technical background and change every sentence they do not understand.
### Planning Your Final Project and Portfolio
Your final project should be narrow enough to finish and useful enough to matter. Compare three ideas on impact, difficulty and whether you can reach real users. Interview one or two of those users with their permission. Then write five things the project must do and three things it will not do. The second list protects you from adding features until nothing works.
Build one complete journey from start to finish. A system that handles a single case properly, including the approval step and one failure, says more about you than ten half-finished features. Ask a user to complete a real task while you watch quietly. Note where they stop, go back or ask for help. Fix the first problem you saw, not the one you enjoy most.
Then tell the story. A good case study has the problem, the user, what you built, how you tested it, the result, the limits and your own part in the work. Add a two-minute screen recording with invented data. Close with a 90-day plan: one skill to deepen, one type of customer to understand, and one person or organisation you will contact each month.
* Choose a project you can finish with users you can reach.
* One complete journey beats many unfinished features.
* Show the test results and the limits, not only the success.
$ Project and 90-day plan | Three ideas, with impact and difficulty | The chosen project and its user | Five things it must do | Three things it will not do | Evidence I will show | My plan for days 1 to 30, 31 to 60 and 61 to 90
! Complete the sheet, then record a two-minute practice demonstration of the part you have already built.
? Which opening line suits a small logistics company?
+ Your delivery claims will be ready for approval the same day
- We build multi-step autonomous AI agents with memory and tools
- AI will replace your office
- Our technology is the most advanced in the country and uses only the newest models
= It names a result the owner cares about.
? What can you honestly promise a client?
+ Tested cases, an approval step and a log
- That the agent will never make a mistake
- That staff numbers can be halved
- That the monthly tool prices will stay the same for as long as the client uses them
= You control your process. You do not control every output or price.
? Why list what the project will not do?
+ It protects the finish line from growing
- It hides weaknesses from the client
- It makes the document look longer and more professional
- Users like fewer features
= Clear limits let you complete one useful thing.
@ Build and Present a Supervised AI Agent
Build one agent, or a complete working walk-through of it, for a real repeated task. It must gather information, prepare an output and wait for a person's approval. Use invented data and show at least one failure that it handles safely.
* One-page plan with goal, tools, forbidden actions, stopping conditions and permissions
* Working prototype or recorded walk-through that includes the approval step and one failure
* Test table with five cases run three times, and one improvement you made
* Case study of one page and a service offer of one page

# ai-context-engineering | ACE | AI Context Engineering: Give AI the Right Facts and Get Answers You Can Check | AI & Automation | ai-tools-automation,content-writing
> Stop AI from guessing. Organise a business's documents, help AI find the right page, make it show its source, and build an assistant that says "not found" when it should.

## What AI Needs to Know
### Your Knowledge Problem, Route and Ground Rules
Every organisation loses time to the same question: "Where is that written?" Prices sit in one chat, the leave policy in an old PDF, and the real rule in somebody's head. Context engineering turns that scattered knowledge into something an AI, and a new employee, can use correctly. You need careful reading and clear thinking more than programming, so teachers, administrators and writers often do well here.
Choose one small organisation as your practice case for the whole course. It could be a school, a church office, a clinic or your own business. Write down five questions that people ask there again and again, who answers them today, and how long each answer takes. You will return to these five questions in every lesson, because they are the test of whether your work is useful.
Agree the ground rules first. Use only documents you are allowed to use. Take out personal details, salaries and passwords before you upload anything, and check how the tool stores your files and whether it trains on them. Keep the original documents unchanged in their own folder. If your practice case is a real organisation, ask for written permission, even if you know the owner well.
* Context engineering makes scattered knowledge usable.
* Five real questions will test everything you build.
* Work only with documents you have permission to use.
$ Practice case sheet | The organisation and who gave permission | Five questions people keep asking | Who answers them now, and how long it takes | Where the answers are kept today | Details that must be removed before upload | The tool I will use, and what it does with files
! Complete the sheet for one organisation, then collect up to ten permitted documents in one folder with the originals kept separate.
### Context Is More Than a Prompt
A prompt is what you ask. Context is everything the model can see when it answers: the instructions, the question, the documents, the results from tools and what has happened so far. Most poor answers are not caused by weak wording. The fact was missing, out of date, or contradicted by another document in the same pile. Better wording cannot repair a missing fact.
Take a customer who asks, "Does my Silver plan cover flood damage to a rented generator?" To answer well, the assistant needs the current Silver plan, the list of exclusions, the rule about rented equipment and the customer's start date. It must not assume that the Gold plan's rules apply. Writing this list before you open any tool is called a context requirements list, and it takes ten minutes.
More is not better. A model given forty documents may pick the wrong one, and long inputs cost more and can bury the important line. Aim for the smallest set of facts that fully answers the question, arranged clearly, with the date and source of each. Your job is selection: what goes in, what stays out, and in which order.
* Missing or outdated facts cause more errors than weak wording.
* List what the assistant must know before you open a tool.
* Give the smallest set of facts that fully answers the question.
$ Context requirements list | The question | Facts needed to answer it | Where each fact lives, and its date | What must not be assumed | What to leave out | What to say if one fact is missing
! Complete the list for two of your five questions. Then ask an AI tool the same question with and without those facts, and compare the answers.
? An assistant quotes last year's price. What is the most likely cause?
+ The old price list is still among its documents
- The prompt was too short
- The question was not polite enough
- The model needs a more confident personality and a longer list of writing instructions
= The model used what it was given. Fix the source, not the wording.
? What is a context requirements list?
+ The facts an assistant must have to answer a question
- A list of clever prompts
- The minimum computer needed to run a model at home without paying
- The names of all company files
= It is written first, and it guides which documents to include.
? Why not give the assistant every document you have?
+ Wrong or conflicting pages can crowd out the right one
- AI tools accept only one file
- Documents must be printed first
- A model that sees many documents becomes slower to start each morning
= Extra material brings contradictions, cost and distraction.

## Building Trusted Knowledge
### Creating a Trusted Knowledge Base
Imagine an assistant that reads a folder holding "Refund policy FINAL", "Refund policy FINAL 2 draft" and "Refunds 2021". It will quote whichever one it finds. The repair is not a better model. It is a tidy knowledge base with one approved version of each document, clearly named, with an owner and a review date.
Use a naming rule that a new employee could follow, such as topic, document type, status and date: "Refunds, policy, approved, 2027-01". Make three areas: Approved, Drafts and Archive. Only Approved is connected to the assistant. Archive keeps history without letting it answer questions. Each document names a person who is responsible for it, because a page without an owner goes out of date quietly.
Next, remove duplicates and settle conflicts. When two documents disagree, do not choose the one you prefer. Ask the owner which is correct, record the answer and archive the other. Write the source of important claims inside the document itself. This cleaning is slow and unglamorous, and it often improves the organisation before any AI is switched on. Tell clients that, because it is part of what they are paying for.
* One approved version, one owner and one review date.
* Only the Approved area is connected to the assistant.
* The owner settles conflicts, not you and not the AI.
$ Knowledge base structure | Main categories | Naming rule, with two examples | Approved, Drafts and Archive: what goes where | Owner and review date for each category | How outdated files are marked | Conflicts found, and who will decide
! Sort your practice folder into the three areas, rename every file by your rule and list each conflict with the person who must settle it.
### Dividing Documents So AI Can Find the Right Part
Most assistants do not read a whole manual for each question. They divide it into sections, called chunks, search for the few that seem to match, and read only those. This is why division matters. If a table's heading lands in one chunk and its limits in another, the assistant may state the wrong approval limit while sounding perfectly sure.
Divide by meaning, not by a fixed number of characters. A section with its heading, or one question with its answer, is a natural chunk. Tiny chunks lose their meaning: "It is ₦50,000" helps nobody. Huge chunks bring in unrelated rules. Keep tables whole, repeat the heading at the top of each part, and add one line of context such as "Purchasing manual, approval limits, January 2027".
Then test the search on its own before you judge the answers. Ask a real question and look at which passages come back. If the right passage is missing, fix the division, the title or the wording. If the right passage is there but the answer is wrong, the instructions are the problem. Separating these two tests saves hours of guessing.
* Chunks should be complete ideas with their headings.
* Keep a table and its heading together.
* Test what is found before you judge what is written.
$ Chunking and search plan | The document and its length | Natural sections | Tables and lists that must stay whole | Context line added to each part | Questions that should find each section | What came back, and what I changed
! Divide one document of at least five pages into sections with context lines, then test four questions and record which passage is found each time.
? Which folder should the assistant be connected to?
+ Only the approved documents
- Every folder, so nothing is missed
- Drafts, because they are the newest and usually contain the latest thinking
- The archive only
= Drafts and old versions create contradictory answers.
? Two approved policies disagree. What do you do?
+ Ask the document's owner to decide
- Let the AI choose the better one
- Keep both so that staff can compare them whenever the question comes up again
- Use the longer one
= Only the owner has the authority to say which rule is true.
? The right passage was found but the answer was wrong. What should you examine?
+ The instructions given to the assistant
- The way the file was divided
- The file names in the archive folder and the date they were last opened
- The speed of the internet
= The search worked, so the fault lies in how the passage was used.

## Connections and Sources
### Labels and Knowledge Graphs
Metadata means facts about a document: its source, date, topic, owner, status and who may see it. Labels let the assistant search intelligently. "Use only approved documents from 2027 about fees" is a filter, not a guess. Labels also protect people, because a staff salary file marked "management only" should never be searched for a general question.
Some questions join several facts. "Which instructor on the Aba campus can teach data cleaning on Saturdays?" needs people, places, skills and times. A knowledge graph stores these as things and the links between them: instructor teaches course, course needs skill, instructor works at campus. You can sketch one with circles and arrows on paper, and hold a small one in a spreadsheet with three columns: from, relationship, to.
Do not build a graph because it sounds advanced. Begin with the question. If one document answers it, labels are enough. If the answer needs two or more links, sketch the graph. Use one spelling for every name, or "Mrs Okoro" and "Okoro, B." become two different people. Small, correct and maintained is better than large and forgotten.
* Labels let you filter by date, status and access.
* A knowledge graph stores things and the links between them.
* Build a graph only for questions that join several facts.
$ Labels and connections sketch | Labels every document needs | Who may see each type | The main things: people, courses, places | The links between them | One question that needs two or more links | The standard spelling for names
! Label your practice documents, then draw a small graph with at least six things and eight links, and use it to answer one joined question.
### Grounding, Sources and Saying "Not Found"
An answer is grounded when it comes from the documents you supplied and not from the model's general memory. Tell the assistant plainly: answer only from the approved documents, give the title and section for every rule, and keep facts apart from suggestions. Then the user can open the page and check, which is the real purpose of a source.
A source can still be wrong. A model may name a real document that does not contain the claim. So test a sample by opening the cited section and reading it. Ask for the exact sentence as a short quotation, because it is quick to compare. If a quotation does not appear in the document, treat the whole answer as a failure.
The most valuable answer is often "I could not find this in the approved documents. Please ask Mrs Bassey in Human Resources." Without permission to say so, a model tends to fill the gap with something believable. Write the exact words you want for a missing answer, and the rule for conflicts: state both versions, show their dates, and send the question to the owner.
* Facts come from approved documents, with title and section.
* Open the source and check that it truly says so.
* "Not found, ask this person" is a correct answer.
$ Source and "not found" rules | Approved sources | How each source is shown | Exact words for "not found", and whom to ask | What to do when sources disagree | How advice is marked as advice | How many answers will be checked each month
! Write the rules, add them to an assistant, and ask one question that is answered in your documents and one that is not. Record both replies.
? Which question truly needs a knowledge graph?
+ Which Aba instructor can teach data cleaning on Saturdays?
- What time does the office open?
- What is the late payment fee this year for a student who has already paid half?
- Who wrote the handbook?
= It joins people, skills, places and times.
? An assistant names a real policy, but the policy does not say what it claims. What is this?
+ A failed answer, because the source does not support it
- A good answer, because the document exists
- A formatting problem that will disappear when a newer version is installed
- A search setting
= A source counts only if it supports the claim.
? What should the assistant do when nothing in the documents answers the question?
+ Say so and name the person to ask
- Give its best guess politely
- Answer from general knowledge and add a sentence that says it might be wrong
- Ask the user to try again later
= A clear "not found" prevents invented rules.

## Testing and Building
### Testing the Quality of Your Context
Build a small exam for your assistant. Write three questions that your documents answer and two that they do not. For each answerable question, write the correct source and the main points of a right answer. For the others, write the correct "not found" reply. This list is often called a golden set. Expand it over time with real questions that caused trouble.
Mark two things separately. First, was the right passage found? Second, does the answer match that passage, with nothing added? An answer can be right by luck even though the wrong page was found. That will fail later, so count it as a fault. Also mark how the assistant behaves when it does not know, because confident invention does more harm than an honest gap.
Read the failures and group them by cause: missing document, old document, poor division, weak title, unclear instruction. Usually one or two causes explain most of them. Fix the largest group, then run the complete set again. Keep a note of each run with the date and score, so that you can show a client the improvement in numbers.
* Test questions with answers and questions without answers.
* Mark finding and answering as two separate results.
* Group failures by cause and fix the largest group first.
$ Test set and score sheet | Three answerable questions and their sources | Two unanswerable questions and the right reply | Was the right passage found? | Did the answer match it? | Cause of each failure | Score before, change made, score after
! Write the five-question set, run it, record both marks for each question, make one repair and run it again.
### Building a Context-Aware Assistant
Now bring the pieces together. Many chat platforms let you create an assistant with your own instructions and files, and no-code tools can add a search over documents. Choose one that lets you control access, delete files and see which source was used. The quality comes from your brief, not from the brand.
Write the brief on one page. Name the audience and the purpose, such as "helps 85 staff find approved policies". List the allowed sources, the tone and the answer shape: a direct answer, then the source, then the next step. State the limits. A staff policy assistant explains the rule about sick leave. It does not decide whether a particular person broke it. Personal, legal and disciplinary questions go to a named human.
Plan for life after launch. Decide who updates documents, how quickly a changed policy must appear, and how users report a wrong answer. Put a small "Is this wrong? Tell us" note under each reply. Read ten real conversations every week in the first month, with names removed. You will learn more from those than from any demonstration.
* The brief decides the quality: audience, sources, shape and limits.
* Explain rules, but send personal cases to a person.
* Give one person the job of keeping documents current.
$ Assistant brief | Audience and purpose | Allowed sources | Shape and tone of each answer | What it must not decide | Who receives difficult questions | Who updates it, and how errors are reported
! Build a working assistant from your approved documents, give it your one-page brief, and let two people ask it three questions each while you watch.
? Your assistant answered correctly but found the wrong page. How do you mark it?
+ As a fault in finding, to be fixed
- As a full pass
- As a pass if the user was happy with the reply and did not complain afterwards
- As a tone problem
= Luck does not last. The next question will expose it.
? Why include questions that your documents cannot answer?
+ To see whether it admits what it does not know
- To make the test longer
- To teach the model new facts that were left out of the document folder
- To slow down the assistant
= Restraint is a skill, and it needs a test.
? A worker asks the policy assistant, "Did I break the lateness rule?" What should it do?
+ Explain the rule and direct them to Human Resources
- Judge the case from the details they give
- Tell their manager immediately, together with a copy of the whole conversation
- Refuse to discuss lateness
= It can explain the rule, but a person decides individual cases.

## Offer and Final Project
### Selling Knowledge Clean-Up as a Service
Few clients will ask for context engineering. They will say, "My staff ask me the same thing all day," or "New workers take three months to settle." That is your opening. Offer an audit first. In a week or two you collect the repeated questions, list where the answers live, find the duplicates and report what it costs in staff hours.
Good questions make the audit valuable. Where is knowledge kept, including chats and people's heads? Who owns each source? Which documents are old or in conflict? Which questions take most time? What result would prove that this was worth paying for? Ask to see one real example of each instead of accepting a general description.
Then describe the stages: clean-up, structure, a small assistant, testing and monthly care. Before you begin, agree in writing on access, confidentiality, who owns the finished files, and what "finished" means, for example "at least 9 of 10 agreed questions answered with the correct source". Do not promise that the assistant is always right. Promise tested answers, visible sources and a person to ask.
* Sell saved hours and faster training, not technical words.
* A paid audit comes before any assistant.
* Agree what "finished" means as a number.
$ Client discovery checklist | Where knowledge is kept, including chats and people | Who owns each source | What is outdated or duplicated | Questions that take the most staff time | The result that would prove value | Access, confidentiality and ownership terms
! Interview one manager or owner with the checklist, then write a half-page summary with the three biggest problems and an estimate of hours lost each month.
### Planning Your Final Project and Portfolio
Your final project is a small assistant that somebody could use tomorrow. Choose one subject inside your practice case, such as admissions, bookings or staff leave. Ten good documents and twenty tested questions are better than a thousand pages nobody has checked. Write what the assistant must do and what it will not do, and have your contact in the organisation agree to both lists.
Give yourself a simple order of work. Clean the documents, label them, divide them, write the brief, test, repair and test again. Leave a full third of your time for testing. Ask two real users to find an answer without your help, and note every place where they hesitate or do not trust the reply.
Present it with evidence. Show the folder before and after, one answer with its source, one honest "not found", and the score before and after your repairs. Remove private details from every picture. State the limits, for example "covers admissions only, reviewed on 1 March". Finish with a 90-day plan that includes one more project and three organisations you will speak to.
* A small, tested assistant is worth more than a large, unchecked one.
* Keep one third of your time for testing.
* Show the score before and after your repairs.
$ Project and 90-day plan | The subject and the person who agreed to it | What it must do | What it will not do | Ten documents and twenty questions | Evidence for the portfolio | My plan for days 1 to 30, 31 to 60 and 61 to 90
! Complete the sheet, write the first ten of your twenty test questions and have a real user check that people would actually ask them.
? Which sentence from a client is a sign that they need this service?
+ My staff ask me the same questions every day
- Our logo looks old
- We would like to have more followers on every social media page before December
- The office rent has gone up
= Repeated questions mean the knowledge is hard to find.
? How should "finished" be described in the agreement?
+ At least 9 of 10 agreed questions answered with the right source
- When the assistant feels intelligent
- When every document in the whole organisation has been uploaded and nobody complains
- When the client is happy
= A number that both sides can check prevents arguments.
? What belongs in your portfolio case study?
+ One sourced answer, one "not found" and the scores
- Only your best answer
- The client's private files as proof that the project was real and large
- A list of AI news
= Balanced evidence is believable, and private files must stay private.
@ Build a Source-Based Assistant for a Small Organisation
Take one subject in a real or invented organisation. Clean and label up to ten documents, build an assistant that answers only from them, and prove with twenty questions that it finds the right source and admits when an answer is missing.
* Knowledge folder with approved, draft and archive areas, a naming rule and an owner list
* Working assistant with a one-page brief and written rules for sources and "not found"
* Table of twenty test questions with scores before and after your repairs
* One-page case study and a client discovery checklist completed with a real person
`;
