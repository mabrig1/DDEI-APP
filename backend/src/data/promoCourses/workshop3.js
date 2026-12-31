// "How to do it", a worked example and common mistakes. Format: see ./workshops.js
module.exports = `
# virtual-assistance
### What Virtual Assistants Do
~ Write every office task you have done, paid or unpaid, including church, school and family business.
~ Mark each strong, learning or not yet, and add one piece of evidence for every "strong".
~ Choose two strong tasks that one kind of client needs every week.
~ Write your power and internet plan: main, backup, and what you do if both fail.
& Practice example: Blessing lists 18 tasks. She managed bookings for her aunt's hall for two years (strong), handled a church budget in Excel (strong) and has watched one bookkeeping video (not yet). Event businesses need bookings and follow-up every week, so she offers exactly that. Her plan: "Main: fibre and mains power. Backup: a 4G router and a power bank that runs the laptop for 5 hours. If both fail: I go to a shared office 15 minutes away and tell you within 10 minutes." Most applicants hide this subject. She puts it in her profile, and clients see it as a sign of reliability.
x Offering "all admin tasks" to everyone. A specific offer is easier to say yes to.
x Marking a skill as strong because you watched someone else do it.
### Communication That Builds Trust
~ Agree on one time for your daily message, in the client's time zone.
~ Use the same four headings every day: done, next, blocked, needed from you.
~ Before a new task, repeat the instruction in your own words with the deadline.
~ If you will be late, say so before the deadline, with a new time.
& Example daily update: "Done: 14 enquiries answered, Tuesday's viewing confirmed. Next: invoices for March. Blocked: I cannot open the supplier folder. Needed from you: access to that folder by noon, and yes or no on the ₦40,000 chair quotation." Example apology: "The invoice list was due at 3 pm, and it is not finished. I underestimated the checking. 31 of 40 are done, and the rest will be with you by 5:30 pm today. From now on I will tell you at midday if a job looks larger than planned." Both can be read in twenty seconds and need no follow-up question.
x Writing "I'm on it" and then going silent for two days.
x Hiding a mistake until the client finds it.
### Managing Someone's Inbox
~ Ask for delegated access in the email settings instead of the password.
~ Agree on three lists: I may answer, I may draft, I must not touch.
~ Create a few folders: today, waiting, this week, reading, receipts. Add filters for newsletters and receipts.
~ Send one summary a day with only what needs the owner.
& Practice example: a consultant has 2,300 unread emails. Filters move newsletters and receipts, about 1,500 of them. The rest are sorted over three days. Daily summary: "Needs you: 1. Ministry contract, sign by Thursday. 2. Mr Bala wants to move Friday's call. I answered 9, drafted 3 for your approval." Then an email arrives: "Our bank details have changed, please pay the new account today." It looks like a known supplier. The assistant does not reply. She calls the number already saved in the contact list. The supplier has changed nothing. That one phone call saved ₦1.2 million.
x Creating twenty-five folders that nobody will remember.
x Confirming new bank details by replying to the email that sent them.
### Calendars and Appointments
~ Ask the client for fixed rules: working hours, lunch, travel time, no-meeting periods, who gets priority.
~ Write the time zone in every invitation, and send it as a calendar invitation so that phones convert it.
~ Add purpose, agenda, link and preparation to each one.
~ Leave a gap between meetings, and send tomorrow's plan every evening.
& Practice example: a London client asks for 3 pm on 20 July. London is then on summer time, the same as Nigeria (UTC+1), so it is 3 pm in Lagos. In January, London is on UTC, so 3 pm there is 4 pm in Lagos. A New York meeting at 10 am in July is 3 pm in Lagos. Invitation: "Budget review, 3 to 3:30 pm Lagos time (UTC+1). Purpose: approve the July budget. Agenda: 1. Overspend on transport. 2. New laptop. Link: [link]. Please read page 2 of the attached." Preparation note: "Mr Shaw is worried about transport. Last month's total is on page 2."
x Writing "3 pm" with no time zone.
x Placing five meetings one after another because the calendar looked free.
### Professional Documents and Filing
~ Read the messy note once without editing, and mark decisions, tasks and dates.
~ Write the minutes under headings, then put every action in a table with an owner and a deadline.
~ Agree one naming rule: date, type, client, version.
~ Share folders with named people only, and note when the access must end.
& Example: the note says, "Tunde says painter too costly, check another, maybe before end of month, also gen fuel issue." The action table: "1. Get two more painting quotations. Owner: Tunde. By: 24 May. 2. Record generator fuel daily. Owner: Grace. From: 17 May." "Maybe before end of month" was unclear, so the assistant asked and got a real date. File name: "2027-05-16_Minutes_ZencoLtd_v1.docx". Starting with year, month and day keeps files in the right order automatically. Six months later anyone can find the painting decision in ten seconds.
x Recording everything that was said instead of what was decided.
x Sharing "anyone with the link" for a document that contains salaries.
### Spreadsheets for Office Work
~ Set the columns first: date, category, description, amount, paid by, receipt.
~ Add drop-down categories, so that "Transport" and "transprt" do not become two groups.
~ Use SUMIF for category totals and a pivot table to check them another way.
~ Pick three rows and add them by hand before you send anything.
& Practice example: amounts are in column D and categories in column B. The formula =SUMIF(B2:B31,"Transport",D2:D31) gives ₦48,500, but the pivot table shows ₦51,000. The difference is ₦2,500. One row says "Transport " with a space at the end, typed before the drop-down was added. After it is corrected, both show ₦51,000. The two sentences: "Transport is the largest cost, ₦51,000 of ₦164,000, about 31 percent. Eleven of the 14 trips were to one supplier, so a weekly delivery may be cheaper." The second sentence is what the client pays for.
x Typing totals as numbers, so that they stop being correct when a row changes.
x Mixing "₦5,000", "5000" and "5k" in the same column.
### Customer Support
~ Write what you may offer without asking: replacement, small discount, refund up to an agreed amount.
~ Read the whole message, name the problem back, then give one clear next step and a time.
~ Check afterwards that the promise was kept.
~ Record each case by type and report the commonest one every week.
& Example reply to an insult: message: "You people are thieves!! 2 weeks no delivery." Reply: "Two weeks is far too long, and I understand why you are angry. Your order 2207 was returned to Lagos because the address had no phone number. I can send it again today to arrive on Friday, or refund your ₦18,000 today. Which do you prefer?" The reply does not mention the insult, gives the fact and offers a choice. The weekly log shows 7 of 19 cases were missing phone numbers. The form now requires one, and next week the figure is 1. Fixing the cause is worth more than seven good apologies.
x Copying the policy to an upset customer as the first sentence.
x Promising a refund you have no permission to give.
### Working With AI Assistants
~ Ask the client which tools are allowed and what information must never be entered.
~ Build prompts with invented data first, and save the ones that work with a name and a date.
~ Check names, numbers, dates and tone in every result yourself.
~ Decide how you will charge: for the result, or for honest hours.
& Example prompt: "Turn these notes into a polite email under 120 words. Keep all dates and amounts exactly as written. If something is missing, write [ASK] instead of guessing. Notes: ---" With invented notes, "meet Tue, bring 2 copies, fee 15k", the result says "Tuesday at 10 am". No time was given, so the AI made it up. The prompt gains one line: "Do not add times, places or names that are not in the notes." The new result says "Tuesday [ASK time]". The prompt is saved as "Notes to email, v2, 16 May", with a list of what to check.
x Pasting a client's customer list into a public tool.
x Sending an AI reply that you have not read to the end.
### Confidentiality and Security
~ Check your own devices first: screen lock, updates, separate work account, and who else uses the computer.
~ Move every password into a manager and turn on two-step verification, starting with email.
~ Write a one-page policy: what you hold, where, who can see it and when you delete it.
~ When work ends, return files, delete copies, remove your access and send a message confirming it.
& Practice example: Blessing's check finds three weaknesses. Her younger brother uses the same laptop login, so she creates a separate account for him. Her passwords are in a notes app, so she moves them to a manager. Client files are in "Downloads", so she makes one encrypted work folder. Closing message to a client: "Today I returned the 214 files to your Drive, deleted my copies, and left your email, calendar and bank view. Please check that my name is gone from the access list. I will not discuss your business." This message costs five minutes and often brings a recommendation.
x Naming a client in a post to impress others.
x Keeping old client files "in case they need them".
### Finding and Keeping Clients
~ Write two offers as results: "Your enquiries answered within one hour, Monday to Friday."
~ Calculate the rate: (income needed + costs) ÷ hours you can really charge for.
~ Make three samples from invented data: an inbox plan, minutes and a report.
~ Contact five possible clients with one useful observation each.
& Practice example: Blessing needs ₦200,000 a month and has ₦40,000 of costs. She can work 120 hours, but only about 80 are paid, because finding clients and administration take the rest. Rate: 240,000 ÷ 80 = ₦3,000 an hour. A client offering ₦80,000 for 40 hours is paying ₦2,000, so she reduces the scope instead of the rate: 26 hours for ₦80,000. Another "client" asks her to receive money and send it on, keeping 10 percent. She refuses at once. That is a common way criminals use assistants to move stolen money, and the assistant is the one who gets arrested.
x Dividing by all the hours in the month and forgetting unpaid work.
x Paying a "registration fee" to receive a job.

# online-teaching-and-course-creation
### How Online Education Works
~ Join one free course as a learner, with a notebook and a timer.
~ Note the minute you first wanted to stop, and why.
~ Note what brought you back: a task, a person, a deadline or curiosity.
~ Turn your three best and three worst notes into six rules for your own course.
& Practice example: Mr Danladi takes a free course. At minute 6 he is bored by the teacher's life story. At minute 11 he pauses to try something and enjoys it. At minute 24 the file needs 300 MB and he stops. His rules: start with the result, include something to do every six minutes, keep each lesson under 40 MB, show the time each lesson needs, write to anyone who misses a week, and answer questions within a day. Two of the six rules concern teaching. Four concern data, time and people, which is where most online learners in Nigeria are lost.
x Thinking that better cameras will make people finish.
x Making recordings of a two-hour classroom lecture.
### Finding What Learners Need
~ Find five people who have the problem now, not friends who want to encourage you.
~ Ask what they have tried, what it cost and why it did not work.
~ Write the result in one sentence: who, will be able to do what, how well, by when.
~ Offer one live class with a small fee, and see who pays and attends.
& Practice example: Mr Danladi planned "Introduction to Accounting". Five shop owners tell him they do not want accounting. They want to know whether they made money this month. Three have bought notebooks and stopped after a week, because it took too long at night. The new result: "After four weeks, a shop owner can record a day's sales in ten minutes and state last week's profit correctly to within ₦1,000." He offers a two-hour live class at ₦2,000. Fourteen register, eleven pay and nine attend. That is better evidence than fifty people saying, "Nice idea, sir."
x Asking "Would you like a course on accounting?"
x Recording ten lessons before one person has paid.
### Curriculum: Working Backwards
~ Write the final task the learner must perform, and how you will know that it is good.
~ Ask, "What must they be able to do just before that?" and repeat until you reach what they already know.
~ Give each step one lesson with an objective you can see: record, calculate, compare.
~ Add minutes for watching, practising and being stuck, then total them honestly.
& Example map: final task: state last week's profit from a real shop. Lesson 5: calculate profit and explain it. Lesson 4: value the stock that is left. Lesson 3: separate owner's spending from business costs. Lesson 2: record expenses the same day. Lesson 1: record every sale in one line. Lesson 1 in detail: objective, record ten sales correctly; task, use today's real sales; evidence, a photo of the page; materials, one sheet; time, 8 minutes of video, 15 of practice. The total for five lessons is about 2 hours 30 minutes over a week, not the "20-hour programme" he first planned to advertise.
x Starting from the textbook's first chapter.
x Writing "understand accounting" as an objective. You cannot see it.
### Instructional Design for Every Lesson
~ Write one problem the learner will recognise at once.
~ Explain the single idea in no more than two minutes, then show it on a real case.
~ Give a task the learner does alone, and pause the video for it.
~ Check with two questions, and add two from an earlier lesson.
& Example eight-minute plan, "Owner's spending": 0:00 problem: "You sold ₦60,000, and the drawer has ₦31,000. Were you robbed?" 0:45 explain: school fees taken from the drawer are not a business cost. 2:30 show: sort eight real payments into two columns. 4:30 try: "Pause and sort these six." 6:00 answers, including the difficult one: a phone used for both. 7:00 check: "Is transport to the market business or owner?" and a question from lesson 1. Captions and a one-page summary are added. A learner with little data can read the summary and still do the task.
x Putting three ideas in one lesson because "they are related".
x Ending with "Any questions?" instead of checking.
### Lesson Creation With AI
~ Write the objective and your own best example before you open the tool.
~ Ask for ten questions of different difficulty, with answers and reasons.
~ Solve each without looking, then mark it correct, unclear or wrong.
~ Replace general names and places with real situations from your learners' lives.
& Practice example: ten questions on profit. Six are correct. Two are unclear: one does not say whether the stock was paid for. One is wrong: it subtracts the owner's rent for his house as a business cost. One is correct but uses dollars and a coffee shop. Mr Danladi repairs the unclear ones, removes the wrong one and changes the coffee shop to a provisions store in Jos with naira prices. Score: 6 of 10 usable immediately. He records this, so he knows that checking takes about 25 minutes for each set and plans time for it. A wrong answer key would have cost him his learners' trust.
x Giving learners questions you have not answered yourself.
x Uploading another teacher's course and asking for "a new version".
### Recording Educational Video
~ Write the first two sentences and the last two exactly. Use short notes for the middle.
~ Record sound first in a test: thirty seconds, then listen with headphones.
~ Record one idea per clip, so that a mistake costs one minute and not eight.
~ Add captions, make a small version and watch three learners use it.
& Practice example: the first lesson is 11 minutes. Three learners watch it on their phones. All three miss the word "stock", because a motorcycle passes. Two skip the greeting. One cannot read the numbers on the board. Changes: re-record one clip, cut 90 seconds of greeting, and write the numbers as large text on the screen. The new version is 7 minutes 40 seconds, 95 MB in high quality and 22 MB in the small version. These changes took one evening. If he had recorded all five lessons first, the same three faults would have been in every one.
x Recording the whole course before anyone has watched lesson one.
x Reading the slides aloud word for word.
### Learning Platforms
~ Write what you need: phone use, naira payment, certificates, export of learner data, support.
~ Compare three options, including a simple one such as a private group with a drive folder.
~ Calculate the cost per learner at 20, 100 and 500 learners.
~ Register as a student, pay, study and ask for help before you decide.
& Practice example, with invented prices. Option A costs ₦30,000 a month. Option B takes 10 percent of each ₦10,000 sale. Option C is a private group and folder, free, but needs 6 hours of work a month. With 20 learners a month: A costs ₦1,500 each, B ₦1,000 each, C only his time. With 100: A ₦300, B ₦1,000. So C suits the first group, B the next, and A after about 30 learners a month, where 30,000 ÷ 30 equals ₦1,000. He begins with C, keeps a copy of every lesson on his own drive and writes the date when he will decide again.
x Paying for a year of a large platform before the first ten learners.
x Keeping the only copy of your videos on someone else's website.
### Assessment and Feedback
~ Look at the final task and write the three or four things that make it good.
~ Describe each at three levels: ready, nearly, not yet, in words a learner understands.
~ Give the rubric before the work begins.
~ In feedback, name one strength, one change and exactly how to make it.
& Example rubric line: "Separates owner and business spending. Ready: all payments in the right column, with a reason for shared items. Nearly: one or two in the wrong column. Not yet: no separation." Feedback on Aisha's work: "Your sales page is complete, and I could check every figure. The ₦8,000 for school shoes is in business costs. Move it to owner's spending, and your profit becomes ₦23,500 instead of ₦15,500. Please correct it and send the page again by Friday." She learns more from this than from "7/10, good try". The certificate says "completed the course and passed the practical task", and claims no official recognition.
x Testing definitions when the course promised a skill.
x Calling your certificate "accredited" when no authorised body has approved it.
### Pricing and Marketing a Course
~ Add up platform, payment fees, support time and materials for one learner.
~ Set a price that covers this, repays your preparation and suits the result.
~ Write the page: who it is for, who it is not for, result, contents, time, price, refund rule, teacher.
~ Remove every sentence you could not prove if a learner asked.
& Practice example: for each learner, payment fee ₦250, platform ₦1,000, and 45 minutes of support at ₦3,000 an hour = ₦2,250. Total ₦3,500. Preparation cost ₦180,000. At ₦10,000 each learner leaves ₦6,500, so 180,000 ÷ 6,500 = 27.7, or 28 learners to recover the work. Removed from the page: "Change your life" and "Normally ₦50,000", because it was never sold at that price. Added: "Not for you if you want to pass professional accounting exams." That sentence prevents refunds, and makes the right people more confident.
x Inventing a high "original price" and crossing it out.
x Extending "the last day" three times.
### Growing Into an Academy
~ Find the lesson where most learners stop, and repair it before you make a new course.
~ Ask finishers what they need next, and choose two courses that follow naturally.
~ Write how each task is done, so that another person can help.
~ Record outcomes three and six months later, including people who did not succeed.
& Practice example: of 60 learners, 52 finish lesson 2, but only 31 finish lesson 3. Interviews show that valuing stock takes too long. He adds a ready-made sheet, and next time 45 of 60 finish lesson 3. Next courses: "Pricing for small shops" and "Getting ready for a loan". Partner: a traders' association with 300 members. Outcome record: "After three months we reached 38 of 60. 24 still record sales daily, 9 stopped, 5 closed their shops." He publishes all of it. Before he uses a word such as "university" or "institute" in the name, he checks the rules with the proper authority.
x Launching five new courses while half the learners abandon the first.
x Reporting only the three people who did best.

# ai-music-business
### The Digital Music Business
~ Choose three songs, and open the credits in your streaming app.
~ Write writers, producers, performers and label for each.
~ Beside each song, write who probably controls the composition and who controls the recording.
~ Decide which role you will build first: artist, producer or music service.
& Practice example: a song lists two writers, one producer and the label. The writers, or their publishers, probably control the composition. The label probably controls the recording. If you record your own version, you need permission for the composition, but not for the original recording. If you use ten seconds of the original sound, you need both. Tobi writes jingles easily but does not like performing, so he chooses music services first: "Radio jingles for small businesses, delivered in five days." His own songs come later, paid for by the jingles, not by borrowing.
x Thinking that one person always owns "the song".
x Depending on streaming income in the first year.
### Songwriting That Connects
~ Write the one idea in a sentence. If you need "and", you may have two songs.
~ List ten things you can see, hear or smell in that situation.
~ Write three choruses of four lines, and sing each to two people without explaining.
~ Next day, ask which one they still remember.
& Practice example: the idea is "My mother prayed for me when nobody believed". Details: a kerosene lamp, her wrapper folded as a pillow, 4 am, a cracked phone. Chorus A says "You are my hero, my everything". Chorus B says "Four o'clock, the lamp still burning, she is calling my name again". The next day both listeners sing "four o'clock" and nobody remembers chorus A. In Yoruba or Igbo, a melody that rises where the word should fall can change its meaning, so he sings the lines to a fluent speaker and changes two notes. Each draft is saved with its date.
x Filling a verse with general words such as love, pain and hustle.
x Forcing a tonal language into a melody that changes the words.
### AI-assisted Production
~ Decide tempo, key, mood and structure before you open the tool.
~ Ask for one part, for example a shaker pattern or a pad, not a complete song.
~ Create or perform at least two parts yourself, and edit the generated one.
~ Write the production record on the same day.
& Example record: "Song: Four O'Clock. Date: 18 May. Tempo 92, key A minor. Lyrics and melody: Tobi, no AI. Guitar: played by Chidi, agreement signed. Pad: generated with [tool], paid plan, terms saved on 18 May, cut to 8 bars and lowered. Drums: programmed by Tobi. Vocals: Tobi." If a distributor asks about AI use, or two people argue about ownership next year, this record answers in one minute. It also helps you decide honestly whether the song is mostly your work. If the record shows only "generated, exported", you have made a sample, not a song you can confidently claim.
x Exporting a complete AI song and calling yourself the composer.
x Using a free plan whose terms do not allow commercial use.
### Recording Vocals
~ Choose the quietest hour. Hang cloth or a duvet behind the singer, not only in front.
~ Mark the distance on the floor, about a hand's length from the microphone.
~ Record three full takes without stopping to criticise, then choose the best lines.
~ Have the performer sign the agreement before leaving.
& Practice example: take 1 is accurate but cold. Take 2 cracks on "calling my name", and everyone in the room goes quiet. Take 3 has the best first verse. The final vocal uses verse 1 from take 3 and the chorus from take 2, including the crack. Agreement: "I, Ngozi A., sang on 'Four O'Clock' on 20 May. I was paid ₦15,000 once. Tobi may release and license the recording. My name will appear in the credits. I receive no share of royalties." If a share had been agreed, the percentage would be written instead. Both sign and take a photo of the page.
x Buying a better microphone to use in an echoing room.
x Leaving "We will settle it later" as the agreement.
### Mixing and Mastering
~ Lower everything, then bring up the vocal and set each part around it with volume only.
~ Remove what fights the vocal, usually low rumble and too much sound in the middle.
~ Compare with two professional songs at the same loudness.
~ Test on a phone, headphones, a car and a cheap radio, and write what changes.
& Practice example of five changes: 1. On the phone the bass disappears, so a quiet copy of it with more high sound is added. 2. In the car the guitar covers the words, so its middle is reduced. 3. On headphones the "s" sounds hurt, so they are softened. 4. Against the reference song the chorus feels small, so the second guitar plays only there. 5. The mix was louder than the reference but tired the ears, so it is turned down. He exports a WAV file, an MP3 for sharing and a copy without vocals, then saves the whole project in two places.
x Mixing for four hours without a rest. Your ears stop telling the truth.
x Making it as loud as possible, until every part sounds flat.
### Cover Artwork and Song Details
~ Make the picture simple enough to read at the size of a thumbnail.
~ Prepare one sheet: exact title, artist name, writers, producer, date, language, explicit or not, codes.
~ Agree the split of the composition with everyone, in percentages that total 100.
~ Ask someone else to check the spelling of every name.
& Example split sheet: "Song: Four O'Clock. Date: 21 May. Tobi Ade, words and melody, 70 percent. Chidi Obi, guitar melody used in the chorus, 30 percent. Total: 100 percent. Signed by both." Note that Chidi's share is for writing the melody, not for playing. Performers who wrote nothing are dealt with in the performer agreement. On the metadata sheet, "Chidi Obi" and "Chidi O." would become two different people in some systems, so one spelling is used everywhere. The cover is a lamp on a dark blue ground with three words. It is still clear at 1 cm.
x Using a photo from Google Images on the cover.
x Discovering, after the song succeeds, that the shares add up to 120 percent.
### Copyright and Ownership
~ Read the contract once for the general meaning, then again with a pen.
~ Write in plain words: who owns it, what I may do, for how long, where, and what I pay.
~ Circle any words such as "exclusive", "in perpetuity", "all media" and "assign".
~ Take one written question to a lawyer or your collecting society before you sign.
& Example, a beat licence in plain words: "I can use this beat in one song. I may sell up to 5,000 copies or 100,000 streams. After that I must buy a bigger licence. The producer keeps the beat and can sell it to others. I must write his name. It lasts two years." The worrying clause: "Licensor may terminate at any time without notice." If the song succeeds, he could stop it. Tobi asks for 60 days' notice and a promise that songs already released may stay. The producer agrees by email, and the email is saved with the licence.
x Signing because the person said "It is the standard contract."
x Thinking that giving credit replaces permission.
### Distribution
~ Open three distributors' own websites and write the date.
~ Compare yearly fee, share taken, how you get paid in Nigeria, AI rules, support, and what happens if you leave.
~ Prepare the WAV, cover, metadata and split sheet, then upload about four weeks early.
~ On release day, open the song on every platform and check name, picture and sound.
& Practice example table, with invented figures: A costs ₦18,000 a year and takes nothing. B is free and takes 15 percent. C costs ₦6,000 per song, once. If a song earns ₦40,000 in a year, A costs ₦18,000, B ₦6,000 and C ₦6,000. With ten songs earning ₦400,000 in total, A costs ₦18,000, B ₦60,000 and C ₦60,000. So the best choice changes as the catalogue grows. Tobi also asks each one, "What happens to my songs if I stop paying?" One would remove them, which matters more to him than the price.
x Uploading on Thursday for a release on Friday.
x Uploading a hundred generated tracks. Many services remove accounts for this.
### Streaming Promotion Without Fraud
~ Choose the strongest 15 seconds and plan ten short videos around it.
~ List twenty people you can write to by name: DJs, choir leaders, page owners, friends with taste.
~ Give each week one main task, and record saves, followers and people who return.
~ Thank everyone who shares, and ask one question instead of begging for streams.
& Practice example plan: week 1, story of the lamp. Week 2, chorus lyrics on screen. Week 3, release and twenty personal messages. Week 4, guitar lesson with Chidi. Week 5, listeners send a photo of their mothers. Week 6, live version. Message: "Good evening, DJ Kay. You played 'Mama' last Sunday, so I thought of you. This is 2:40 and starts with a guitar. If it does not fit, please tell me why." After six weeks: 4,100 streams, 310 saves, 7.6 percent. A paid "10,000 streams" offer was refused. Those come from machines and can get the song removed.
x Buying playlist places that promise a number of streams.
x Posting only "Out now! Link in bio" for six weeks.
### Royalties and Other Income
~ List every song with writers, shares, codes, release date and where it is registered.
~ Check with the approved collecting organisation in Nigeria how to register, and note the date.
~ Every three months, compare statements with your register and question gaps.
~ Write a price list for two services, with clear use, area and time.
& Example price list: "Radio jingle, 30 seconds, up to two rounds of changes: ₦60,000. Use: one business, Nigerian radio and social media, one year. Renewal: ₦20,000 a year. Background music for a video, one minute: ₦35,000, one video, online only." A client wants to use the jingle on television too. Because the use is written, Tobi can charge for the extra use instead of arguing. In the register he finds that one song has 9,000 streams on a platform but no payment on the statement. He writes to the distributor with the dates, and the missing amount appears in the next one.
x Selling a jingle with no limit on time or use.
x Never opening statements because they are confusing.

# data-analytics-and-research
### Asking Research Questions
~ Write your broad interest, then answer: which people, where, when, and what will be measured?
~ Name the type: describe, compare, relationship or cause.
~ Define two words that different readers could understand differently.
~ Write what result would show that your expectation was wrong.
& Practice example: broad interest: "Social media and students". Question: "Among 200-level students at one university in the 2026/2027 second semester, is daily TikTok time related to semester grade point average?" Type: relationship, not cause. Definitions: daily time means the average shown in the phone's screen-time report for the last seven days, not a guess. Grade point average means the official result for that semester. Expectation: more time, lower average. It would be wrong if there is no clear pattern, or if students with more time do as well. Even if the pattern appears, it will not prove that TikTok lowers grades, because worried students might also use it more.
x Asking "What is the impact of..." when you can only measure a relationship.
x Changing the question after seeing the data, without saying so.
### Finding and Judging Data
~ Search official sources first: the National Bureau of Statistics, the World Bank, ministries and universities.
~ For each dataset, answer: who, why, when, how, who is missing, and what the licence allows.
~ Open the file and compare the number of rows with the description.
~ Save the original as read-only, and record the address and date.
& Practice example: dataset A is a national household survey with a long methods document. Dataset B is a spreadsheet from a blog, with 10,000 rows and no explanation. B looks bigger. But its respondents answered an online form, so people without internet are missing, and nobody says when it was collected. A has 4,900 households, chosen by a described method, in 2023. A is older, but it can be trusted for its purpose. Record: "Source: [address]. Downloaded 16 May 2027. File size 4.2 MB. Licence: free with credit. Missing: people living in institutions."
x Choosing the largest file because it is the largest.
x Editing the only copy of the original.
### Cleaning Data
~ Make a copy and leave the original untouched.
~ Check in the same order each time: column types, impossible values, blanks, duplicates, spelling of categories.
~ For each problem, decide: correct from evidence, mark as missing, or leave.
~ Write every decision in a log with the number of rows affected.
& Example log for 214 rows: "1. Age 230 in one row: marked missing, because the paper form was unreadable. 2. 'Lagos', 'lagos' and 'LAGOS ' joined into one: 41 rows. 3. Six exact duplicates with the same time stamp removed: 6 rows. 4. Income blank in 27 rows: left blank, not replaced with zero, because zero means no income. 5. Two people earn far more than the others: checked against the forms, correct, kept." The final file has 208 rows. Anyone can now see what was done and disagree with a decision if they wish. Without the log, they must simply trust you.
x Replacing blanks with zero.
x Removing values because they spoil the expected result.
### Descriptive Statistics
~ Sort the column and look at the smallest and largest values before you calculate.
~ Calculate count, mean, median and range.
~ If mean and median are far apart, find out why, and choose the one that describes a typical person.
~ Write three sentences that a non-specialist can understand.
& Practice example, monthly income of nine traders in thousands of naira: 40, 45, 50, 50, 55, 60, 65, 70, 420. The total is 855, so the mean is 95. The median, the fifth value, is 55. Eight of nine earn less than the mean, so it describes nobody. Sentences: "Nine traders gave their income. Half earned ₦55,000 or less in the month. One trader earned ₦420,000, which raises the average to ₦95,000, so we report the median." Percentages need the same care: a rise from 20 percent to 30 percent is 10 percentage points, but a 50 percent increase.
x Reporting an average with no number of people beside it.
x Writing "increased by 10 percent" when you mean 10 percentage points.
### Data Visualisation
~ Finish the sentence "This chart shows that..." before you draw it.
~ Choose the form: bars to compare, a line for time, dots for a relationship.
~ Start bars at zero, label directly, and add source, units and number of people.
~ Show it to someone for ten seconds, take it away and ask what it said.
& Practice example: a pie with seven slices shows phone use by age group. After ten seconds, the tester says, "Something about ages." You change it to horizontal bars, sorted from largest to smallest, in one colour, with the largest bar darker. The title changes from "Phone use by age" to "People aged 18 to 24 use their phones twice as long as people over 55". The same tester now repeats the finding exactly. Note under the chart: "Average hours a day, 208 people, survey of May 2027." The numbers did not change. Only the work left to the reader did.
x Starting the bars at 50 to make a small difference look huge.
x Using 3D, shadows and seven bright colours.
### Python Basics for Analysis
~ Open a free online notebook, so that you do not need to install anything.
~ Load the file and look at the first rows before you do anything else.
~ Write one step per cell with a comment that says why, not only what.
~ Check one result by hand in a spreadsheet.
& Example: ⏎ import pandas as pd ⏎ df = pd.read_csv("traders.csv")  # one row per trader ⏎ print(df.head())  # did the columns load correctly? ⏎ print(df.isna().sum())  # how many blanks are in each column? ⏎ print(df.groupby("market")["income"].median())  # typical income in each market ⏎ If you see KeyError: 'income', read the last line first: that column does not exist. Printing df.columns shows "Income " with a capital letter and a space. Correct the name and run it again. Then pick one market, sort its incomes in a spreadsheet and find the middle value yourself. If both agree, you can trust the rest.
x Copying forty lines from an AI tool and running them all at once.
x Being frightened by a long error. The last line usually says what is wrong.
### Statistical Inference
~ Find the sample size and how people were chosen.
~ Find the size of the effect in ordinary units, not only whether it is "significant".
~ Find the uncertainty: an interval or a margin.
~ Check whether the headline claims a cause that the design cannot show.
& Practice example: headline: "Drinking tea makes you live longer". The study followed 1,200 people who chose for themselves whether to drink tea. Tea drinkers had a 9 percent lower risk, with an interval from 1 to 17 percent. So the effect could be very small or moderate. Nobody was assigned to drink tea, and tea drinkers were also richer and smoked less. A fair sentence: "In this study, tea drinkers had a somewhat lower risk, but the study cannot show that tea was the reason." Also ask how many foods were tested. If researchers tried forty, one or two would look "significant" by chance alone.
x Reading "significant" as "important".
x Testing twenty things and reporting only the one that worked.
### Reproducible Work
~ Create four folders: data_raw, data_clean, code, results.
~ Write a README: the question, where the data came from, the steps in order, software versions.
~ Set a random seed wherever chance is used.
~ Give the folder to someone and watch where they get stuck.
& Example README: "Question: typical income of traders in three markets. Data: data_raw/traders.csv, collected in May 2027, 214 rows. Steps: 1. Run code/01_clean.py, which makes data_clean/traders.csv with 208 rows. 2. Run code/02_summary.py, which makes results/table1.csv. Python 3.12, pandas 2.2. Seed: 2027." A classmate tries it. The first script stops, because it looks for a folder on your own computer. You change it to a path inside the project. The second attempt gives the same median, ₦55,000. The fault took five minutes to fix now. In two years, even you would not have been able to repeat it.
x Naming files analysis_final_FINAL3.
x Doing one important step by hand and forgetting to write it down.
### Research Ethics
~ Ask your institution what approval you need, and wait for it before you collect anything.
~ Write the information page in the words your participants use.
~ State the purpose, what will happen, time needed, risks, privacy, the right to stop and a contact.
~ Ask someone outside your field to read it and explain it to you.
& Example paragraph: "You are invited to answer 12 questions about your business. It takes about 15 minutes. You do not have to take part, you may skip any question, and you may stop at any time without giving a reason. We will not write your name or the number of your shop. The answers will be kept in a locked file until December 2028 and then deleted. Questions? Call Dr Bello on [number]." The reader asks, "So can my landlord find out what I earn?" That fear had not been considered. A market with only two pharmacies would identify the owners, so the report will join those shops with others.
x Collecting first and asking for approval later.
x Believing that removing names is always enough.
### Reporting Results
~ Write the finding in one sentence with its size and its limit.
~ For a manager, begin with the decision. For an academic reader, state question, method, result and limits.
~ Include what did not match your expectation.
~ Open every reference you cite, and check any journal in official lists before you submit.
& Example for a manager: "Half of the traders earn ₦55,000 a month or less, so a ₦50,000 loan repaid over two months is probably too heavy for them. We suggest testing six months with 20 traders. This comes from 208 people in three markets and may not apply elsewhere." Example for an abstract: "We surveyed 214 traders in three markets. After removing duplicates, 208 remained. The median monthly income was ₦55,000. Contrary to our expectation, income did not differ clearly between markets. The sample was not random, so the results cannot be generalised." The same facts are used, but each reader finds what they need first.
x Hiding the result that disappointed you.
x Citing a paper you know only from an AI answer.
`;
