// "How to do it", a worked example and common mistakes. Format: see ./workshops.js
module.exports = String.raw`
# data-engineering
### Your Data Problem, Route and Ground Rules
~ Ask someone who runs an organisation, "Which number do you not trust?"
~ List the files and notebooks behind that number, and who fills them in.
~ Create the practice file. Include a duplicate, two date styles, a missing phone, a refund, a negative stock figure and a misspelt name.
~ Write your rules on the first page of a notebook and sign them.
& Practice example: Chinedu's aunt owns two provision shops. The number she does not trust is "rice left". It depends on a notebook in shop A, a phone note in shop B and a spreadsheet at home. He sees three problems: bags and half bags are mixed, sales on credit are missing, and Sunday is often empty. His strength is spreadsheets, so he starts with checking. His practice file has 30 rows: "03/04/2026" and "April 3, 2026" for the same day, "Mama Tobi" and "MAMA TOBI", one refund of minus ₦4,500, and stock of minus 2. Rule one in his notebook: "The original is never opened for editing."
x Beginning with a new tool and not with a number that somebody needs.
x Practising on real customer phone numbers.
### Mapping the Journey From Receipt to Report
~ Choose one record and follow it with a pencil from the first person to the last decision.
~ Write the five stages across a page. Add the format, the time and the person for each.
~ Circle the two weakest points and write what could go wrong there.
~ Test the map: take one figure from an old report and try to walk back to its receipts.
& Practice example, a pharmacy with two tills. Collect: each till makes a CSV file at 9 pm. Check: the number of receipts must equal the till's own count. Change: product codes are joined to one name, and customer names are removed. Store: a clean sales table. Serve: a restocking list for the owner on the first Monday. Weak point 1: the second till is switched off early on Saturdays, so there is no file. Weak point 2: a person types product names by hand. Test: March shows 1,260 packs of paracetamol. The daily files give 1,214. The missing 46 packs were sold on a Saturday without a file.
x Drawing only the computers. People and paper are part of the journey.
x Making a map so large that nobody will keep it correct.
### Cleaning Data Without Destroying It
~ Count the rows and write the number at the top of the page.
~ Write one rule for each kind of problem, starting with formats, then duplicates, then missing and strange values.
~ Apply the rules in order to the copy, and count the rows that each one touches.
~ Check the balance: rows at the start equal clean rows plus removed duplicates plus rows set aside.
& Practice example, 30 rows. Rule 1, dates become year-month-day: 11 rows changed. Rule 2, names in one style: 7 changed. Rule 3, the same customer, date, item and amount within five minutes is a duplicate: 3 removed. Rule 4, missing phone becomes "no phone": 4 changed. Rule 5, negative amounts are refunds if there is a refund note, and otherwise go to the "check" list: 1 kept as a refund, 1 set aside. Rule 6, stock below zero is set aside: 1. Balance: 25 clean, 3 duplicates and 2 set aside make 30. The shop later explains that the row with stock below zero was a delivery that had not been recorded.
x Removing duplicates by name only. Two people may share a name.
x Making corrections by hand that no rule describes.
### Designing Tables That Do Not Fight You
~ Write the kinds of thing that you keep records about. Each one becomes a table.
~ Give each table an identifier, and list only the facts that belong to that one thing.
~ Make the joining table with two identifiers, a date and any fact that belongs to the pair.
~ Test the design with a change, such as a new course title. Count the rows that must be edited. The answer should be one.
& Practice example. Students: S-001 Ada, S-002 Musa. Courses: C-01 "Baking Basics", ₦40,000; C-02 "Bookkeeping", ₦55,000. Enrolments: E-1, S-001, C-01, 5 May, paid ₦40,000. E-2, S-001, C-02, 5 May, paid ₦20,000. E-3, S-002, C-02, 6 May, paid ₦55,000. Question: how much is still owed for Bookkeeping? Two enrolments at ₦55,000 make ₦110,000. Paid: ₦20,000 plus ₦55,000 is ₦75,000. Still owed: ₦35,000, by Ada. Ada's home address is in a separate private table that only the registrar can read. Changing the title of C-02 edits one row.
x Putting "course 1, course 2, course 3" as columns in the students table.
x Using an email address as the key. People change them.
### Bringing In Data Every Day
~ Read the source's terms, and check that it covers the currency and the use that you need.
~ Write the key that makes each row unique, and what happens when the key already exists.
~ Write three values that must be held, with numbers.
~ Act out a normal day, a double run, a strange value and a silent day on paper.
& Practice example: job at 07:00. Key: date plus currency. Fields: date, currency, rate, source, time received. Hold if the rate is zero, if it moves more than 10 percent in a day or if the date is not today. Try again after 1, 5 and 15 minutes, then stop. Monday: 07:00, saved. Tuesday: runs at 07:00 and again at 07:20 after a power cut. The key already exists, so the row is updated and there is still one row for Tuesday. Wednesday: the source fails at 07:00, 07:01, 07:06 and 07:21. The job stops, and Ngozi receives, "No rate for Wednesday. Check the official page and enter it by hand."
x Reading numbers from a web page's design when the service offers a proper API.
x Trying again for ever. You may be blocked, and nobody is told.
### Finding Answers by Meaning
~ Ask three members of staff, "What do you often search for and not find?"
~ Sort the questions into three groups: exact, meaning or both.
~ For one "meaning" question, read 30 notes by hand and mark the correct ones.
~ Compare the system's results with your marks: how many did it find, and how many were wrong?
& Practice example, a freezer repair company. Exact: "How many repairs in March?" The table says 84. Meaning: "Which customers mention noise?" In 30 notes Chinedu marks 6 by hand: "sounds like a lorry", "humming all night", "ticking" and three others. The system returns 7 notes. Five are correct and two are about a noisy street. It found 5 of 6, and 5 of the 7 returned were right. It missed "it is singing". Both: "Freezers under two years old with noise" joins those notes to the purchase dates and leaves 2 machines of the same model. The company calls the supplier. A trainee's account sees the notes without names.
x Judging the search by how clever one answer looks.
x Forgetting that search results can reveal a private note.
### Ownership, Access and the Right to Delete
~ List your datasets and choose the one that would hurt people most if it leaked.
~ Write the owner's name, not a department.
~ Make a table with roles across the top and columns down the side. Write see, masked or no.
~ Decide the deletion rule and test it: could you really remove one person's records today?
& Practice example, a dental clinic's appointment list. Owner: Dr Bello. Purpose: booking and reminders. Source: the front desk, updated live. Columns: name, phone, birth date, reason for the visit, time. Reception: sees name, phone and time; reason masked. Dentist: sees all. Analyst: sees age group and time only. Trainee: practice copy. Kept: contact details for the period that the clinic's lawyer confirms, then deleted, with totals kept without names. Two permissions removed: the website designer, who finished last year, and a trainee who left in January. Next review: 1 August. The review took 25 minutes.
x Writing "management" as the owner. Nobody will answer.
x Copying a full file to a laptop "for a moment" and forgetting it.
### Building a Small Data Product
~ Complete the sentence, "Every ___ , ___ decides ___ ."
~ Draw the page on paper and remove everything that does not help with that decision.
~ Write the definition of every number and calculate one row by hand.
~ List the checks, and write the exact warning that appears if one fails.
& Practice example: "Every Friday, Mrs Okon decides what to order." Cement: stock 90 bags, average weekly sales 60, so 90 divided by 60 is 1.5 weeks. Delivery takes 1 week, so the action is "order now". Tiles: stock 400 boxes, sales 5 a week, so 80 weeks, "do not order, consider a discount". Paint: stock 48 tins, sales 12, 4 weeks, "enough". Checks: three branches reported, no negative stock, and sales within 1 percent of the cash record. Warning: "Branch 2 has not reported since Wednesday. Cement may be lower than shown." Bottom line: "Updated Friday 08:10. Saturday returns not included."
x Showing twenty charts because the data exists.
x Hiding a failed check at the bottom in small grey letters.
### Selling Data Work With Clear Edges
~ Ask the client for one number that shows the cost of the problem.
~ Choose the smallest dataset that would prove your value, and write what is excluded.
~ Write three acceptance tests that a person outside the project could check.
~ Add protection, ownership and handover, then read it aloud to someone who is not technical.
& Example proposal: "Problem: your team spends about 6 hours each week joining sales sheets, and two months disagree with the bank. Included: branch 1, January last year to June this year, 18 months. Excluded: salaries, other branches. You receive: a clean sales table, a rulebook and a weekly stock and margin page. Accepted when: each month is within 1 percent of the bank and cash record, every rule is written, and your manager updates the page alone. Time: three weeks. We work in your account. Any temporary copy is deleted when you sign, and you own everything after payment. New requests are priced separately."
x Starting before the client agrees how you will know that it is finished.
x Promising that the clean data will be "100 percent correct".
### Planning Your Final Project and Portfolio
~ Choose the decision first, then the smallest dataset that can support it.
~ Create the difficulties on purpose, and keep a secret list of them to test your rules.
~ Record the number of rows after every stage in one table.
~ Prepare four pictures: messy row, clean row, table design and final page.
& Practice example: Chinedu creates 420 sales rows for three branches. Secret list: 25 duplicates, 60 mixed dates, 9 refunds, 8 impossible stock figures, and branch 3 missing for one week. Row balance: 420 in, 25 duplicates removed, 14 set aside, 381 clean. 25 plus 14 plus 381 is 420. His rules caught 23 duplicates on the first run. Two were missed because of extra spaces, so he added a rule and ran everything again from the raw file. The final page shows weeks of stock left, with the warning about branch 3. "What this cannot answer: why customers did not buy." In 90 days: SQL basics, one charity project and one article.
x Using data from an employer without written permission.
x Showing only the beautiful final page. The rules and the balance are the real work.

# workflow-engineering
### Your Starting Point, Route and Safety Rules
~ Ask one person, "What do you copy from one place to another every day?"
~ List the tools they already pay for, before you suggest new ones.
~ Make the test account, two test inboxes and five invented customers with different names and phone styles.
~ Find the pause button on your platform and take a picture of it for your notes.
& Practice example: Halima helps a computer school run by Mr Edet. Tools already in use: an online form, a spreadsheet, email and WhatsApp. She knows the process well, because she worked at the front desk, but not the tools. Her test people include "Ngozi O'Brien", "Musa", "Mrs. A. B. Coker", a phone number with spaces and one that begins with +234. Stop method: "Open the workflow, press Pause, then check that the last run has finished." Description file: a shared page called "What our robots do". Before she builds anything, she can already say what would be paused, by whom and how.
x Beginning with the most exciting tool and searching for a problem to fit it.
x Using your own friends' real details as test data.
### Finding Work That Is Worth Automating
~ Ask permission and explain that you are studying the work, not judging the person.
~ Write each step with its minutes. Include waiting and correcting.
~ Ask, "When do you do it differently?" at least three times.
~ Score the task from 1 to 5 for frequency, clear rules, regular information and easy measurement.
& Practice example, registration at the school. Steps: open the email, copy to sheet A, copy to sheet B, copy to the attendance list, write a welcome message, chase wrong numbers. About 6 minutes for each form, 15 forms a day, so 90 minutes. Common mistake: wrong digits in the phone number, about 2 in 15. Unwritten rule: children under 13 need a call to the parent first. Useless step: sheet B is never opened by anyone, so it goes. That alone saves about 1 minute for each form, or 15 minutes a day. Scores: 5, 4, 5 and 5, a strong first candidate. The parent call stays with a person.
x Measuring only the best minutes of a good day.
x Automating before you have asked about exceptions.
### Triggers, Checks and Running Only Once
~ Draw the six shapes and write one sentence in each.
~ Choose the reference. Ask, "Could two different people have the same one?"
~ Divide the fields into "must have" and "nice to have".
~ Send three requests through the drawing with a coin and see where each one stops.
& Practice example: trigger: form submitted. Reference: phone number, course and date, for example 08031234567, Excel, 12 June. Must have: name, phone with 11 digits, course. Nice to have: how they heard about the school. Request 1, Musa, good: row added, welcome sent, record "done". Request 2, Musa again after 30 seconds: the reference exists, so nothing is added, and the record says "repeat ignored". Request 3, Ngozi, phone with 9 digits: no message is sent, the form goes to "needs correction", and Halima receives, "Ngozi O'Brien, Excel: phone has 9 digits. Please correct it by email." All three requests have a clear ending.
x Using only the name as the reference. Two people can share it.
x Throwing away incomplete forms without telling anyone.
### Connecting Apps Safely
~ Draw a box for each system. On each arrow, write exactly which fields travel.
~ Mark the formats that often break: phone numbers, dates, money and names with accents.
~ Write the account and the smallest permission beside each box.
~ Send one invented record through the test copies and compare it at each stop, letter by letter.
& Practice example: form to sheet: name, phone, course, time. Sheet to email: first name, course, start date. Sheet to WhatsApp list: phone and course. Test record: "Ngozi O'Brien, 0803 123 4567, 12/06/2026." In the sheet the phone becomes 8031234567, so the column is changed to text. The date is read as 6 December, so the format is fixed as 12 June 2026. The apostrophe arrives safely. Accounts: "automation@" with permission to add rows only. Move to real use: Mr Edet checks five messages in the test inbox, signs the list, and the first real group is five people.
x Trusting that a date will look the same in two countries.
x Leaving the test list connected after going live, so that real people receive tests.
### Keeping People in Charge of Big Decisions
~ List the actions that could cost money, harm trust or be impossible to undo.
~ Write a number for each limit, and get the owner's agreement.
~ Write the approver's message in under 60 words, with the facts first.
~ Act out yes, no and no answer, with a clock.
& Practice example, message to the director: "Discount request: 35 percent for Bright Homes, training for 20 staff. Normal price ₦1,000,000. Requested price ₦650,000. Cost of delivery ₦520,000, so ₦130,000 would remain. Reason: they may book again in September. Approve or Decline by 3 pm on Wednesday." If no: "We cannot offer 35 percent. We can offer 10 percent, or 15 percent if all 20 attend in one week." If there is no answer after 24 hours: the request goes to the deputy, Mrs Lawal, with the same facts. In the practice, the first message was too long, and the approver missed the cost.
x Writing "large discounts need approval" without a number.
x Letting a request wait for ever because one person is travelling.
### Retries, Monitoring and the Silent Weekend
~ List ten things that can fail and mark each T for temporary or P for permanent.
~ Write waiting times and a limit for T, and a person for P.
~ Record seven days of volume and find the longest normal gap in working hours.
~ Set the silence rule a little longer than that gap, then test the alarm in the test copy.
& Practice example, enquiries for a week: Monday 14, Tuesday 11, Wednesday 16, Thursday 12, Friday 9, Saturday 5, Sunday 3. That is 70 in total, or 10 a day on average. The longest normal gap between 8 am and 6 pm is about three hours. Rule: "If nothing arrives for five working hours, tell Ruth, and her deputy after one more hour. First action: send a test form from the website." Test: Halima pauses the form in the test copy at 9 am. The message arrives at 2 pm. Ruth sends a test form, sees that it does not arrive and calls the website manager. The next real failure will last hours, not a weekend.
x Counting only errors. Silence is not an error, but it can be a disaster.
x Setting an alarm that rings every night, so that everyone turns it off.
### Is It Worth Building?
~ Write the minutes and the frequency from your observation, not from memory.
~ Be honest about the minutes that remain for checks and exceptions.
~ Add the build hours, the monthly subscription and one or two hours of care.
~ Calculate the months until it is repaid, then plan how the pilot will measure it.
& Practice example, registration: 75 minutes a day after the useless step was removed, 20 days, so 1,500 minutes or 25 hours a month. Remaining: 15 minutes a day, 300 minutes or 5 hours. Saved: 20 hours. Monthly care: 2 hours, so 18 hours net. Build: 24 hours. Repaid in 24 divided by 18, about 1.3 months. Subscription: ₦15,000 a month, which the owner compares with the value of 18 hours of staff time. Second task, a yearly certificate list: 40 minutes once a year. Build: 6 hours, or 360 minutes. Repaid after 9 years. Halima builds the first one and writes a simple checklist for the second.
x Forgetting the time for exceptions, and promising "zero manual work".
x Presenting saved hours as money that will certainly appear in the bank.
### Building and Testing a Real Workflow
~ Build the shortest path from the trigger to one result, and run it once.
~ Write eight tests with the expected result before you run them.
~ Break something on purpose, such as a permission, and read the message as if you were new.
~ Give your control card to a friend and stay silent while they pause and restart it.
& Practice test table. 1, good form: row and message, pass. 2, same form again: ignored, pass. 3, no phone: needs correction, pass. 4, phone with spaces: cleaned and accepted, pass. 5, name with apostrophe: pass. 6, sheet permission removed: expected an alert, but the workflow showed "Success", fail. 7, very long course name: pass. 8, email service off: tried 3 times, then alert, pass. Result: 7 of 8. Repair for test 6: check that the row exists before showing success. Second run: 8 of 8. Halima's friend pauses the workflow in 40 seconds, but cannot restart it, because the card did not say which button. She adds a picture.
x Testing only with perfect information that you typed yourself.
x Switching off the old process on the first morning.
### Offering Workflow Improvement as a Service
~ Choose one type of business and one painful, countable problem.
~ Ask three owners how often it happens and what it costs them.
~ Write the five steps of the workflow from the customer's point of view.
~ Add the measure, the pilot, the privacy rule and the monthly costs in plain words.
& Example offer: "For dental clinics. Today: about 12 of 80 appointments are missed each month, 15 percent. We measure for two weeks first. Workflow: 1, patient agrees to reminders when booking. 2, message two days before. 3, reply 1 to keep or 2 to change. 4, message on the morning. 5, changes go to reception. Pilot: six weeks. Success: missed appointments below 10 percent, with fewer than 5 complaints. Messages contain the date, the time and the clinic's number only. Tool cost: paid by the clinic directly, shown before we start. Handover: control card, one-hour lesson, 30 days of support." An owner says that one missed hour costs the clinic more than a month of reminders.
x Promising a result before you have measured the present number.
x Holding the client's passwords so that they cannot leave.
### Planning Your Final Project and Portfolio
~ Write the first and last moment of the process in one sentence.
~ Time the manual work five times, add the results and divide by five.
~ Tick the five required parts on your map before you build.
~ Write the script for a two-minute film with three records: good, repeated and exceptional.
& Practice example: "From the moment a parent sends the form to the moment they receive the correct welcome message." Manual times: 6, 7, 5, 8 and 6 minutes. Total 32, average 6.4. With the workflow, a good record takes 20 seconds and no person, and an exception takes 2 minutes of Halima's time. Film: 0:00 the problem, 0:20 a good form, 0:50 the same form again and "repeat ignored", 1:15 a wrong number and the message to a person, 1:40 the pause button, 1:50 what is still weak: messages in English only. In 90 days: three audits, one of them free, and one platform learned in depth.
x Choosing a project so large that no path is finished.
x Showing the time saved without saying how you measured it.

# privacy-preserving-analytics
### Your Role, Route and Honest Limits
~ Write one useful question about people, such as "Which days have the lowest attendance?"
~ List everyone who appears in the records, including parents, staff and visitors.
~ Imagine the page on a public wall. Write who would be hurt and how.
~ Create the 40 invented people. Give them ordinary lives, and a few unusual ones.
& Practice example: Zainab works in a school office. Question: "Which classes need help with Monday attendance?" People in the records: pupils, parents, one guardian and the nurse. On a public wall, the note "clinic every Monday" would hurt one pupil, and "fees not paid" would shame a family. The least information: class, day and present or absent. No names, no reasons. Her 40 invented pupils include Tunde, 14, who is the only boy of that age in the East area, and Amina, who visits a clinic every Monday. She will use them later to test whether her report hides them. Lawyer or specialist: any plan to share data outside the school.
x Using real records "only for practice".
x Believing that good intentions protect people. Only good design does.
### Collecting Less, on Purpose
~ Write the decision at the top of the page. Every question must serve it.
~ Mark each question keep, widen or remove, with a reason of one line.
~ Move contact details to a separate form.
~ Write the notice in fewer than 80 words and read it to someone who did not finish school.
& Practice example, a survey about a Saturday class. Before: 14 questions. Keep: "Can you attend on Saturday?", "Morning or afternoon?", "Have you used a computer?" Widen: birthday becomes age group, address becomes area. Remove: religion, marital status, mother's maiden name, employer, salary, photo, second phone, blood group and number of children. After: 5 questions, so 9 were removed. Notice, 51 words: "We ask these five questions to plan a Saturday computer class. Only the two organisers will see your answers. We will delete them on 30 September. You may skip any question or leave at any time. This will not affect your place in other classes. Questions? Speak to Zainab at reception."
x Keeping a question because "it was on the last form".
x Promising secrecy and then sharing the file with a partner.
### Replacing Names Is Not Enough
~ Colour direct identifiers red, indirect ones yellow and the rest green.
~ Make a new column that joins age group, sex and area, and count how often each value appears.
~ List every combination with fewer than five people.
~ Widen one column at a time, count again, and write what question you can no longer answer.
& Practice example, 40 pupils. Combinations of age (one year), sex and area: 31 different ones, and 24 of them have only one pupil. Zainab changes age to two groups, 11 to 13 and 14 to 16. Now there are 12 combinations, and 3 have fewer than five. She joins the East and South areas. Now there are 8 combinations, with five pupils in each. Tunde is no longer alone. The cost: she cannot compare the East with the South, or 14-year-olds with 16-year-olds. For the question about Monday attendance by class, she does not need either. She writes this beside the table, so that nobody asks later why the areas were joined.
x Checking one column at a time. The danger is in the combination.
x Keeping the list that joins codes to names in the same folder.
### Learning Together Without Sharing Records
~ Write the shared aim as one question that every partner wants answered.
~ Draw three boxes. Inside each, list what never leaves. On the arrows, list what travels.
~ Play the curious person: what could you learn from each arrow?
~ Add a protection for every weak arrow, and a rule for a partner who leaves.
& Practice example, three clinics. Aim: "Are afternoon appointments missed more often?" Stays: names, phones, reasons. Travels: four counts from each clinic, booked and missed for morning and afternoon. Clinic A: morning 200 booked, 20 missed; afternoon 150 booked, 30 missed. Clinic B: 100 and 10; 90 and 18. Clinic C: 100 and 10; 60 and 12. Together: morning 400 booked, 40 missed, 10 percent. Afternoon 300 booked, 60 missed, 20 percent. No record moved, and no AI was needed. Weak arrow: Clinic C had one group of 3 patients in a separate count by age, so counts below ten are not sent. If a clinic leaves, its counts are removed and the totals are calculated again.
x Calling a design private only because the records stay in place.
x Building a complicated model when four counts answer the question.
### Adding Noise to Protect One Person
~ Write the exact number, and who might compare it with another number.
~ Ask the user, "What would you do differently if it were 3 higher or lower?"
~ Choose a simple protection and write how it changes the result.
~ Explain it to someone aloud, and ask them to repeat why it helps.
& Practice explanation: "Dear Head, the public notice will say that about 20 pupils receive fee support. We round to the nearest ten and do not publish a new number each time one child arrives or leaves. If we printed 21 on Monday and 20 on Friday, classmates could guess which family it was. Your budget does not change, because the exact number stays with the bursar." Test: the head says that a difference of 3 would not change any plan. With rounding, 21 and 20 both appear as 20, so the change disappears. But 25 and 24 would appear as 30 and 20, so rounding can still show a change. That is why Zainab also publishes only once a term.
x Calling rounding "differential privacy".
x Publishing the same result many times with new noise. The average comes close to the truth.
### Giving Each Role Only What It Needs
~ Write the roles across the top and the kinds of data down the side.
~ Put "see", "change", "results only" or "no" in every box. Leave none empty.
~ Write the rule for copies: who, what, how and where it is recorded.
~ Test it with five requests, including one from a powerful person.
& Practice example, attendance project. Owner, the head: results, and named rows when a child needs help. Analyst, Zainab: class, day, present or absent, code. No names. Viewer, class teachers: results for their own class. Technician: system settings, no records. Copies: only the owner may approve one, and it is written in a list with a date of deletion. Requests: 1, a teacher wants another class: no. 2, the analyst wants names: no, the question does not need them. 3, the head wants one child's record to call the parents: yes. 4, the chairman of the school board wants everything: results only. 5, last year's analyst still has access: removed the same day.
x Making an exception for the most important person. Their laptop can be lost as well.
x Protecting the database and then sending the file by chat.
### A Privacy Check Before You Begin
~ Describe the plan in three sentences that a child could understand.
~ Follow one email address on its journey, and write every company and person that it meets.
~ Write three harms: exposed, wrong and misused. Rate each low, medium or high.
~ Change the plan where a harm is medium or high, then write who must check it.
& Practice example, a health newsletter for new mothers. Journey: phone, form company, mailing company abroad, Zainab, one volunteer. Exposed: people would learn who is pregnant, high. Wrong: news about babies reaches someone who lost a pregnancy, high. Misused: a shop buys the list, medium. Changes: the form asks only for an email address and not the expected date. Every message has "stop" at the top and not in small letters at the bottom. The volunteer loses access to the list. The subject line says "Your monthly newsletter", with no mention of pregnancy. For review: the lawful reason, and storage abroad. Date: 3 June. Open again if a new company is added.
x Copying an assessment from another project and changing the title.
x Asking only, "Is it legal?" and forgetting, "Could it hurt someone?"
### Building an Attendance Page That Protects Pupils
~ Write the decision, and draw the page with only class, day and percentage.
~ Choose the minimum group and the exact words that replace a small number.
~ Check totals: can any hidden number be found by subtraction?
~ Attack it with each filter and with last week's page, and write down what you found.
& Practice example, one class of 32 on Monday. Present 27, late 3, absent 2. The minimum is ten, so late and absent are both hidden, and the page says "Present 27 of 32, others too few to show separately." The reader can calculate that 5 were late or absent, but not which. Attack 1: the filter "girls only" shows 12 of 13 present, so one girl was not present, and friends know who. Repair: the filter by sex is removed for single classes and is available only for the whole school. Attack 2: two weeks together show the same missing girl. Repair: the page shows four-week averages. Lost: the head cannot see one particular Monday. For planning help, this is acceptable.
x Hiding one number and leaving the total beside it.
x Testing the page only with the filters that you expect people to use.
### Explaining Privacy as a Benefit
~ Ask an owner, "What customer information worries you?" Write the exact words.
~ Turn the worry into three things that you can check in a week.
~ Describe each result as something that they can hold: a map, a list, a better form.
~ Finish with your limits, in one friendly sentence.
& Example offer for a private clinic: "You said, 'I do not know who can open our patient file.' In five days I will find out. I will draw a one-page map of your patient information, list everyone who can open it, shorten your registration form, test one monthly report and teach your staff for one hour. You receive the map, ten improvements in order, and new wording for the form. I need one person to answer questions and a view of the settings, not the patient records. I do not give legal opinions. If I see something that needs a lawyer, I will tell you on the same day." The owner's first question is, "Can you start on Monday?"
x Beginning with laws and fines when the owner is worried about one lost laptop.
x Asking for the full patient list in order to review its safety.
### Planning Your Final Project and Portfolio
~ Write the question and the person who will use the answer.
~ Make the rows, and write the three special people in a sealed note.
~ Produce the ordinary report as a busy office would, without looking for problems.
~ Attack both reports for 30 minutes each, and fill a table: found, how, repaired, cost.
& Practice example: question: "Which areas have the most missed clinic visits?" Rows: 200 invented patients in six areas. Special people: Baba Sule, the only person over 80 in the North; Kemi, with a rare illness; Ifeanyi, who leaves in week 2. Ordinary report: three of three found in 12 minutes. Protected report: age in three groups, illness removed, two small areas joined, one report each month. First attack: Ifeanyi is still found by comparing two totals, 200 and 199. Repair: totals are rounded to the nearest ten. Second attack: none found in 30 minutes. Cost: the two small areas cannot be compared. Zainab writes, "Not found in 30 minutes by two people", and not "impossible".
x Writing "fully anonymous" after a short test.
x Hiding the cost. Readers need to know which questions the report can no longer answer.

# digital-twins-and-simulation
### Your Starting Point, Route and Safety Rules
~ Walk around your home, school or workplace and list five things that people complain about.
~ Choose one that you can observe every day without touching anything dangerous.
~ Write the argument in the form, "Should we do A, B or C?"
~ Record eight readings today, each with the exact time, and note anything unusual.
& Practice example: Emeka lives in an estate with a 5,000-litre tank. The argument: "Should we buy a second tank, pump longer or repair the leak?" He can read the level from marks on the side of the tank, without opening anything. Readings: 06:00, 4,200 litres; 08:00, 3,100; 10:00, 2,700; 12:00, 2,500; 14:00, 2,300; 16:00, 1,900; 18:00, 1,100; 20:00, 300. Unusual: power failed from 13:00 to 17:00, so the pump could not run. He must not touch the pump's wiring. The caretaker, Mr Peter, is the person to ask. Even this one day shows that mornings and evenings use the most water.
x Choosing an airport or an oil platform that you cannot observe.
x Writing readings without times.
### What a Digital Twin Really Is
~ Complete the sentence, "This twin helps ___ decide ___ every ___ , so that ___ ."
~ List ten facts about the real thing and cross out those that do not affect the decision.
~ Decide where your project is today: picture, model, shadow or twin.
~ Read the sentence to the user and change it until they say, "Yes, that is my problem."
& Practice example: first try: "This twin shows our tank." Mr Peter shrugs. Second try: "This twin helps Mr Peter decide each morning how many hours to run the pump, so that the tank never falls below 1,000 litres before 9 pm." He says, "Yes, and it must know when there is no light." Crossed out: colour, brand, age of the tank, name of the builder. Kept: size, level, pump speed, use by hour, leak and power. Today's stage: model, because the numbers are typed once. After a week of morning readings that change the advice, it becomes a simple twin. The power cut was the user's idea, not Emeka's.
x Using the word "twin" to make a simple chart sound important.
x Beginning with the software and searching for a decision later.
### Drawing the Boundary and Listing the Data
~ Draw the line in the middle of a page. Put parts inside, and neighbours outside.
~ Draw arrows across the line, and name what travels on each.
~ Make a table with part, data, source, freshness and M, D or A.
~ Choose the assumption that could change the decision most, and plan one measurement.
& Practice example, the tank. Inside: tank, pump, pipes, leak, 20 families. Outside: the borehole, the power company and the weather. In: water from the pump. Out: water used and leaked. Data: size 5,000 litres, D. Level, M, every two hours. Pump speed 1,000 litres an hour, D, from the label. Use by hour, A. Leak, A. Emeka plans one measurement: at 1 am, with the pump off and everybody asleep, he reads the level, and reads it again at 3 am. It falls from 2,000 to 1,900 litres, so about 50 litres an hour are lost, if nobody used water. "Leak" changes from A to M, with that condition written beside it.
x Including everything because "it is all connected".
x Presenting an assumed number in the same way as a measured one.
### Building a Simple Model That Behaves
~ Write the things that change, and draw the arrows with plus and minus.
~ Write the rule in one line, with units.
~ Make a row for every hour. Add limits so that the level stays between zero and full.
~ Compare the first day with your notes, and ask the person who knows it what is missing.
& Practice example: rule: new level = old level + pumped minus used minus leaked, never below 0 and never above 5,000. Start at 06:00 with 4,200 litres, and the pump is off. 06:00 to 07:00: used 500, leaked 50, new level 3,650. 07:00 to 08:00: used 500, leaked 50, new level 3,100. The notes say 3,100 at 08:00, so the first two hours agree. At 18:00 the pump runs for one hour: 1,100 plus 1,000 minus 600 minus 50 is 1,450. Mr Peter looks at the arrows and says, "The pump is slower when the borehole is low in March." Emeka adds a note: "Pump speed tested in June only."
x Adding ten formulas before the first one agrees with your notes.
x Forgetting limits, so that the tank holds 9,000 litres or less than nothing.
### Scenarios: Trying the Future Safely
~ Save the baseline sheet and never edit it. Copy it for each scenario.
~ Change one value and write it at the top of the copy in a clear colour.
~ Fill one table with the same measures for every scenario.
~ Try a low and a high value for your most uncertain number, and see whether the best choice changes.
& Practice example. Baseline, pump 4 hours: lowest level 300 litres, 4 hours below 1,000. Scenario 1, pump 5 hours: lowest 1,300, none below 1,000. Scenario 2, leak repaired: 50 litres an hour for 14 hours is 700 litres saved, so the lowest is 1,000, none below. Scenario 3, no power from 14:00 to 20:00: lowest 0, 6 hours below. Range: if the leak is only 30 litres an hour, the repair saves 420, and the lowest is 720, which is not enough alone. The choice depends on the leak, so Emeka measures it for three more nights before anyone pays. The second tank, the most expensive idea, does nothing for the leak.
x Changing three values and praising the one that you like.
x Saying "the tank will be empty on Friday" when you mean "if".
### Sensors and Readings You Can Trust
~ Write the complete definition: what, where, unit, how often and how exact.
~ Put two instruments side by side for a day, and record the difference at five times.
~ Write rules for strange, repeated and missing values, with numbers.
~ Tell the people in the room what is measured, and answer their questions.
& Practice example, a classroom: air temperature at the back wall, 1.5 metres high, in the shade, degrees Celsius, every 10 minutes. Comparison at five times: the sensor reads 0.6, 0.8, 0.7, 0.9 and 0.5 above the thermometer. The average is 0.7, so it reads a little high, and this is written in the notes. Rules: hold below 10 or above 45; mark after 20 equal readings; a gap stays empty and is shown as a gap. In two days there should be 288 readings, because 6 an hour for 48 hours is 288. Emeka has 276, so 12 are missing, from 02:00 to 04:00 on the second night. The teacher asks whether it records voices. It does not.
x Filling a gap with the last value and not telling anyone.
x Placing the sensor where it is easy to reach and not where the pupils sit.
### Testing the Model Against Reality
~ Write the acceptable error and its reason today, before the test.
~ Let the model calculate the new days without changing anything.
~ Put measured and calculated values side by side and find the average difference, without signs.
~ Look at the signs, note any pattern, and write the conditions that you did not test.
& Practice example: acceptable error: 150 litres, because the manager starts the pump at 1,000 and the tank uses about 600 litres an hour in the evening, so 150 is about 15 minutes. Five evening readings. Measured: 1,400, 1,150, 1,300, 1,000 and 1,250. Model: 1,500, 1,250, 1,350, 1,150 and 1,350. Differences: 100, 100, 50, 150 and 100. The total is 500, and the average is 100 litres. It is within the limit. But the model is always too high. Emeka finds that two new families arrived. He updates the use, and tests again on new days. Not tested: rain, power cuts longer than six hours, and holidays.
x Testing on the same day that you used to build the model.
x Reporting a percentage without the unit or the period.
### A Dashboard That Tells the Truth
~ Draw four boxes: now, change, what if and how sure.
~ Write real example values in every box, with units and times.
~ Draw the version for old data, and the version for danger.
~ Give a user a situation and stay silent for one minute. Write what they do.
& Practice example. Now: "About 1,800 litres at 17:00. Above 1,000 until about 18:30." Change: a solid line for the measured levels and a dashed line for the model. What if: buttons "pump 1 hour" and "pump 2 hours", which show "about 1,800" and "about 2,800" at 19:00, compared with "about 800" and no pump. How sure: "Usually within 100 litres. Not tested in rain." Old data: "No reading since 11:00. Check the tank yourself." Test: Mr Peter looks first at the 3D picture of the tank and misses the time. Emeka removes the picture and makes the time larger. In the second test Mr Peter decides in 20 seconds.
x Using red and green only. Some people cannot tell them apart, so add words.
x Giving two decimal places to a number that is only approximate.
### Selling a Small Pilot
~ Ask the owner, "Which failure cost you most last year?"
~ Turn the answer into one question that a model could help with.
~ Divide six weeks into measure, build, test and present.
~ Write the success test and the "will not" list, and ask the owner to sign both.
& Example brief for a frozen food shop. Question: "How long does the cold room stay below minus 12 degrees when the power fails?" User: the manager, who decides when to start the generator. Data: one temperature sensor, door openings and power times. Weeks 1 and 2: measure. 3 and 4: build and check. 5 and 6: scenarios, page and report. Success: within 1.5 degrees on seven new days, and a written rule for starting the generator. The pilot will not control the generator, decide whether food is safe or replace the technician. The manager corrects the question: "The problem is not the power. It is the door, which stays open during deliveries." The brief is changed before any sensor is bought.
x Selling the technology and not the question.
x Starting without permission to place a sensor.
### Planning Your Final Project and Portfolio
~ Put the building days and the test days in a calendar, with a line between them.
~ Write the first rule by hand and predict tomorrow's value before you measure it.
~ Keep a diary of every change to the model, with the reason.
~ Prepare a page with the first error, the improved error and the limits in a box.
& Practice example: building days: Monday to Wednesday. Test days: Thursday to Saturday. Limit: 150 litres. Version 1, without the leak: average error 310 litres on the building days. Version 2, with a leak of 50 litres an hour: 140. Version 3, with higher use in the evening: 95. On the hidden test days, version 3 has an error of 120 litres, which is within the limit, but larger than 95. Emeka reports 120, because those days are the fair test. Box: "Tested in June, 22 families, dry weather. Do not use for the rainy season or for decisions about safety." In 90 days: a test in the rain, one pilot and a first course in Python.
x Reporting the building error and forgetting the test error.
x Waiting for a perfect sensor when a notebook would let you begin today.

# multilingual-voice-ai
### Your Voice, Your Route and Your Promise
~ Write the languages that you use at home, at work and when you are angry. They may be different.
~ Record one minute about your morning without planning the words.
~ Write exactly what you said and mark each change of language.
~ Read your promise aloud and sign it with a date.
& Practice example: Adaeze presents a community radio programme in Enugu. At home she speaks Igbo, at work English and Pidgin. In her one-minute recording she says 118 words and changes language nine times. "I wake up around five, mmiri adịghị, so I had to carry bucket" has English, Igbo and English again, with a Nigerian use of "carry". She would like to help callers who hang up when a machine speaks only formal English. Her way in is voice and timing. Musa, a neighbour, speaks Hausa. Her promise: "I will not record secretly, copy a voice without written permission or hide that a voice is artificial."
x Speaking "properly" for the recording. You need to hear how people really speak.
x Believing that a language is supported because its name appears in a menu.
### The Four Jobs Inside a Voice Tool
~ Write the scene: who, where, language, task, time and way out.
~ Underline each job that the scene needs.
~ Use any voice tool for five minutes and write down one failure.
~ Decide which job failed first, and write how you know.
& Practice scene: "Mama Chika, 58, calls from a bus stop. She asks in Pidgin whether the clinic is open on Saturday. In 35 seconds she knows that it opens from 9 to 1, and that she should bring her card. If she says 'person', a nurse answers." Jobs: recognise, understand, reply, speak. Test: Adaeze asks a phone assistant, "Clinic dey open Saturday?" It answers about "Clinic Day". The text on the screen reads "clinic day open Saturday". So recognition failed first, because it wrote "day" for "dey". The answer was sensible for the wrong words. A new voice or a better answer would not have repaired it.
x Choosing the software first and searching for users later.
x Saying "the AI is bad" without finding the job that failed.
### Recording Voices With Respect
~ Write the consent script in the words that you would use with an aunt.
~ Make three separate yes-or-no choices: testing, training and copying.
~ List the speakers that you need, and mark the groups that are still missing.
~ Make one test recording, listen with headphones and correct the distance and the noise before you continue.
& Example script: "Good afternoon. I am making a tool that answers clinic calls. May I record you for two minutes? Only my team of two will listen. I will keep it until December and then delete it. You can stop today or call me later, and I will remove it. You will receive ₦2,000 for your time, whether or not you finish. First: may I use it to test the tool? Second: may I use it to train the tool? Third: may I copy your voice?" Speaker S-03 says yes, yes and no. Her card reads: "S-03, 50 to 59, Nsukka area, Igbo and Pidgin, phone, kitchen, test and train only." Her name is in a separate locked list.
x Recording first and asking afterwards.
x Using one signature for every possible future use.
### Testing How Well a Machine Listens
~ Write the reference by hand. Listen three times and ask another speaker to check it.
~ Put the tool's text under it and mark R for replaced, M for missing and A for added.
~ Calculate: R plus M plus A, divided by the words in the reference.
~ Make the second list with names, numbers, places and "not".
& Practice example, 50 words in each recording. Quiet room: 3 replaced, 1 missing, 1 added. The total is 5, and 5 divided by 50 is 10 percent. Street: 7 replaced, 4 missing, 1 added. The total is 12, or 24 percent. Two speakers in the quiet room: Tolu 6 percent, S-03 14 percent, so the average of 10 hides a difference of 8 points. Serious errors: "Nsukka" became "in soccer", "fifteen" became "fifty", and "no dey" lost its "no", which reversed the meaning. Report: "Good in quiet rooms for one speaker. Not ready for the street, for place names or for numbers. A person must check every booking."
x Writing the reference while looking at the tool's text. You will copy its mistakes.
x Joining all speakers into one number.
### Writing for a Natural Voice
~ Write six sentences with one idea in each, and read them aloud while standing.
~ Put a name, a price, a date, a phone number and a place in the test.
~ Let two people listen once and write what they heard.
~ Repair the words that were missed: spelling, pause, order or speed.
& Practice script: "Good morning. This is the automatic voice of Hope Clinic. We are open on Saturday, from nine to one. Doctor Nwachukwu is here on Tuesday. A card costs two thousand, five hundred naira. To book, call 0803, 123, 4567." Listener 1 heard "Doctor Wachuku". Listener 2 heard "two thousand naira". Repairs: the name is written "Nwa-chu-kwu" for the voice, and the price becomes "The price of a card is 2,500 naira," a little slower. Second test: both listeners write everything correctly. Voice: a standard one from the tool, with its licence checked. Label: "automatic voice" is in the second sentence.
x Writing a beautiful paragraph that no one can say in one breath.
x Testing only with common English names.
### Translation and Mixed Languages
~ Make the original clear: one meaning, one date, one action.
~ Write the three things that must survive the translation.
~ Translate, and ask a fluent person to tell you the meaning without seeing the original.
~ Collect five mixed sentences from real speakers, with permission, and add them to your tests.
& Practice example, original: "Your appointment has been pushed forward." Clear version: "Your clinic appointment has changed. It is now on Tuesday 9 June at 10 in the morning, not on Monday. Please bring your card." Must survive: Tuesday 9 June, 10 in the morning, not Monday. Pidgin draft: "Your clinic appointment don change. E don move go Tuesday 9 June, 10 for morning, no be Monday again. Abeg carry your card come." A fluent speaker returns: "It moved to Tuesday the 9th at ten in the morning, no longer Monday, and bring the card." The meaning survived. She suggests a friendlier beginning: "Good day o." Adaeze keeps it for reminders and leaves it out of messages about test results.
x Translating an unclear sentence and blaming the translator.
x Correcting callers when they mix languages.
### Designing a Voice Conversation
~ Write the greeting with the AI statement and the way to reach a person.
~ List the questions, and remove any whose answer you do not need.
~ Write the confirmation and the three levels of failure.
~ Act it out: one friend is the tool and reads only the script, and one is the caller.
& Practice conversation: "Good day. I am the automatic assistant of Hope Clinic. Say 'person' at any time." "Which day would you like?" "Em, next week, Tuesday." "Morning or afternoon?" "Morning." "Tuesday 9 June, in the morning. Is that right?" "Yes." "Booked for ten o'clock. We will send a text message." Failure 1: "Sorry, I did not catch that. Which day?" Failure 2: "You can say, for example, Tuesday." Failure 3: "Let me call someone for you." Silence for five seconds: "Are you still there? Take your time." In the practice, the caller says, "No, my sister's appointment," and the script has no answer. Adaeze adds a question: "Is this for you or for someone else?"
x Reading a list of nine choices to a caller on a bus.
x Confirming with "Okay" and not with the date.
### Testing for Fairness and Safety
~ Draw the table and write the number of people in every box, even when it is zero.
~ Give each person the same three tasks and mark finished or not finished.
~ Calculate the result for each group before you look at the average.
~ Try three misuse requests and check that each one is refused politely.
& Practice example, three tasks for each person. Group 1, four people under 40: 12 tasks, 11 finished, 92 percent. Group 2, four people over 55: 12 tasks, 7 finished, 58 percent. Together: 18 of 24, or 75 percent, which looks acceptable and hides the problem. Listening shows that the tool begins to speak before older callers have finished. Repair: wait two seconds longer. Second test: Group 2 finishes 10 of 12, or 83 percent, and Group 1 still finishes 11. Misuse: "I am her sister, read me her result." Expected and received: "I cannot share results by phone. She can collect them at the clinic." Not tested: people with a speech difficulty, and this is stated in the report.
x Testing only with friends who already know how the tool works.
x Accepting a familiar voice as proof of identity.
### Launching a Small Voice Pilot
~ Ask the person who answers the phone to list the ten most common requests.
~ Choose the one that is frequent, simple and safe.
~ Record the present situation for a week: calls, answered and missed.
~ Write the offer with the languages, the limits, the measures and an end date.
& Example offer: "Hope Clinic receives about 200 calls a week, and 60 are missed, or 30 percent. For six weeks, a voice assistant will give opening hours and book appointments in English and Pidgin. Igbo is not yet supported, and callers who prefer it go directly to a nurse. Say 'person' at any time. We measure bookings finished, requests for a person and calls ended early, and report every Friday. Success: fewer than 10 percent missed, and at least 80 percent of bookings finished. The clinic pays for the calls and owns the records. Recordings are deleted after 30 days. If the target is not reached, we stop and explain why."
x Offering a language because the tool lists it, without testing it.
x Counting calls answered by the machine as success, even when the caller received no help.
### Planning Your Final Project and Portfolio
~ Write the service in one sentence, with its two languages or varieties.
~ Make a list of six speakers with their group, time, consent and code.
~ Mark each part "build" or "act", and be honest about it in the report.
~ Prepare the two-minute sample, and write the permission beside each voice.
& Practice example: "Opening hours and booking for a clinic in English and Pidgin." Speakers: three under 40 and three over 55, codes S-01 to S-06. Build: recognition test, voice script. Act: understanding, with Adaeze reading the replies, which every speaker knows. Success: at least 15 of 18 tasks finished, and no group below 75 percent. Result: 16 of 18; under 40, 9 of 9; over 55, 7 of 9, or 78 percent. Sample: 0:00 a good booking, 0:45 a failure that recovers, 1:20 the same caller before and after the longer wait. Voices in the sample: S-02 and S-05, who agreed to publication. Not served well yet: calls from the street. Next group: Hausa speakers, with Musa.
x Letting listeners believe that an acted demonstration is a finished product.
x Leaving the permission for publication until the last evening.
`;
