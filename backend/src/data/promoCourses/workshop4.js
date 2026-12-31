// "How to do it", a worked example and common mistakes. Format: see ./workshops.js
module.exports = `
# ai-software-and-saas
### Product Discovery
~ Choose one group you can meet this week, such as pharmacists, landlords or school bursars.
~ Ask three of them to show you how they handle the problem today. Photograph the notebook or sheet, with permission.
~ Write how often it happens, what it costs and what they have already tried.
~ Write the brief: user, problem, smallest useful version, price to test, and five things you will not build.
& Practice example: three small pharmacies lose money on expired drugs. One writes dates in an exercise book, one uses coloured stickers, and one simply throws away about ₦30,000 of stock a month. The stickers and book are evidence: people already work to solve this. Smallest version: photograph or type the item and expiry date, and get a WhatsApp list every Monday of what expires within 60 days. Not building: sales, accounting, barcode printing, staff management or a customer app. Test: "₦3,000 for the first month, refunded if it does not save you more." Two of the three pay. That is stronger than thirty people saying "nice idea".
x Building for "small businesses in Africa" instead of three people you can visit.
x Adding features because rivals have them.
### Architecture Without Overbuilding
~ Draw the main journey as five or six boxes, from opening the page to getting the result.
~ Under each box write what can fail: no network, wrong input, slow service, double tap.
~ List the tables with their columns, and give every customer's record a business_id.
~ Mark which parts you will rent instead of build: login, payment, messages, hosting.
& Practice example: journey: log in, add item, save, Monday check, send message. Tables: businesses (id, name, phone), users (id, business_id, role), items (id, business_id, name, expiry, quantity). Failures: the network drops while saving, so the page keeps the form and says "Not saved yet, try again". The messaging service is down on Monday, so the system records it and tries again at noon. Someone changes the number in the address from item 41 to 42, so the server checks that item 42 belongs to the user's business before it shows anything. One ordinary server and one database are enough for the first few hundred pharmacies.
x Beginning with ten small services because a large company does it.
x Trusting the page to hide other customers' records. The server must check.
### Version Control With Git
~ Create the repository with a README and a .gitignore that includes .env before the first commit.
~ Make a branch named after the change, for example add-expiry-date.
~ Make small commits, each with a message that completes "This change will...".
~ Open a pull request, read your own changes line by line, then merge.
& Example commands, one after another: git switch -c add-expiry-date, then git add items.js, then git commit -m "Reject items whose expiry date is in the past", then git push -u origin add-expiry-date. While reading the pull request you notice a line containing a real payment key. Deleting the line in a new commit is not enough, because the old version stays in the history. Cancel the key in the payment company's dashboard, create a new one, store it outside the code, then clean up. A reviewer reading "Reject items whose expiry date is in the past" understands the reason. "Update file" says nothing.
x Working for two weeks on main and committing once.
x Believing that a private repository makes it safe to store secrets.
### Building the Frontend
~ Choose the one screen where the main task happens and ignore the rest.
~ Draw it in four states: loading, empty, error and success.
~ Ask your AI tool for one state at a time, with sample data and clear conditions.
~ Test on a small phone with the network set to slow, then read the code and ask about any line you do not understand.
& Example request: "Build one page in plain HTML, CSS and JavaScript that lists items with name, quantity and expiry date. Use the sample list below. Sort by nearest expiry. If the list is empty, show 'No items yet. Add your first one.' If loading fails, show 'We could not load your items' and a Try again button. Text at least 16 pixels. It must work at 360 pixels wide. No outside libraries." After the first result, check each state by changing the sample data. A frequent fault: the button is hidden behind the phone keyboard. You only find that on a real phone.
x Building only the success state, so that new users see a blank page.
x Asking for the whole application in one message.
### Backend and Data
~ Write the rule in words first: who may do this, with what input, and what happens if it is repeated.
~ Check in this order: who are you, may you do this, is the input valid, then save.
~ Use parameterised queries, so that text from a visitor is never treated as a command.
~ Test five calls: correct, no login, another business, wrong input and the same request twice.
& Practice example: adding an item. Correct request: status 201 and the new item. No login: 401. A user from another pharmacy: 403. Quantity of minus 4: 400, with "Quantity must be 1 or more". The same request sent twice because the user tapped twice: the app sends a unique request number, and the server returns the first result instead of saving a second item. That last case is easy to forget and causes most "duplicate" complaints. Finally, restore yesterday's backup into a test database and count the rows. A backup that has never been restored is only a hope.
x Checking rules only on the page. Anyone can call the server directly.
x Writing your own password storage. Use a proven library or login service.
### Integrating AI Features
~ Ask first whether ordinary code can do it. Dates, totals and sorting never need AI.
~ Decide the exact form of the answer, and what the user sees if AI fails.
~ Keep the key on the server, and limit text length, requests per user and monthly spending.
~ Run ten fixed test cases before every change to the prompt or model.
& Practice example: a user photographs a carton, and AI suggests the drug name and expiry date. The answer must have a name, a date and a confidence of high or low. If confidence is low or the date is impossible, the form opens empty for typing. The user always confirms before saving. Cost: suppose ₦4 a photo and 200 photos a month for each pharmacy, so ₦800. With a price of ₦3,000, that is 27 percent of income, which is heavy. Reducing the picture size brings it to ₦1.50, or ₦300. On ten test photos, eight are right, one is unreadable and one swaps day and month, so the page now shows the month as a word.
x Letting AI save directly to the records without confirmation.
x Launching without a spending limit.
### Testing
~ List what would hurt most: lost data, wrong money, one customer seeing another's records.
~ Write the expected result before you run anything.
~ Include wrong input, forbidden access, double taps and a lost connection.
~ Watch two real users do the main task while you stay silent.
& Example of eight tests: 1. Add an item, and it appears. 2. Expiry in the past is refused. 3. Quantity zero is refused. 4. Double tap creates one item. 5. User A opens user B's item address: refused, and no detail is shown. 6. An item expiring in exactly 60 days is in the Monday list. 7. An item expiring in 61 days is not. 8. If messages fail, the next attempt sends one message, not two. Test 6 fails: the code uses "less than 60" instead of "60 or less". Nobody would have noticed until a pharmacist lost a carton. Edges such as 60 and 61 find more faults than ordinary values.
x Asking AI to write both the code and the only tests. It may repeat the same misunderstanding.
x Testing only while logged in as yourself.
### Subscription Design
~ Choose the thing that grows when customers get more value, such as items or branches.
~ Create at most three plans, and make the middle one right for most.
~ Break-even customers = fixed monthly costs ÷ (price − cost per customer).
~ Draw each state: trial, active, payment failed, grace, stopped, cancelled. Write what the user sees in each.
& Practice example: fixed costs are ₦60,000 a month. The price is ₦3,000, and each customer costs ₦500 for messages, AI and fees. 60,000 ÷ 2,500 = 24 customers to break even. If 5 percent leave each month, with 100 customers you must win 5 just to stay the same. Payment failed: "Your card was declined. Your list is still working until 14 June. Update your card here." Stopped: the user can still read and download their data, but cannot add. Cancel: two taps, with a confirmation. People who leave easily often return and rarely complain in public.
x Making cancellation possible only by phone.
x Deleting a customer's data the day a payment fails.
### Deployment
~ Create two separate places, test and live, with different databases and different keys.
~ Connect the repository, so that each merge builds and tests automatically.
~ Write a checklist: backup, change, main journey, who to call, how to go back.
~ Practise going back once, before you need it.
& Example checklist: "1. Backup taken at 20:05 and size checked. 2. Tests passed. 3. Database change adds one column and removes nothing. 4. Release. 5. On my phone: log in, add an item, see it, delete it. 6. Watch errors for 15 minutes. 7. If it fails: return to the release from 12 May and tell the three pharmacies on WhatsApp." In the practice, going back takes four minutes, but the old version cannot read a renamed column. So the rule is added: "Add first, remove in a later release." It was better to learn this on a quiet evening than on a Monday morning.
x Using real customer records in the test version.
x Releasing on Friday night and going to sleep.
### Monitoring and Improvement
~ Set an outside check that opens the site every few minutes and sends you a message if it fails.
~ Set one alert for errors and one for spending.
~ Remove names, phone numbers and keys from logs.
~ Define the first useful result, and count how many new customers reach it.
& Practice example: the first useful result is "ten items added and one Monday list received". Of 20 new pharmacies, 18 create an account, 15 add one item, but only 6 reach ten items. The largest loss is between one and ten. Calls show that typing is slow. Now users can photograph a page of their exercise book, and you enter the first ten for them. In the next group of 20, 13 reach the result. The spending alert also rings one night: one account sent 900 photos through a fault. The limit stops it at ₦1,350 instead of a bill you would have discovered at the end of the month.
x Adding new features when most new users never finish the first step.
x Alerts for everything, so that you ignore them all.

# book-writing-and-publishing
### Audience Research
~ Choose one reader you can name, and write what they need and when they would open the book.
~ Find ten similar books, and record title, price, pages, promise and the commonest complaint.
~ Interview two such readers about the last book they bought and did not finish.
~ Write the promise: "After reading this, [reader] will be able to [result]."
& Practice example: Uche wants to write "Success in Business". His reader becomes "a woman who sells food from home and has never written a price list". Complaints about similar books: "all motivation", "examples in dollars", "too long". Interview: Mrs Ada stopped at page 30 because "he was still telling me to believe in myself". Promise: "After reading this, a home food seller will be able to price ten meals correctly in one weekend." This removes six planned chapters on mindset and gives the title almost without effort: "Price Your Food Right". The book is shorter, easier to write and easier to recommend.
x Writing for "everyone who wants to succeed".
x Choosing the title first and then looking for a reader.
### Planning and Outlining
~ List every question your reader would ask, on separate pieces of paper.
~ Arrange them in the order the reader needs them, not the order you learned them.
~ Give each chapter one job in one line. For fiction: what does the character want, and what changes?
~ Count words and weeks, and add at least a third of the time again for revision.
& Practice example: chapter 1, "Find out what one plate really costs". Chapter 2, "Include gas, transport and your own time". Chapter 3, "Choose a price customers accept". Chapter 4, "Say the price without fear". Chapter 5, "Change prices when costs change". Five chapters of 4,000 words make 20,000. At 500 words a day, four days a week, that is 2,000 a week and 10 weeks. Revision takes 5 weeks, readers 2, design and proof 3. If he starts on 1 June, publication is about the middle of October. That is a real date, which "before Christmas, by God's grace" is not.
x Giving one chapter three jobs.
x Planning only the writing, with no time for editing, cover and proof.
### Original Drafting
~ Choose a fixed time and a small daily number you can reach even on a bad day.
~ Write what you know without opening the internet, and mark each doubt with [CHECK].
~ Add one scene, conversation or number that only you could have.
~ Save each day's work with the date.
& Example: "Mama Ifeoma sold jollof at ₦1,500 a plate and was proud of the queue. One Saturday we sat on two stools and counted: rice, oil, tomatoes, gas, nylon, the boy who carried water. ₦1,430 [CHECK her notebook]. She had cooked since 4 am for ₦70 a plate. She did not shout. She only turned the pot lid over and wrote the new price on it." No AI tool knows about the pot lid. The [CHECK] keeps the writing moving, and the notebook later shows ₦1,410, so the profit was ₦90. The corrected number is just as strong, and it is true.
x Correcting page one for three weeks.
x Letting AI write the draft and planning to "add your voice later".
### Editing With AI and People
~ Pass 1: does each chapter do its job? Move or cut whole sections.
~ Pass 2: does each paragraph have one idea and lead to the next?
~ Pass 3: shorten sentences and read aloud. Pass 4: spelling, numbers and names.
~ Give the chapter to two real readers, and ask them to mark B for bored and C for confused.
& Example request to AI: "Do not rewrite. List up to eight places where a home food seller with little schooling might be confused, and quote the sentence." It finds "marginal cost", which becomes "the cost of one more plate". It also calls a joke unnecessary, but both readers laughed there, so it stays. The two readers mark B at the same place, a page about the history of money. It goes. Style sheet: "jollof, not Jollof; ₦1,500, not N1500; percent, not %." After 20 July only errors are corrected, not opinions. Without a final date, editing never ends.
x Correcting commas in a chapter that you will later delete.
x Accepting every AI suggestion, until the book sounds like nobody.
### Fact Checking
~ Underline every number, date, name, quotation, law and health claim.
~ Find the original source for each, not another article that repeats it.
~ Open it, read the sentence, and write the address and date.
~ If you cannot confirm it, remove it or say honestly that it is your own experience.
& Example rows: "1. '80 percent of small businesses fail in the first year': no original source found, removed. 2. Food safety temperature: confirmed on an official health site, 3 July. 3. 'As Achebe said...': the quotation cannot be found in any of his books, removed. 4. VAT rule: checked with an accountant, who changed one word. 5. Mama Ifeoma's figures: confirmed with her notebook and written permission." Two of five claims were false, and both sounded completely natural. Readers who find one invented quotation will doubt everything else, including the parts that cost you years to learn.
x Trusting a quotation because it is on many websites.
x Giving health or legal advice without a qualified person's review.
### Copyright and Permissions
~ Make a table: every quotation, picture, song line, Bible version and recipe, with its owner.
~ Mark each: mine, free to use, permission needed or remove.
~ Write to owners early, stating the exact words, the book, formats and number of copies.
~ Sign agreements with the illustrator, editor and anyone whose story you tell.
& Example copyright page: "Copyright © 2027 Uche Okeke. All rights reserved. No part of this book may be copied without written permission, except short quotations in reviews. The stories are used with permission, and some names have been changed. This book gives general information and is not financial advice. Cover by Amaka Eze. ISBN: [number]. First published 2027." In his table, two lines from a popular song need permission. The publisher does not reply for six weeks, so he describes the song's idea in his own words instead. Praising the singer and naming the song would not have made the copying legal.
x Thinking that a quotation is free because it is short or because you named the author.
x Signing a contract that takes all formats for ever without asking what you receive.
### Formatting
~ Use heading styles, body style and page breaks. Never press the space bar to arrange text.
~ Make the EPUB and open it on a phone and one other device, at large text size.
~ Make the print file with the correct page size, inside margin and page numbers.
~ Order one printed proof and read it with a pen.
& Practice example, five faults found: 1. In the e-book, chapter 3 is missing from the contents, because its title was only made bold instead of given the heading style. 2. A wide table runs off a small phone, so it becomes a list. 3. On paper, words near the spine disappear, so the inside margin grows from 13 to 20 mm. 4. The ₦ sign prints as an empty box, because the font does not have it. 5. One picture is grey and unclear at 96 dots per inch, so a 300-dot version replaces it. Faults 3, 4 and 5 were invisible on the computer. One proof copy costs a few thousand naira, and 200 wrong books cost far more.
x Sending the same PDF for e-book and print.
x Ordering 200 copies before you have held one.
### Cover Design
~ Look at the twenty best-selling covers in your category and note what they share.
~ Write the title in the fewest words, and choose one picture or idea.
~ Reduce the design to the size of a thumbnail and check that the title is readable.
~ Finish the page count, then ask the printer for the spine width.
& Practice example: cover A shows a smiling woman, money and a growing plant. Cover B shows one plate of jollof with a price tag. Five people see each for three seconds. For A, answers include "a church book", "loans" and "farming". For B, all five say "food business", and four say it is for sellers. B wins, although Uche personally prefers A. For the spine: 132 pages. The printer says 0.057 mm for each page of the chosen paper, so 132 × 0.057 = 7.5 mm. If he had designed the spine before the final page count, the title would have moved to the back cover.
x Asking "Do you like it?" instead of "What is it about?"
x Using an AI picture without checking the shop's rule about declaring it.
### Publishing and Distribution
~ Apply for ISBNs from the National Library of Nigeria, one for each format.
~ Compare three routes: your own sales, a local bookshop, and an international online shop.
~ For each, write cost, what you receive per copy, how you are paid and who holds the customer's contact.
~ Break-even copies = fixed costs ÷ (price − cost per copy).
& Practice example: fixed costs are editing ₦80,000, cover ₦40,000 and proof ₦10,000, so ₦130,000. Printing costs ₦1,800 a copy. Selling directly at ₦4,000 leaves ₦2,200, so 130,000 ÷ 2,200 = 59.1, which means 60 copies. A bookshop takes 40 percent, so he receives ₦2,400, and only ₦600 is left after printing: 217 copies. So he sells the first 60 directly at two market women's meetings and uses the bookshop later for visibility. He prints 100 copies, not 1,000, and orders more when 70 are sold.
x Printing 1,000 copies because the price of each is lower.
x Choosing an international shop without checking whether it can pay you in Nigeria.
### Marketing With Integrity
~ While you write, share one useful lesson a week and collect contacts with permission.
~ Write the description: reader's problem, what the book helps them do, what is inside, who you are.
~ Give early copies to twenty suitable readers and ask for an honest review, good or bad.
~ Choose three activities, with cost and target, for ninety days.
& Example one-line version: "Price ten meals correctly this weekend, even if you hate maths." Plan: 1. Free 40-minute talk at four market associations. Cost ₦20,000, target 60 copies. 2. One pricing tip each week on WhatsApp Channel. Cost ₦0, target 300 followers and 30 copies. 3. Twenty review copies. Cost ₦36,000, target 10 honest reviews. After 90 days: 71, 12 and 8. The talks clearly work, so the next ninety days have eight talks. The channel sold less than hoped, so he changes the format to voice notes and measures again. One review says "too short", and he leaves it there. It makes the other seven believable.
x Paying for reviews or asking family to pretend that they bought it.
x Starting to look for readers on publication day.

# business-planning-and-grants
### Problem Discovery
~ Name the people: where they live, what they do and roughly how many there are.
~ Interview at least five about the last time the problem happened, and what it cost them.
~ Find one official or independent figure that supports or contradicts them.
~ Write the statement in one paragraph with who, what, where, how many, cost and cause.
& Example: before: "Farmers are suffering from lack of storage, so we will build a solar cold room." After: "About 600 women grow tomatoes around three villages in Benue. In March 2027 we interviewed 12. In the last harvest, ten of them lost between a quarter and half of their crop, because buyers' trucks come only twice a week. Each lost about ₦45,000. Some dry part of the crop on the roadside, which brings a lower price." The second version does not mention a cold room at all. The cause might be transport and not storage. Two of the twelve lost little, because they sell to a school. That is an idea worth examining before anyone buys equipment.
x Beginning with the machine you want to buy.
x Writing "millions of Nigerians" with no source.
### Market Validation
~ Count reachable customers: how many can you really visit or message this year?
~ Multiply by the share likely to buy, purchases a year and price.
~ Design one test with real payment or a deposit, and write the pass mark before you begin.
~ Run it, record everyone who refused and why, and then decide.
& Practice example: dried tomatoes in packets. In the two towns there are 180 food sellers whom the team can visit. If 20 percent buy, that is 36. Each might buy 2 packets a week at ₦1,500, for 40 weeks: 36 × 2 × 40 × 1,500 = ₦4,320,000 a year. Test: 30 sellers, 2 weeks, ₦1,500 a packet, paid at once. Pass mark: 8 buy, and at least 4 buy again. Result: 11 buy, 3 buy again. The first number passes, and the second fails. Interviews: "The taste is good, but the packet is too big for one pot." So the next test uses half-size packets, and nothing has been spent on a factory.
x Writing "if we get just 1 percent of 200 million people".
x Changing the pass mark after seeing the result.
### Business Models
~ Complete nine short boxes on one page: customers, value, channels, relationship, income, resources, activities, partners, costs.
~ Mark each box proven, partly proven or guess.
~ Compare two income methods on cash timing, risk and what customers are used to.
~ Test the riskiest guess first, and write how the work continues without a grant.
& Practice example: income method A: the farmers pay to dry their crop, ₦300 a basket. Method B: the project buys fresh tomatoes and sells packets. A brings cash immediately with little risk, but farmers say they have no cash at harvest. B needs ₦400,000 of working capital, but fits how everyone already trades. They choose B for one season, with a group of ten. Marks: customers partly proven, price proven, repeat purchase guess, transport guess. "After the grant ends, the sale of 900 packets a month covers wages and packaging. The grant pays only for the dryer and the training." Funders look for exactly that sentence.
x Marking everything as proven, because you believe in it.
x A model whose only income is the next grant.
### Financial Planning
~ List units sold for each month, honestly low at the beginning.
~ Enter money in the month it really arrives and leaves, not when it is promised.
~ Start with the opening balance, add income, subtract costs, and carry the result forward.
~ Repeat with sales 20 percent lower and costs 10 percent higher, and find the lowest month.
& Practice example, first three months: opening balance ₦500,000. Month 1: income ₦0, costs ₦280,000, closing ₦220,000. Month 2: income ₦150,000, costs ₦260,000, closing ₦110,000. Month 3: income ₦300,000, costs ₦260,000, closing ₦150,000. The lowest point is ₦110,000. Worse case: income 20 percent lower and costs 10 percent higher. Month 1: 500,000 − 308,000 = 192,000. Month 2: 192,000 + 120,000 − 286,000 = 26,000. Month 3: 26,000 + 240,000 − 286,000 = −20,000. The business makes a profit on paper later, but runs out of cash in month 3. So it needs at least ₦100,000 more at the start, or must delay one purchase.
x Showing only yearly totals, which hide the month when the money finishes.
x Recording a sale as cash when the customer pays after 60 days.
### Grant Discovery
~ Make a sheet: funder, programme, official address, who may apply, amount, opening and closing dates, status.
~ Search the funder's own website, and note the date you checked.
~ For yearly programmes that are closed now, write the month they usually open.
~ Reject anything that asks for a fee, a PIN or a "processing" payment.
& Example rows: "Tony Elumelu Foundation programme. Official site only. African businesses under five years old. Usually opens on 1 January and closes on 1 March. Check this year's rules on the site." "State small-business grant: rumour on WhatsApp, no official page found, rejected." "Embassy small grants: opens at different times, look on the first Monday of each month." A message arrives: "Congratulations, you have been selected for ₦5 million. Pay ₦15,000 to release it." You never applied, and a real grant does not charge you to receive it. It is entered in the sheet as fraud, so that the rest of the team is warned.
x Applying through a link that someone forwarded.
x Finding a good programme two days before it closes, because nobody kept a calendar.
### Eligibility and Fit
~ Copy each essential condition word for word, and answer yes or no with evidence.
~ Stop at the first no, and write to the funder only if the wording is truly unclear.
~ Score the rest from 1 to 5: purpose, place, size, our record, time needed.
~ Estimate the value: chance of success × amount, compared with the hours of work.
& Practice example: grant A: ₦5,000,000, "registered for at least two years". The group is 14 months old. Stop. Grant B: ₦2,000,000 for women in farming, all conditions met. Fit: 5, 5, 4, 3, 4 = 21 of 25. It takes about 40 hours. If the chance is 10 percent, the expected value is ₦200,000, or ₦5,000 an hour. Grant C: ₦500,000 for "innovation in technology", fit 11 of 25, 35 hours, chance perhaps 3 percent: ₦15,000, or about ₦430 an hour. The group chooses B and puts all its effort there. These chances are guesses, but writing them down prevents three weak applications.
x Hoping that nobody will check an essential condition.
x Changing your whole project to match each funder's favourite words.
### Proposal Writing
~ Copy the funder's headings, word limits and scoring into a blank document.
~ Write five lines first: problem, cause, activity, result, benefit. Each must lead to the next.
~ Give the most words to the sections with the most marks.
~ Ask someone outside the field to explain it back, then correct what they misunderstood. Submit two days early.
& Example of five lines: "Women in three villages lose a quarter to half of their tomatoes. Buyers come only twice a week, and there is no way to keep the crop. We will train 60 women to dry tomatoes safely, and set up two shared dryers. Within 12 months, losses among them fall from about 35 to 15 percent. Each household keeps about ₦26,000 more in a harvest." Check the last line: 45,000 of loss at 35 percent means the crop is worth about ₦128,600. Reducing the loss by 20 points saves about ₦25,700. The numbers agree with each other. Reviewers check this, and most weak proposals fail exactly there.
x Writing "We will empower communities", which nobody can measure.
x Uploading in the last hour, when the site is slow.
### Measuring Impact
~ Separate what you do (outputs) from what changes for people (outcomes).
~ For each, write the starting figure, target, source, who collects it and when.
~ Collect the starting figures before the first activity.
~ Decide now how you will report people who left or did not improve.
& Example rows: "Output: women trained. Start 0, target 60, source: signed attendance, monthly. Output: dryers working. Start 0, target 2, source: photos and use log. Outcome: average crop lost. Start 35 percent (12 interviews, March), target 15, source: same questions after harvest. Outcome: income from dried tomatoes. Start ₦0, target ₦20,000 a harvest, source: sales book. Outcome: women still drying after six months. Target 40 of 60, source: phone calls." At the end: "54 were trained and 6 left, 4 of them because of distance. Loss is 19 percent, not 15." That is a success told honestly, and it helps to choose the place for the third dryer.
x Reporting "500 lives touched".
x Remembering to ask about the starting situation after the project ends.
### Grant Budgeting
~ List every activity and write what it needs. The budget should follow the plan, line by line.
~ For each line show units × quantity × price, and keep a dated quotation.
~ Read the funder's list of costs that are not allowed.
~ Add the totals in two different ways, and check that the same total appears in every document.
& Example lines: "Training materials: 60 women × ₦3,500 = ₦210,000 (quotation, 4 May). Solar dryer: 2 × ₦420,000 = ₦840,000 (quotation, 6 May). Trainer: 6 days × ₦25,000 = ₦150,000. Transport: 12 trips × ₦8,000 = ₦96,000. Monitoring calls: 60 × 4 × ₦100 = ₦24,000. Subtotal ₦1,320,000. Administration 8 percent = ₦105,600. Total ₦1,425,600." The summary page says ₦1,435,600, a typing error. One wrong digit makes a reviewer doubt every number. The generator that somebody wanted to add is removed, because no activity in the plan uses it.
x Writing "Miscellaneous ₦300,000".
x Guessing prices, then finding that the dryer costs twice as much.
### Reporting and Growing
~ On the day you sign, put every report, payment and condition in a shared calendar with a reminder two weeks before.
~ Give each payment a number and one folder with quotation, invoice, receipt, proof of payment and photo.
~ Compare spending with the budget every month, and ask before you move money between lines.
~ If something goes wrong, write to the funder early with facts, effect and proposal.
& Example paragraph from a report: "Setback: the second dryer arrived seven weeks late, because the supplier's glass broke during transport. As a result, 28 women in Village C missed the first harvest. We told you on 3 June. The supplier replaced the glass at its own cost. We moved Village C's training to September, at no extra cost, and will report its results separately. Spending to date is ₦912,000 of ₦1,425,600, 64 percent." A funder can trust people who write like this. The next application can say, with evidence, that the first grant was managed honestly.
x Looking for receipts the night before the report is due.
x Hiding a delay until the funder discovers it on a visit.
`;
