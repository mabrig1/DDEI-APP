// One "What would you do?" decision per lesson. Format: see ./decisions.js.
module.exports = String.raw`
# virtual-assistance
### What Virtual Assistants Do
% A client asks, "What happens to my work when you have no light?" What is the best answer?
+ "I have a charged power bank and a second network, and I will tell you early" | It is honest, and it shows that you planned. Clients pay for reliability.
- "That never happens where I live" | They will not believe it, and the first outage will prove them right.
- "I will finish it as soon as the power returns" | Their deadline now depends on the grid, which is exactly what they feared.
### Communication That Builds Trust
% At 10 am you realise that you cannot finish the 2 pm report. When do you tell the client?
+ Now, with the new time and what is ready already | Four hours gives them a chance to adjust. Early bad news builds trust.
- At 2 pm, in case you manage to finish it | You take away their time to plan, and it looks careless.
- After you send it late, with a full explanation | By then they have already been embarrassed in front of someone else.
### Managing Someone's Inbox
% An email from the client's supplier says, "Our bank details have changed. Please pay the new account today." What do you do?
+ Call the supplier on the number you already have | This is a common fraud. A known number is the check a thief cannot pass.
- Reply to the email to ask if it is really them | If the email account was stolen, the thief will answer yes.
- Pass it to the client marked "urgent" | You would be helping the fraud along by adding pressure.
### Calendars and Appointments
% A London client asks for a 3 pm London meeting in July. London is on UTC+1 in summer. What time is it in Nigeria?
+ 3 pm, because both are on UTC+1 in July | Nigeria stays on UTC+1 all year, and London joins it in summer.
- 4 pm, because Nigeria is always one hour ahead | That is right in winter, when London is on UTC+0.
- 2 pm, because London moves its clocks in summer | The clocks move, but forward, which brings London level with Nigeria.
### Professional Documents and Filing
% A folder has "final.docx", "final2.docx" and "FINAL real.docx". Which name would you use for the next one?
+ 2027-03-14_Proposal_AdeFoods_v03.docx | The date, type, client and version tell anyone which file to open.
- Proposal final final.docx | It will be confusing again as soon as there is another change.
- AdeFoods.docx | It says who, but not what it is or whether it is the latest.
### Spreadsheets for Office Work
% You need the total spent on transport from 400 rows of expenses. What do you use?
+ SUMIF on the category column, then check a few rows by hand | It is quick, it updates by itself, and the small check catches wrong ranges.
- A calculator, adding each transport row | It is slow, easy to get wrong, and must be repeated when a row changes.
- COUNTIF on the category column | COUNTIF tells you how many transport rows there are, not how much was spent.
### Customer Support
% A customer writes, "Your company is useless! Where is my order?" What is your first reply?
+ "I am sorry for the delay. Please send your order number, and I will check now" | It accepts the feeling and moves straight to solving the problem.
- "Please be polite, or I cannot help you" | It starts an argument while the order is still missing.
- "Delivery takes 3 to 5 days, as stated on our website" | It may be correct, but it does not answer where this order is.
### Working With AI Assistants
% A client's customer list needs tidying. AI could do it in a minute. What comes first?
+ Ask the client whether their data may go into that tool | It is their customers' private data, so it is their decision.
- Upload it, because it saves the client money | The saving does not give you permission.
- Upload it, but delete the chat afterwards | The provider may already have stored or used it.
### Confidentiality and Security
% A friend asks which companies you work for, and what the owners are like. What do you say?
+ "I help small businesses, but I keep client details private" | It is friendly and gives away nothing. That habit gets you recommended.
- The names only, and nothing about the owners | Some clients do not want anyone to know that they use an assistant.
- Funny stories without the names | People guess more easily than you think, and stories travel.
### Finding and Keeping Clients
% A "client" offers ₦300,000 a month but asks for a ₦10,000 training fee first. What do you do?
+ Refuse, and look for work that pays you | Real clients pay you. A fee before work is a common trick.
- Pay, because you will earn it back in a day | That is exactly how the trick is meant to feel.
- Offer to pay it out of your first salary | It sounds clever, but you would still be dealing with a dishonest person who has your details.

# online-teaching-and-course-creation
### How Online Education Works
% Most learners stop at lesson 2, which is a 55-minute video. What do you try first?
+ Split it into short parts with one small task in each | Short parts fit busy days, and a task gives a reason to continue.
- Add ten more lessons to give better value | People who cannot finish lesson 2 will never see them.
- Remind them each day to finish the video | Reminders cannot make a tiring lesson easier.
### Finding What Learners Need
% Which course idea is easiest to sell and teach well?
+ "Prepare a clean monthly sales report in Excel in two weeks" | It names a result that people can picture and that you can check.
- "Everything About Excel" | It has no end and no clear reason to begin today.
- "Introduction to Data and Technology" | It is a subject, not a result, so nobody knows whether they need it.
### Curriculum: Working Backwards
% Learners should end the course able to take a customer's order by phone. What do you design first?
+ The final test: a role-played phone order with a checklist | Once you know what success looks like, each lesson has a clear purpose.
- The slides for lesson 1 | You could make lovely slides that do not lead to the final ability.
- A list of all you know about customer service | It leads to a course about your knowledge, not their ability.
### Instructional Design for Every Lesson
% You have explained a formula and shown an example. What should come next?
+ The learner tries a similar one before you show the answer | Trying it shows them, and you, what they really understood.
- A second, harder explanation of the same formula | More telling feels like progress, but nobody has used it yet.
- The next topic, to keep the pace up | They may be carrying a mistake into it.
### Lesson Creation With AI
% AI gives you ten quiz questions in seconds. What must you do before using them?
+ Answer every one yourself and fix the unclear ones | AI can mark a wrong answer as right. Your learners would learn the error.
- Check the spelling and use them | A well-spelled question can still have the wrong answer.
- Ask the AI whether they are all correct | It may say yes with the same confidence that produced the mistake.
### Recording Educational Video
% You are ready to record twenty lessons. What do you do first?
+ Record one, and watch three learners use it | You find the problem once, not twenty times.
- Record all twenty while you have the energy | If the sound or pace is wrong, you will record them all again.
- Buy a better camera for all twenty | Learners need clear sound and clear ideas more than a sharper picture.
### Learning Platforms
% Your learners use phones, pay in naira and often have weak data. What matters most in a platform?
+ It works on phones, takes naira and offers small downloads | These decide whether they can join and finish at all.
- It has the most features for the lowest price | Features they cannot open have no value.
- It is the one that famous teachers use | Their learners may have different phones, money and internet.
### Assessment and Feedback
% Your course teaches people to write proposals. Which final assessment is best?
+ They write a proposal, marked with a rubric they saw earlier | It tests the real skill, and they know what good work looks like.
- Twenty multiple-choice questions about proposals | They could score full marks and still not write one.
- A certificate for everyone who watched the videos | Watching is not evidence of ability.
### Pricing and Marketing a Course
% Which line belongs on your sales page?
+ "You will build a one-page website and publish it" | It is a promise that you can keep and the learner can check.
- "You will earn ₦500,000 a month after this course" | You cannot promise it, and it may break advertising rules.
- "Was ₦100,000, now ₦10,000", though it never cost ₦100,000 | An invented original price is a false claim.
### Growing Into an Academy
% You want to call your training business "Unity University". What is the wise step?
+ Choose a name like "Unity Skills Academy" and check the rules first | "University" is a regulated word. A wrong name can bring trouble and lose funders.
- Use it, and add "online" so that people understand | Adding a word does not remove the need for approval.
- Use it until somebody complains | Changing your name later costs you your reputation, printing and links.

# ai-music-business
### The Digital Music Business
% You wrote and recorded a song over a beat from a producer friend. Nothing was signed. Who owns what?
+ It is unclear, so write an agreement now | There are two rights, the composition and the recording, and your friend may share in both.
- You own everything, because it is your voice and lyrics | The beat is part of the music, and the producer has rights in it.
- The producer owns everything, because it is their beat | You wrote the words and performed them, so you have rights too.
### Songwriting That Connects
% Which line gives the listener the clearest picture?
+ "Your slippers are still by my door" | One true, small picture tells the whole story of someone who left.
- "I am so sad because you left me" | It says the feeling, but gives nothing to see.
- "Love is a journey of many emotions" | It could be in any song about anyone.
### AI-assisted Production
% An AI tool makes a full song from one sentence. You want to release it as your own work. What is the risk?
+ You may have little protection, and the shop may require disclosure | Rights often depend on human creative work. Add your own, and keep a record.
- There is no risk, because you paid for the tool | Paying gives you what the terms say, not automatic copyright.
- There is only a risk if the song becomes a hit | Shops can reject or remove it at any size.
### Recording Vocals
% You have one good take full of feeling with a small crack, and one perfect take that sounds flat. Which leads the song?
+ The one with feeling, repairing the crack if you can | Listeners remember emotion. Small faults can often be covered from another take.
- The flat one, because it has no mistakes | It is correct, but it gives no reason to play it again.
- Neither; keep recording until one is perfect | Your voice tires, and the feeling usually fades first.
### Mixing and Mastering
% Your mix sounds great on headphones, but the bass disappears on a phone. What do you do?
+ Adjust it and check on phone, car, headphones and a small radio | Many people will hear it on a phone. It must work on all of them.
- Turn the whole song up louder | Louder makes everything louder, but the bass will still be missing.
- Advise listeners to use headphones | They will simply skip to another song.
### Cover Artwork and Song Details
% Three people wrote the song. You split it 40, 40 and 30. What happens?
+ The total is 110 percent, so it must be corrected and signed | Shares have to total exactly 100. Wrong totals delay or block payment.
- Nothing, because the shop will adjust it | It is not their job to decide who gets less.
- It is fine if all three are friends | Friends disagree too, usually when money arrives.
### Copyright and Ownership
% A label offers ₦500,000 for "all rights, worldwide, forever". What do you do?
+ Have a lawyer read it before you sign anything | You could be giving up every future naira from the song.
- Sign, because ₦500,000 is good money today | It may be, but you need to know what you are selling.
- Sign, but write "for three years" by hand | A change counts only if both sides agree to it properly.
### Distribution
% You want your song out on Friday, and today is Tuesday. What do you advise yourself?
+ Move the date about four weeks and submit now | It leaves time for checks, corrections and playlist requests.
- Upload tonight and promote on Friday | Any small error could stop it from appearing, with your fans waiting.
- Upload to every distributor to be safe | The same song from several distributors causes conflicts and can be removed.
### Streaming Promotion Without Fraud
% Someone offers 50,000 streams for ₦20,000. What will most likely happen?
+ The streams are detected, and your song may be removed | You can also lose royalties and pay penalties to your distributor.
- You will reach a playlist because of the numbers | Playlists look at saves and repeats, which false streams do not give.
- Nothing, because small artists are never checked | Checks are automatic and do not care how small you are.
### Royalties and Other Income
% Your song plays on radio, but no money comes. What is the likely reason?
+ You have not registered the work with the right organisation | Money is collected for registered works. Nobody can pay an unknown owner.
- Radio stations do not pay for local songs | Broadcasters are expected to be licensed whatever the origin of the song.
- Your distributor forgot to send it | Distributors mainly handle the recording on streaming shops. Radio money usually comes another way.

# data-analytics-and-research
### Asking Research Questions
% Which question could a small study actually answer?
+ "Do UNN final-year students who freelance report higher monthly income than those who do not?" | It names people, place and a measure. It compares, without claiming a cause.
- "Is technology good for young people?" | "Good", "technology" and "young" could mean almost anything.
- "How can poverty be ended in Nigeria?" | It is important, but far too large for one small study.
### Finding and Judging Data
% An online poll of 20,000 people says that 95 percent of Nigerians shop online. What is wrong?
+ Only people who are already online could answer | The sample is large but biased. Size does not fix who is missing.
- Nothing, because 20,000 people is a huge sample | A huge sample of the wrong people is still wrong.
- It needed at least 200 million answers | A good sample can be small if it is chosen fairly.
### Cleaning Data
% One row says that a person is 230 years old. What do you do?
+ Mark it as missing, and write the decision in your log | You know that it is wrong, but not what is right. The log lets others check you.
- Change it to 23, since it is clearly a typing error | It might be 32 or 30. A guess becomes false data.
- Delete the whole row without mentioning it | You lose the person's other answers and hide a decision from the reader.
### Descriptive Statistics
% Monthly incomes are ₦50k, ₦55k, ₦60k, ₦65k and ₦2m. What best describes a typical person?
+ The median, ₦60,000 | It is the middle value, and one very rich person does not move it.
- The mean, ₦446,000 | The arithmetic is right, but nobody in the group earns anything like it.
- The highest value, ₦2,000,000 | It describes one unusual person, not the typical one.
### Data Visualisation
% A bar chart starts at 90 instead of 0, so 95 looks twice as tall as 92.5. What do you do?
+ Start the bars at zero | People compare bar lengths, so a cut axis exaggerates the difference.
- Keep it, but write the numbers on the bars | The picture is seen first, and it still misleads.
- Make it 3D so that the difference is less clear | 3D makes values harder to read and does not fix the axis.
### Python Basics for Analysis
% Your code stops with ten lines of red text ending in "KeyError: 'Income'". What do you check first?
+ Whether a column is really called "Income" | The last line names the problem. A space or small letter is enough to cause it.
- Whether Python was installed correctly | Python ran well enough to tell you exactly what is wrong.
- Each of the ten lines, beginning at the top | The top lines show the route. The last line shows the reason.
### Statistical Inference
% A study finds that people who drink tea daily earn more. What can you say?
+ They are related, but the study does not show that tea raises income | Something else, such as office work, could explain both.
- Drinking tea increases your income | Correlation does not establish cause.
- The result is false, because it sounds silly | The relationship may be real. It is the explanation that needs care.
### Reproducible Work
% Your supervisor asks how you got a figure from three months ago. What makes this easy?
+ Raw data, code, results and a README kept in separate folders | You run it again and get the same figure, or find out why not.
- A good memory of the steps you took | Three months is long enough to forget one small, important choice.
- The final report, which shows the figure | It shows the answer, not how you reached it.
### Research Ethics
% A traders' association offers its members' phone numbers for your survey. What must happen before you call?
+ Ethics approval, and each person's own informed consent | The association cannot agree on behalf of each person.
- Nothing, since the association gave permission | It may let you ask, but each trader decides whether to take part.
- You promise the association to keep the results private | Privacy matters, but it does not replace consent.
### Reporting Results
% Your training did not raise income, although you expected it to. What do you report?
+ The result as it is, with its size and limits | An honest "no effect" is useful, and hiding it misleads the next person.
- Only the parts where income rose a little | Choosing the pleasant parts gives a false picture.
- Nothing, until a new study gives a better result | Unreported results make weak ideas look strong.
`;
