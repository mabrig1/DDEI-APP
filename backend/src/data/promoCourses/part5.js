module.exports = String.raw`
# ai-software-and-saas | SAS | AI Software Engineering and SaaS: Build a Subscription App | Software Development | web-development,ai-tools-automation
> Take an idea from customer interviews to a deployed subscription prototype, using AI as a coding partner and professional habits for testing, security and monitoring.

## Product and Architecture
### Product Discovery
Software as a service, or SaaS, is software people use online and pay for regularly. The regular payment is attractive, but it has to be earned every month. So the first job is not coding; it is finding a problem that comes back often, costs people time or money, and is badly solved at present.
Interview at least eight people who have the problem. Ask them to show you how they handled it last time. Look for notebooks, WhatsApp groups and spreadsheets, since these home-made solutions prove that the need is real. A school owner who spends every Friday matching bank alerts to pupils' names has a problem you can measure: four hours a week.
Write a one-page brief: user, problem, present solution, promised result, the smallest version that delivers it, and what you will not build yet. For the school, the first version might only import a bank statement, match names, and list unmatched payments. No chat, no exam results, no mobile app. Then test willingness to pay before you build. Offer five schools a pilot at a low but real price. If nobody will pay ₦10,000 to save sixteen hours a month, ask why. The answer may lead you to a better problem.
* Look for frequent, costly and badly solved problems.
* Home-made workarounds are evidence of need.
* Define the smallest useful version and test payment early.
! Interview three people about one repeated problem and write the one-page brief, including five things you will not build.
### Architecture Without Overbuilding
Architecture is deciding the main parts of a system and how they communicate. Most first products need only four: a frontend, which people see; a backend, which applies rules; a database, which stores information; and outside services for email, payments and AI. One well-organised application is easier to build and repair than ten small services.
Draw the main journey before choosing tools. For example: owner logs in, uploads a statement, the backend checks the file, matches names, stores results, and the page displays unmatched payments. Beside each arrow, write what could go wrong: wrong file type, duplicate upload, network failure, someone opening another school's data.
Then design the data. List things, their fields and relationships: School has many Users, Pupils and Payments; every Payment belongs to one School. That last rule is vital, because in SaaS many customers share one system, and each request must be limited to the customer who owns the data. Choose common tools you or your helper already know, such as JavaScript or Python with PostgreSQL. Popular tools have more documentation, more answers and more people to hire. Record important decisions with a date and reason, so you do not repeat the same argument in six months.
* Begin with frontend, backend, database and a few services.
* Draw the journey and write what can fail at each step.
* Every record must belong to a customer, and every request must check it.
! Draw your product's main journey and data model. Mark three possible failures and how the system should respond.
? What is the strongest sign that a problem is real?
+ People already spend time on a home-made solution
- Friends like your idea
- The technology is exciting
- Many people say they would like such an app
= Existing effort shows the pain is worth solving.
? In a SaaS used by many schools, what must each data request check?
+ That the data belongs to the logged-in user's school
- That the school has a good name
- That the screen is large
- That the user typed the right school name
= Without this check, one customer could see another's records.
? What is a sensible structure for a first product?
+ One organised application with a database
- Ten separate services
- A new programming language you invented
- A mobile app, website and desktop app together
= A simple structure is quicker to build, understand and fix.

## Version Control and Frontend
### Version Control With Git
Git records the history of your code so you can see what changed, return to an earlier state and work with others. Learn a small set of commands first: git status shows changes, git add selects them, git commit saves them with a message, git push sends them to a service such as GitHub, and git pull brings others' changes.
Use branches. The main branch should always be in working condition. For each piece of work create a branch, make small commits, then open a pull request to review the changes before merging. Messages should explain purpose: "Reject files larger than 5 MB" helps; "update" does not. Working alone, you still benefit, because reading your own changes the next morning reveals mistakes.
Never commit secrets such as passwords, API keys or customer data. Put them in environment variables and list the local file in .gitignore. If a key is ever pushed, deleting it in a later commit is not enough, because it remains in the history. Replace the key at the provider at once. This matters even more with AI coding tools, which can change many files quickly. Commit before you ask for a large change, read the difference afterwards, and return to the saved version if it went wrong.
* Keep main working and do changes on branches.
* Write messages that explain purpose.
* Never commit secrets; replace any key that leaks.
! Create a repository with a README and .gitignore. Make a branch, three clear commits and a pull request to yourself.
### Building the Frontend
The frontend should help someone finish a task with the least confusion. HTML gives meaning, CSS gives appearance and JavaScript gives behaviour. Frameworks such as React help with larger interfaces, but the principles remain the same. Begin with the most important screen, not the login page.
Design four states for every screen: loading, empty, error and success. Beginners build only success. "No payments yet. Upload your first statement" is better than a blank table. "This file is not a CSV. Download our sample" is better than "Error 400". Prevent double submission by disabling the button while work is in progress.
Build for real conditions: small phones, slow networks, bright sun. Use labels on form fields, enough contrast, buttons large enough for a thumb, and full keyboard use. Keep pages light. When working with an AI coding tool, give it the goal, the existing pattern, the data shape and the acceptance conditions, such as "works at 360 pixels wide, shows an error if the file is larger than 5 MB, adds no new library". Then read the code and ask it to explain any line you do not understand. You are responsible for what you ship, so do not ship what you cannot explain.
* Start with the main task and design all four states.
* Test on small phones and slow connections.
* Give AI tools clear conditions and understand what they return.
! Build your main screen with loading, empty, error and success states, using sample data only.
? An API key was pushed to a public repository. What must you do?
+ Replace the key at the provider immediately
- Delete the line in the next commit and relax
- Rename the file
- Make the repository look empty
= The old key stays in the history and may already have been copied.
? Which commit message is most helpful?
+ "Reject uploads larger than 5 MB"
- "Fix some things in the upload page"
- "changes"
- "final version 2"
= It tells a reader what the change does.
? Which four screen states should you design?
+ Loading, empty, error and success
- Red, blue, green and black
- Home, about, contact and blog
- Small, medium, large and extra large
= Users meet all four in real use.

## Backend and AI
### Backend and Data
The backend is where rules are enforced, because anything in the browser can be changed by the user. If a price, role or limit matters, check it on the server. An API endpoint normally does five things: identify the user, check permission, validate the input, do the work, and return a clear result.
Validate everything: type, length, range and format. Use parameterised queries or a trusted library so that input cannot become a database command, an attack known as SQL injection. Do not build your own password system if you can use a proven one; if you store passwords, use a slow hashing method such as bcrypt or Argon2, and never plain text.
Design for repetition and failure. A user may tap twice, or a payment service may send the same webhook three times. Give each action a unique reference and ignore repeats, a quality called idempotency. Use database transactions when several changes must succeed together, such as recording a payment and extending a subscription. Add indexes to columns you search often. Finally, practise restoring your backup. A backup that has never been restored is only a hope. Schedule the test, time how long it takes and write down the steps for a bad day.
* Enforce every important rule on the server.
* Validate input, use parameterised queries and proven password methods.
* Handle repeated requests safely, and test restoring backups.
! Build one endpoint with identity, permission and validation checks. Test it with missing, wrong and repeated input.
### Integrating AI Features
Add AI where it improves the user's result, not to decorate the page. For matching names on bank alerts, ordinary code can handle exact matches, and AI can suggest likely matches for the rest, which a person confirms. That uses AI for uncertainty and keeps the cost low.
Call the AI provider from the backend so that your key stays private. Set limits on input size, reply size, number of requests per user and monthly spending. Ask for structured output, check it against the expected form, and plan for a slow reply, an error or nonsense. The product should still work, perhaps by showing "Match this one by hand".
Work out the cost. If one job uses AI worth ₦6 and a customer runs 1,500 jobs a month, that is ₦9,000. On a ₦10,000 subscription, almost nothing remains for hosting and support. Reduce it by using rules first, a smaller model or stored results, or by setting a limit in the plan. Keep a test set of fifty real examples with names removed and correct answers; run it whenever you change the prompt or model. Tell users when a suggestion comes from AI, let them correct it, and do not send personal data to a provider without checking its terms and your legal duties.
* Use ordinary code first and AI for uncertain cases.
* Keep keys on the server and set size, rate and spending limits.
* Calculate AI cost per customer and test with a fixed set.
! Design one AI feature: input, output form, fallback, limits, cost per customer and ten test cases.
? Where should a subscription price be checked?
+ On the server
- Only in the browser
- In the page title
- In the user's email
= Users can change anything that runs in their browser.
? One AI job costs ₦4 and a customer runs 2,000 a month. What is the monthly AI cost?
+ ₦8,000
- ₦800
- ₦2,004
- ₦500
= 2,000 × ₦4 = ₦8,000.
? A payment service sends the same message twice. What should your system do?
+ Recognise the reference and apply it only once
- Extend the subscription twice
- Refund the customer
- Record both payments and correct it at month end
= Safe handling of repeats prevents double effects.

## Quality and Subscriptions
### Testing
Testing gives you the courage to change things. Unit tests check small functions, integration tests check parts working together, and end-to-end tests follow a user's full journey in a browser. Begin with what would hurt most if it broke: login, access to data, payments and the main task.
Write tests for bad cases as well as good. For the matching feature: exact name, extra spaces, two pupils with the same name, empty file, wrong amount, and a user from School A asking for School B's record. The last must fail, and a test should prove that it fails. When you find a bug, write a test that reproduces it, then fix it. It will not return unnoticed.
Run tests automatically on every pull request with a service such as GitHub Actions. AI tools are good at suggesting cases, but they sometimes write tests that simply confirm what the code already does, even when it is wrong. So decide the expected answer yourself. Automated tests do not replace people. Watch three users attempt the main task without help. If all three search for the same button, no test will tell you, but the silence in the room will.
* Test first what would hurt most if it failed.
* Include wrong input and forbidden access.
* Decide expected results yourself and watch real users.
! Write eight tests for your main feature, including one that proves a user cannot open another customer's data.
### Subscription Design
Charge for something that grows with the value the customer receives, such as number of pupils, branches or documents. Keep it simple: two or three plans with a clear reason to move up. Avoid punishing people for normal use.
Calculate the health of the business. Suppose 40 customers pay ₦10,000 a month. Monthly recurring revenue is ₦400,000. If 2 of them leave during a month, monthly churn is 5 percent. If hosting, AI, payment charges and support cost ₦4,000 per customer, the monthly contribution is ₦6,000 each. If winning a customer costs ₦18,000, you need three months to recover it.
Treat billing states with care: trial, active, payment failed, cancelled, expired. Use a payment provider's recurring billing, and confirm each event on the server through signed webhooks. When a card fails, tell the customer, try again on a schedule and give a short period of grace before limiting access. State the price, renewal date and refund rule before payment. Cancelling should be as easy as joining, and customers should be able to export their data. It may feel generous to those leaving, but people who leave easily also return easily and speak well of you.
* Price on something that grows with customer value.
* Track recurring revenue, churn, contribution and payback.
* Plan every billing state and make cancelling easy.
! Design your plans and calculate break-even customers from fixed costs. Draw the billing states and what the user sees in each.
? You have 50 customers and 3 leave this month. What is monthly churn?
+ 6%
- 3%
- 50%
- 15%
= 3 ÷ 50 = 0.06, or 6%.
? You find a bug in payment matching. What is the best order of work?
+ Write a test that shows the bug, then fix it
- Fix it and hope
- Fix it at once, then test it by hand one time
- Tell users it is a feature
= The test proves the fix and prevents the bug from returning.
? Which billing practice is fair?
+ Showing price and renewal date first, and making cancelling easy
- Sending the renewal date only after the card has been charged
- Requiring a visit to the office to cancel
- Deleting data without notice
= Clear terms and easy exit protect customers and your reputation.

## Launch and Operations
### Deployment
Deployment puts your software where users can reach it. Keep at least two environments: a test one with invented data, and production with real customers. They should be built the same way but use different databases and keys. Never test with the live database.
Automate the release. A change merged into the main branch should run tests, build and deploy without anyone copying files by hand. Prepare a checklist: environment variables set, database changes applied, HTTPS working, error pages ready, backups running, payment in live mode, a way to return to the previous version. Make database changes in small steps that work with both old and new code, because the two may run together for a few minutes.
Release at a calm time, not on Friday evening, and to a few users first if possible. After release, complete the main journey yourself: register, pay a small real amount if it is safe to do so, use the feature, log out. Watch the errors for an hour. If something serious breaks, return to the previous version first and investigate afterwards. Users do not care why it failed while it is still failing. Then write a short note on what happened and what will prevent it next time.
* Separate test and production data and keys.
* Automate deployment and prepare a way back.
* Check the main journey yourself after each release.
! Deploy your prototype with a test database. Write a release checklist and practise returning to the previous version once.
### Monitoring and Improvement
When the product is live, find problems before customers do. Monitor whether the site is up, how many requests fail, how slow pages are, and what you are spending on hosting and AI. Set alerts that need action, because an alert that is always ignored is worse than none.
Logs should help you understand events without exposing people. Record time, action, result and a reference number, but never passwords, card numbers or full personal messages. When a user reports a fault, the reference should lead you to it in minutes.
Follow a few product figures as well: how many new customers reach their first useful result, how many return the next week, which feature is used, and why people leave. If 30 people register and 12 upload a statement, 40 percent reached the first value. Improving that step may matter more than any new feature. Talk to one customer every week. Keep a public list of improvements and fix small irritations regularly. Update libraries, review who has access and renew domains on time. Dependable software is mostly patient housekeeping, and customers notice when it is missing.
* Monitor uptime, errors, speed and spending.
* Keep personal data and secrets out of logs.
* Improve the step where new customers give up.
! Set up one uptime check and one error alert. Define the first useful result for your product and how you will count it.
? A release breaks login for everyone. What comes first?
+ Return to the previous working version
- Write a long report
- Find the exact cause before you change anything
- Wait for complaints
= Restore service first, then find the cause.
? What should never appear in logs?
+ Passwords and card numbers
- The time of an event
- A reference number
- The result of an action
= Logs are widely readable, so secrets in them are easily exposed.
? 60 people register and 21 complete the first useful task. What percentage is that?
+ 35%
- 21%
- 60%
- 39%
= 21 ÷ 60 = 0.35, or 35%.

@ Subscription Application Prototype
Build and deploy a small subscription product that solves one repeated problem for one type of customer. Payments may stay in test mode.
* Interview notes and one-page product brief
* Deployed prototype with login, separated customer data and test billing
* Repository with README, clear history and at least eight tests
* Cost calculation, release checklist and five-minute demonstration

# book-writing-and-publishing | BWP | AI Book Writing and Digital Publishing: From Idea to Published Book | Writing & Publishing | content-writing,ai-tools-automation
> Plan, write, edit and publish a book that is truly yours, using AI as an assistant and not a ghost-writer. Covers Nigerian ISBNs, e-books, print and honest marketing.

## Planning the Book
### Audience Research
Decide who the book is for before you decide what it is called. A reader comes for a change: to solve a problem, understand a subject, strengthen faith or enjoy a story. "A guide for first-time landlords in Lagos who fear difficult tenants" gives you a reader, a need and a place. "A book about property" gives you nothing to choose with.
Study ten similar books. Record title, subject, length, price, format, number of reviews, what readers praise and what they complain about. Repeated complaints such as "too much theory" or "no Nigerian examples" are openings for you. For fiction, note what readers of the type expect, for example the slow reveal in a mystery, so that when you break a rule you do it on purpose.
Speak with five likely readers. Ask what they last read on the subject, where they found it, whether they read on phone or paper, and what they still want to know. Then write a promise: "After reading this book, a new landlord will be able to choose tenants, prepare an agreement and handle late rent calmly." Keep it above your desk. When you wonder whether a chapter belongs in the book, ask whether it helps to keep that promise.
* Choose a reader and a need before a title.
* Complaints about similar books show you where to be better.
* Write a one-sentence promise and use it to choose content.
! Complete a table of ten similar books, interview two readers and write the promise of your own book.
### Planning and Outlining
An outline makes writing possible on days without inspiration. For non-fiction, list the questions the reader needs answered, in the order they need them, and make each a chapter. For fiction, note what the main character wants, what prevents it, the choices they make, the lowest point, and how they change.
Give each chapter a job. For non-fiction: opening example, main idea, steps, a common mistake, action and link to the next chapter. For fiction: aim of the scene, conflict, result, new question. If you cannot say what a chapter does, combine it with another or remove it.
Then turn it into a schedule. A 30,000-word book at 500 words a day, five days a week, takes 60 writing days, or twelve weeks. Add at least the same again for revision, editing, design and checking. Choose a fixed time and place, and record words each day. Missing one day is normal; missing two needs a plan. Ask AI to point out gaps, repeated ideas or questions a beginner would ask about your outline. But the order and argument should be your own, because they are what make the book more than a collection of information.
* Turn reader questions, or a character's struggle, into chapters.
* Give each chapter one job.
* Calculate a writing schedule and plan time for revision.
! Write a full outline with one line for each chapter's job. Calculate finishing dates for draft, revision and publication.
? A 40,000-word book is written at 800 words a day. How many writing days are needed?
+ 50
- 40
- 80
- 32
= 40,000 ÷ 800 = 50.
? What is most useful in reviews of similar books?
+ Repeated complaints that show unmet needs
- The number of stars only
- The reviewer's photograph
- How many words the best reviews contain
= They show what readers still want.
? A chapter does not help keep the book's promise. What should you do?
+ Remove it, or combine what is useful with another chapter
- Make it longer
- Keep it, because readers prefer a longer book at the same price
- Print it in smaller letters
= Every chapter should serve the reader's purpose.

## Writing and Editing
### Original Drafting
Your first draft is allowed to be bad. Its job is to exist. Write without stopping to correct each sentence, mark gaps with [CHECK] and continue. Many writers find that speaking a chapter into a phone and then turning it into text is easier than facing an empty page, and it keeps their natural voice.
Make the work your own through experience, examples, interviews, argument and observation. "The tenant smiled, paid three months, and changed the lock" will be remembered; "tenant issues can be challenging" will not. Change names and details where someone could be harmed or embarrassed, and get permission for private stories.
Use AI with care at this stage. It can ask you questions, offer an example to react against, or suggest how a paragraph could be clearer. If it writes the book, you may have an ordinary text with weak ownership and possible errors, and some publishers and shops require you to say so. Amazon's KDP, for example, asks authors to declare AI-generated content when they publish. Read its current guidelines before uploading. Keep dated drafts and notes. Never publish text copied from other books, sermons or websites with a few words changed. Rewording is not permission, and readers usually notice.
* Finish the draft before correcting it.
* Use experience and details that only you can offer.
* Follow the shop's AI declaration rules and keep dated drafts.
! Write 1,500 words of one chapter from your own knowledge, without AI. Mark every gap with [CHECK].
### Editing With AI and People
Edit from large to small. First, structure: does each chapter do its job, and is anything missing or repeated? Second, paragraphs: does each develop one idea? Third, sentences: are they clear and natural? Last, proofreading: spelling, punctuation, numbers and layout. Correcting commas in a chapter you later delete is wasted effort.
AI is helpful when you ask exact questions. "List the points in this chapter that appear twice." "Which sentences are longer than 30 words?" "Where would a beginner be confused?" Ask for a list of problems, and make the changes yourself. If you say "improve this", it may smooth away your voice, Nigerian expressions and humour. Compare versions and reject changes that make the text sound like anyone.
Then use people. Ask three to five readers from the intended audience to mark where they were bored, confused or doubtful. Pay a professional editor if you possibly can; even one edited chapter will teach you what to correct in the rest. Take a week away from the text, then read it aloud from paper. Keep a style sheet of spelling, names, capital letters and terms so that chapter 9 agrees with chapter 1. Set a final date, since a book can be polished forever and never published.
* Edit structure first and commas last.
* Ask AI for problems and make the changes yourself.
* Use real readers, a style sheet and a final date.
! Edit your chapter in four passes. Ask two readers to mark boredom and confusion, then record what you changed.
? What should you edit first?
+ The structure of the book and chapters
- Spelling and punctuation errors
- Page numbers
- Font size
= Large changes may remove the sentences you would have corrected.
? Which is the best editing request to an AI tool?
+ "List the ideas that are repeated in this chapter"
- "Make it better"
- "Write the rest"
- "Rewrite this chapter in a better style"
= It gives specific help while leaving decisions to you.
? What must you do before uploading AI-assisted text to a bookshop?
+ Read and follow its current rules on declaring AI content
- Hide all use of AI
- Ask the AI tool whether the text is original and save its reply
- Nothing at all
= Shops have disclosure rules, and breaking them can remove your book.

## Accuracy and Rights
### Fact Checking
Readers trust a book more than a social media post, so mistakes in it do more damage. Highlight every name, date, figure, quotation, law, medical statement and scripture reference. Check each against a reliable source, preferably the original one: the law itself, not a blog about it; the study, not a headline.
Create a fact sheet with the statement, page, source, date checked and result. Quotations deserve suspicion, as many famous sayings were never said by the famous person. AI tools can produce convincing references that do not exist, so open each source and confirm that it says what you claim. If you cannot verify something, remove it, or say honestly that it is uncertain.
Take special care with subjects that can harm people. For health, law and finance, ask a qualified person to review, state that the book is general information, and encourage readers to seek advice for their own situation. A disclaimer does not excuse careless errors. When writing about real people, true facts can still raise questions of privacy, and false ones may be defamatory. Keep evidence and take legal advice about serious allegations. Finally, include a way for readers to report mistakes and correct the next edition promptly. E-books can be updated within days, so there is little excuse for leaving a known error.
* Check every fact against an original source.
* Open each reference to confirm it exists and supports the point.
* Ask qualified people to review sensitive advice.
! Fact-check 1,500 words. List at least ten claims with sources, and note what you changed or removed.
### Copyright and Permissions
Your original text is protected by copyright when it is written. In Nigeria the Copyright Act 2022 applies, and the Nigerian Copyright Commission offers a notification scheme that can help provide evidence of your claim. A copyright page normally states the owner, year, rights, publisher, ISBN and edition.
Copyright also protects others. Song lyrics, poems, photographs, maps, Bible translations and long passages may need written permission, even when you name the source. Many modern Bible translations allow limited quotation on conditions printed in their front pages. Read them. Older works may be in the public domain, but a new translation or edition may not be. Ask early, since permission can take months, and be ready to replace what is refused.
Put agreements in writing with co-authors, illustrators, designers and ghost-writers. Say who owns the work, what is paid, when, how names will appear and what happens to editions, films and translations. If a publisher offers a contract, look at which rights they take, for how long, the royalty percentage and what it is calculated on, how rights return to you, and whether you must pay them. A company that asks authors for large fees is selling a service, not investing in your book. That may be acceptable, but compare prices and keep your rights.
* Naming the source does not replace permission.
* Sign agreements with everyone who contributes.
* Check rights, length, royalty basis and fees in any contract.
! Draft your copyright page. List every quotation and image in the book, its owner, and whether permission is needed.
? You want to print a full song lyric at the start of a chapter. What do you need?
+ Written permission from the rights owner
- Only the singer's name
- A smaller font
- Nothing, if the song is popular
= Lyrics are protected, and crediting is not permission.
? An AI tool gives you a perfect reference. What do you do?
+ Open the source and confirm that it says this
- Use it at once
- Check that the author is a real person, then use it
- Remove the author's name
= AI tools sometimes invent references that look real.
? A publisher asks you to pay a large fee. What does this mean?
+ It is selling you a service, so compare prices and protect your rights
- It is certain your book will sell
- It is paying you an advance
- It is a serious publisher, because good publishers always charge new authors
= Traditional publishers invest in the book instead of charging the author.

## Design and Production
### Formatting
E-books and print books behave differently. E-book text flows to fit the screen and the reader can change its size, so fixed positions and page numbers do not matter. Print has a fixed page, so margins, page breaks and numbers matter greatly. Prepare each properly rather than using the same file for both.
Use styles from the beginning: chapter title, heading, body text, quotation. Do not create space with the enter key or the space bar. Automatic styles make a working table of contents and reduce problems when converting. For e-books, EPUB is the common format; preview it on a phone, a tablet and an e-reader app.
For print, choose the trim size first. Set inside margins larger than outside ones so words do not disappear into the spine. Use a readable text font, commonly 10 to 12 points, with comfortable spacing. Start each chapter in a consistent place, avoid single lines left alone at the top or bottom of a page, and check that Yoruba, Igbo or Hausa characters appear correctly. Images for print need about 300 pixels per inch. Order one proof copy and read it with a pen. You will see errors on paper that you missed ten times on the screen. Correct them before ordering more.
* Prepare separate files for e-book and print.
* Use styles, not repeated spaces and returns.
* Read a printed proof before ordering copies.
! Format one chapter as an EPUB and as a print PDF. Test the e-book on two devices and list the problems you corrected.
### Cover Design
Readers do judge books by covers, and usually at the size of a stamp. The cover has to tell them quickly what kind of book it is. Collect fifteen successful covers in your category and note common colours, pictures and lettering. Aim to belong to the category while still being recognisable.
Keep it simple: one idea, a readable title, the author's name, and a short subtitle that explains the benefit for non-fiction. Test it by shrinking it to the width of your thumb and by viewing it in black and white. If the title disappears, fix it before anything else.
A print cover also needs a spine and back. Spine width depends on the number of pages and the paper, so wait until the page count is final and use the printer's template. The back should carry a short description, a line about the author, a true recommendation if you have one, the ISBN barcode and the price if needed. Use pictures and fonts with licences that cover commercial covers. If you use an AI image, check the tool's terms, examine it carefully and declare it where the shop asks. If you can pay for only one professional service besides editing, this is often the best one to choose.
* Signal the category and stay readable at thumbnail size.
* Finish the page count before designing the spine.
* Check commercial licences and declare AI images where required.
! Create two cover ideas. Show each for three seconds to five people and ask what kind of book it is and who it is for.
? Why should the spine be designed last?
+ Its width depends on the final number of pages and the paper
- Spines are not printed
- The printer adds the spine automatically once you approve the front
- It must match the author's height
= Any change in page count changes the spine width.
? What is the best way to space chapters in a document?
+ Use styles and page breaks
- Press enter many times
- Use the space bar
- Add white pictures
= Styles convert cleanly to e-book and print formats.
? What is the quickest useful test of a cover?
+ Shrink it to thumbnail size and check that the title can be read
- Count its colours
- Ask only your family
- Ask other designers whether the colours and fonts follow this year's trend
= Most readers first see it as a small picture on a phone.

## Publishing and Selling
### Publishing and Distribution
An ISBN identifies one edition and format of a book. In Nigeria, the National Library of Nigeria issues them. Apply through its official channel, check the current fee and requirements there, and finalise title, author name and publication details first. Paperback, hardback and EPUB editions normally need separate numbers. Publishers also have a duty of legal deposit, which means sending copies to the National Library.
Compare ways to sell. Online shops such as Amazon KDP reach foreign readers but set conditions on price, payment and exclusivity, so confirm on their site that your country and bank are supported before planning around them. Selling PDFs or EPUBs directly gives you more per copy and customer contacts, but you must handle payment, delivery and support. Printing locally suits events, schools, churches and bookshops.
Do the sum before ordering stock. If 200 copies cost ₦360,000 to print, each costs ₦1,800. Selling at ₦4,500 with a 40 percent bookshop discount brings you ₦2,700, so you keep ₦900 a copy before transport. You would need to sell 134 copies at ₦2,700 to recover ₦360,000. Start with a small print run or print on demand, and reprint when demand is proven.
* Get ISBNs from the National Library of Nigeria, one per format.
* Confirm country and payment support on the shop's own site.
* Calculate copies needed to recover printing costs.
! Compare three ways to sell your book by cost, income per copy, payment and control. Calculate break-even for a small print run.
### Marketing With Integrity
Begin when you begin writing, not on launch day. Share what you are learning, ask readers to choose between two titles, post short useful pieces and invite people to join a permission-based list. Ten people who eagerly await the book are worth more than a thousand who scroll past it.
Prepare a kit: a description of 150 words, a one-line version, author biography, cover, sample chapter, price, links and five questions an interviewer could ask. Send advance copies to suitable readers and ask for honest reviews. Do not buy reviews, exchange five-star ratings or write your own, because shops remove them and may close accounts.
Choose three activities that suit the book. A guide for landlords might lead to a talk for estate agents, a short video series on common mistakes, and an article for a property website. A novel might suit book clubs, readings and beautiful extracts. Think beyond single sales: schools, companies and churches may buy in quantity, and the book may lead to talks, training or consulting. Record what each activity cost and sold. After ninety days, keep the best two. Most books grow slowly by recommendation, so treat every reader well, answer messages and begin planning the next one.
* Start building readers while you write.
* Ask for honest reviews and never buy them.
* Choose three suitable activities and measure for ninety days.
! Write the description, the one-line version and a 90-day plan with three activities, costs and targets.
? 100 copies cost ₦200,000 to print and you receive ₦4,000 for each sold. How many must you sell to recover printing?
+ 50
- 100
- 40
- 25
= ₦200,000 ÷ ₦4,000 = 50.
? Who issues ISBNs in Nigeria?
+ The National Library of Nigeria
- The Corporate Affairs Commission
- Any printing press
- The post office
= It is the country's designated ISBN agency.
? Which review practice is honest?
+ Giving advance copies and asking for honest opinions
- Paying for five stars
- Exchanging five-star reviews with other authors
- Reviewing your own book under another name
= Readers and shops both rely on genuine reviews.

@ Original Publication
Produce a short original book or guide of at least 5,000 words, ready to publish, with verified references where needed.
* Reader promise, outline and schedule
* Edited manuscript with fact sheet and permissions list
* E-book file, print PDF and cover
* Copyright page, publishing comparison and 90-day marketing plan

# business-planning-and-grants | BPG | AI Business Development and Grant Acquisition: From Idea to Fundable Proposal | Business & Funding | digital-marketing,ai-tools-automation
> Test a business idea, build a realistic plan and write an honest grant proposal. Good preparation for programmes that open early in the year, such as the Tony Elumelu Foundation.

## Finding and Testing the Problem
### Problem Discovery
Strong businesses and strong grant proposals start in the same place: a real problem for identifiable people. Weak ones start with a solution looking for a use. "Farmers in Nsukka lose tomatoes between harvest and market because there is no affordable cooling" can be examined. "We want to use AI for agriculture" cannot.
Collect three types of evidence. Direct evidence comes from interviews and observation: what happened last time, how often, and what it cost. Numerical evidence comes from official statistics, studies and your own small count. Evidence of effort is what people already do to cope, such as paying for ice or selling at half price before evening.
Then write a problem statement with who, what, where, how many, cost and cause. For example: "In our interviews with 24 tomato sellers in two Nsukka markets, 17 said they threw away stock at least once a week, with a typical loss of ₦6,000." Notice that it reports what was found and claims nothing about all of Nigeria. Use AI to prepare interview questions or organise notes, never to invent respondents or figures. Reviewers read hundreds of proposals and soon recognise statistics without a source. More important, a business built on imaginary evidence will meet real customers.
* Begin with a problem for identifiable people, not a solution.
* Combine interviews, figures and evidence of coping.
* Report what you found and never invent data.
! Interview at least five affected people. Write a problem statement with who, what, where, how many, cost and cause.
### Market Validation
Validation asks whether enough people will pay enough for your solution. Talk is weak evidence, time is better, and money is best. A person who says "nice idea" has given you nothing. One who joins a trial has given time, and one who pays a deposit has given proof.
Estimate the market from the bottom up. If there are 600 sellers in the markets you can reach, 40 percent have the problem seriously and one third of those might buy in the first year, that is 600 × 0.40 × 1/3 = 80 customers. At ₦5,000 a month, full adoption would bring ₦400,000 a month. This is more believable than "the Nigerian tomato market is worth billions and we need only 1 percent".
Run a small test with a clear pass mark written in advance: "If at least 5 of 15 sellers pay ₦2,000 for a week's trial of shared cold boxes, we continue." Study competitors honestly, including the choice of doing nothing. "We have no competitors" usually tells a reviewer that you have not looked. Record what you learned and changed. A change of direction supported by evidence is not a failure. Many funders are pleased to see it, because it shows that you listen.
* Payment and time are stronger evidence than compliments.
* Build market size from reachable customers.
* Set a pass mark before running the test.
! Calculate your first-year market from the bottom up. Plan one test with number of people, price, duration and pass mark.
? You can reach 500 shops, 30% have the problem and 20% of those may buy. How many customers is that?
+ 30
- 150
- 100
- 60
= 500 × 0.30 × 0.20 = 30.
? Which is the strongest evidence of demand?
+ Eight people paid for a trial
- 200 people liked a post
- Your family supports you
- A report says the industry is growing
= Paying customers show real willingness to buy.
? What does "we have no competitors" usually suggest to a reviewer?
+ The applicant has not studied the alternatives
- The business is certain to succeed
- The market is perfect
- The idea is so new that it will win easily
= People always have some present way of coping, even doing nothing.

## Model and Money
### Business Models
A business model explains how you create value, deliver it and earn from it. Put it on one page: customer, problem, solution, why you, channels, income, main costs, key partners, main activities and measures. Every box is an assumption until you have evidence, so mark each as proven, partly proven or a guess.
Compare ways to earn: one-time sale, subscription, commission, rental, licence, service, or different payers for different groups. A cooling service might sell boxes, rent them daily, or charge a cooperative each month. Rental lowers the entry cost for sellers but requires you to buy the boxes and collect payment. The best choice suits how customers receive their own money.
If you have a social purpose, show how it is linked to income. In a strong model, each sale also creates the social benefit, so growth increases both. In a weak one, the good work depends on donations that the business only hopes to receive. Be open about where grants fit. They are useful for testing, equipment or reaching people who cannot pay, but they end. A reviewer will certainly ask, "What happens when our money finishes?" Your model should already contain the answer, with customers, amounts and dates rather than "we will seek more funding".
* Mark each part of the model as proven, partly proven or a guess.
* Choose an income method that suits how customers get paid.
* Explain how the work continues after a grant ends.
! Complete a one-page model with evidence levels. Compare two income methods and choose one with reasons.
### Financial Planning
A financial plan turns the story into numbers. Begin with units, not totals. Suppose you rent 40 boxes at ₦400 a day for 25 days a month. At 70 percent use, income is 40 × 0.70 × ₦400 × 25 = ₦280,000. If ice and cleaning cost ₦100 per box used, that is 28 × ₦100 × 25 = ₦70,000. You have ₦210,000 to cover fixed costs. If rent, one worker and transport total ₦180,000, the surplus is ₦30,000.
Now change the assumptions. At 60 percent use, income is ₦240,000, ice costs ₦60,000 and ₦180,000 remains, so you only break even. This sensitivity test shows which number matters most, and here it is use of the boxes.
Prepare a monthly cash-flow table as well, because profitable businesses fail when money arrives late. List opening cash, money in, money out and closing cash for twelve months. Mark the lowest point; that is the amount you need, plus a reserve. State the source of every price with a date, and include tax, licences, repairs, your own pay and possible price increases. Use separate bank accounts and simple records from the first day. Funders often ask for them, and you cannot recreate a year of receipts in one night.
* Build income from units, price and realistic use.
* Test what happens if key assumptions are worse.
* Use monthly cash flow to find the lowest point.
! Build a 12-month cash-flow table. Test sales 20 percent lower and costs 10 percent higher, and state the lowest cash balance.
? You rent 50 items at ₦300 a day, 20 days a month, with 80% in use. What is monthly income?
+ ₦240,000
- ₦300,000
- ₦24,000
- ₦480,000
= 50 × 0.80 × ₦300 × 20 = ₦240,000.
? Why can a profitable business still fail?
+ Cash may arrive after bills are due
- Profit is illegal
- Customers dislike profit
- Its products cost too little to make
= Timing of cash, not only profit, keeps a business alive.
? What answer do funders want to "What happens after the grant?"
+ A specific plan with customers, amounts and dates
- "We will look for another grant"
- "We will decide when the time comes"
- "We will ask your foundation for a second grant"
= They need to see that the results can continue.

## Finding Grants
### Grant Discovery
A grant is money given for an agreed purpose, usually with conditions and reports. It is not free money, and it is not the right tool for every need. Look in organised places: government agencies, foundations, embassies, development organisations, corporate programmes, universities and accelerators. In Nigeria, begin with the official websites of funders you know, then add trustworthy opportunity newsletters.
Keep a tracker with funder, programme, purpose, who can apply, amount, opening and closing dates, documents, link, contact and decision. Search by your problem, location, stage and type of person, for example "women-led agriculture grant Nigeria early stage". Many programmes repeat each year, so note last year's dates. The Tony Elumelu Foundation programme, for instance, has taken applications from January to 1 March; check the official site for this year's dates and rules.
Protect yourself. Real funders seldom ask you to pay a fee to receive a grant, and they do not award money you never applied for. Check the web address carefully, go to the official site yourself rather than through a forwarded link, and never share your bank PIN, BVN codes or passwords. Do not pay an "agent" who guarantees success. No one can guarantee a competitive grant, and false documents could bar you for years.
* Keep a tracker and note yearly programmes.
* Use official sites, not forwarded links.
* Paying to receive a grant is a strong sign of fraud.
! Build a tracker with ten opportunities from official sources. Mark closing dates and reject any that look suspicious.
### Eligibility and Fit
Eligibility is whether you may apply. Fit is whether you should. Read the full guide twice and turn every condition into a checklist: country, age, business age, registration, sector, stage, amount already raised, documents, language and partners. If one essential condition is not met, stop. Reviewers do not make exceptions because your story is moving.
Then judge fit. What change does this funder want? What did it fund before? Does your project produce that change without being twisted? If a funder supports digital skills for girls and you run a general poultry business, adding the word "girls" to a sentence will not persuade anyone.
Score each opportunity from 1 to 5 on fit, evidence, likelihood, value compared with work, and ability to deliver and report. Suppose a grant of ₦500,000 takes 60 hours to prepare and you judge the chance to be 10 percent. The average expected value is ₦50,000, or about ₦833 an hour, before the work of reporting. Another may score far higher. Apply to fewer programmes and prepare better. Email the contact person with one clear question if the guide does not answer it, and never ask what is already written there. Gather common documents now: registration, tax, bank, identity, accounts and team CVs.
* Stop if you fail an essential condition.
* Look for real fit with the funder's purpose.
* Compare expected value with preparation time.
! Choose three opportunities. Complete an eligibility checklist and fit score for each, then choose one to pursue.
? You meet every condition except the maximum business age. What should you do?
+ Do not apply, and look for a suitable programme
- Change the date on your certificate
- Apply and hope nobody checks
- Leave the question empty
= Essential conditions are strict, and false information can bar you.
? A message says you have won a grant you never applied for and asks for a fee. What is it?
+ Almost certainly a fraud
- A lucky opportunity
- A normal procedure
- A government requirement
= Real funders do not award unrequested money in return for a fee.
? A ₦1,000,000 grant has a 15% chance of success. What is its average expected value?
+ ₦150,000
- ₦15,000
- ₦850,000
- ₦1,000,000
= ₦1,000,000 × 0.15 = ₦150,000.

## Writing and Impact
### Proposal Writing
A proposal is an argument: this problem matters, this approach is likely to work, this team can do it, and this budget is reasonable. Follow the funder's headings, order, word limits and scoring exactly. If the budget carries 30 of 100 marks, do not write it on the last evening.
Write the central logic in five lines first: problem, cause, activities, results, benefit. Each should lead to the next. Then expand. Use active, specific sentences: "We will train 60 young women in phone repair in Enugu between June and November 2027, and place at least 25 in paid work or active self-employment by February 2028." Give the evidence for your targets, and describe risks with what you will do about them.
Use AI to check whether you have answered every question, shorten text, or act as a strict reviewer. Do not let it invent partners, results or references, and do not submit its general phrases: reviewers see the same "innovative, scalable and transformative" sentences all day. Follow the funder's rules on AI use. Ask one person who knows the subject and one who does not to read the draft. If the second cannot explain your project back to you in a minute, it is not clear yet. Submit at least two days early, and save the confirmation.
* Follow the funder's structure and scoring exactly.
* Link problem, cause, activities, results and benefit.
* Use specific sentences, true evidence and early submission.
! Write the five-line logic and a 300-word summary. Ask a person outside the field to explain it back to you, then revise.
### Measuring Impact
Learn to separate four words. Inputs are what you use, such as money and trainers. Activities are what you do. Outputs are the direct products, such as 60 people trained. Outcomes are changes in people's lives, such as 25 earning regular income after six months. Impact is the wider and longer change that is due to your work, and it is much harder to prove.
For each important outcome, choose an indicator, starting figure, target, source of information, timing and person responsible. "Median monthly income of trainees rises from ₦30,000 to ₦55,000 within six months, measured by the same short survey before and after" can be followed. Collect the starting figures before the work begins, because you cannot go back for them.
Be careful about what caused the change. Incomes may rise because of the season or inflation. A comparison group of similar people not yet in the programme helps, and a research partner can advise on design and ethics. Count honestly. Do not count one person twice, or call commission sales "jobs created" when they are not employment. Collect information with consent, protect it, and record negative results as well. A funder who sees that 11 of 60 dropped out, why it happened and what you changed will believe the rest of your figures.
* Outputs are what you produce; outcomes are what changes.
* Collect starting figures before you begin.
* Count jobs and results honestly, including failures.
! Create an impact table with two outputs and three outcomes, including starting figure, target, source and date.
? "60 people attended training" is an example of what?
+ An output
- An outcome
- An impact
- An input
= It is a direct product of the activity, not yet a change in people's lives.
? When should you collect baseline figures?
+ Before the work begins
- After the final report
- When the funder complains
- Only if results are good
= Without a starting point, you cannot show change.
? How should people who sell on commission be reported to a funder asking about jobs?
+ Separately, and not as salaried employment
- As full-time jobs
- Twice, once for each sale
- As part-time jobs, because they earn some income
= Clear categories keep your job figures truthful.

## Budget and Accountability
### Grant Budgeting
A budget is your project written in numbers. A reader should find every activity in it, and nothing that is not explained in the proposal. Show the calculation: 60 trainees × 20 days × ₦1,500 for transport and lunch = ₦1,800,000. "Logistics: ₦2,000,000" invites questions.
Group costs as the funder asks, often people, equipment, travel, activities, monitoring and administration. Check what is not allowed; some exclude salaries, land, debts or costs before the start date. Include real prices with dated quotations, bank charges, taxes and a sensible allowance for price changes if permitted. Pay people fairly and within the law. Do not hide a cost inside another line.
Explain other contributions truthfully. If a hall is given free and would cost ₦30,000 a day for 20 days, that is a contribution in kind worth ₦600,000, provided the funder accepts such contributions and you have a letter. If the grant is in foreign currency, state the exchange rate, source and date, and say what you will do if it changes. Finally, check the sums by calculating them in another way, and confirm that totals match in the budget, summary and form. A proposal asking for ₦4.8 million on one page and ₦5.1 million on another loses trust immediately, however good the idea is.
* Show units, quantity and price for every line.
* Check which costs are not allowed.
* Make the totals agree everywhere.
! Prepare a full budget with calculations, dated price sources and a one-sentence reason for each line.
### Reporting and Growing
Winning is the beginning of the work. Read the agreement before signing: payment dates, conditions, what needs approval, records, reports, ownership, publicity and what happens if money is unspent. Put each date in a calendar with a reminder three weeks earlier. Use a separate bank account or a clear project code, and require two people to approve larger payments.
Keep a folder for each expense: request, quotation, approval, receipt, proof of payment and evidence of delivery. Record activities as they happen, with attendance, photographs taken with consent, results and lessons. Compare plan with actual figures monthly. If transport was budgeted at ₦300,000 and has reached ₦285,000 halfway through, speak to the funder now. Most will discuss changes in advance; few forgive surprises at the end.
Write reports that answer the questions asked: what was planned, what happened, why it differed, results compared with targets, money spent, lessons and next steps. Attach evidence and be honest about failure. Then use the results well. Share a short public summary, thank partners, ask for a reference and invite customers or investors to look at the evidence. Reduce your dependence by increasing earned income each year. A reputation for reporting properly is one of the most valuable assets a small organisation can own.
* Put every condition and date into a calendar.
* Keep complete evidence for each payment.
* Tell the funder about problems before, not after.
! Create a reporting calendar and expense folder checklist, then write a one-page sample report that includes one honest setback.
? 40 trainees attend 15 days at ₦2,000 a day for transport and meals. What is the budget line?
+ ₦1,200,000
- ₦80,000
- ₦600,000
- ₦120,000
= 40 × 15 × ₦2,000 = ₦1,200,000.
? A budget line is nearly finished halfway through the project. What should you do?
+ Contact the funder early and discuss a change
- Hide it in another line
- Move money from another line and explain it at the end
- Wait for the final report
= Early openness usually allows a solution.
? What should a report say about a target you missed?
+ What happened, why, and what you changed
- That the target was changed during the project
- That the target was wrong
- A higher invented figure
= Honest explanations protect trust and future funding.

@ Business Plan and Grant Proposal
Prepare a complete plan and a proposal for one real funding programme whose rules you have checked.
* Problem statement with interview evidence and a validation test
* One-page model, 12-month cash flow and sensitivity test
* Eligibility checklist, 1,500-word proposal and impact table
* Budget with calculations and a reporting calendar
`;
