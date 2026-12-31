// Course text in the format described in ./index.js. The first answer listed
// under each question is the correct one; options are shuffled when loaded.
module.exports = String.raw`
# workflow-engineering | IWE | Intelligent Workflow Engineering: Automate Repeated Work Without Losing Control | AI & Automation | ai-tools-automation,virtual-assistance
> Copying forms, sending reminders and chasing replies can take hours every day. Learn to choose the right task, build a workflow that survives real life and prove how much time it saves.

## Choosing the Right Work
### Your Starting Point, Route and Safety Rules
A coordinator at a training school copies forms into three sheets, sends welcome emails, and reminds people on WhatsApp. By Thursday there are mistakes. The coordinator says, "Let us connect nine apps tonight." You smile, because you know what happens next: nine apps, no plan, and two hundred parents who receive the same message three times. This course teaches the calmer way.
You may start from office work, customer care, accounts or technology. Office people understand the process and the people. Technical people understand the tools. You will need both, and you can learn the missing half here. Many automation platforms have free plans, and the ideas are the same in all of them: something happens, something is checked, something is done, and somebody is told.
Follow four safety rules. Build with a test account and invented people. Never connect an unfinished workflow to real customers. Know how to stop it before you start it. And write down what it does in words that another person can follow. An automation that only you understand is not an asset for a business. It is a risk with your name on it.
* Start with one process, not with nine apps.
* Something happens, is checked, is done and is reported.
* Know how to stop a workflow before you start it.
$ Automation starting sheet | The organisation, and the person with the problem | The tools they already use | What I know: the process, the tools or both | My test account and invented people | How I will stop a workflow | Where I will write its description
! Complete the sheet, open a free account on one automation platform and create two test inboxes and five invented customers.
### Finding Work That Is Worth Automating
Sit beside the person who does the work and watch, with permission and respect. Write each step, how long it takes, what goes wrong and what they do when it goes wrong. The last part is precious. Staff often carry unwritten rules, such as "If the parent is a teacher here, I call and do not send the email." Managers seldom know these rules exist.
Good candidates share four qualities. The task happens often. It follows clear rules. Its information arrives in a regular form. And you can measure the result. Copying ninety minutes of forms every day is a strong candidate. Comforting an upset customer is not, however often it happens, because it needs human judgement and kindness.
Repair before you automate. If three people approve the same form and nobody knows why, a faster version is still a poor process. Ask what would happen if a step were removed. Sometimes the best result of your visit is a deleted step that costs nothing. Then list the remaining opportunities and mark each for time, frequency, errors and risk. Begin with the one that is useful and easy to undo.
* Watch the work, and ask about the unwritten rules.
* Look for frequent, clear, regular and measurable tasks.
* Remove useless steps before you automate the rest.
$ Process observation sheet | The process, from first step to last | How often it happens, and minutes each time | Most common delay or mistake | Unwritten rules and exceptions | Steps that could be removed | Why this is, or is not, a good first candidate
! Watch one real process for at least 30 minutes with permission. Record the steps, remove one that adds nothing and calculate the minutes used each week.
? Which task is the best first automation?
+ Copying 30 regular forms into a sheet every day
- Comforting a grieving customer
- Choosing the company's new manager
- A task that happens once every two years and follows different rules each time
= It is frequent, regular and measurable.
? What should you do with a step that nobody can explain?
+ Ask what happens if it is removed
- Automate it first
- Keep it, because it is old
- Give it to the newest member of staff, who will not ask any questions about it
= Simplify before you automate.
? Why watch the person and not only read the manual?
+ Unwritten rules and exceptions appear in real work
- Manuals are always false
- To check whether they are lazy
- To finish the visit without needing to speak with anyone else in the company
= The people who do the work know what the manual forgot.

## Logic and Connections
### Triggers, Checks and Running Only Once
Every workflow can be drawn with six shapes. A trigger starts it. A check decides whether the information is good enough. A condition chooses a path. An action does something. A record shows what happened. A failure path says what to do when any of these goes wrong. If your drawing has no failure path, it is not finished.
Now the most common accident. A parent presses "Submit" on a slow phone, nothing appears to happen, and the parent presses it twice more. Three identical requests arrive. Without protection, the school creates three records and sends three emails. Give each request a reference, such as phone number plus course plus date. If that reference already exists, stop politely. This quality is called idempotency: doing it again changes nothing.
Handle missing information in the open. If the phone number has nine digits, do not guess and do not throw the form away. Place it in a "needs correction" list, tell a person and keep the original. Decide what is truly required. A missing middle name should not stop a registration, but a missing phone number might. Every item that enters should finish in one of three places: done, waiting for a person, or refused with a reason.
* Trigger, check, condition, action, record and failure path.
* A unique reference stops the same request from acting twice.
* Every item ends as done, waiting or refused with a reason.
$ Workflow logic map | Trigger, and the information that arrives | Reference that prevents doubles | Checks, and what is truly required | Conditions and the paths they choose | Actions, in order | Failure path, and who sees it
! Draw the map for a website enquiry. Send three invented requests through it on paper: one good, one repeated and one with a wrong phone number.
### Connecting Apps Safely
Apps speak to one another in three main ways. A ready-made connector is the easiest. A webhook is a message that one app sends the moment something happens. An API lets you ask for or send information in an agreed form. For every connection, write what leaves, what arrives and in what format. "08031234567" stored as a number loses its first zero, and then no reminder ever arrives.
Give each connection the smallest permission that works. A workflow that adds rows does not need to delete the whole sheet. Use a separate account for the automation, not the manager's personal login. When you receive webhooks, check that they really come from the expected sender, by using the signature or secret that many services provide. Keep the secrets in the platform's protected area.
Test in a separate world. One company connected an unfinished workflow to its real mailing list, and 1,400 customers received "TEST HELLO FIRST_NAME". No permission was broken, and nobody was hacked. They simply had no wall between testing and real life. Use test sheets, test inboxes and invented people. Move to the real list only after somebody else has checked the result, and begin with a very small group.
* Write what leaves, what arrives and in what format.
* Smallest permission, separate account, protected secrets.
* Keep a wall between testing and real customers.
$ Connection inventory | System 1: what it sends or receives | System 2: what it sends or receives | System 3: what it sends or receives | Formats that could break, such as phone numbers and dates | Account and smallest permission for each | Test copies, and who approves the move to real use
! Complete the inventory for a small school or shop with three systems, then send one invented record through all three and compare it at each stop.
? A form is submitted three times in a minute with the same reference. What should the workflow do?
+ Act once and ignore the repeats
- Send three emails
- Delete all three
- Act three times, but wait for ten minutes between each of the three emails
= The reference shows that it is the same request.
? The phone number "08031234567" becomes "8031234567" in the sheet. Why?
+ It was stored as a number, not as text
- The customer typed it wrongly
- The internet was slow
- Telephone companies remove the first zero from every number that is sent by email
= Number formats drop leading zeros.
? What prevents a test message from reaching 1,400 real customers?
+ A separate test list with invented people
- Testing at night
- Writing "ignore this" in the subject
- Asking all the customers to delete any strange message before they read it
= Separation makes the accident impossible, not only unlikely.

## People and Reliability
### Keeping People in Charge of Big Decisions
Some steps should wait for a person: refunds, large discounts, public posts, contracts and deleting records. Write the limit in numbers. "Discounts up to 10 percent are approved automatically. Above 10 percent, the commercial director decides." Now a request for 35 percent does not depend on who shouts loudest or who happens to be online.
Show the approver enough to decide in one minute: who is asking, how much, why, what it costs, and two clear buttons. If the answer is no, the workflow should tell the person who asked, give the reason and suggest what is possible. Record who decided and when. An approval that nobody can find later is only a rumour.
Think about silence. What if the director is on leave for two days? Without a rule, the customer waits and goes elsewhere. Set a time, for example 24 hours, and then send the request to a named deputy. Never let silence count as approval for money. When something fails, tell the person three things: what failed, which record and what to do next. "Error 422" helps nobody. "Invoice 118 has no address. Add it and press Resume" does.
* Write limits in numbers, not in feelings.
* Give the approver the facts, the cost and two clear choices.
* Silence goes to a deputy. It is never a yes.
$ Approval and exception design | The rule, with numbers | Who approves, and what they see | What happens after yes | What happens after no | What happens after no answer, and when | Wording of a helpful error message
! Design the path for a discount or a refund. Act it out with two friends: one asks, one approves, and once the approver does not answer.
### Retries, Monitoring and the Silent Weekend
Networks fail for a moment and recover. That is a temporary failure, and trying again is sensible: after one minute, then five, then fifteen, then stop. A wrong email address is a permanent failure. Trying it a hundred times will not mend it. Send it to a person. Whenever you retry, use the reference from the earlier lesson, so that a second attempt cannot send a second message.
Watch four signs of health: how many items finished, how many failed, how long they took and how many arrived. The fourth is often forgotten. One Friday a website plugin was updated and stopped sending forms. The monitor counted errors, and there were none, so it stayed green. On Monday the company discovered that sixty enquiries had vanished. Nothing had failed. Nothing had arrived.
Set a rule for silence: "If no enquiry arrives in six working hours, tell Ruth." Choose the number from a normal week, so that it does not ring every night. Send alerts to a named person and a deputy, and write the first action beside each alert. Once a month, cause a failure on purpose in the test copy. If nobody hears the alarm, you do not have an alarm.
* Retry temporary failures, with a limit. Send permanent ones to a person.
* Watch finished, failed, slow and arriving items.
* An alert for silence would have saved the sixty enquiries.
$ Reliability plan | Failures that are temporary, and the waiting times | Failures that go to a person | Limit, and what happens after it | How doubles are prevented on a retry | Normal volume, and the rule for silence | Who is told, their deputy and the first action
! Write the plan for a form-to-sheet workflow and calculate a sensible rule for silence from seven days of invented volumes.
? A customer asks for a 35 percent discount, and the limit is 10 percent. The director does not answer for 24 hours. What next?
+ The request goes to a named deputy
- It is approved automatically
- It is deleted
- The customer is told to keep writing until somebody in the company replies
= Silence must lead somewhere, but never to an automatic yes.
? Which failure should not be tried again automatically?
+ An email address with no @ sign
- A short network break
- A service that is busy for a minute
- A connection that closed while the internet provider was changing over to another line
= Repeating it cannot repair wrong information.
? The monitor shows zero errors and zero enquiries all weekend. What does this suggest?
+ Something before the workflow may have stopped
- Everything is perfect
- Customers dislike weekends
- The number of errors should be counted again more slowly by a different person
= Unusual silence is a sign, so it needs its own alert.

## Value and Building
### Is It Worth Building?
Measure before you build. The formula is simple. Minutes now, times how often it happens, gives the present cost. Do the same with the minutes that will remain, because checking and exceptions never disappear. The difference is the time saved. Then subtract the building hours, the subscription and the monthly care. If you leave those out, every idea looks brilliant.
Compare two tasks. Copying forms takes 90 minutes a day for 20 working days, which is 30 hours a month. If 15 minutes a day remain, that is 5 hours, so 25 hours are saved each month. A build of 20 hours is repaid in the first month. The second task takes 5 minutes once a month, or 1 hour a year. The same 20-hour build would need 20 years. Leave it alone.
Treat your numbers as guesses until a pilot confirms them. Run the workflow for two weeks and measure again. Count other effects honestly: fewer mistakes, quicker replies, but also a new subscription and new training. Saved time is not automatically saved money. Ask what the person will do with the 25 hours. If the answer is "call the customers who did not reply", you have a much better story than a number.
* Time now minus time left, minus build, subscription and care.
* A rare, short task seldom repays a long build.
* An estimate is a guess until a pilot measures it.
$ Value estimate | Minutes now, times how often each month | Minutes that will remain, times how often | Hours saved each month | Hours to build, monthly subscription and care | Months until it is repaid | How the pilot will test these numbers
! Calculate the value of two tasks from your observation, one frequent and one rare. Explain in three sentences which one you would build.
### Building and Testing a Real Workflow
Build one complete path before you add any branch. A form arrives, the check passes, the row is written, and the welcome message is sent to a test inbox. When that works, add the next path. People who build five branches at once spend the evening guessing which one is broken.
Test the bad days on purpose. Leave a field empty. Submit the same form twice. Switch off the sheet's permission and see what happens. Use a very long name, a name with an apostrophe and a phone number with spaces. For each test, write what you expected and what happened. A workflow is ready when the bad days end in a clear message, and not when the good day looks smooth.
Write the control card and keep it with the workflow. It says what the workflow does in three sentences, who owns it, how to pause it, how to restart it, how to correct one record by hand and what to do if it is off for a day. Then go live gently: five real records on the first day, checked by a person, then twenty, then all. Keep the old way available for two weeks.
* Finish one path before you add another.
* Test empty, repeated, blocked and strange inputs.
* A control card lets another person pause, restart and correct it.
$ Build and control card | What it does, in three sentences | Trigger and fields | Tests, with expected and actual results | How to pause and restart | How to correct one record by hand | Plan for going live: 5, then 20, then all
! Build a form-to-sheet-to-message workflow with invented people. Run eight tests, repair at least one weakness and let a friend pause and restart it using only your card.
? A task takes 90 minutes a day for 20 days. How many hours is that each month?
+ 30
- 18
- 45
- 1,800, because the minutes for the month should be written down as hours
= 90 times 20 is 1,800 minutes, and 1,800 divided by 60 is 30.
? A build takes 20 hours and saves 1 hour a year. What do you recommend?
+ Leave the task as it is
- Build it this week
- Buy a larger subscription
- Build it twice, so that there is a second copy if the first one stops working
= It would need 20 years to repay the work.
? When is a workflow ready for real people?
+ When bad inputs end in a clear message
- When the first test succeeds
- When it has nine connected apps
- When the owner has seen the diagram and says that the colours look professional
= Real life is full of missing, repeated and strange inputs.

## Offer and Final Project
### Offering Workflow Improvement as a Service
Clients do not buy automation. They buy fewer missed appointments, faster replies and evenings with their family. So begin with a short audit: watch the work, list the opportunities and rank them. Many clients will pay for the audit alone, because nobody has ever shown them where their time goes.
Make the offer concrete. "For dental clinics that lose appointments: a reminder two days before and on the morning, with an easy way to change the time. Success means that missed appointments fall from the present number, which we will measure for two weeks first." Get permission from patients to be contacted, and keep health details out of the messages. "You have an appointment on Tuesday at 10" is enough.
Agree who owns the process, who may ask for changes and how changes are tested. State the monthly costs of the tools, and who pays when the prices rise. Hand over the control card, a one-hour lesson and the passwords through a safe method, not by chat. Offer support as a clear monthly plan. Your aim is a client who could continue without you and still chooses to call you.
* Sell the result, and begin with an audit.
* Measure the problem before you change it.
* Hand over so well that the client is free to leave.
$ Workflow service offer | The type of client, and the painful problem | How it is measured today | The proposed workflow, in five steps | Success measure and pilot period | Permission and privacy rules | Handover, tool costs and monthly support
! Write a one-page offer for appointment reminders in one kind of business, and ask an owner what a missed appointment costs them.
### Planning Your Final Project and Portfolio
Your final project is one working workflow for one real type of user, built with invented data. Choose something with a beginning and an end, such as "enquiry to first reply" or "order to receipt". It must include a check, a reference against doubles, a human approval, a failure path and an alert. These five parts show that you can build for real life.
Record the evidence as you go. Time the manual process five times and take the average. Keep the first version of your map. Save the table of tests, including the ones that failed. Film a two-minute demonstration: one good record, one repeated record and one record that needs a person. Watching a workflow refuse a duplicate is far more persuasive than reading about it.
Tell the story in seven lines: the problem, the user, what you watched, what you removed, what you built, what you measured and what remains weak. Thank the people who let you watch them. Then plan 90 days. Audit three small organisations, one of them free, improve one process each month and learn one platform deeply before you collect certificates in five.
* One workflow with a check, a reference, an approval, a failure path and an alert.
* Time the manual process before you build.
* Demonstrate the duplicate and the exception, not only the good day.
$ Project and 90-day plan | The process, its beginning and its end | Manual time, averaged over five runs | The five parts I must include | Tests that I will film | Weak points I will report | My plan for days 1 to 30, 31 to 60 and 61 to 90
! Complete the sheet, time the manual process five times and draw the first version of your map.
? What should you do before you promise fewer missed appointments?
+ Measure how many are missed now
- Buy the most expensive reminder tool
- Send messages to every patient
- Promise a very large improvement so that the clinic feels confident about paying
= Without a starting number, nobody can see a change.
? Which reminder protects a patient's privacy?
+ You have an appointment on Tuesday at 10
- Your infection check is on Tuesday
- Dear patient, your test result is ready and it is serious
- Your visit about the tooth infection that you described last week will be at 10
= It gives the time without revealing health details.
? What makes a demonstration convincing?
+ It shows a duplicate and an exception being handled
- It uses loud music
- It shows only the fastest run
- It lists every app that could be connected to the workflow at some future time
= Real reliability appears when something goes wrong.
@ Build and Prove a Reliable Workflow
Choose one repeated process, measure it, build a complete workflow with invented data and test it on good days and bad days. Show how much time it could save, who stays in control and what happens when something fails.
* Observation sheet with the manual time averaged over five runs
* Logic map with checks, a reference against doubles, human approval and a failure path
* Test table with at least eight cases, and a two-minute demonstration
* Control card, value estimate and one-page service offer

# privacy-preserving-analytics | PPA | Privacy-Preserving Data Analytics: Get Useful Answers Without Exposing People | Data & Analytics | ai-tools-automation,web-development
> Organisations need answers, and people need protection. Learn to collect less, hide identities properly, share only safe results and explain privacy in words that clients understand.

## Privacy From the First Day
### Your Role, Route and Honest Limits
A school wants to know why pupils miss Mondays. The answer may help many children. The records also show who is ill, whose parents are separating and who cannot pay. Privacy-preserving analytics is the skill of finding the useful answer without exposing the child. It suits teachers, health workers, office staff and data people who care about both truth and kindness.
You can enter from data work, from administration or from law and policy. Data people learn when not to look. Administrators learn how to ask for less. Everyone learns the same question: "What is the least information that would answer this?" You need only a spreadsheet and invented records. In this course, never practise on real people's health, school or money details, even if you are allowed to see them at work.
Be honest about limits. No method makes the risk zero. You are not a lawyer, and this course is not legal advice. In Nigeria, the Data Protection Act 2023 sets duties for organisations that use personal data, and the Nigeria Data Protection Commission supervises them. Your work is to reduce exposure, write down the decisions and say early when a qualified person must be asked.
* Look for the useful answer and protect the person.
* Ask, "What is the least information that would answer this?"
* No method gives zero risk, and some questions need a lawyer.
$ Privacy starting sheet | A question that an organisation wants to answer | People described in the records | What could hurt them if it leaked | The least information needed | My practice data, all invented | When I must ask a lawyer or a specialist
! Complete the sheet for a school, clinic or church. Create an invented practice table of 40 people with age, area, one private detail and attendance.
### Collecting Less, on Purpose
The safest record is the one you never collected. Before a form is printed or a survey is sent, take each question and finish the sentence, "We need this because..." If the sentence is weak, the question goes. Forms grow by habit. A training survey asks for date of birth, home address, religion and mother's maiden name, when the decision is only whether to open a class on Saturday.
Collect at the right level. A decision about evening buses may need an area, not an address. A decision about beginners may need an age group, not a birthday. "18 to 24" answers the question and points to nobody. If you truly need contact details for a prize or a follow-up, keep them in a separate list that is not joined to the answers.
Tell people the truth in simple words before they answer: what you ask, why, who will see it, how long you will keep it and how to refuse. Refusal should not cost them a service that they are entitled to. Then keep your word. Using the answers later for something that you did not mention, such as advertising, breaks the trust that produced them.
* Remove each question that has no clear purpose.
* Ask for groups and areas when they are enough.
* Say why, who, how long and how to refuse.
$ Data minimisation plan | The decision to be made | Questions that are truly needed, and why | Questions to remove | Questions to make less exact, such as age group | Contact details, kept separately | Words to tell people before they answer
! Take a real blank form that you have seen and reduce it by at least a third. Write the reason for each question that stays.
? A survey will decide whether to open a Saturday class. Which question is needed?
+ Could you attend on Saturdays?
- What is your mother's maiden name?
- What is your exact home address?
- What is your date of birth, and which hospital were you born in?
= Only the first one helps with the decision.
? Which answer protects people best and is still useful for planning by age?
+ An age group such as 18 to 24
- An exact date of birth
- A copy of the birth certificate
- The age, together with the full name and the street where the person lives
= The group answers the question and points to nobody.
? Contact details are needed for a prize. Where should they be kept?
+ In a separate list that is not joined to the answers
- In the same table, so that it is tidy
- On a public page
- In an email sent to everyone in the team, so that nobody can lose them
= Separation keeps the answers from pointing to a person.

## Hiding Identity Properly
### Replacing Names Is Not Enough
Changing "Ada Obi" to "Person 17" feels safe. Often it is not. If someone holds the list that joins 17 to Ada, the data can be turned back. This is called pseudonymisation. It is useful, and it reduces risk, but the information is still about real people and must still be protected. Anonymisation is much stronger. It means that nobody can reasonably discover who is who.
The danger lies in the ordinary columns. A direct identifier names a person: name, phone, email. An indirect identifier does not name anyone alone, but a few together can. Think of "female, 52, chemistry teacher, small village". There may be exactly one. Rare details are dangerous too: an unusual illness, twins, a very high salary. The rows that interest you most are often the easiest to recognise.
Test your table with a simple count. Choose the indirect columns, such as age group, sex and area, and count how many people share each combination. If a combination has one person, that person stands alone. Make the groups wider, remove a column or leave out the row. A common starting rule is at least five or ten people in every combination. It is a useful habit, not a guarantee.
* A replaced name can often be turned back.
* Ordinary details together can point to one person.
* Count the people in each combination and widen the small ones.
$ Identity risk worksheet | Direct identifiers to remove | Indirect identifiers | Rare details that stand out | Smallest group found, and its size | Columns to widen or remove | Who could still recognise someone, and how
! Use your 40-person table. Count each combination of age group, sex and area, find the groups below five and change the table until none remain. Record what you lost.
### Learning Together Without Sharing Records
Three clinics want to know which patients are likely to miss an appointment. None may send its patient list to the others. One idea is to move the question and not the records. Each clinic calculates on its own computer and sends only a result, such as a count or a small update to a shared model. A central place joins the results. When a model is trained in this way, it is called federated learning.
It reduces the movement of raw records, but it does not solve privacy alone. A result from a clinic with only two such patients says a lot about those two. Researchers have shown that model updates can sometimes reveal details about the training records. So designs add protection: minimum group sizes, encryption that joins results without showing each one, limits on what is sent, and checks on who takes part.
Begin with the simplest version that answers the question. Often a table of counts from each clinic is enough, and no artificial intelligence is needed. Write four things on one page: the shared aim, what stays, what travels, and what a curious person could learn from what travels. Then agree what happens if one clinic leaves the project or sends wrong numbers. A clear agreement protects people as much as clever mathematics.
* Move the question to the data, and send back only results.
* Results and updates can still reveal people.
* A table of counts may be enough.
$ Shared learning brief | The shared aim | What stays inside each organisation | What is sent out | What a curious person could learn from it | Protection, such as minimum group size and encryption | What happens if a partner leaves or sends errors
! Write the brief for three clinics, schools or shops, then act it out on paper: each "partner" calculates its own totals, and a fourth person joins them.
? Names are replaced by codes, and a separate list joins the codes to the names. What is this?
+ Pseudonymisation
- Anonymisation
- Deletion
- Complete protection, because nobody can ever connect a code with a real person
= The list can turn the codes back, so the data still needs protection.
? In a table, only one row is "female, 50 to 59, Ward 3". What is the risk?
+ People who know the ward may recognise her
- None, because there is no name
- The spreadsheet will not open
- The average age in the table will be wrong for all the other people
= A combination that is unique can identify a person.
? Clinics share only model updates, not records. What is true?
+ Risk is lower, but updates can still reveal information
- Privacy is now perfect
- Nothing useful can be learned
- The clinics no longer need any agreement, security or permission for the project
= Federated designs still need extra protection.

## Safe Answers and Safe Access
### Adding Noise to Protect One Person
Imagine that a school publishes "21 pupils receive fee support" on Monday and "20 pupils" on Friday, after Musa leaves. Anyone who knows that Musa left has learned something private about him. Each number was harmless. Together they told a secret. Differential privacy is a mathematical way of limiting this kind of leak, by adding a carefully measured amount of chance to the results.
The idea is that the published result should look almost the same whether or not any one person is in the data. So the school might publish 23 and later 19. For planning, "about 20" is enough. The amount of noise is controlled by a setting that is often called epsilon. More noise gives more protection and less accuracy. Fewer people in the group means that the same noise hurts accuracy more.
Do not invent your own version and call it differential privacy. Adding a random number in a spreadsheet may help in a lesson, but a real claim needs a proven method, a chosen setting, a limit on the number of questions and a specialist's review. Rounding to the nearest ten and hiding small numbers are simpler protections. They are often sensible, but you must call them by their own names.
* Two harmless numbers can reveal a secret together.
* Noise protects the individual and costs some accuracy.
* Never claim differential privacy without a proper method and review.
$ Noise explanation sheet | The result to publish, and who needs it | What it could reveal about one person | How exact it really needs to be | Simple protection: rounding or hiding small numbers | What accuracy would be lost | The specialist who should review a stronger method
! Write a half-page explanation for a head teacher of why the published number is "about 20" and not 21. Use no mathematics and no technical words.
### Giving Each Role Only What It Needs
An analysis has different people around it. The owner decides the purpose and answers for the data. The analyst studies patterns. The viewer reads results. A technician keeps the system working. Each needs something different, and hardly anyone needs everything. When everybody has the full file, a single lost laptop becomes a public incident.
Divide the data. Keep names and contacts in one protected table, and the analysis columns in another, joined only by a code when there is a real reason. The analyst works with the second table. The viewer receives a page of results without rows. Protect the data while it travels and while it is stored, with encryption, screen locks and strong passwords. Do not send files through personal chat.
Control the exit as well as the entrance. Most leaks are ordinary copies: a download, a photograph of a screen, an attachment to the wrong person. Decide who may export, what is allowed and how it is recorded. Check the access list every month and remove people who changed jobs. Look at the record of who opened what. If nobody has ever looked, the record protects no one.
* Separate identity from analysis.
* Viewers receive results, not rows.
* Control copies, review access and read the log.
$ Access matrix | Owner: what they may see and do | Analyst: what they may see and do | Viewer: what they may see | Technician: what they may see | Rules for downloads and sharing | Review date, and what happens when someone leaves
! Make the matrix for your practice project and test it with five requests. For each one, write yes or no and the rule that decides.
? A school publishes 21, then 20 after one pupil leaves. What has happened?
+ The difference may reveal that pupil's situation
- Nothing, because no name was printed
- The first number was wrong
- The school should publish the number each day so that people can follow it
= Comparing two results can expose one person.
? What is the cost of more noise?
+ Less accurate results
- Slower internet
- Longer names in the table
- The people in the data must be asked the same questions again every year
= Protection and accuracy must be balanced.
? What should a viewer normally receive?
+ A page of results without individual rows
- The complete table
- The list that joins codes to names
- A copy of everything, together with a request not to look at the private parts
= The viewer's task needs results, not people.

## Planning and Building
### A Privacy Check Before You Begin
Before you build, spend an hour on a privacy impact assessment. The name is long, but the idea is simple: describe what you plan, imagine how it could hurt someone and reduce the harm first. Take something small, such as a newsletter sign-up. Why do you want the email address? What lawful reason allows it? Where will it be stored, and in which country? Who else can see it?
Think about harm from the person's point of view, not from the company's. An address list for a cooking club is mild. An address list for a clinic that treats a sensitive illness is not, even if the columns are the same. Ask what happens if it is exposed, if it is wrong, or if it is used for something else. Rate each one and write what you will do. Add how a person can leave the list and be deleted.
Know when to ask for help. Children, health, money, location, large groups and automatic decisions about people all deserve a qualified review. Nigerian law requires a formal assessment in some high-risk cases. Your page does not replace it, but it makes the expert's hour much more productive. Keep the page, date it and open it again when anything changes.
* Imagine the harm to the person before you build.
* The same columns can be mild in one place and serious in another.
* Children, health and money need a qualified review.
$ Mini impact assessment | Purpose, and the lawful reason to be confirmed | Data collected, and where it is stored | Who receives it, including outside companies | How long it is kept, and how to leave or be deleted | Harm if exposed, wrong or misused | Protection, and who must review it
! Complete the assessment for a newsletter or event registration, and change at least two things in the plan because of what you found.
### Building an Attendance Page That Protects Pupils
Now build something real with invented people. A head teacher wants to see attendance by class, day and week. The first design shows everything, including "Class 3B, Monday, absent for a clinic visit: 1". Everyone in the school knows who that is. Your task is to keep the answer to "Where do we need help?" and remove the answer to "Who was it?"
Set a minimum group size, such as ten. Below it, the page shows "too few to show" and not the number. Watch for subtraction. If the total is 32 and three groups are shown as 12, 10 and 9, the hidden group is 1. You must hide a second group as well, or show wider ones. Remove reasons for absence unless the group is large and the reason is needed.
Then attack your own page. Try each filter: one class, one day, girls only, one area. Does any combination point to a person? Compare this week with last week. Ask a friend who knows the invented school to identify someone. Write what you tried and what you changed. Finally, delete the practice data on the planned day and check that the copies are gone too.
* Keep "where", and remove "who".
* One hidden number can be found by subtraction.
* Attack your own page with every filter.
$ Safe dashboard plan | The decision that the page supports | Invented columns used | Minimum group size, and the words shown below it | How subtraction is prevented | Who sees which view | Attacks tried, and date of deletion
! Build the attendance page with invented data for four classes. Find one way to discover a person, repair it and record both versions.
? Total 32. Shown groups are 12, 10 and 9. One group is hidden. What can a reader calculate?
+ The hidden group has 1 person
- Nothing at all
- The hidden group has 9
- The names of all the people who belong to the three groups that are shown
= 32 minus 31 is 1, so a second group must also be hidden.
? Which list needs the most careful assessment?
+ Patients of a clinic for a sensitive illness
- Members of a cooking club
- Names of public buildings
- A list of the opening hours of every library in the state, with their addresses
= The place itself reveals something private about each person.
? When should you complete a privacy impact assessment?
+ Before the data is collected
- After the first complaint
- When the project ends
- Only when a newspaper asks the organisation to explain how the system works
= Early changes are cheap, and they prevent harm.

## Offer and Final Project
### Explaining Privacy as a Benefit
Business owners often hear privacy as "no". Teach them to hear it as "how". A clinic that asks for less has shorter forms. A school that deletes old files has less to lose. A company that can answer "What do you know about me?" in one day earns trust that advertising cannot buy. Speak about these benefits first, and about fines last.
Offer a clear review. In one week you map what personal data exists, mark what is not needed, check who has access, test one report for small groups and train the staff for an hour. The client receives a data map, a list of ten improvements in order and simple wording for their forms. Each item is something that they can see and use.
Say what you do not do. You do not give legal opinions, certify that a company obeys the law or promise that nothing will ever leak. "This review reduces exposure and prepares you for legal advice" is honest. Recommend a qualified data protection professional where one is needed, and keep their contact ready. Clients respect a person who knows where their own work ends.
* Begin with the benefits: shorter forms, less to lose, more trust.
* Deliver a map, ordered improvements and better wording.
* Reduce exposure and prepare for legal advice. Do not replace it.
$ Privacy review offer | The client, and their worry in their own words | What I will review | What the client receives | Time, price and what they must provide | What needs a lawyer or specialist | The promise I can make honestly
! Write a one-page offer without the words "compliance", "algorithm" or "framework", and test it with a business owner.
### Planning Your Final Project and Portfolio
Your final project answers one useful question about people while protecting each of them. All the people are invented. Choose a subject where privacy matters, such as attendance, clinic visits or salaries, and make about 200 rows. Hide three "special" people among them: one with a rare detail, one alone in a small area and one who leaves between two dates. Later you will try to find them.
Produce two versions of the same report. The first is the version that a busy office might publish. The second is yours. Then attack both, and record how many of the three special people can be found in each. Report what your version lost, because protection always has a price: wider groups, rounded numbers, a hidden row. A reader who sees both the gain and the cost will trust your judgement.
Publish the method and the invented data openly. That is one of the pleasures of invented data. Add your access matrix, your impact assessment and your half-page for the head teacher. In the next 90 days, read the official guidance of the Nigeria Data Protection Commission, offer one free form review to a community group and practise explaining small-group risk in one minute.
* Hide three special people, then try to find them.
* Compare an ordinary report with a protected one.
* Report what protection cost, not only what it gained.
$ Project and 90-day plan | The useful question, and who needs the answer | The 200 invented rows, and the three special people | The ordinary report | My protected report | Attacks to try on both | My plan for days 1 to 30, 31 to 60 and 61 to 90
! Complete the sheet, create the first 50 rows, including one special person, and write down how you expect that person to be found.
? Which promise is honest?
+ This review reduces exposure and prepares you for legal advice
- Your data can never leak now
- You obey every law
- I certify that no person in your records can ever be recognised by anybody
= It states a real benefit and a real limit.
? Why hide three special people in your practice data?
+ To test whether your report really protects them
- To make the table longer
- To surprise the client
- To show that privacy is impossible and that nobody should publish any numbers
= A protection that was never attacked is only a hope.
? Your protected report hides two small rows. What should you tell the reader?
+ That small groups were hidden, and what this costs
- Nothing, in case they ask questions
- That there were no such people
- That the computer made a mistake and the missing rows will be added next week
= Openness about limits keeps the report truthful.
@ Publish a Useful Report That Protects Everyone in It
Create about 200 invented people, answer one real question about them, and produce an ordinary report and a protected report. Attack both, count who can be recognised and explain what your protection gained and what it cost.
* Data minimisation plan, impact assessment and access matrix
* Identity risk worksheet with group counts before and after
* An ordinary report and a protected report, with the results of your attacks on both
* Half-page explanation for a manager and a one-page review offer
`;
