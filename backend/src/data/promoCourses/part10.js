// Course text in the format described in ./index.js. The first answer listed
// under each question is the correct one; options are shuffled when loaded.
module.exports = String.raw`
# digital-forensics-and-media-verification | DFV | Digital Forensics and Synthetic Media Verification: Check Photos, Videos and Voice Notes Before You Trust Them | Online Safety | content-writing,virtual-assistance
> A cloned voice can ask for money, and an old video can start a riot. Learn to save evidence, trace a file to its source and write a careful finding that others can rely on.

## Trust in the Age of AI Media
### Your Role as a Verifier
A verifier slows things down. While everyone else forwards the video, you ask where it came from, who recorded it and what else supports it. Newsrooms, schools, banks, churches and families all need this skill now. You do not need a laboratory. You need a method, honest notes and the courage to say, "I cannot confirm this yet," when people want a quick answer.
Know the limits of the title. You are learning media verification, which supports journalists and organisations. A forensic expert who gives evidence in court needs formal training, approved tools and often a licence or recognition by the court. Never claim a certificate that you do not have. If a matter involves crime, danger or a child, your job is to keep the material safe and pass it to the proper authority.
Prepare your workspace. Make a folder for originals that you never edit and another for copies. Keep a notebook with dates and times. Learn two free habits before any software: read the entire post, not only the picture, and wait ten minutes before you share anything that makes you angry or afraid. Strong emotion is often the reason that a false item travels so fast.
* A verifier asks where, who and what else supports it.
* Do not claim to be a court expert.
* Strong emotion is a reason to pause, not to share.
$ Verifier's starting sheet | Who I want to help | What I am able to examine | What I must pass to an authority | My folders for originals and copies | How I record dates and times | My rule before I share anything
! Complete the sheet, set up your two folders and write down one item you once believed or shared that later proved false. Note what made it convincing.
### Understanding Synthetic Media and the Harm It Causes
Synthetic media are pictures, sounds and videos that were generated or changed by software. Some uses are honest, such as film effects or a voice for someone who cannot speak. Harm begins when it is used to deceive. In a common fraud, a cloned voice that sounds like the managing director tells an accountant to send money at once and tell nobody.
Not every false item is made by AI. A real video from another country, given a new caption, is cheaper and often more effective. A real quotation with one sentence cut out can mislead completely. The opposite trick also exists: a person caught in a genuine recording says, "That is AI," and hopes that people give up. So the question is never only, "Is it AI?" The question is, "Is the claim true?"
Good checking joins four things: where the item came from, who published it, what the file and the picture show, and what independent evidence says. For payments, the best defence is not a detector. It is a rule: call the person back on a number you already have, and let a second person approve. Such rules work even when the fake is perfect.
* Ask whether the claim is true, not only whether it is AI.
* Old, cut or wrongly captioned media are common deceptions.
* Calling back on a known number defeats a perfect fake.
$ Risk map | Situation 1: a false voice or video asking for money | Situation 2: a false item about a person or an event | Who would be harmed, and how | What must be checked before anyone shares or pays | The call-back rule | Who makes the final decision
! Write the risk map for a school, church or business you know, and add a call-back rule for payments in fewer than fifty words.
? A video makes you furious and you want to share it now. What should you do?
+ Wait and look for its source first
- Share it with the words "is this true?"
- Send it only to family
- Post it quickly, because removing it later will correct any harm that it caused
= Even a question spreads the item, and strong emotion is a warning.
? Your director's voice asks for an urgent secret payment. What is the best check?
+ Call back on a number you already have
- Listen for a robotic sound
- Ask the caller to repeat it
- Run the recording through a free online detector and pay if the result is green
= A perfect copy still cannot answer the director's own phone.
? Which of these is a false item made without AI?
+ An old flood video with today's date in the caption
- A cloned voice
- A generated portrait
- A film scene in which the lips were changed by software to match another language
= Real material with a false caption can deceive very well.

## Evidence and Sources
### Saving Evidence Without Damaging It
The first rule of evidence is to change nothing. When a colleague plays a suspicious voice note aloud and records it on a second phone, the new file has lost most of its clues. Ask for the original file, sent as a document so that the app does not compress it. Save it in your originals folder, make a copy and work only on the copy.
Record its history, which is called the chain of custody. Give the item a number. Write who gave it to you, when, by what method, the original file name and size, where it is stored and who has opened it. If the item is on a web page, save the address, take a full-page picture that shows the date, and archive the page if you can, because posts disappear.
Use a hash to show that a file has not changed. A hash is a long code calculated from the file. The same file always gives the same code, and even a tiny change gives a different one. Free tools calculate SHA-256, the usual type. Record it on the day you receive the file. A hash proves that the file is the same as before. It does not prove that the content is true.
* Keep the original unchanged and work on a copy.
* Write who, when, how and where for each item.
* A hash shows that a file is unchanged, not that it is true.
$ Evidence intake form | Item number, and received from | Date, time and method of receipt | Original file name, type and size | Where the original and the copy are kept | Who may open it | Hash code, and the tool used
! Fill in the form for a voice note or picture of your own, calculate its hash, then edit one second of the copy and calculate it again to see the difference.
### Tracing Where an Item Came From
Provenance means the history of an item. Begin with the version in your hand and go backwards. Who posted it first? Search the words of the caption, the names and the place. For a picture, use reverse image search in more than one search engine. For a video, take several still pictures from different moments and search each one. An earlier copy is often clearer, longer and has a different story.
Look at the account that posted it. When was it created? What did it post before? Does it live where it claims to be? An account that is three days old and has only one video deserves caution. Then compare with independent sources: local reporters, official pages, other people who filmed the same event from another side. Ten accounts that copy one video are one source, not ten.
Metadata are details stored in a file, such as date, camera and place. They help, but messaging apps often remove them, and anyone can change them. Treat them as one clue. Some new files carry Content Credentials, a signed history of how the file was made. If it is there, read it. If it is missing, that proves nothing, because most honest files do not have it.
* Work backwards to the earliest copy.
* Many copies of one video are still one source.
* Metadata are a clue, not proof.
$ Source checklist | The claim, in one sentence | Earliest copy found, with address and date | The account that posted it, and its history | Independent sources, truly separate | Details stored in the file | Context that may be missing
! Choose an old viral picture that fact-checkers have already explained. Trace it yourself before you read their answer, then compare your path with theirs.
? A colleague re-records a voice note with another phone. What is the problem?
+ Clues in the original file are lost
- The sound becomes too loud
- It is always illegal
- The second phone will change the language and remove the names of the speakers
= Ask for the original file, sent as a document.
? The hash is the same today as last week. What does that prove?
+ The file has not changed
- The video is genuine
- The person who sent it is honest
- Nobody has watched, copied or shared the video since the day that you received it
= A hash checks sameness, not truth.
? Twelve pages post the same clip. How many independent sources is that?
+ One, unless some of them recorded or confirmed it themselves
- Twelve
- Six
- None, because anything that has been posted more than ten times must be false
= Copies repeat a source. They do not add another.

## Listening and Looking
### Checking Audio and Voice Notes
Listen three times. First for the meaning: what exactly is said, and what is being asked? Second for the setting: is there room echo, traffic, a cut in the background sound? Third for the voice: breathing, pauses, the way that names are pronounced. Write down what you hear with the time, such as "0:14, background noise stops suddenly". Do not write what you think it means yet.
Be careful with conclusions. Poor connections, compression and noise reduction can make a real voice sound artificial. A good clone can sound perfectly natural. An AI detector gives a probability based on the examples it was trained on, and it may fail with accents, languages and phone recordings that it has rarely met. So never identify a speaker, or call a clip fake, from a detector or from your ear alone.
Until you can confirm it, write a neutral note. "We have received a 42-second recording. The speaker has not been identified. We have asked for the original file and contacted the person named." This protects the innocent and the organisation. Comparison with a trusted recording can help, but only if it is lawful and fair, and a difficult or serious case should go to a qualified expert.
* Note what you hear, with the time, before you interpret it.
* Compression can sound artificial, and a clone can sound natural.
* Use neutral words until the source is confirmed.
$ Audio assessment note | What can be heard directly, with times | What has not been established | Possible ordinary explanations | Original material that is needed | Safe wording for now | Who should be contacted, or which expert
! Record a 30-second voice note, send it to yourself through a messaging app, and compare the two files. List five differences that could wrongly be called "signs of AI".
### Checking Pictures and Video
Begin with the claim, not with the pixels. "This bridge collapsed this morning in our city" can be tested. Is there such a bridge? What was the weather? Do road signs, number plates, shop names, uniforms and the direction of the shadows fit the place and time? Compare the scene with maps and street pictures. One wrong sign can settle the question in a minute.
Then examine the image itself. Look at hands, teeth, text, reflections, edges around hair, repeated patterns and objects that melt into each other. In a video, go through it slowly and watch whether earrings, glasses and backgrounds stay the same. But the technology improves every month, so the absence of mistakes proves nothing. Filters, compression and ordinary editing can create strange marks in real pictures.
Finish with confirmation from outside. Did a second person film it from another angle? Does the local authority, the hospital or a reporter on the spot confirm it? Detection tools can help you decide where to look, but they give false alarms and also miss fakes. State in your notes which tool you used, its version and its result, and treat it as one voice in the room.
* Test the claim: place, time, weather and signs.
* Visual mistakes are clues, and their absence proves nothing.
* Outside confirmation is stronger than any detector.
$ Picture and video plan | The exact claim | Place and time clues to check | Visual details to inspect | Earlier appearances searched | Independent confirmation needed | Tools used, versions and results
! Take a news photograph with a known place, hide the caption and see how much you can confirm from the picture and a map alone. Record each step.
? A detector says "82 percent AI" about a phone recording in Hausa. What do you conclude?
+ It is one clue, and more evidence is needed
- The recording is fake
- The speaker is lying
- The detector must be broken, because such tools never work with African languages
= Detectors can be wrong, especially with unfamiliar speech and phone audio.
? Which sentence is suitable before confirmation?
+ We have received a recording, and the speaker has not been identified
- The manager was caught demanding a bribe
- This is obviously fake
- Everybody in the office agrees that it sounds very much like the manager's voice
= It states what is known and accuses no one.
? A picture has no visual mistakes. What does that prove?
+ Nothing on its own
- It is genuine
- It was taken with an expensive camera
- It was generated by the newest model, because older models always make mistakes
= Good fakes and real pictures can both look clean.

## Findings and Ethics
### Writing a Finding You Can Defend
A finding separates four things: what you observed, what could explain it, what supports each explanation and what you conclude. "The letters on the number plates are unclear and change between pictures" is an observation. "The video is AI" is a conclusion. If you jump from the first to the second, a careful reader will ask about poor compression, and your report will fall apart.
Choose words that match the strength of your evidence. "Consistent with", "cannot establish" and "requires confirmation" are not weak phrases. They are accurate ones. Add your confidence as low, medium or high, and say why. High confidence needs more than one strong and independent reason, for example an earlier copy of the same video from 2023 and a different place shown on a road sign.
Make it possible to repeat your work. List each step, the tools and versions, the addresses that you visited and the times. Say what you did not check. Before you send it, ask a colleague to argue against you. If they find an explanation that you did not consider, include it. A finding that has survived an honest challenge will help your client much more than a dramatic headline.
* Keep observation, explanation and conclusion apart.
* Match your words and confidence to the evidence.
* Let someone argue against the finding before you send it.
$ Finding statement | The question I was asked | What I observed | Possible explanations | Evidence for and against each | Conclusion and confidence, with the reason | Steps, tools and what was not checked
! Write a one-page finding on the item you traced earlier. Ask someone to attack it for ten minutes, then revise it.
### Ethics, Consent and the Law
Being able to find something does not give you the right to publish it. Examine only material that you are allowed to see. Do not enter private accounts, pretend to be someone else or trick a person into sending you a password. If a client asks you to "just hack the page to see who is behind it", the answer is no. Offer the lawful route: report it to the platform, the police or a lawyer.
Protect people while you work. Collect as little as you need. Never publish a private address, a child's face or an intimate picture, even to prove that it is false, because sharing it repeats the harm. Store sensitive items with a password and limited access, and delete them on an agreed date. If you believe that a child is being abused or that someone is in danger, contact the authorities immediately and do not copy or forward the material.
Know the law where you work. In Nigeria, the Cybercrimes Act covers unauthorised access and some harmful online behaviour, and the Data Protection Act 2023 covers personal information. Defamation is also a risk: accusing a named person without sufficient evidence can cost you and your client dearly. This lesson is not legal advice. For a serious case, speak to a lawyer before you publish.
* Do not enter accounts or pretend to be someone else.
* Sharing harmful material as "proof" repeats the harm.
* Take legal advice before you name or accuse anyone.
$ Ethics checklist | Permission, and the lawful reason | The least I need to collect | Where it is kept, and who may see it | Date of deletion | What will never be published | When I must stop and call the authorities
! Write the checklist for checking a video that was sent to a school, and describe two requests that you would refuse, with the polite words you would use.
? Which sentence is an observation?
+ The letters on the number plate change between pictures
- The video is AI
- The person who posted it is a liar
- The government probably made this video to distract people from another problem
= It describes what anyone can see, without explaining it.
? What supports high confidence?
+ Two strong, independent reasons
- One detector with a high score
- A strong feeling
- A large number of comments from people who say that they knew it immediately
= Separate lines of evidence protect you from one mistake.
? A client asks you to log in to a stranger's email to find the author of a post. What do you do?
+ Refuse, and suggest reporting it to the platform or police
- Do it once
- Ask a friend to do it
- Agree, if the client signs a paper that takes all the responsibility for the result
= A client's signature cannot make unauthorised access lawful.

## Offer and Final Project
### Offering a Verification Service
Who needs you? Small newsrooms without a fact-checker, schools that receive alarming videos, companies worried about false payment requests, and community groups before an election. Each wants something slightly different. A newsroom wants speed and clear wording. A company wants a payment rule and staff training more than it wants reports.
Describe the service in plain steps. The client sends the original file and the question. Within an agreed time you return a short note: the claim, what we found, how confident we are, what remains unknown and the sources. Offer levels, for example a two-hour first look and a two-day full check. Add training, because teaching thirty people to pause and call back prevents more harm than checking thirty files.
State what you cannot do. You cannot guarantee that every fake will be found. You are not a police officer, a lawyer or a court expert. You will not enter private accounts or help someone to threaten another person. Keep the right to say, "We could not establish this." If a client insists on a verdict that the evidence does not support, let the client go. Your name is the entire business.
* Newsrooms need speed, and companies need rules and training.
* Give the finding, the confidence and what is unknown.
* Never sell certainty that you do not have.
$ Service description | Who I serve | What the client sends, and what I examine | What I deliver, and when | How I state confidence | What I cannot guarantee, and will not do | Training that I can offer
! Write a one-page service description and a ten-minute training outline for office staff about false voice requests for money.
### Planning Your Final Project and Portfolio
Your final project is a set of three checks: one picture, one video and one audio item. Use items that are already public and already explained by fact-checkers, or items that you made yourself with the consent of everyone in them. In this way you can compare your answer with a known result and avoid harming a real person.
Do each check without looking at the known answer. Follow the same order each time: intake, source, content, outside confirmation, finding. Record how long every step takes. Then open the published explanation and compare. Where you were wrong or too certain, write why. That short reflection is often the most impressive part of the portfolio, because editors want people who can correct themselves.
Present each check on one page with a clear headline, such as "True picture, false date". Blur faces that are not needed, credit the fact-checkers and link to their work. Over the next 90 days, check one public item each week, offer the training session to a school or church, and read the handbooks that journalists' organisations publish free of charge.
* Practise on public items with a known answer, or on your own material.
* Decide first, and compare afterwards.
* Show where you were wrong and what you learned.
$ Project and 90-day plan | Picture, video and audio items, with sources | Consent, or public explanation for each | My steps and time limit | How I will avoid seeing the answer first | What will be blurred or left out | My plan for days 1 to 30, 31 to 60 and 61 to 90
! Complete the sheet and carry out the first of your three checks from intake to finding, with the time for each step.
? What would help a company most against false voice requests?
+ A call-back rule and staff training
- A report on every phone call
- The most expensive detector
- A notice on the website that warns criminals not to copy the director's voice
= A rule works before money moves, even against a perfect fake.
? A client demands the word "fake", but your evidence is weak. What do you do?
+ Keep the wording that the evidence supports
- Write "fake" and charge more
- Write "probably fake" in large letters
- Let the client write that sentence and add your name and signature underneath
= Your reputation depends on accuracy.
? Why use items that fact-checkers have already explained?
+ You can compare your answer with a known result
- It avoids all the work
- They are always about politics
- You may copy their explanation into your portfolio without mentioning their names
= Comparison shows your accuracy, and credit is still required.
@ Complete a Three-Item Verification Portfolio
Check one picture, one video and one audio item from intake to finding. Use public items that already have a known explanation, or your own material made with consent. Decide first, compare afterwards and explain any difference honestly.
* Three intake forms with file details and hash codes
* Three one-page findings with observation, explanations, confidence and limits
* A comparison with the known answers and what you learned
* One-page service description with an ethics checklist and a payment call-back rule

# data-engineering | DES | Data Engineering and Semantic Data Management: Turn Messy Records Into Data People Trust | Data & Analytics | web-development,ai-tools-automation
> Most businesses have data and very few trust it. Learn to clean records safely, design proper tables, bring in data every day and build one report that a manager can rely on.

## From Records to Useful Data
### Your Data Problem, Route and Ground Rules
Picture a founder with four shops and eleven spreadsheets. One customer appears under three spellings. Some dates are written day first and others month first. Stock is sometimes below zero. The founder does not need artificial intelligence yet. The founder needs somebody who can make the records tell the truth. That person is a data engineer, and small businesses rarely have one.
You can begin from several places. If you are good with spreadsheets, start with cleaning and checking. If you enjoy order, start with table design and records of who owns what. If you write some code, start with automatic daily imports. All three meet in the same final product: a report that is correct, on time and understood. A spreadsheet and a free database are enough for this course.
Set ground rules before you touch a file. Work on a copy and never on the original. Use invented records for practice, because customer names and phone numbers belong to real people. Write down every change you make and why. Do not promise results that the data cannot support. These habits seem slow in the first week, and they will save you in the first emergency.
* Data engineering makes records correct, timely and understood.
* Start from your strength: checking, structure or automation.
* Work on copies, use invented records and write down each change.
$ Data problem starting sheet | The organisation, and the decision it struggles with | Where its records are kept today | Three problems I can see in the records | My strength, and where I will begin | Tools I have | My rules for copies, privacy and notes
! Complete the sheet for a shop, school or church you know. Create an invented practice file of 30 sales rows with at least six deliberate mistakes in it.
### Mapping the Journey From Receipt to Report
Follow one sale. A cashier in a pharmacy sells two packs of paracetamol. The till records it, the record travels to an office computer, someone corrects the product name, the day's sales are added together, and a month later the owner decides what to order. Each step can lose or change something. When the total looks wrong, you need to know where to look.
Name five stages. Collect: how the record is captured. Check: what makes it acceptable. Change: how it is corrected, joined or summarised. Store: where the clean version lives. Serve: who sees it, and for which decision. Write the format and the timing beside every stage. "A CSV file at 9 pm each day" is useful. "From the tills" is not.
Keep the history of each figure, which is called lineage. If the report says ₦2,400,000, you should be able to walk backwards to the exact receipts. Remove personal details as early as you can, because the owner's stock report does not need the name of the person who bought medicine. A good map fits on one page and settles many arguments before they start.
* Collect, check, change, store and serve.
* Write the format and the timing for every stage.
* Any figure in a report should lead back to its receipts.
$ Pipeline map | Where each record begins, and its format | How and when it is collected | Checks on arrival | Corrections and calculations | Where the clean version is kept | Who uses it, and for which decision
! Draw the map for one real process, such as sales, attendance or donations. Mark the two places where an error is most likely.
? Which is a clear description of a collection step?
+ A CSV file from each till at 9 pm daily
- From the shops
- Regularly, by computer
- All the information that the business needs is gathered and sent to the office
= It gives the format, the source and the time.
? What does lineage let you do?
+ Trace a figure back to its original records
- Make the report load faster
- Hide mistakes from the owner
- Predict next month's sales for each shop without any further information
= Lineage is the recorded history of a figure.
? The stock report includes the names of people who bought medicine. What should change?
+ Remove the names before the report is made
- Print fewer copies
- Put the names in smaller letters
- Ask the customers to visit the shop and check that their names are spelled correctly
= The stock decision does not need personal details.

## Quality and Structure
### Cleaning Data Without Destroying It
Four problems appear almost everywhere: missing values, duplicates, mixed formats and impossible values. Each needs a rule, not a mood. "If the phone number is missing, keep the row and mark it 'no phone'" is a rule. Write it down before you clean, apply it to every row in the same way and count how many rows it changed.
Never clean the original. Keep the raw file exactly as it arrived, in a folder that nobody edits. Create the clean version beside it, with a list of the rules that produced it. Then, if a rule was wrong, you can start again. Without the raw file, one careless "delete" becomes permanent, and nobody can prove what the records used to say.
Treat strange values as questions. In one invented company, an assistant deleted every row with a minus sign, thinking they were errors. They were refunds. The sales report rose by ₦1,200,000 that had never been earned. Move strange rows to a separate "check" list, ask the person who knows the business, and only then decide. An order for 500 units may be a typing error, or it may be the best customer of the year.
* Write each cleaning rule before you apply it.
* Keep the raw file untouched and build a clean copy.
* Strange rows go to a "check" list, not to the bin.
$ Cleaning rulebook | Missing values: the rule | Duplicates: how I decide that two rows are the same | Formats for dates, phones and money | Values to set aside for checking, and who to ask | Where the raw file is kept | Rows changed by each rule
! Clean your 30-row practice file with written rules. Report the number of rows before, after, changed and set aside, and make sure that the numbers add up.
### Designing Tables That Do Not Fight You
Imagine a training school with one sheet of 35 columns. A course title appears 200 times, once for each student. When the title changes, someone corrects 180 rows and misses 20. Now the school has two courses that are really one. The cure is to store each fact in one place and to connect the places with keys.
Make a table for each kind of thing: students, courses and enrolments. Every row receives an identifier that never changes, such as S-0142. This is the primary key. The enrolments table holds the student's identifier and the course's identifier, which are foreign keys, together with the date and the fee. The title now lives in one row of one table, and a correction takes five seconds.
Choose keys that are stable. Names change, emails change and two people may share a phone. Give every column a type and a rule: a date is a date, a fee cannot be negative, and an enrolment must point to a student who exists. Keep private columns, such as a home address, in a separate table with fewer readers. Good structure prevents mistakes that no amount of cleaning can keep up with.
* One table for each kind of thing, and one place for each fact.
* Use identifiers that never change, not names or emails.
* Let the table refuse impossible values.
$ Table design sheet | Table 1: name, columns and types | Table 2: name, columns and types | Table 3, which joins them: columns and types | Primary and foreign keys | Rules that the tables must enforce | Private columns kept apart, and who can read them
! Design three tables for a school, clinic or shop. Fill each with five invented rows and answer one question that needs all three tables.
? What should happen to a row with a strange value?
+ Set it aside and ask someone who knows
- Delete it
- Change it to zero
- Replace it with the average of the other rows so that the chart looks smooth
= It may be an error, or it may be an important fact.
? Why keep the raw file untouched?
+ You can start again if a rule was wrong
- It uses less space
- The law always requires it
- Raw files are more accurate than clean files, so reports should always use them
= The original is the only proof of what arrived.
? Which is the best primary key for a student?
+ An identifier such as S-0142
- The student's full name
- The student's email address
- The student's name joined to the title of the first course that they attended
= It is unique and never needs to change.

## Movement and Meaning
### Bringing In Data Every Day
An importer needs the official exchange rate every morning at seven. Copying it by hand works until someone is ill. An API is a door that a service opens for programs: you ask in an agreed way and receive tidy data. Before you use one, read its terms. Are you allowed to store the data and use it in a business? How many requests may you make? Does it include the naira? Many free sources do not.
Plan for running twice. If the job starts again after a power cut, it must not add the same day a second time. Use a key such as date plus currency, and update the row if it already exists. This quality is called idempotency, and it matters more than speed. Plan for failure too: try again after one minute, then five, then fifteen, and then stop and tell a person.
Check before you save. A rate of zero, a rate that has moved by 40 percent overnight, or yesterday's date on today's data should all be held for a person to see. Send a message when the job fails, and also when no data has arrived by eight o'clock. A silent job is dangerous, because everyone believes that it is working. Keep the access key in protected settings, never in the sheet or the code.
* Read the terms, limits and coverage before you use an API.
* Running twice must never create two rows.
* Alert on failure and also on silence.
$ Daily import plan | The source, its terms and its limits | Time of the job, and the key that prevents doubles | Fields to save | Values that must be held for checking | When to try again, and when to stop | Who is told about failure or silence
! Write the plan for a daily exchange-rate or weather import. Act out three days by hand: a normal day, a day when it runs twice and a day with no data.
### Finding Answers by Meaning
"How many repairs did we do in March?" is a question for tables. "Which customers were upset about late deliveries?" is a question about meaning, because people write "still waiting", "you people disappointed me" and "it came after the event". Semantic search compares meaning, so it can find these sentences even when none contains the word "late".
The best answers often join both. A repair company might ask, "Which freezers under two years old have notes that describe strange noises?" The age comes from a table, and the noise comes from the technicians' notes. A map of relationships, called a knowledge graph, adds another link: this technician repaired that model for this customer. Now you can also ask who knows most about it.
Judge the system with real questions from staff. Write ten, find the correct answers by hand and count how many the system finds. Keep the same permissions: if a worker may not open a customer's file, search must not show a sentence from it. And be honest about its nature. Meaning search returns likely matches, so use it to discover, and use tables when you need an exact total.
* Tables count exactly, and meaning search discovers.
* Join both for the most useful questions.
* Search must respect the same permissions as the files.
$ Question list for meaning and tables | Question that needs an exact count | Question that needs meaning | Question that joins both | Question about who knows or who is connected | Permission that must be respected | How I will check the answers
! Write ten real questions for one organisation, sort them into tables, meaning or both, and find the correct answer to three of them by hand.
? The import job runs twice on Monday. What should the table contain?
+ One row for Monday
- Two rows, to be safe
- No row
- One row for each attempt, so that the accountant can choose the better rate
= A date-and-currency key updates the row and does not add another.
? No data arrives, and there is no error message. What is needed?
+ An alert when nothing has arrived by a set time
- Nothing, because there was no error
- A faster computer
- A weekly meeting at which each person says whether they noticed a problem
= Silence can be the failure.
? "What were total sales in March?" Which tool should answer?
+ An exact calculation from the sales table
- Semantic search over customer messages
- A knowledge graph of staff
- An AI model that has read many reports about sales in other countries
= Exact totals come from structured records.

## Trust and Delivery
### Ownership, Access and the Right to Delete
In a small clinic, every trainee could open and copy the full patient list. Nobody had decided this. It simply happened. Governance is the habit of deciding. For each important dataset, write who owns it, what it may be used for, who can see which columns, how it was made and when it must be deleted. One page for each dataset is enough.
Give access by role, not by person. A cashier can add a sale. An analyst can see totals and masked customers, such as "Customer 0142, Enugu". The manager can see contact details when there is a complaint. Fewer people with full access means fewer accidents and a shorter list of questions if something leaks. Review the list every three months, and on the day that someone leaves.
Know the law as well. The Nigeria Data Protection Act 2023 expects organisations to have a lawful reason for using personal data, to keep it safe and not to keep it for longer than they need it. You are not the lawyer. You are the person who can show clearly what is held, where, why and until when. That clarity is exactly what a lawyer or a regulator will ask for.
* Each dataset has one owner and one page.
* Give access by role, and show masked data by default.
* Decide the date of deletion when you collect the data.
$ Dataset register | Dataset, owner and purpose | Source, and how often it is updated | Personal or sensitive columns | Who can see what, by role | How long it is kept, and how it is deleted | Next review date
! Complete the register for one dataset, then find two permissions that somebody holds today but does not need.
### Building a Small Data Product
A chart that nobody uses is decoration. A data product serves one person who makes one repeated decision. A hardware shop with three branches often runs out of cement while money sits in tiles that nobody buys. On Friday the manager decides what to order. So the product is a one-page weekly list: item, stock, average weekly sales, weeks of stock left and suggested action.
Define each number in words. "Weeks of stock left is current stock divided by the average weekly sales of the last eight weeks." Put this definition on the page, because two people often use the same word for different things. Then set gates that must pass before the page is published: all three branches have reported, no stock figure is below zero, and total sales agree with the cash record within an agreed limit.
Show the truth about the page itself. Print the date and time of the last update and the known gaps, for example, "Returns from Saturday are not included." Give the user a simple way to report a mistake. If a gate fails, publish a clear warning and not an old page with today's date. After four weeks, ask one question: did the manager's order change because of this? If not, change the product.
* One user, one repeated decision, one page.
* Define each number in words on the page itself.
* Show the last update, the gaps and any failed check.
$ Data product brief | The user and the weekly decision | Columns shown, with each definition | Data needed, and from where | Checks that must pass before publishing | Update time, and how to report a mistake | Known gaps shown on the page
! Build the page with invented data for ten items. Calculate the weeks of stock left and mark the three items that need action.
? Who should have full access to customers' home addresses?
+ Only roles that need them for a defined task
- Every member of staff, for fairness
- Anyone who asks politely
- All trainees, because they need to practise with the most realistic information
= Access follows the need, not the person's curiosity.
? Stock is 120 bags, and average weekly sales are 40. How many weeks are left?
+ 3
- 4
- 80
- 160, because the stock and the weekly sales should be added together
= 120 divided by 40 is 3.
? One branch has not reported, and it is time to publish. What should the page do?
+ Show a clear warning that a branch is missing
- Use last week's page with today's date
- Guess the missing branch
- Publish as usual and explain the missing branch if the manager notices it
= The user must know that the numbers are incomplete.

## Offer and Final Project
### Selling Data Work With Clear Edges
"Fix all our spreadsheets" is not a project. It has no end. Offer a small first step with a clear edge. For example: "We will check and clean 18 months of sales from one branch, and deliver a rulebook, a clean table and a weekly stock page in three weeks." The client can say yes to that, and both of you will know when it is finished.
Agree the tests for acceptance before you start. "Total sales in the clean table match the bank and cash record within 1 percent for each month. Every rule is written. The manager can update the page without help." These sentences protect the client from poor work, and they protect you from endless requests. Anything new goes on a list for the next stage, with its own price.
Work inside the client's own accounts where you can, so that the data stays with them. If you must copy something, write where it is, and delete it when the client signs. Say who owns the tables, the rules and the code after payment. Finish with a handover: a one-page guide, a one-hour lesson and the name of the person who will look after it. A clean system that nobody understands will be messy again by June.
* Sell one dataset, one result and one date.
* Write the acceptance tests before you begin.
* Work in the client's accounts, and hand over so that they can manage.
$ Data service proposal | The client's problem, with a number | Dataset and period included, and what is excluded | What the client receives | Acceptance tests | How data is protected, deleted and owned | Handover, support and price for changes
! Write a one-page proposal for a shop with 18 months of messy sales sheets, and ask a business owner which sentence is unclear.
### Planning Your Final Project and Portfolio
Your final project takes one messy dataset all the way to a page that helps somebody decide. Create the data yourself, or use open data that you are allowed to use. Two hundred to five hundred rows are enough. Put real difficulties in it: duplicates, mixed dates, a refund, a missing branch. A perfect dataset would prove nothing about you.
Build in this order: map, raw folder, rulebook, tables, clean data, daily or weekly import, register, product page. Keep a log of rows at every stage. If 420 rows enter, the numbers for clean, joined and set aside should explain all 420. That simple balance is one of the most convincing things you can show an employer, because it proves that nothing disappeared.
Tell the story with before-and-after pictures: a messy row beside the clean row, a flat sheet beside three tables. Say what the data cannot answer. Then look 90 days ahead. Learn the basic SQL commands well, take on one small cleaning job for a charity with permission, and write one short article about a mistake that your rules caught. Small proofs, repeated, become a career.
* Use difficult data, so that your skill is visible.
* Account for every row from the start to the end.
* Show before and after, and say what remains unknown.
$ Project and 90-day plan | The dataset, its source and permission to use it | The user, and the decision to support | Problems in the data that I expect | Tables and checks I will build | Before-and-after evidence | My plan for days 1 to 30, 31 to 60 and 61 to 90
! Complete the sheet, create or choose your dataset, count its rows and write the first five cleaning rules.
? Which offer has a clear edge?
+ Clean one branch's 18 months of sales in three weeks
- Fix all your spreadsheets
- Help with data whenever needed
- Improve the company's information until every manager feels completely satisfied with it
= It names the data, the period and the time.
? 420 rows arrive. 380 are clean, and 25 duplicates were removed. How many must be explained elsewhere?
+ 15
- 25
- 40
- 805, because every row should be counted again after it has been cleaned
= 420 minus 380 minus 25 leaves 15, perhaps in the "check" list.
? Why put difficult rows in a practice dataset?
+ They let you show how you solve real problems
- They make the file larger
- Clients enjoy finding mistakes
- Perfect data is illegal to publish in a portfolio without written permission
= Clean data gives you nothing to demonstrate.
@ Build a Small, Trustworthy Data Product
Take one messy dataset from raw file to a one-page report that supports a repeated decision. Use invented or open data, write every rule, design the tables, account for each row and state the known gaps.
* Pipeline map, untouched raw file and cleaning rulebook with row counts
* Three connected tables with keys and rules, and an import plan
* Dataset register showing the owner, access by role and the date of deletion
* One-page data product with definitions, checks, last update and known gaps
`;
