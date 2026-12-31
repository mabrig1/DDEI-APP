// One "What would you do?" decision per lesson. Format: see ./decisions.js.
module.exports = String.raw`
# data-engineering
### Your Data Problem, Route and Ground Rules
% A shop owner sends the only copy of the sales file and says, "Please clean it." What do you do first?
+ Save the original in a protected folder and work on a copy | You can always return to what arrived.
- Correct the obvious mistakes in the file | If one correction is wrong, nobody can recover the original.
- Ask an AI tool to clean it all at once | You would share customer details and would not know what changed.
### Mapping the Journey From Receipt to Report
% The monthly total is ₦90,000 lower than the till reports. Where do you begin?
+ Compare totals at every stage of the map | The first stage that disagrees shows where the money was lost from the record.
- Add ₦90,000 as a correction | The report will agree, but the cause will return next month.
- Ask the cashiers who made the mistake | Blame comes before evidence, and the fault may be in the import.
### Cleaning Data Without Destroying It
% You find an order for 500 bags in a shop that usually sells 5. What next?
+ Put it on the "check" list and ask the shop | It may be a typing error or a building contractor.
- Change it to 5 | You may erase the largest sale of the month.
- Delete it as impossible | It is unusual, which is not the same as impossible.
### Designing Tables That Do Not Fight You
% A teacher changes her surname after marriage. In your design, what must be updated?
+ One row in the teachers table | Every course points to her identifier, so nothing else changes.
- Every row in which her name appears | Some will be missed, and she will become two people.
- Nothing, so that history stays the same | The records would soon be wrong for everyone who uses them.
### Bringing In Data Every Day
% The exchange rate today is 45 percent higher than yesterday. The job is ready to save it. What should happen?
+ Hold it and ask a person to compare with the official page | A real jump is possible, but so is a wrong unit or a broken source.
- Save it, because the source is official | An official source can still send a wrong or changed format.
- Save yesterday's rate with today's date | It hides the problem and records something false.
### Finding Answers by Meaning
% A manager wants the exact number of refunds in May, and suggests asking the AI search. What do you say?
+ "The refunds table gives the exact number. Search can show us the reasons." | Each tool does what it is good at.
- "Yes, it reads everything." | Meaning search finds likely matches and may miss or repeat some.
- "We cannot know." | The table already holds the answer.
### Ownership, Access and the Right to Delete
% A new trainee asks for the full customer list "to learn how the system works". What do you give?
+ A practice copy with invented customers | They can learn without holding anyone's private details.
- The full list, for one day only | A copy made in one day can last for years.
- Nothing, and no explanation | They still need to learn, and will ask someone less careful.
### Building a Small Data Product
% The manager says the dashboard is beautiful but still orders from memory. What do you do?
+ Sit with the manager on Friday and see what the decision really needs | The product serves the decision, so study the decision.
- Add more colours and charts | Decoration does not make it more useful.
- Tell the manager to use it because it cost money | Pressure does not repair a poor fit.
### Selling Data Work With Clear Edges
% In week two the client says, "While you are there, please also fix the salaries file." What is your answer?
+ "I can add it to the list for the next stage and send a price." | It is helpful, and the first project can still finish.
- "Of course," at no charge | The work grows, the date slips and the salaries bring new privacy duties.
- "That is not my problem." | You lose a future project by being rude.
### Planning Your Final Project and Portfolio
% Your row counts do not balance: 6 rows are missing and you cannot find them. What do you show?
+ Search each stage again, and report any that remain unexplained | Honest accounting is the skill you are demonstrating.
- Change the starting number | It turns a small mystery into a false record.
- Leave the counts out | The reader loses the best evidence that nothing disappeared.

# workflow-engineering
### Your Starting Point, Route and Safety Rules
% A client wants everything connected before a meeting tomorrow morning. What do you offer?
+ One small workflow in a test account, shown with invented people | They see progress, and no customer is put at risk.
- All nine apps by midnight | Untested connections can send wrong messages to real people.
- Nothing until next month | A small demonstration is possible and builds trust.
### Finding Work That Is Worth Automating
% The manager asks you to automate a form that needs five signatures. Staff say that two people sign without reading. What next?
+ Ask the owner whether those two signatures can go | A shorter process may solve half the problem for free.
- Automate all five quickly | You would make a poor process faster and harder to change.
- Remove two signatures yourself | The decision belongs to the owner, who may know a legal reason.
### Triggers, Checks and Running Only Once
% The same order arrives twice, 40 seconds apart. The customer really could want two. What do you do?
+ Hold the second and ask the customer with one click | It prevents a double charge and still allows a real second order.
- Process both immediately | An impatient double click becomes a double payment.
- Delete the second without a word | A real order may be lost, and nobody will know.
### Connecting Apps Safely
% The platform asks for full access to the company's drive. The workflow needs one sheet. What do you choose?
+ A separate account that can reach only that sheet | If the connection is misused, one sheet is exposed and not everything.
- Full access, because it is quicker | One mistake could reach every file in the company.
- The director's personal login | It mixes identities and stops working when the password changes.
### Keeping People in Charge of Big Decisions
% The approver complains that the messages take too long to understand. What do you improve?
+ Put the amount, the reason and two buttons at the top | A one-minute decision needs the facts first.
- Remove the approval step | The large decisions would have no human control.
- Send the message three times | Repeating an unclear message does not make it clear.
### Retries, Monitoring and the Silent Weekend
% The payment service answers, "Card number invalid." Your workflow is set to retry ten times. What do you change?
+ Stop at once and ask the customer to correct it | It is a permanent failure, and repetition may look like fraud.
- Increase it to twenty | The number will still be invalid.
- Hide the message | The order would seem to succeed and never be paid.
### Is It Worth Building?
% Your estimate says that 25 hours will be saved each month. After a two-week pilot, the real figure looks like 14. What do you report?
+ 14, with the reasons and what could raise it | A true number helps the client to decide and to trust you.
- 25, because the pilot was short | You would be selling a figure that your own evidence rejects.
- Nothing until it improves | The client is paying for the information now.
### Building and Testing a Real Workflow
% Everything worked with your one test record. The client wants to go live with 300 customers. What do you say?
+ "First the bad-day tests, then five real records." | Small steps limit the damage from anything you missed.
- "Yes, it is working." | One good record proves very little.
- "Only if you accept all responsibility." | It moves the blame but does not protect the customers.
### Offering Workflow Improvement as a Service
% A clinic asks you to include the reason for the visit in each reminder. What do you suggest?
+ Date, time and a number to call only | Phones are shared, and health details are private.
- Include it, since the clinic asked | A relative may read it and learn something private.
- Include it in capital letters | It makes the exposure worse.
### Planning Your Final Project and Portfolio
% While you film your demonstration, the duplicate test fails. What do you do?
+ Repair it, film again and mention the failure in your notes | It shows how you find and solve problems.
- Cut that part out | A viewer who asks about duplicates will find the gap.
- Say that duplicates are rare | They are among the most common problems in real use.

# privacy-preserving-analytics
### Your Role, Route and Honest Limits
% You work in a clinic and want practice data. The real patient list is on your computer. What do you use?
+ Forty invented patients | You learn the same skill, and nobody is exposed.
- The real list with the names removed | The other details may still point to people, and you had no permission.
- The real list, at home, after work | It takes private records out of a protected place.
### Collecting Less, on Purpose
% A manager says, "Collect everything now. We may need it later." What do you answer?
+ "Let us collect what this decision needs, and ask again if a new need appears." | Unused data costs storage and adds risk.
- "Yes, more data is always better." | It adds people's private details without a purpose.
- "We should collect nothing." | The decision still needs some information.
### Replacing Names Is Not Enough
% A table has no names, but one row says, "Twins, both 16, one school in the town". What do you do?
+ Remove or widen the detail about twins | Rare details can point to exactly two people.
- Publish it, because there are no names | Neighbours will know at once who they are.
- Replace the town with a code and keep the rest | Readers who know the project may still recognise them.
### Learning Together Without Sharing Records
% One clinic has two patients in a group. The shared design asks each clinic to send its average age for the group. What should it send?
+ "Fewer than ten, not sent" | An average of two people says too much about both.
- The average, because it is only one number | With two people, one can calculate the other's age.
- The two records, so that the centre can check | It breaks the reason for the design.
### Adding Noise to Protect One Person
% A colleague adds a random number to a sheet and writes "differentially private" on the report. What do you suggest?
+ Call it "numbers changed slightly", and ask a specialist about a real method | The claim has a precise meaning that the sheet does not meet.
- Leave it, since nobody will ask | A false claim can put people at risk and damage your name.
- Add a larger random number | More noise still does not make the claim true.
### Giving Each Role Only What It Needs
% An analyst asks for phone numbers "in case they are useful". What is the best reply?
+ "Which question needs them?" and, if none does, no | Access follows a purpose, not a possibility.
- "Yes, you are trusted" | Trust is not the point. Each extra copy adds risk.
- "Yes, but do not tell anyone" | A secret exception cannot be reviewed.
### A Privacy Check Before You Begin
% Your assessment finds that the newsletter tool stores addresses in another country. What do you do?
+ Write it down and ask a qualified person what is required | Transfers abroad can carry legal duties.
- Ignore it, because everyone uses such tools | A common practice can still need protection and notice.
- Cancel the newsletter for ever | There may be a simple and lawful way to do it.
### Building an Attendance Page That Protects Pupils
% The page hides the only pupil in a group, but a teacher finds the number by subtracting. How do you repair it?
+ Hide a second group too, or join small groups | The total no longer reveals a single person.
- Remove the teacher's access | Anyone else can do the same calculation.
- Write "please do not subtract" | A request is not a protection.
### Explaining Privacy as a Benefit
% An owner says, "Privacy is for big companies." How do you begin?
+ "How many people can open your customer list today?" | A real question about their own shop makes it concrete.
- "You will be fined!" | Fear may close the conversation, and you may be wrong about the law.
- "You are right." | A small shop can still hurt its customers with a leak.
### Planning Your Final Project and Portfolio
% Your protected report still reveals one of the three special people. The deadline is tomorrow. What do you do?
+ Widen that group, test again and report the change | A small loss of detail is better than one exposed person.
- Remove the person from the data and say nothing | The method would look stronger than it is.
- Hope that readers will not notice | You noticed, so somebody else can.

# digital-twins-and-simulation
### Your Starting Point, Route and Safety Rules
% A friend offers to let your spreadsheet switch the estate's real pump on and off. What do you say?
+ "Not in a practice project. It can suggest hours, and the operator decides." | An error in a sheet could flood the place or damage the pump.
- "Yes, it will be a great demonstration." | People depend on that water, and the model is untested.
- "Yes, but only at night." | Faults at night are harder to notice.
### What a Digital Twin Really Is
% A company shows you a moving 3D building and calls it a digital twin. What do you ask?
+ "Which data updates it, and which decision does it support?" | These two answers separate a twin from a picture.
- "How many colours does it have?" | Appearance does not make it useful.
- "Which computer made it?" | The tool does not tell you whether it helps anybody.
### Drawing the Boundary and Listing the Data
% You have electricity bills but no record of who was in the office. What do you do?
+ Write an assumption, and count people for one week to check it | The gap becomes smaller, and it stays visible.
- Leave people out and say nothing | The model may be wrong for a reason that nobody can see.
- Stop the project | A labelled assumption is a normal place to begin.
### Building a Simple Model That Behaves
% Your tank model shows minus 400 litres at 9 pm. What does it mean?
+ A limit is missing: the level cannot go below zero | The rule needs a floor, and the tank would be empty before 9 pm.
- The estate has negative water | The number is impossible in the real world.
- The model is useless | One missing limit is easy to repair, and it teaches you something.
### Scenarios: Trying the Future Safely
% The big tank keeps the level at 1,400 litres. Repairing the leak keeps it at 1,350 and costs far less. What do you recommend?
+ Repair the leak first, then measure again | Nearly the same benefit for much less money.
- Buy the big tank, because the number is higher | The small difference may not justify the cost, and the leak would remain.
- Do both at once | You would never learn which one solved the problem.
### Sensors and Readings You Can Trust
% The classroom sensor says 41 degrees, and the thermometer beside it says 31. What do you do?
+ Check its position and compare for a day before you use it | Sunlight or a fault may explain the difference.
- Subtract 10 from every reading for ever | The difference may change during the day.
- Use the sensor, because it is digital | Digital readings can be wrong as easily as others.
### Testing the Model Against Reality
% The average error is 90 litres, but every error is in the same direction: the model is too high. What next?
+ Look for something missing, such as a larger leak | A constant direction suggests a cause that you can repair.
- Accept it, because 90 is small | A constant error could hide the moment when the tank is empty.
- Report only the average | The user needs to know that it is always too hopeful.
### A Dashboard That Tells the Truth
% The network failed six hours ago. The page still shows a green level. What should change?
+ Show "No new data since 14:00" in place of the green light | The user must not trust an old value.
- Keep it green, since nothing bad was reported | Nothing at all was reported.
- Make the green lighter | A small change in colour will not be noticed or understood.
### Selling a Small Pilot
% A factory owner wants a twin of all 40 machines in two months. What do you offer?
+ One machine and one costly question, in six weeks | A finished answer builds the case for the next machine.
- All 40, with less testing | Untested models could guide expensive decisions.
- A 3D film of the factory | It may please visitors, but it answers nothing.
### Planning Your Final Project and Portfolio
% On the test days, your error is 180 litres. Your limit was 150. What do you write?
+ "It did not meet the limit," with the likely cause and the next step | The limit was set for a reason, and honesty shows skill.
- "The limit is 200" | Moving the limit after the result makes the test meaningless.
- "It nearly passed, so it passed" | The user could rely on something that you know is not ready.

# multilingual-voice-ai
### Your Voice, Your Route and Your Promise
% A friend sends you a voice note and says, "Copy this pastor's voice for a joke." What do you do?
+ Refuse, because the pastor did not agree | A copied voice can deceive people and harm the person.
- Make it, but only for one group | One message can travel to thousands of people.
- Make it and add a laugh at the end | A joke does not replace permission.
### The Four Jobs Inside a Voice Tool
% Callers complain that the assistant gives wrong prices. What do you check first?
+ The text that it recognised, beside the caller's words | You learn whether it misheard, misunderstood or answered wrongly.
- The colour of the website | It has no connection with the wrong price.
- A new voice | A better voice would say the wrong price more beautifully.
### Recording Voices With Respect
% Halfway through the project, a speaker says, "Please remove my recordings." What do you do?
+ Find them by the speaker's code, delete them and confirm it | Consent includes the right to stop.
- Explain that it is too late | You promised that withdrawal was possible.
- Delete the name but keep the voice | The voice itself can identify the person.
### Testing How Well a Machine Listens
% Tool A has 8 percent errors but often mishears numbers. Tool B has 11 percent and gets the numbers right. Which one suits a payment line?
+ Tool B, after more testing of numbers | For payments, the kind of error matters more than the average.
- Tool A, because 8 is lower | Its mistakes fall in the most expensive place.
- Either, because both are below 15 | The total hides what goes wrong.
### Writing for a Natural Voice
% The voice says "Ogbomosho" badly. What is a sensible first step?
+ Try a spelling that shows the sound, and ask someone from there to listen | It is quick, and a local listener is the best judge.
- Remove the name of the town | Listeners need to know the place.
- Leave it, because people will understand | A town's people notice, and trust falls.
### Translation and Mixed Languages
% Your Hausa translation looks fine to the tool. You do not speak Hausa. What do you do before you publish?
+ Ask a fluent speaker to explain its meaning to you | A person can hear errors that the tool does not know it made.
- Ask the tool, "Are you sure?" | It will often agree with itself.
- Publish it and wait for complaints | People could act on a wrong message.
### Designing a Voice Conversation
% The tool has failed to understand an old man twice. What happens on the third attempt?
+ It offers a person or takes a message | He has done his part, and now the service must do its own.
- It repeats the same question louder | Volume does not repair a misunderstanding.
- It ends the call to save time | He leaves without help and will not call again.
### Testing for Fairness and Safety
% You have no test speakers over 60. The launch is next week. What do you do?
+ Find some before the launch, or say clearly that this group has not been tested | An empty box is a known risk, not a success.
- Assume that they speak like everyone else | It is a guess about the people whom you may fail.
- Hide the empty row | The client would believe that everybody was tested.
### Launching a Small Voice Pilot
% A client wants five languages at launch. You have tested two. What do you offer?
+ Two now, and a dated plan to test the others | Callers in the two languages are served well, and nobody is misled.
- Five, because the tool lists them | A language on a list may work badly for real callers.
- One, to be safe | You have already tested two, so callers would lose a useful service.
### Planning Your Final Project and Portfolio
% Your best sample contains the voice of a woman who agreed to testing only. What do you do?
+ Ask her for permission to publish it, or use another sample | Publishing is a new use and needs its own consent.
- Publish it, because she already agreed once | She agreed to something else.
- Publish it without her name | People who know her will recognise her voice.
`;
