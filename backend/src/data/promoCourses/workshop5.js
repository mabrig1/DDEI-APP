// "How to do it", a worked example and common mistakes. Format: see ./workshops.js
module.exports = `
# build-apps-with-ai
### What AI Builders Can and Cannot Do
~ Walk through one ordinary day and write each moment when somebody searches, counts, copies or waits.
~ For five of them write who has the problem, how often, and what happens if the app gives a wrong answer.
~ Cross out anything that involves health, large sums of money or children's data for now.
~ Choose the one that is useful this week and whose mistakes are cheap.
& Practice example: Chidi's list: a church roster, a medicine reminder, a customer order list, a loan calculator and a class timetable. Medicine is out, because a wrong time could hurt someone. The loan calculator is out, because a wrong sum could mislead. The church roster remains: 24 volunteers ask every Saturday, "Am I on duty tomorrow?" If it is wrong, someone makes a phone call. The first version shows only this Sunday's names. The AI tool builds it in ten minutes. Checking it takes forty, and Chidi finds that it shows last Sunday's names after midnight, because the server uses a different time zone.
x Beginning with "an app like Uber".
x Publishing because it looks finished. Looking finished and being correct are different.
### The One-Page Brief
~ Complete: "[User] opens this to [one job], and leaves with [result]."
~ Draw each screen as a box on paper, with the buttons and what happens after each one.
~ Write the limits: what it does not do, what information it does not collect.
~ Write three tests that another person can mark pass or fail.
& Example brief: "User: church volunteers. Job: see who is on duty this Sunday. Screens: 1. This week. 2. Next four weeks. 3. Leader's edit page, with login. Limits: no phone numbers shown, no messages sent. If there is no roster: 'Not ready yet. Ask Sister Grace.' Tests: 1. On Saturday at 11 pm it shows tomorrow's names. 2. A volunteer cannot open the edit page. 3. It is readable on a 5-inch phone without zooming. Later: reminders, swapping duties, photos." When someone suggests adding offerings and attendance, Chidi writes it under Later and continues. The page protects the project from good ideas at the wrong time.
x Starting to build while the brief is still in your head.
x Writing "easy to use" as a test. Nobody can mark it.
### Prompting in Small Steps
~ Paste the brief and ask for a plan only: files, steps and questions. No code yet.
~ Correct the plan, then ask for the first step alone.
~ Test it. If it works, save a version with a clear name.
~ Ask for one change at a time, and say what must stay the same.
& Example requests: 1. "Here is my brief. Give me a plan in five steps and ask me anything unclear. Do not write code." 2. "Build step 1 only: the This Week screen with these three sample names." Saved as v1-this-week. 3. "Show the message 'Not ready yet' when the list is empty. Change nothing else." Saved as v2-empty. 4. "Use Nigerian time, UTC+1, to decide which Sunday is next. Explain the line that does it." The fourth change breaks the empty message. Because v2 is saved, Chidi goes back in one minute and asks again with "The empty message must still work". Without saved versions, he would now be guessing.
x "Build the whole app with login, database and payments."
x Continuing on a broken version because the next message may fix it.
### Making It Work on a Phone
~ Open the app on a real, ordinary phone, using mobile data and not Wi-Fi.
~ Hold it in one hand and complete the main job with your thumb.
~ Give three people the job and say nothing. Write where each pauses.
~ Fix the commonest pause first, then compress images and remove decoration.
& Practice example: tester 1 cannot find the button, because it is grey on grey. Tester 2 types a phone number with spaces, and the app says "Invalid input". Tester 3 waits nine seconds for a background photo of 3 MB. Changes: a dark button that says "Send my order", the app removes spaces itself, and the message becomes "Please enter 11 digits, for example 0803 000 0000". The photo becomes a plain colour, and the page now opens in under two seconds. In the second round, all three finish without help. None of these faults appeared on Chidi's laptop, where he had tested for two days.
x Testing only by making the computer window narrow.
x Error messages that blame the user without saying what to do.
### Storing Information Properly
~ List what the app must remember after the page closes.
~ Give each kind of thing one table, and each table a unique id.
~ Write the rules beside the columns: required, unique, minimum, allowed values. Put them in the database too.
~ Remove one personal item you can work without, then test saving and restoring.
& Example tables for orders: customers (id; name, required; phone, required and unique). orders (id; customer_id, must exist; item, required; quantity, 1 to 50; status, one of new, paid, sent; created_at, set by the server). Three rows: "1, Ada, 0803...", "2, Bala, 0705...", "3, Chi, 0812...". The first design also had date of birth and home address. The shop delivers to a pickup point, so both are removed. Test: enter quantity 0 directly in the database, not through the form. It is refused, so the rule really works at the centre. Then export the tables, delete a test row and restore it.
x Keeping records only in the browser. They disappear with the phone.
x Collecting date of birth "because it might be useful".
### Logins and Permissions
~ Write a table: rows are actions, columns are visitor, customer, staff and owner. Mark yes or no.
~ Use the platform's own login or a known service. Do not invent one.
~ Ask the AI tool to check permission on the server for every action, then read that part of the code.
~ Create two customers and try to open one's order while logged in as the other.
& Practice example: customer Ada opens her order at an address ending in /orders/118. While logged in as Bala, Chidi types /orders/118. The app shows Ada's name and phone number. The page had hidden the link, but the server never asked whose order it was. The request to the AI tool: "On the server, return an order only if its customer_id equals the logged-in user's id, or the user is staff. Otherwise return 404. Show me the line." He tests again: Bala sees "Not found". He also searches the page's code for the word "secret" and finds a database key. It is moved to the server and replaced with a new one.
x Hiding a button and calling it security.
x Testing with only one account.
### Debugging Without Panic
~ Make the fault happen twice, and write the exact steps, phone and time.
~ Copy the complete error message, not your description of it.
~ Ask for likely causes and how to check each one, before you ask for a repair.
~ After two failed repairs, return to the last working version.
& Example report: "What I did: opened Orders, tapped Add, left quantity empty, tapped Save. Expected: 'Enter a quantity'. What happened: a white page. Phone: Android 12, Chrome. It began after version v7-discounts. v6 works. Error in the console: 'Cannot read properties of undefined (reading toFixed)'. Do not change anything yet. What are the two likeliest causes, and how can I check each?" The answer: the discount is calculated before the quantity is checked. One added check repairs it. "It is not working, fix it" had produced three different rewrites and two new faults the evening before.
x Changing five things and not knowing which one helped.
x Hiding the error message instead of removing the cause.
### Testing With Real People
~ Choose five people like your real users, not five friends who build apps.
~ Give a situation, not instructions: "You want to order two loaves for Friday."
~ Stay silent, take notes and ask only at the end what they expected.
~ Then try to break it yourself: empty, wrong, double tap and no network.
& Example table: "Paid twice after a double tap: 1 of 5 people, very serious. Could not find delivery price: 4 of 5, serious. Did not notice that the order was saved: 3 of 5, medium. Disliked the colour: 2 of 5, small." The double payment comes first, although only one person met it, because it takes someone's money. The button now becomes inactive after the first tap, and the server refuses a second identical order. Then the delivery price moves above the button, and a clear "Order received, number 118" appears. The colour stays. After the repairs, two new people test the same situation.
x Helping the tester as soon as they pause. The pause is the information.
x Repairing the most visible fault instead of the most harmful.
### Publishing, Domains and Costs
~ Register the domain name in the owner's name and email, and turn on two-step verification.
~ List each cost: domain, hosting, database, messages, AI use and your own time.
~ Turn everything into one year, and add 20 percent for price and exchange rate changes.
~ Launch to ten people first, with a written way to return to the previous version.
& Practice example, with invented prices: domain ₦18,000 a year, hosting ₦0 on a free plan, database ₦7,000 a month, messages ₦2,500 a month, AI use ₦1,500 a month. Monthly costs are ₦11,000 × 12 = ₦132,000, plus the domain, ₦150,000. With 20 percent added, ₦180,000 a year, or ₦15,000 a month. If the app serves 30 customers, that is ₦500 each. Launch plan: Monday, ten customers. Wednesday, read their messages. Friday, everyone. "If orders fail: return to v11, and send 'Please order on WhatsApp today' to the customer list." A spending limit of ₦3,000 is set on the AI service.
x Registering the client's domain in your own name.
x Announcing to thousands on the first day.
### Security, Updates and Honest Selling
~ Put a monthly hour in the calendar: updates, logs, backup test, who still has access.
~ Know your limit: payments, health and children's data need an expert's review.
~ Write the agreement in plain words: what, when, price, changes, who owns it, what happens after.
~ Hand over with accounts, costs, instructions and a short video.
& Example agreement lines: "1. I will build the order app described in the attached brief. 2. ₦120,000: half now, half when the three tests pass. 3. Two rounds of changes. New features are priced separately. 4. The domain, code and data belong to Mama Chi Bakery. 5. Running costs, about ₦15,000 a month, are paid by the bakery. 6. Care: ₦10,000 a month for updates, a backup test and up to one hour of help. 7. The app was built with AI tools and tested by me. Payments are handled by Paystack, and we never store card details." Line 7 protects both sides. The client knows what was done and what was not.
x Promising "100 percent secure" or "it will never fail".
x Disappearing after delivery, with the only password on your laptop.

# scam-and-deepfake-protection
### The Pattern Behind Every Scam
~ Collect three suspicious messages, but do not open their links or call their numbers.
~ Underline the feeling they create: fear, joy, love, greed or pity.
~ Circle the hurry, the request and anything that asks for silence.
~ Write what you would do under three words: Stop, Check, Call.
& Example message: "Dear customer, your BVN will be blocked today by 5 pm. To avoid embarrassment do not visit the branch. Click here to update." Feeling: fear. Hurry: 5 pm today. Request: click and enter details. Secrecy: do not visit the branch. All four parts are present. Stop: put the phone down for one minute. Check: does my bank app show any problem? No. Call: use the number on the back of my card, not the one in the message. The bank says it never sends such links. Notice that good spelling proves nothing. AI now writes perfect scam messages, so look at the pattern instead of the grammar.
x Believing that only greedy or uneducated people are deceived. Tired and busy people are.
x Clicking "just to see" what the site looks like.
### Scams You Will Meet in Nigeria
~ List the five types from the lesson, and write a real example you have heard for each.
~ Write one short defence that a grandmother could repeat.
~ Translate it into the language used at home and say it aloud.
~ Practise reading web addresses: find the first single slash, then read the name just before it.
& Example defences: fake alert: "If my app has not received it, I have not received it." Code request: "The bank already has its own codes." Investment: "If it doubles in a week, it will vanish in two." Job fee: "I work to be paid, I do not pay to work." Seller: "New seller, small order or pay on delivery." Address practice: yourbank.com.verify-now.example/login. The first single slash comes after ".example", and the name just before it is verify-now.example. So the true owner is verify-now.example, not the bank. The words "yourbank.com" at the beginning are only decoration, placed there to deceive a person who reads from the left.
x Handing over goods after seeing the customer's "successful" screen.
x Reading only the beginning of a web address.
### Cloned Voices and False Faces
~ Choose a code word in person. Make it strange and never write it in a chat.
~ Agree on the rule: any urgent request for money needs the word, whoever is calling.
~ Practise: one person plays the frightened caller, and the other must ask for the word.
~ After any strange call, end it and call back on the number you saved long ago.
& Practice example: a call comes at 11 pm. It is your brother's voice, crying: "I had an accident, send ₦200,000 to the doctor now, don't tell Mummy." Your answer: "I'm coming. What is our word?" A real brother might be angry, but he can say it. A cloned voice, or someone playing a recording, will say, "There's no time!" You end the call and ring his own number. He is asleep. A few seconds of voice from a status video can be enough to copy a person. Strange breathing, late replies or a stiff face may warn you, but a good fake has none of these, so the word and the call back are your real protection.
x Choosing a code word that strangers can guess from your Facebook page.
x Trusting a video call because you can see the face.
### Checking Pictures, Documents and News
~ Before you share, ask: who published it first, when, and who else confirms it?
~ Save the picture and search with Google Lens or TinEye. Sort by oldest if you can.
~ Compare the caption with the earliest copy: same place, same date, same event?
~ For a document, contact the institution using details from its own website.
& Practice example: a picture of a flooded bridge says "Lokoja this morning, share to save lives". The search finds the same picture in a newspaper from another country in 2019. Your note: "Claim: Lokoja, today. Found: same image, 2019, different country. I am certain that the picture is old. I do not know whether there is a flood in Lokoja today, so I checked the emergency agency's page." You reply kindly in the family group: "This picture is from 2019. For today's news, see this page." Being unable to find the first copy does not prove that a picture is true. It only means you do not know yet.
x Sharing first and checking later, "just in case".
x Calling something fake simply because you dislike it.
### Locking Down the Device
~ Set a PIN of at least six digits, and hide message contents on the lock screen.
~ Add a SIM PIN in the phone's settings. First get the present PIN from your network, because wrong guesses can lock the SIM.
~ Turn on Find My Device or Find My iPhone, and write down your phone's IMEI by dialling *#06#.
~ Update, turn on backup, then lock the phone from another device to prove that it works.
& Practice example: Yusuf's phone is stolen in a bus at 6 pm. Without preparation, the thief puts the SIM in another phone, receives the bank's code and resets the password. With preparation: the SIM asks for a PIN in the new phone, codes are not visible on the lock screen, and Yusuf locks the phone from his sister's device at 6:04. He calls the bank at 6:06 and the network at 6:12. The phone is lost, but the money is not. The whole preparation took 15 minutes on a Sunday. He keeps the IMEI on paper at home, because a note saved only in the stolen phone helps nobody.
x Using a birth year as the PIN.
x Installing an app from a link in a chat instead of the official shop.
### Apps, Permissions and Privacy
~ Open the phone's permission manager and look at messages, contacts, microphone, location and accessibility.
~ For each app ask, "Does it need this to do its job?" Remove what it does not need.
~ Delete apps that you have not opened for three months.
~ Before you sell a phone: back up, sign out of accounts, then do a factory reset.
& Example results: "Torch app: had contacts and location, deleted, because the phone has a torch. Loan app: had contacts and messages, removed, and I asked the company to delete my data. Keyboard from an unknown maker: deleted, because it can see everything I type. Maps: location only while using, kept. Unknown app with accessibility: deleted at once and the bank informed." Accessibility helps people with disabilities, but a dangerous app can use it to read the screen and press buttons. If a caller says, "Install this support app and share your screen so that I can help you", end the call. No bank needs to watch your screen.
x Pressing Allow four times to reach the app faster.
x Selling a phone after deleting only the photos.
### Passwords, Codes and WhatsApp
~ Begin with your email, because it can reset almost everything else.
~ Use a password manager, or a small notebook kept safely at home, with a different long password for each account.
~ Turn on two-step verification for email, bank and WhatsApp, and write the recovery codes on paper.
~ In WhatsApp, open Linked Devices and log out of anything you do not recognise.
& Practice example: a friend writes, "Please, I sent you a 6-digit code by mistake, send it back." The friend's account has already been taken. The code belongs to your WhatsApp. If you send it, your account goes next, and the thief asks your contacts for money in your name. With a two-step PIN, the code alone is not enough. A good password can be four unrelated words, such as "lantern-goat-Tuesday-river", which is long and possible to remember. Do not use this one, because it has now been published. In Linked Devices, Amaka finds "Chrome, Windows, active today". She has no computer. She logs it out, sets the PIN and warns her contacts.
x Using one strong password everywhere. One leak then opens everything.
x Keeping recovery codes only in the phone they are meant to rescue.
### Paying and Being Paid Safely
~ Set daily transfer limits that suit an ordinary day, not the largest day of the year.
~ Keep a small balance in the account you use for daily payments, and the rest elsewhere.
~ Save the bank's official fraud number under a name you can find quickly.
~ Write a polite sign for your counter or profile that explains the rule to everyone.
& Example sign: "Dear customer, thank you. We hand over goods when the payment shows in OUR account. This usually takes a minute or two. We treat everyone the same, and we appreciate your patience." A customer in a hurry shows a green "Successful" screen for ₦85,000. The attendant points to the sign and checks the shop's app. Nothing has arrived after five minutes. The customer becomes angry, says he will "go and complain to the bank", and never returns. The sign made it easy for a young attendant to refuse without insulting anyone. When you send money, stop on the name: if you expect "Ada Foods" and see "Olu James", ask before you continue.
x Making exceptions for people who look rich or shout.
x Sending ₦500,000 at once to a new account. Send a small amount and confirm first.
### The First Hour
~ Prepare the card before anything happens: fraud number, blocking code or steps, network number, a trusted person.
~ If it happens, call the bank first. Give the time, amount, account name and session number, and ask for a case number.
~ From another device, change the email and bank passwords, and ask the network to block the SIM if the phone is lost.
~ Save screenshots and report to the police cybercrime unit. Then tell your contacts.
& Example record: "14:05 noticed ₦60,000 sent to 'K. Musa'. 14:08 called the bank, case 77120, account blocked. 14:20 email password changed on my sister's phone. 14:35 screenshots of the message, number and transaction saved. 15:10 complaint sent by email to the bank, with the case number. 16:00 report made to the police." The quick call allowed the bank to ask the receiving bank to hold what remained. Money can sometimes be recovered, but nobody can promise it. That evening, a "recovery agent" writes: "I can get your money back for ₦10,000." It is the second scam. The same people often sell the names of victims.
x Spending the first hour arguing with the thief.
x Deleting the messages from shame or anger. They are evidence.
### Teaching Your Family and Team
~ Begin with your own mistake or near mistake. It removes shame.
~ Show one example only, and ask the group to find the four parts of the pattern.
~ Practise one action: calling back, checking the alert or asking for the word.
~ Agree on one written rule for payments and one person to tell.
& Example plan for ten minutes: 0 to 2, "Last month I almost sent ₦20,000." 2 to 5, read a real message aloud and find feeling, hurry, request and secrecy. 5 to 8, two people act the 11 pm call. 8 to 10, the rule: "Any transfer above ₦50,000 needs two people, and any change of account number needs a phone call to the old number. Tell Grace at once if something goes wrong. Nobody will be punished for reporting quickly." Three weeks later, a shop assistant reports a suspicious message within four minutes. Before, she would have hidden it. That is the result you are looking for, not a perfect score in a test.
x Laughing at the person who was deceived. Next time they will stay silent.
x One two-hour lecture a year instead of ten minutes a month.

# ethical-hacking-for-beginners
### What Ethical Hackers Do
~ Find two job adverts for junior testers and copy the requirements into a table.
~ Mark each one: technical, writing, honesty or experience.
~ Beside each, write what you have now and what evidence you could create in a month.
~ Choose the two gaps that appear in both adverts and begin there.
& Practice example: advert A asks for networking basics, web testing, "clear written reports" and a background check. Advert B asks for Linux, one scripting language, "client communication" and references. Only one line in each names a tool. Reports and communication appear in both. So Emeka's first month is Linux basics and one well-written practice report, not twenty tools. In an interview, he can show a clean three-page report on his own lab. He also asks two former supervisors whether they would confirm his honesty. A tester sees private data and weak doors. Nobody hires a brilliant one they cannot trust.
x Collecting tools and calling it skill.
x Boasting online about sites you have "entered". It can end a career before it begins.
### Permission, Scope and the Law
~ Name the real owner of the system. A friend who only manages the page cannot give permission.
~ Write exactly what is included: addresses, accounts, dates and hours.
~ Write what is excluded, and what must never be done, such as overloading the service or reading real customer data.
~ Add emergency contacts, how findings are delivered, and signatures, before any test.
& Example: "Owner: Ada Nwosu, practice bakery site. Included: practice.example, and two test accounts I was given. Excluded: the payment company, the hosting company, other sites on the same server, staff emails. Dates: 5 to 7 June, 6 pm to 10 pm. Not allowed: tests that may stop the service, changing or copying customer data. If I find a serious weakness I stop and call Ada within one hour on [number]. Results are given only to Ada. Signed by both, 2 June." During the test, a link leads to a different address, the supplier's system. It is not on the list. Emeka stops, writes it down and asks. Curiosity is not permission, and in Nigeria unauthorised access is a crime under the Cybercrimes Act.
x Testing first and asking later, "to surprise them".
x Accepting permission by voice only.
### Building a Safe Practice Lab
~ Choose one legal target: OWASP Juice Shop on your own computer, or a training site such as TryHackMe or PortSwigger Web Security Academy.
~ If it runs on your computer, use a virtual machine and a network that other devices cannot reach.
~ Take a snapshot while it is clean, so that you can return after each exercise.
~ Start a notes file: date, target, what I tried, what I saw, what I learned.
& Example first note: "3 June. Target: Juice Shop, running on my laptop at localhost, port 3000. Who permits it: it is my own copy, made for training. Network: host-only. I checked from my phone and could not reach it, which is correct. Snapshot: clean-start. Reset: return to the snapshot, about 1 minute." The check from the phone matters. These programs are weak on purpose. If the café's whole Wi-Fi could reach it, someone else could use it against you. If your computer has only 4 GB of memory, choose a training website instead. The learning is the same, and nothing slows down.
x Practising on a school, shop or government site "because it is weak".
x Running a deliberately weak machine on a public network.
### How Networks and Websites Talk
~ Open your practice site, then the browser's developer tools, and choose the Network tab.
~ Log in with a test account and select the first request.
~ Label the method, path, status, the form data and any cookie.
~ Change one harmless thing, such as a wrong password, and compare the response.
& Example record: "1. GET /login, status 200: the server sent the page. 2. POST /login with an email and password, status 401: the details were wrong. 3. POST /login with the right details, status 200, and a session cookie: the server now recognises me. 4. GET /orders without the cookie, status 401: it asks me to log in again." The fourth line teaches the main idea. The server remembers nothing about you except what your browser sends each time. So whoever holds the cookie is treated as you. That is why cookies need protection, and why a server must check every request, even one that the page itself would never make.
x Memorising port numbers without ever looking at one real request.
x Thinking that a hidden button cannot be used. The request behind it can still be sent.
### Gathering Information
~ Write the scope at the top of the page, so that you see it all the time.
~ Visit every page of the practice app as a visitor, then as a customer, then as staff.
~ Draw the pages, forms, roles and where data goes next.
~ Mark each border where trust changes and write one question about it.
& Example borders: "1. Visitor becomes customer (login): can I guess many passwords without being slowed down? 2. Browser to server (order form): does the server check the price, or accept what my browser sends? 3. Customer to staff (admin page): is the role checked on the server? 4. App to payment service (callback): does it prove who sent the message?" Each fact has a source: "Seen in the page menu, 4 June." You have not attacked anything yet, but you already know the four best places to look. A beginner who starts a scanner immediately gets 90 results and has no idea which one matters.
x Collecting personal details about staff that the test does not need.
x Forgetting to write where you learned something.
### Scanning and Confirming
~ Check the scope and hours again, then scan only your practice machine, at a gentle speed.
~ Choose five results, and write what each one claims.
~ Look for evidence by hand: the version, the page or the setting.
~ Mark confirmed, rejected or not sure, with the reason, then rank by likelihood, harm and exposure.
& Example: "Result 2: 'Outdated web server, critical.' By hand: the version shown is old, but the maker has added security repairs without changing the number. Rejected, with the note from the supplier. Result 4: 'Directory listing enabled, low.' By hand: /backup/ opens and contains a copy of the customer table. Confirmed. The scanner said low, but the harm is high, and anyone can reach it. Rank: 1." The tool's order was the opposite of the real order. That is the value of a person. In a real test you would not download the customer table. One screenshot of the file list, with names hidden, is enough proof, and you call the owner the same day.
x Copying the scanner's output into a report with a new logo.
x Scanning a live site at full speed in working hours.
### Weaknesses in Web Applications
~ Create two test customers in your lab, and one test order for each.
~ As customer A, note the address of A's order, then try B's number. Record what happens.
~ Look at one rule about money, such as a discount or a quantity, and ask what the designer forgot.
~ For each weakness, write cause, safe proof, harm and repair.
& Example finding 1: "Broken access control. A opens /orders/12, changes it to /orders/13 and sees B's order. Cause: the server checks that I am logged in, but not that the order is mine. Harm: every customer's name and address. Repair: compare the order's owner with the session on the server, for every order request. Test again with both accounts." Finding 2: "Business rule. Quantity minus 1 reduces the total. Cause: only the form limits it. Harm: free goods. Repair: the server refuses anything below 1, and calculates the total itself." No scanner found either one, because both pages work "correctly". Only someone who understands orders notices.
x Reading a hundred real records to prove a point. Two test accounts are enough.
x Describing the attack in detail and forgetting the repair.
### Passwords, People and Settings
~ Write ten yes-or-no questions that a small business owner can answer.
~ Test them in your own lab first and mark pass, fail or not relevant.
~ For each fail, write the repair, who does it and how long it takes.
~ If people are to be tested, get written approval, agree the limits and protect them from blame.
& Example checklist: "1. Is every default password changed? 2. Is two-step verification on for email? 3. Do former staff still have access? 4. Are updates less than a month late? 5. Is any storage folder public? 6. Does each person have their own account? 7. Is there a tested backup? 8. Is the router's admin page closed to the internet? 9. Do only two people have full rights? 10. Do staff know whom to tell?" In the lab: 6 pass, 3 fail, 1 not relevant. The worst failure is number 1, admin/admin, and the repair takes two minutes. Many real break-ins begin with something as small as this.
x Looking for rare technical faults while the password is still "admin".
x Sending a false "your salary is late" email to frighten staff. It is cruel and destroys trust.
### Writing a Report That Gets Things Fixed
~ Write the findings first, each in the same shape: title, where, risk, proof, repair, how to retest.
~ Then write one page for the owner without technical words: what, how serious, what to do first.
~ Remove passwords and personal data from every picture.
~ Give the page to a non-technical person and ask them to explain it.
& Example summary: "We tested the practice shop on 5 to 7 June, with permission. The shop's pages are sound, but any customer can see other customers' orders. This should be repaired first, today if possible. We also found a public backup file, removed on 6 June after our call, and a default password. Repairing all three should take a developer about one day. We did not test the payment company. No customer data was copied." The reader, a baker, says: "So my customers' addresses are open, and I should call my developer today." That is exactly right. The word "authorisation" does not appear on the page, and it is not missed.
x Forty pages from a tool, with the serious finding on page 31.
x Waiting for the final report to mention something dangerous.
### Starting a Legal Career
~ Choose your best lab report, remove anything sensitive and publish it with a clear label: "My own practice lab".
~ Write three sentences about your ethics: permission, scope and care for data.
~ Plan six months: one subject, one exercise and one piece of evidence each month, with cost.
~ Apply for related work as well: support, networks, web development, system administration.
& Example plan: "Month 1: networks and Linux, free, notes published. Month 2: web basics, build a small site. Month 3: access control exercises at PortSwigger, free, two write-ups. Month 4: one full lab report. Month 5: help one small business with the ten-point checklist, in writing and free. Month 6: apply to ten jobs, including four IT support ones, and decide about an examination after checking its present price." A stranger then offers ₦300,000 to "recover" his girlfriend's Instagram password. Emeka refuses in one line and blocks him. Every honest tester gets such messages, and the answer never changes.
x Paying for an expensive certificate before you know the basics.
x Waiting for the title "ethical hacker" and refusing the IT job that leads there.

# cloud-computing-for-beginners
### Renting Computers by the Minute
~ List five online services you or your family use, for example email, a school portal and photo storage.
~ For each ask: do we manage the machine, only our own app, or nothing at all?
~ Label it infrastructure, platform or software.
~ Write what the provider looks after, and what is still your job.
& Practice example: Gmail is software: Google looks after machines, updates and the program, and you look after your password and what you send. A school site on a website host is a platform: the host looks after the server, and the school looks after its pages and logins. A rented virtual machine is infrastructure: the provider looks after the building, power and hardware, and you look after updates, firewall and everything installed. Now cost, with an invented price of ₦40 an hour: a test machine used for 3 hours costs ₦120. If it is forgotten for a 30-day month, it costs 720 × ₦40 = ₦28,800. Renting is cheap only when somebody remembers to stop.
x Choosing a virtual machine because it sounds professional, then never updating it.
x Thinking that "stopped" always means free. Disks may still be charged.
### Regions, Reliability and Shared Duty
~ Write where your users are and what they do that needs speed.
~ Test two or three regions from your own phone with a public latency test, several times.
~ Ask, "How long can this be silent before someone is harmed or loses money?"
~ Make two columns: the provider's job and ours. Give a name to each of ours.
& Practice example: a clinic's booking page for Enugu. Test results: region A in Europe 110 ms, region B in South Africa 95 ms, region C in the United States 190 ms. A and B feel the same, so price and the rules about patient data decide. Reliability of 99.9 percent allows 0.001 × 30 × 24 × 60 = 43.2 minutes a month. The clinic can survive 30 minutes, because there is a paper book and a phone. So the plan is not a second region, but a printed list every morning. Our column: "Passwords: Ada. Who has access: Ada. Backup test: Chidi, first Monday." Nobody at the provider will do these for us.
x Choosing the region at the top of the list.
x Reading "99.9 percent" as "never stops".
### Servers, Functions and Containers
~ Describe the job: always running or sometimes, long or short, one user or many.
~ Ask whether plain file hosting is enough. Often it is.
~ If code is needed, try a function for short jobs, a container for a packaged app, a machine for special needs.
~ Write what each choice needs from you every month.
& Practice example: school website: 12 pages that change once a term. Choose static hosting. It has no server to update and copes with result day. Nightly report: runs for 40 seconds at 2 am. Choose a function on a schedule. A machine would wait for 23 hours and 59 minutes with nothing to do. Photo resizer: 5,000 photos, needs a special library, takes 20 minutes. Choose a container, because a function may reach its time limit and the library must be packaged. None of the three needs a full virtual machine. If the school later buys an old accounting program that must be installed on Windows, that is when a machine becomes the simplest honest answer.
x Learning the most complicated tool first because large companies use it.
x Running everything on one machine that nobody updates.
### Storage and Databases
~ List each kind of data: photos, documents, records, logs.
~ Put files in object storage and records in a database. Store the file's address in the record.
~ For each, write who may read it, who may change it and when it is deleted.
~ Test privacy: open a private file's address in a private browser window.
& Example: "Pupils' photos: object storage, private, seen by class teacher and parent, deleted one year after leaving. Pupil records: managed database, office staff only, kept as the law requires. Newsletter PDF: object storage, public. Error logs: 30 days, no names." The photo is saved as photos/2027/118.jpg, and the record for pupil 118 holds that text, not the picture itself. In the test, the photo opens in a private window without a login. The folder had been made public "for a moment" during building. It is now private, and the app creates a link that works for ten minutes. A two-minute test found what could have become front-page news.
x Storing pictures inside the database until it becomes slow and expensive.
x Making a folder public to solve an access error.
### Publishing a Website
~ Prepare three pages in one folder: home, about, contact. Test them on your own computer.
~ Publish on a free static host, connected to your repository or by uploading the folder.
~ If you connect a domain, first write down the present DNS records.
~ Open the site on mobile data, time it, then practise returning to the previous release.
& Example record: "Site: ada-crafts.example.app. Published 14 June, 10:20, from the main branch. Load time on 4G: 2.1 seconds; the first try was 7.8, because one photo was 4 MB. DNS before: A record 203.0.113.10, TTL 3600. DNS after: CNAME to the host. Undo: Deployments, choose the 10:20 release, press Restore. Practised at 10:45, took 1 minute." The next day, a wrong price is published. Because of the note, a colleague restores the earlier release while Ada is in a bus. Without the old DNS value, a mistake in the domain could have kept the site and the email offline for hours.
x Changing the DNS and closing the page without recording the old value.
x Uploading only from your laptop, so that nobody knows which version is live.
### Accounts, Roles and Secrets
~ Turn on two-step verification for the main account, store its recovery codes on paper, then stop using it daily.
~ Draw a table: people and programs down the side, permissions across the top. Begin with nothing and add.
~ Move every key and password out of the code into the host's secret store.
~ Write the steps for a leaked key and practise them once.
& Example table: "Ada, owner: billing and people. Chidi, developer: release and logs, not billing. Grace, content: edit pages. Backup program: read the database, write to the backup folder, nothing else." One day Chidi puts a key in a public repository by mistake. The steps: 1. Cancel the key in the dashboard, 3 minutes. 2. Create a new one, save it in the secret store and release. 3. Look at the logs from the time of the leak. 4. Write what happened. He does not begin by deleting the file, because automatic programs find published keys within minutes. The backup program's key could only read, so even if it had leaked, nobody could have deleted anything.
x Giving everyone full rights because permissions are confusing.
x Removing the key from the file but leaving it active.
### Backups You Can Trust
~ Decide two numbers with the owner: how much data may be lost, and how long restoring may take.
~ Arrange three copies, on two kinds of storage, with one in another place or account.
~ Automate it, and send yourself a message when it fails, not only when it works.
~ Each month restore to a separate place, count the records and time it.
& Practice example: a shop accepts losing at most one day of orders and waiting two hours. Copies: the live database, a daily export in object storage, and a weekly copy in a different account. Test on 1 June: the file is restored into an empty database. Time: 38 minutes. Orders: 1,204 in the backup, 1,204 expected. But product photos are missing, because only the database was copied. A second job for the photo folder is added. The test was successful precisely because it found this. For four months the green message "Backup completed" had been true and incomplete.
x Keeping the only backup in the same account as the original.
x Counting a backup as real before it has been restored once.
### Watching, Alerts and Incidents
~ Set an outside service to open your page every five minutes and look for a certain word on it.
~ Decide what deserves a phone call at night, and send everything else to email.
~ Cause a harmless failure on a practice site and time the alert.
~ During an incident: reduce harm, tell people, then look for the cause. Afterwards, write a review.
& Example review: "15 June. What users saw: the order page was blank for 26 minutes. Time line: 09:02 release, 09:07 alert, 09:11 Chidi begins, 09:19 returns to the earlier release, 09:28 normal. Cause: the release needed a setting that existed only on the test site. What helped: the alert and the practised return. What did not: nobody told customers until 09:25. Actions: 1. Check settings before each release, Chidi, 18 June. 2. Prepare a message for customers, Grace, 17 June." It says "the release needed a setting" and not "Chidi forgot". People who are not blamed will report the next problem in two minutes and not in twenty.
x Checking the site from the same server that may fail.
x Fifty alerts a day, until nobody reads them.
### Controlling the Bill
~ Before you create anything, set a budget alert at a small amount, and another at half of it.
~ Estimate four things: running time, storage, data sent out and requests.
~ Convert to naira at the rate your card will really pay, then add 20 percent.
~ Every Friday, delete test machines, old disks and copies nobody needs.
& Practice example, with invented prices, for 1,000 visitors a month: each visit sends 2 MB, so 2 GB. Suppose the first 100 GB are free: $0. Storage 5 GB at $0.03 = $0.15. Database $7. Total $7.15. At ₦1,600 to the dollar, ₦11,440. With 20 percent more, about ₦13,730. If the naira falls to ₦1,900, the same bill is ₦13,585, so the margin just covers it. The alert at $5 rings on day 9, although the estimate says it should be about $2 by then. A forgotten test database is running. It is deleted, and the month ends at $8.60 instead of $14. Without the alert, she would have learned of it from the bank.
x Adding a card before setting any alert.
x Assuming that a budget alert stops the spending. Usually it only warns you.
### Cloud Work and Certificates
~ Read three job adverts, and mark the words that appear in at least two.
~ Look at one beginner certificate's official page: topics, price, language and how long it lasts.
~ Choose one small business and list what it needs: backup, access, website or a lower bill.
~ Write six months with one project and one piece of evidence each month.
& Example plan: "January: static site, published, with notes. February: backup and restore for it, with times. March: roles and secrets, one-page table. April: alerts and one incident review. May: a 90-minute check for a real shop, with written permission: found a public folder and two former staff with access. June: certificate, if the budget allows, checked on the official page on 3 January." In the interview, Bisi shows the restore record and says, "It took 38 minutes and found that the photos were missing." The other candidate has a certificate and no project. Offer to a shop: "Backup and access check, ₦25,000, report in two days." Its accounts stay in the shop's own name.
x Collecting certificates without building anything.
x Creating a client's account with your own email and card.

# importing-from-china
### How Small Importing Works
~ Write the amount you can lose completely without touching food, rent or school fees. That is your limit.
~ Divide it: goods, shipping, customs or agent, local delivery and a reserve.
~ Write one question for the first order, for example, "Will people pay ₦4,000 for this?"
~ Write today what result would make you stop.
& Practice example: Nneka's limit is ₦50,000. She plans: goods ₦22,000, delivery inside China ₦3,000, shipping and handling ₦14,000, local transport ₦3,000, and a reserve of ₦8,000. The total is ₦50,000. Her question: "Can I sell 15 phone stands at ₦3,500 within three weeks?" Stop rule: "If fewer than 8 sell in three weeks, I will not order this item again." If all 15 sell, income is ₦52,500 against ₦42,000 spent without the reserve, so about ₦10,500 before her time. That is not a salary. It is a cheap answer to an important question, and next time the answer decides the amount.
x Borrowing to make the first order larger.
x Counting the days from payment instead of adding time for the supplier, the warehouse and customs.
### Products That Are Allowed and Sensible
~ Write ten ideas and check each against the Nigeria Customs Service's current prohibition list.
~ Ask whether it needs approval, for example NAFDAC for food, cosmetics and medicine, or SON for many electrical goods.
~ Remove items that break, leak, have sizes, contain large batteries or carry a famous brand.
~ Visit a market and write what the same item costs there today.
& Example results: "Face cream: needs approval, remove. Branded trainers: probably copies, remove. Glass jars: break, remove. Dresses: sizes and returns, remove for now. Power bank: battery restrictions in air freight, remove. Kitchen timer: allowed, light, but sells for ₦1,800 in Onitsha, and my landed cost would be ₦2,100, remove. Silicone cable holders: light, strong, no size, ₦900 landed, ₦2,000 in shops, keep." Three of ten ideas survive. That is a normal result. An hour in the market saved more money than any discount from a supplier. Rules change, so she writes the date of each check beside it.
x Ordering copies of famous brands. They can be seized, and selling them is illegal.
x Assuming that it must be legal because someone else sells it.
### Finding and Checking Suppliers
~ Search the product, and choose three suppliers with similar items, several years of activity and detailed reviews.
~ Send the same six questions: price at 20 and 100 pieces, material, weight and size of a packed box, days to dispatch, sample price, and what happens if goods are faulty.
~ Put the answers in a table and score them from 1 to 5.
~ Ask for a photo or short video of the actual stock with your name on paper.
& Example table: "Supplier A: ¥8, answers all six, 4 years, sample ¥20, replaces faults: 23 points. Supplier B: ¥5.5, answers two of six, 'don't worry friend', no video: 9 points. Supplier C: ¥7.5, answers five, 7 years, agrees to use the platform's payment: 22 points." B is the cheapest and then writes: "Pay to my personal account, 10 percent discount." That is the warning. Outside the platform there is no dispute process, and the discount is the price of losing it. Nneka orders samples from A and C. If you use a translation tool, keep sentences short and send numbers and pictures, because "about 20 cm" can come back as something else.
x Choosing the lowest price before reading the answers.
x Trusting a gold badge as if it were a guarantee.
### Samples and Clear Orders
~ Order one or two samples from your best two suppliers.
~ Test them as a rough customer would: drop, wash, pull, use for a week. Photograph and measure.
~ Write the specification with numbers and pictures, not words such as "good quality".
~ Send it, ask the supplier to confirm each line, and keep the approved sample.
& Example specification: "20 phone stands, model as in photo 1. Material: ABS plastic, not thinner than 2.5 mm. Colour: 12 black, 8 white, as photo 2. Folded size 12 × 8 cm. Rubber on all four feet. Each in its own bag. No logo. Acceptable: small marks under the base. Not acceptable: cracks, loose hinge, missing rubber. Before dispatch send photos of all 20 together, one hinge close up, and the sealed box with its weight. If more than one is faulty, refund the faulty ones." The sample from C lost a rubber foot on the second day. That one sentence, "rubber on all four feet", came from the test and prevented twenty complaints.
x Ordering a hundred because the photographs were beautiful.
x Agreeing about faults after payment.
### Working Out Landed Cost
~ List everything: goods, delivery inside China, agent or service fee, freight, customs, bank or card charges, local transport.
~ Convert with the exchange rate that you will really be charged, not the one in the news.
~ Divide by the number you expect to be able to sell, not the number ordered.
~ Repeat for 10 percent faulty and for a naira 10 percent weaker.
& Practice example, with invented rates: goods and local delivery in China ¥180 at ₦210 = ₦37,800. Freight and handling ₦11,000. Local transport ₦2,200. Total ₦51,000 for 20 pieces = ₦2,550 each. If 2 are faulty: 51,000 ÷ 18 = ₦2,833. If one yuan costs ₦231: ¥180 = ₦41,580, total ₦54,780, and for 20 pieces ₦2,739. If both happen: 54,780 ÷ 18 = ₦3,043. So the honest cost is somewhere between ₦2,550 and ₦3,050. A selling price of ₦3,000 looked profitable in the first line and loses money in the last. She must sell at ₦4,000 or more, or choose another item.
x Dividing by the number ordered and forgetting breakages.
x Using the official rate when your card charges a higher one.
### Pricing and Profit
~ Start with landed cost and add selling costs: packaging, delivery you pay, payment fee, adverts.
~ Check three prices that customers can see for something similar.
~ Choose a retail price, and a wholesale price that still leaves you a profit.
~ Break-even number = total money spent ÷ (price − selling cost for each one).
& Practice example: landed cost ₦2,833. Selling costs: bag ₦100, fee ₦60, adverts ₦400, so ₦560. Full cost ₦3,393. At ₦4,500 the profit is ₦1,107, which is 24.6 percent of the price. Wholesale at ₦3,600 for five or more, with no advert and only a ₦100 bag: 3,600 − 2,933 = ₦667, or 18.5 percent. Break-even at retail: she spent ₦51,000 on the order. Each sale brings back 4,500 − 560 = ₦3,940, so 51,000 ÷ 3,940 = 12.9, or 13 pieces. The first 13 return her money, and the last 5 are the real profit. If a rival sells at ₦3,500, her page must show a reason, such as rubber feet and a 14-day replacement.
x Doubling the purchase price and calling it a method.
x Reducing the price before you ask why people do not buy.
### Agents, Air and Sea
~ Ask three forwarders for the same box: weight, size, contents, city in China and your address.
~ Calculate volume weight: length × width × height in cm ÷ the forwarder's number, often 5,000 or 6,000.
~ Ask what the price includes: customs, handling, delivery to your door, insurance and storage.
~ Ask two of their recent customers how long it really took.
& Practice example: a box 50 × 40 × 30 cm weighs 6 kg. 50 × 40 × 30 = 60,000 ÷ 6,000 = 10 kg volume weight. The forwarder charges for the larger number, so 10 kg. A: ₦9,000 a kg, all included = ₦90,000. B: ₦7,500 a kg = ₦75,000, but clearance ₦12,000 and delivery ₦8,000 are extra = ₦95,000. C: sea, ₦28,000 in all, but 45 to 60 days. The cheapest-looking price, B, is the most expensive to the door. If the supplier packs the stands flat, the box becomes 40 × 30 × 25, or 5 kg by volume, so 6 kg is charged, and A falls to ₦54,000. A better box saved more than any bargaining.
x Comparing the price for each kilo without asking what is included.
x Accepting "We will write it as a gift". False papers can cost you the goods and lead to a penalty.
### Customs and Keeping Records
~ Open the Nigeria Customs Service website and read the current notice for your type of goods. Write the date.
~ Ask the forwarder in writing whether duty is included, and which paper proves it.
~ Create a folder for each order, with the headings ready before you pay.
~ Keep it for as long as the tax rules require. Ask an accountant.
& Example folder headings: "1. Specification and approved sample photo. 2. Supplier chat and invoice. 3. Payment proof and exchange rate. 4. Packing list and box photos. 5. Forwarder's quotation and airway bill. 6. Customs papers and receipt. 7. Arrival check: number, faults, photos. 8. Sales record. 9. Rules checked: date and address." A forwarder says, "Customs is included, no paper." Nneka asks: "Please send a copy of the clearance paper with my goods. If it is not possible, tell me why." He avoids the question twice, so she chooses another. If goods are stopped, or a shop asks where they came from, only papers can answer. Rules about small parcels have changed before and may change again.
x Relying on a video from last year for today's rule.
x Keeping the only evidence in a chat that may disappear.
### Selling the First Batch Honestly
~ Count and test every piece on arrival, and separate faulty ones. Claim within the agreed days.
~ Photograph your own stock in daylight, including its size beside a hand.
~ Write what it does, what it does not do, price, delivery and returns.
~ Record each enquiry and sale, and the reason when someone does not buy.
& Example listing: "Folding phone stand, black or white. 12 × 8 cm folded, fits in a handbag. Holds phones up to 6.8 inches. Not strong enough for tablets. ₦4,500, delivery in Enugu ₦1,000. If the hinge breaks within 14 days, we replace it. 18 in stock today." Pre-order notice: "The next batch is expected between 10 and 25 August. Pay a ₦1,500 deposit. If it is not here by 5 September, you may take your deposit back the same day." After three weeks: 41 enquiries, 14 sales. Reasons for not buying: price 11, wanted a tablet stand 9, other 7. "Not strong enough for tablets" prevented nine returns and shows what to examine next.
x Using the supplier's photographs, which show a better version.
x Taking full payment for a pre-order with no date and no refund rule.
### Deciding What to Do Next
~ Put the plan and the result side by side: cost, days, faults, price, number sold.
~ Calculate the real profit, including your transport and the pieces still unsold.
~ Read the reasons people gave. Decide repeat, change or stop, using the rule you wrote before the order.
~ If you repeat, increase one step only, and put the business money in a separate account.
& Example review: "Plan: ₦2,550 each, 21 days, sell 15 in three weeks. Result: ₦2,833 each, 34 days, sold 14 in three weeks and all 18 in five. Income: 18 × ₦4,500 = ₦81,000. Costs: order ₦51,000, selling 18 × ₦560 = ₦10,080. Profit: ₦19,920 in about ten weeks, before my time. Decision: repeat with one change. Reasons: 1. 14 sold is above my stop rule of 8. 2. Faults 10 percent, so I will pay for a hinge check. 3. Nine people wanted a tablet stand, so I will order 30 phone stands and 5 tablet samples, not 100." The money returns to the business account first. Growth from 20 to 30 can be survived even if the next batch is late.
x Deciding from excitement after one good weekend.
x Changing the product, supplier and quantity at the same time.
`;
