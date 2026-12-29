// One "What would you do?" decision per lesson. Format: see ./decisions.js.
module.exports = String.raw`
# ai-software-and-saas
### Product Discovery
% Which sign tells you most clearly that a problem is worth solving?
+ Shop owners keep a messy notebook for it and pay someone to update it | They already spend time and money on a home-made answer. That is real need.
- Friends say your app idea sounds brilliant | They are being kind, and they are not the ones with the problem.
- No other company offers a solution | It may be a gap, or it may be that nobody cares enough to pay.
### Architecture Without Overbuilding
% You are building a booking app for ten salons. How do you begin?
+ One app and one database, with every record tied to its salon | It is simple to build and fix, and salons cannot see one another's data.
- A separate service for each feature, ready for a million users | You would spend months on a scale you may never reach.
- One shared list of bookings, separated later | One missing check and a salon sees another's customers.
### Version Control With Git
% You pushed a payment key to a public repository an hour ago. What is the first step?
+ Cancel the key and create a new one | Programs search for leaked keys constantly. Assume that it has been copied.
- Delete the file and push again | The key stays in the history, where anyone can read it.
- Make the repository private | It stops new visitors, but not anyone who has already taken it.
### Building the Frontend
% Your screen looks great with sample data. A new user has no data yet. What should they see?
+ A short message and a button to add their first item | An empty screen that explains itself helps people to begin.
- An empty table with the column headings | They cannot tell whether it is broken or simply new.
- The sample data, so that it looks full | They will think that someone else's records are in their account.
### Backend and Data
% The "Delete" button is hidden for ordinary staff. Is that enough protection?
+ No; the server must check permission on each request | Anyone can send the request without the button.
- Yes, because they cannot click what they cannot see | Hidden buttons only stop honest people.
- Yes, if the button's code is also hard to read | Difficult code slows people down, but it is not permission.
### Integrating AI Features
% Your app must check whether an order is above ₦50,000. How do you do it?
+ With one line of ordinary code | It is exact, instant and free. Keep AI for things that rules cannot do.
- By asking an AI model to read the order | You would pay for a slower answer that is sometimes wrong.
- With AI, then ordinary code to check the AI | If the code can check it, the code can do it.
### Testing
% You have time for only one test before launch. Which one?
+ That one customer cannot open another customer's invoice | It protects privacy and trust, and failure would hurt the most.
- That the logo appears on every page | A missing logo is embarrassing, not dangerous.
- That the correct password logs a user in | It is useful, but you will notice this fault yourself in a minute.
### Subscription Design
% Fixed costs are ₦240,000 a month. Each customer pays ₦10,000 and costs you ₦2,000. How many do you need to break even?
+ 30 | 240,000 ÷ (10,000 − 2,000) = 30. After that, each one adds ₦8,000.
- 24 | That divides by the full ₦10,000 and forgets the ₦2,000 cost of serving each customer.
- 120 | That divides by the ₦2,000 cost, not by what each customer leaves you.
### Deployment
% You release an update, and new users cannot sign up. What do you do first?
+ Return to the previous version, then look for the cause | Users are safe while you think. A practised way back takes minutes.
- Find the fault and release a quick repair | Every minute of searching loses sign-ups, and a hurried repair can break more.
- Put a notice on the page asking users to wait | They will leave, and most will not come back.
### Monitoring and Improvement
% A hundred people sign up, and 70 stop at "connect your bank". What do you improve first?
+ That step, or let them try the product before it | You found where people give up. Nothing after it matters to those 70.
- The advert, to bring in more people | Seventy of the next hundred would stop in the same place.
- The reports page, which users say they love | Only the 30 who got through can enjoy it.

# book-writing-and-publishing
### Audience Research
% Books like yours have many reviews saying, "Good advice, but nothing fits Nigeria." What do you do?
+ Build your promise around Nigerian prices, laws and examples | Readers have told you exactly what is missing.
- Write the same advice in simpler English | It may help, but it is not what they complained about.
- Choose another topic, because the market is full | The complaint shows that there is still room.
### Planning and Outlining
% You can write 500 words a day, five days a week. The book is 40,000 words. How long is the first draft?
+ About 16 weeks | 40,000 ÷ 2,500 a week = 16. Add time for revision after that.
- About 8 weeks | That would need 1,000 words a day.
- About 11 weeks | That counts seven writing days a week, not five.
### Original Drafting
% In the middle of a chapter you cannot remember a date. What do you do?
+ Write [CHECK] and keep going | You protect the flow and will find the gap easily later.
- Stop and search until you find it | Ten minutes becomes an hour, and the chapter goes cold.
- Write the date that seems right | You may forget that it was a guess, and it will be printed.
### Editing With AI and People
% Your draft has spelling errors, and chapter 3 is in the wrong place. What do you fix first?
+ The chapter order | You may cut or rewrite whole pages. There is no use in polishing what will go.
- The spelling, because it is quick | You will correct words that disappear in the next pass.
- Both together, page by page | It is hard to judge the shape of a book while you look for commas.
### Fact Checking
% AI gives you a perfect quotation with a book title and page number. What do you do?
+ Open that book and find the quotation yourself | AI can invent convincing references. If you cannot find it, leave it out.
- Use it, because it has a page number | Details make it look true. They do not make it true.
- Use it, and write "according to AI" | The reader still receives a quotation that may never have existed.
### Copyright and Permissions
% You want a full verse of a popular song at the start of a chapter. What do you need?
+ Written permission from the rights owner | Songs are short, so even one verse is a large part, and naming the singer is not enough.
- The singer's name printed under the verse | Credit is polite, but it is not permission.
- Nothing, because it is only one verse | There is no simple safe number of lines.
### Formatting
% In your e-book, paragraphs jump about on different phones. What is the likely cause?
+ Spaces and returns were used to position the text | Phones reflow the words. Styles adapt, but typed spaces do not.
- The readers' phones are too old | It happens on new ones as well, which points to the file.
- The book has too many chapters | The number of chapters does not move paragraphs.
### Cover Design
% Your thriller cover is a detailed painting. On a shop's phone page it looks like a grey blur. What do you do?
+ Use one strong image and a large title | Most buyers first see it at thumbnail size.
- Keep it, because it looks beautiful in print | They must notice it on the phone before they ever hold it.
- Add a bright border around the painting | It draws the eye to a picture that people still cannot read.
### Publishing and Distribution
% Printing 200 copies costs ₦400,000. You sell each for ₦5,000 and the shop keeps ₦1,000. How many must you sell to recover the cost?
+ 100 | You receive ₦4,000 a copy, and 400,000 ÷ 4,000 = 100.
- 80 | That uses the full ₦5,000 and forgets the shop's share.
- 200 | Selling them all brings in ₦800,000, which is twice the cost.
### Marketing With Integrity
% Your book launches next week with no reviews. What do you do?
+ Give early copies to 20 real readers and ask for honest reviews | Honest reviews, even mixed ones, are believed.
- Ask family to write five-star reviews under other names | It breaks shop rules, and readers can often tell.
- Buy 50 reviews to look established | They can be removed, along with your book.

# business-planning-and-grants
### Problem Discovery
% Which problem statement is strongest?
+ "In Nsukka market, 14 of 20 tomato sellers we met lose a crate a week to heat" | It names who, where, how many and the cause, and it can be checked.
- "Farmers in Africa need modern technology" | It is huge and vague, and it already assumes the solution.
- "There is no app for tomato sellers" | The lack of your product is not a problem that people feel.
### Market Validation
% Which result is the strongest evidence for your new service?
+ 8 of 30 people paid a ₦2,000 deposit | They gave up money. That is much harder than saying yes.
- 28 of 30 people said that they would buy | It is pleasant to hear, but it cost them nothing.
- 300 people liked the announcement | A like does not show need, place or ability to pay.
### Business Models
% A funder asks, "What happens when our money ends?" Which answer is best?
+ "By month 12, fees from 60 traders cover the monthly costs" | It gives a source, a number and a date that they can test.
- "We will apply for another grant" | It shows that the work cannot stand by itself.
- "We are confident that the community will support it" | They may, but the funder needs to see who will pay, how much and when.
### Financial Planning
% Your plan makes a yearly profit, but in April the cash balance is minus ₦300,000. What does it mean?
+ You could run out of money in April unless you plan for it | Profit over a year does not pay a bill due in April.
- Nothing, since the year ends in profit | Many profitable businesses fail for want of cash on the day.
- The table must be wrong | It may be exactly right, which is why you made it monthly.
### Grant Discovery
% A WhatsApp message says that you have won a ₦2 million grant, and asks for ₦15,000 to "process" it. What do you do?
+ Do not pay; check the funder's official website | Paying to receive a grant is a strong sign of fraud, above all for one you never applied for.
- Pay, because ₦15,000 is small beside ₦2 million | That comparison is how the trick works.
- Ask them to take it out of the ₦2 million | You are still sharing details with a thief. Leave and report it.
### Eligibility and Fit
% A grant fits your idea perfectly but needs two years of registration. You registered six months ago. What do you do?
+ Leave it, and note the date when you will qualify | You cannot pass an essential condition. Use the time on a grant you can win.
- Apply, and explain how strong your idea is | It will usually be removed before anyone reads the idea.
- Apply, and write two years on the form | It is false, and can bar you from this funder for good.
### Proposal Writing
% The form says, "Maximum 300 words." Your answer is 420, and every word feels important. What do you do?
+ Cut it to 300, keeping what earns marks | Following instructions is the first thing that a funder learns about you.
- Send 420, because the extra detail helps | It may be cut off or rejected before it is read.
- Move the extra 120 words to another answer | That answer now fails to do its own job.
### Measuring Impact
% You trained 100 graduates. Which one is an outcome?
+ 34 of them were in paid work six months later, up from 11 | It shows what changed in their lives, with a starting figure.
- 100 graduates attended the training | It is an output: what you produced.
- 12 workshops were held in four towns | It counts activity, not change.
### Grant Budgeting
% Which budget line would a careful reviewer accept?
+ "Data for 40 learners × 6 months × ₦3,000 = ₦720,000" | They can see the units, quantity and price, and check the total.
- "Internet and other expenses: ₦720,000" | "Other" hides something, and nobody can check it.
- "Data: ₦720,000 (approximately)" | They cannot tell how you reached it.
### Reporting and Growing
% Halfway through a grant, your main partner withdraws. What do you do?
+ Tell the funder now, with a plan to replace them | Funders expect problems. They remember who was honest early.
- Wait and mention it in the final report | They will ask why you hid it for months.
- Leave it out, if the targets are still met | You promised that partner in writing. Silence can cost you the next grant.
`;
