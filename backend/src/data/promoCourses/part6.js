module.exports = String.raw`
# build-apps-with-ai | BAI | Build Websites and Apps With AI: From Idea to Live Product Without Coding Experience | AI App Building | web-development,ai-tools-automation
> Describe what you want in plain English, let AI write the code, and learn to test, fix, secure and publish it. You launch one working app for a real user as your project.

## From Idea to Plan
### What AI Builders Can and Cannot Do
Building by describing what you want is often called vibe coding. You write a request in ordinary language, an AI tool produces the screens and code, you look at the result and ask for changes. A beginner can now make a booking page, a price calculator, a stock list or a small shop dashboard in days. That was not realistic a few years ago.
The tools are fast, but they are not careful. AI can write code that looks finished and still loses data, shows one customer's records to another, or fails when two people press a button together. It does not know your business, your customers or the law unless you tell it. You remain responsible for what you publish, in the same way that a site owner answers for a building even when somebody else laid the blocks.
Choose first projects where a mistake is cheap. A menu page, an event sign-up form or a personal expense tracker is suitable. Avoid apps that hold other people's money, medical records or identity numbers until you have experience or a professional to review the work. Small and working beats large and broken, and a small app teaches you every step you will need later.
* AI writes code quickly, but you must check it.
* You are responsible for the app you publish.
* Start where a mistake costs little.
! List five small problems around you that an app could solve. For each, write who has the problem and what would happen if the app failed. Choose the safest useful one.
### The One-Page Brief
Most poor AI-built apps begin with a poor request. Before you open any tool, write one page. State who will use the app, the one job it must do, the information it needs, the screens, and what it will not do. For example: "Mama Tolu's customers choose a cake size and date, and she receives the order on her phone. No online payment in version one."
Draw each screen on paper as a simple box with its buttons and words. Three to five screens are enough. Then write the main journey as steps: customer opens the link, chooses a size, picks a date, enters a name and number, sees a confirmation. Add what should happen when something goes wrong, such as a date that is already full or a phone number with too few digits.
Finish with a test you can perform. "The app is easy to use" cannot be checked. "Three customers can each place an order in under two minutes on an Android phone without help" can. This page becomes your first prompt, your checklist and your protection when new ideas try to enter. Put extra ideas in a list called Later, and leave them there until the first version works.
* Write the user, the one job, the screens and the limits.
* Plan for mistakes as well as success.
* Keep new ideas in a Later list.
! Write your one-page brief, draw the screens on paper and add three tests that a real person can pass or fail.
? Which first project is the safest choice for a beginner?
+ A sign-up form for a church event
- An app that holds customers' savings
- A clinic's patient records system
- A wallet that sends money between users
= A mistake there is cheap and easy to correct.
? Which statement can be tested?
+ Three customers can order in under two minutes without help
- The app should be modern and very easy to use
- The app will be the best in Nigeria
- Customers will love the design
= It has a number and a result you can observe.
? Where should a good new idea go halfway through version one?
+ Into the Later list
- Straight into the app
- Into a second app started that same day
- Into a message asking the AI to add everything
= Finishing the first version matters more than adding to it.

## The First Version
### Prompting in Small Steps
Paste your brief and ask for a plan before any code: "Read this brief. List the screens, the information to store and any questions you have. Do not build yet." The questions often reveal gaps. Answer them, correct the plan, and only then say "Build the first screen only."
Continue one step at a time. After each step, open the app and try it. If you ask for ten changes at once and something breaks, you will not know which change caused it. A useful change request has three parts: what you see, what you expected and what must stay the same. "The date box accepts yesterday. It should only accept dates from tomorrow. Do not change the layout."
Save a version whenever something works. Most builders keep a history, and code projects can use Git. Give each version a clear name such as "order form working". When a new request makes things worse, go back to the saved version and ask in a different way. Beginners lose days trying to repair a broken version that they could have abandoned in ten seconds.
* Ask for a plan before code.
* Make one change, then test it.
* Save every version that works.
! Build your first screen in four separate requests. Record each request, the result and the version name you saved.
### Making It Work on a Phone
Most of your visitors will arrive on a phone, often with limited data. Test on a real one, not only in a computer window. Text should be readable without zooming, buttons should be large enough for a thumb, and forms should open the right keyboard: numbers for a phone field, letters for a name.
Ask the AI for accessibility directly. Text needs strong contrast with its background. Every form field needs a visible label, not only grey words inside the box that disappear when typing starts. Error messages should say how to fix the problem: "Enter 11 digits, for example 08012345678" helps, while "Invalid input" does not.
Watch the weight of the page. One photo straight from a camera can be 5 MB, which is slow and costs your visitor money. Ask for compressed images of about 200 KB or less, and remove decoration that carries no information. Finally, look at the page as a stranger. Within five seconds, can you tell what it is, who it is for and what to press? If not, change the words before you change the colours.
* Test on a real phone with mobile data.
* Labels and helpful errors prevent lost orders.
* Compress images and remove useless decoration.
! Ask three people to use your app on their own phones while you stay silent. Write down where each one pauses, and fix the most common problem.
? The AI made ten changes and now the app is broken. What should you have done?
+ Asked for one change at a time and tested each
- Written the ten changes in capital letters
- Asked for twenty changes so that more would work
- Avoided saving versions
= Small steps show you which change caused the fault.
? Which error message helps the customer most?
+ Enter 11 digits, for example 08012345678
- Invalid input
- Error 422
- Something went wrong, please try again later or contact support
= It says exactly how to fix the problem.
? A page has six photos of 5 MB each. After compressing them to 200 KB each, how much smaller are the photos in total?
+ 28.8 MB
- 1.2 MB
- 30 MB
- 24 MB
= 6 × 5 MB = 30 MB, and 6 × 0.2 MB = 1.2 MB. The saving is 28.8 MB.

## Information and Accounts
### Storing Information Properly
A screen shows information; a database keeps it. Without one, orders may vanish when the page is refreshed. A database is a set of tables, like sheets in a workbook. A cake shop might have a Customers table and an Orders table. Each order has its own number and points to one customer, so a name corrected once is correct everywhere.
Tell the AI exactly which facts each table holds and the rules for them: the date is required, the quantity is a whole number from 1 to 20, the status is New, Baking, Ready or Collected. Ask for these rules to be enforced by the database or server as well as the form. A form can be bypassed; a rule at the centre cannot be skipped so easily.
Collect as little as you can. If you do not need a date of birth, do not ask for it, because information you never held cannot leak. Under Nigeria's data protection law, people have rights over their personal information, so say why you collect it and how someone can have it removed. Then check two practical things: can you export the records to a file, and is there an automatic backup that you have actually restored once?
* A database keeps records after the page closes.
* Put rules at the centre, not only in the form.
* Collect less, explain why, and test a backup.
! Design two tables for your app with column names, rules and three example rows. Remove one item of personal information you do not truly need.
### Logins and Permissions
Logging in proves who somebody is. Permission decides what they may do. Many AI-built apps get the first right and forget the second. A customer signs in, changes the order number in the web address from 41 to 42, and sees another person's order. The screen looked safe, but the server never asked whether order 42 belonged to them.
Use a trusted login service instead of asking the AI to invent one. Never store passwords as readable text. Then write a permission table: customers see and create their own orders; staff see all orders and change status; the owner also manages staff. Give that table to the AI and ask it to check permission on the server for every request.
Test it like an awkward visitor. Create two customer accounts. Sign in as the first, copy the address of an order, sign out, sign in as the second and open that address. It must refuse. Try the staff page as a customer. Keep secret keys, such as those for payment or AI services, on the server only. Anything sent to the browser can be read by anyone, even when it is hidden from view.
* Login shows identity; permission sets limits.
* Check permission on the server for every request.
* Secret keys never go into the browser.
! Write a permission table for your app, then test it with two accounts and record what each one could open.
? A customer changes 41 to 42 in the address and sees someone else's order. What is missing?
+ A permission check on the server
- A longer password
- A more modern design
- A hidden button
= The server must confirm that the record belongs to the person asking.
? Where should your payment service's secret key be kept?
+ On the server only
- In the page's code, with a misleading name
- In a public file so that the team can find it
- In the browser, but hidden from view
= Anything sent to the browser can be read.
? Why should an order point to a customer record instead of repeating the name each time?
+ A correction in one place is correct everywhere
- It makes the app look more professional
- It hides the name from the owner
- Repeated names are not allowed in Nigeria
= One source for each fact prevents conflicting records.

## Fixing and Testing
### Debugging Without Panic
Errors are normal. Treat each one as a report, not a judgement. First, make it happen again and write the exact steps. "It does not work" is useless; "On Chrome on my Tecno phone, when I choose Saturday and press Order, nothing happens" is something that can be solved.
Then collect evidence. Copy the whole error message, not just the last line. Look at the browser's console or the builder's log. Give the AI the steps, the message, what you expected and the last change you made. Ask for the likely cause before the repair: "Explain what is wrong and how you know. Do not change anything yet." If the explanation does not match what you see, it is guessing.
Be suspicious after two failed repairs. Repeated fixes often pile new faults on the old one. Return to the last working version, describe the goal again and take a smaller step. Watch for repairs that hide the problem, such as removing the error message or deleting the test. When it finally works, ask what caused the fault and add a line to your notes. After ten entries, you will recognise most problems before you ask.
* Reproduce the fault and write exact steps.
* Ask for the cause before the repair.
* After two failed fixes, return to a working version.
! Break something in a copy of your app on purpose. Write a full fault report, then use it to have the problem explained and repaired.
### Testing With Real People
You know where to click, so you are the worst person to judge whether your app is clear. Find five people like your users. Give each a task, not instructions: "Order a cake for next Friday." Then stay quiet. Do not point or explain. Note every pause, wrong turn and question.
Test unhappy cases too. Leave fields empty. Type letters where numbers belong. Press the button twice quickly. Turn off mobile data in the middle and turn it on again. Use a very long name, and a name with an apostrophe such as O'Brien. Try the last item in stock from two phones at once. These cases are where real customers lose orders and money.
Sort what you find by harm, not by how easy it is to fix. A lost order comes before a colour that looks wrong. Suppose four of five testers could not find the date box, and one disliked the logo: move the date box. Fix the top three problems, then test again with two new people. When a whole round produces only small comments, you are ready to launch to a small group, not yet to everybody.
* Give testers a task and stay silent.
* Try empty, wrong, double and offline cases.
* Fix what causes harm before what looks untidy.
! Run a five-person test. Make a table of problems with how many people met each one and how serious it is, then fix the top three.
? Which report will help you or an AI to solve a fault?
+ On Chrome, when I choose Saturday and press Order, nothing happens
- The app is not working at all, please fix it now
- There is a problem somewhere in the order section of the app
- It worked yesterday
= It gives the steps, the place and the result.
? Two attempts at a repair have failed. What is the best next step?
+ Go back to the last working version and take a smaller step
- Ask for the same repair a third time
- Delete the error message
- Launch and wait for customers to report it
= Repeated repairs on a broken version usually add faults.
? You are watching a tester who cannot find the date box. What do you do?
+ Stay quiet and write it down
- Point to it so that the test can continue
- Explain that the box is obvious
- Choose a cleverer tester
= The difficulty is the finding you came for.

## Launch and Care
### Publishing, Domains and Costs
Publishing puts your app on a host, a computer that is always on, and connects it to a name people can type. Free addresses are fine for testing. A real business should own its domain name, registered in the owner's name and email, not in the developer's. Arguments about domains have closed more small websites than hackers have.
Add up the running costs before you promise a price. Typical items are the domain each year, hosting each month, the database, the AI builder's subscription, messages such as SMS, and payment fees. Suppose hosting is ₦9,000 a month, messages ₦4,500 and the domain ₦18,000 a year. The domain is ₦1,500 a month, so the total is ₦15,000 a month before any of your time.
Check the terms of your builder. Can you export the code? Can you move to another host? What happens to the app if you stop paying? Set spending limits on any service that charges by use, because a fault or an attack can run up a bill overnight. On launch day, publish to ten people first. Watch the log, answer quickly and keep the previous version ready so you can return to it within minutes.
* The owner should hold the domain name.
* Count every running cost, including yearly ones.
* Set spending limits and launch to a few people first.
! Prepare a cost sheet for one year of your app and a launch checklist that includes how to return to the previous version.
### Security, Updates and Honest Selling
An app needs care after launch. Each month, update its components, read the error log, test the backup and remove accounts that are no longer needed. Ask the AI for a security review against a known list, such as the OWASP Top 10, and check its claims yourself. For anything that takes payments or stores sensitive details, pay an experienced developer to review it. A few hours of review costs less than one leak.
If you build for clients, say how you work. "I use AI tools to build and I test everything myself" is honest and increasingly normal. Agree in writing on the screens included, the number of revisions, who owns the code and domain, who pays the running costs and what support costs after launch. Take a deposit, and show progress every few days.
Price the result and the care, not the hours the AI saved you. A shop owner is buying orders that no longer get lost, plus someone who answers when it breaks. Never promise that an app will bring a certain income. Keep a one-page handover note for each client: addresses, accounts, costs, how to add staff and who to call. That note is the difference between a project and a professional service.
* Update, check logs and test backups every month.
* Get an expert review for payments and sensitive data.
* Put scope, ownership and running costs in writing.
! Write a one-page client agreement and a handover note for your app, including monthly care tasks and who pays for what.
? Hosting is ₦6,000 a month and the domain is ₦24,000 a year. What is the cost per month?
+ ₦8,000
- ₦30,000
- ₦6,000
- ₦7,200
= ₦24,000 ÷ 12 = ₦2,000, plus ₦6,000 = ₦8,000.
? In whose name should a client's domain be registered?
+ The client's
- The developer's, for easier support
- The AI tool's
- A friend's who understands computers
= The business must control its own address.
? Your app will store payment details. What should you do before launch?
+ Have an experienced developer review it
- Ask the AI whether the app is safe
- Add a padlock picture to the page
- Launch quietly and see whether anyone complains
= Independent review is worth its cost when the risk is high.

@ One Working App for a Real User
Build, test and publish a small app that solves one problem for a real person or business you can speak to.
* One-page brief, paper screens and permission table
* Live link that works on an Android phone, with two test accounts
* Results of a five-person test and the three problems you fixed
* Cost sheet, handover note and tested backup

# scam-and-deepfake-protection | SDP | Scam, Deepfake and Phone Security: Protect Your Money, Family and Business | Online Safety | digital-marketing,virtual-assistance
> Recognise pressure tricks, cloned voices and fake alerts, lock down your phone and accounts, and know what to do in the first hour. You write a safety plan for a family or business as your project.

## How Scams Work
### The Pattern Behind Every Scam
Scams change their clothes, but the body is the same. Someone creates a strong feeling, gives you a reason to hurry, asks for something, and tells you not to check. The feeling may be fear ("your account will be blocked"), hope ("you have been shortlisted"), love, pity or greed. The request is usually money, a code, a password or access to your phone.
Clever people are caught every day, because a scam does not attack intelligence. It attacks attention. It arrives when you are busy, tired or worried, and it uses facts about you collected from social media, leaked lists or an earlier call. So do not rely on being smart. Rely on a habit that works even when you are tired.
Use Stop, Check, Call. Stop: no real bank, employer or relative is harmed by a ten-minute delay. Check: does the message create pressure, ask for a secret or change how you pay? Call: contact the person or company through a number you already have or one from an official source, never the number in the message. Say the words aloud if it helps: "I will call you back." An honest person accepts that. A thief argues.
* Feeling, hurry, request, secrecy: that is the pattern.
* Scams attack attention, not intelligence.
* Stop, Check, then Call on a number you already trust.
! Find three suspicious messages that you or your family received. Mark the feeling, the hurry, the request and the secrecy in each one.
### Scams You Will Meet in Nigeria
Learn the common shapes. A fake bank officer asks for the code just sent to your phone. A "customer" sends a false credit alert and leaves with your goods. A job offer asks for a training or medical fee. An investment group shows daily profits and pays the first small withdrawals so that you add more. A friend's hacked WhatsApp account asks for urgent help.
Each has a simple defence. No bank needs your PIN, password or one-time code, so end the call. Release goods only when the money shows in your own banking app, not in an SMS or on the buyer's screen. Real employers do not charge applicants. High profit with no risk does not exist, and early payments prove nothing, because they are often paid with other victims' money. Check a friend's request with a voice call, and ask something only they would know.
Look at the details too, but do not depend on them. Spelling mistakes used to be a clue. AI now writes perfect messages. A web address deserves more attention: read the part just before the first single slash, from right to left. In secure-login.example-bank.com.verify-ng.co the real site is verify-ng.co, not the bank. When unsure, type the address yourself or use the app.
* Codes and PINs are never shared with anyone.
* Trust your own banking app, not an alert or a screenshot.
* Read a web address from the right, before the first slash.
! Write a one-line defence for each of the five scams above in the language your family uses at home.
? Which request should always end the conversation?
+ Read me the code we just sent you
- Please visit any of our branches
- Please call us back on the number on your card
- Take your time and think about it
= A one-time code is a key. Nobody honest needs it from you.
? A buyer shows you a transfer receipt on their phone. When do you release the goods?
+ When the money shows in your own banking app
- When you have taken a photo of the receipt
- When you receive an SMS alert
- When the buyer calls their bank in front of you
= Receipts and alerts can be faked. Your own balance is the evidence.
? An investment group paid your first two small withdrawals. What does that prove?
+ Nothing, because early payments are part of the trick
- The company is registered
- The profits are real, so a larger deposit is safe
- The risk is now lower
= Early payments build trust and often come from other victims.

## Deepfakes and AI Fraud
### Cloned Voices and False Faces
AI can copy a voice from a short recording and place one person's face on another in a video, sometimes during a live call. So hearing your brother's voice or seeing your manager on a screen is no longer proof. The usual story is an accident, an arrest or a secret business payment, always with a new account number.
You may notice clues: lips slightly out of step, strange blinking, a face that blurs when a hand passes in front, flat emotion, odd pauses or a refusal to turn sideways. Use them as warnings, never as clearance. The tools improve every month, and a poor network can hide every fault. A video with no visible mistakes may still be false.
Protect the decision, not your eyes. Agree on a family code word that is never typed or posted, and ask for it whenever money or danger is mentioned. In a business, set a rule: no new account number and no urgent payment is accepted by voice, video or chat alone; somebody calls back on the saved number, and a second person approves. End the call and ring back yourself. If the person is real, you have lost one minute.
* A familiar voice or face is not proof.
* Clues can warn you, but their absence proves nothing.
* Use a code word and call back on a saved number.
! Choose a code word with your family in person. Practise one pretend emergency call in which someone must ask for it.
### Checking Pictures, Documents and News
Before you share or act on a picture, ask three questions: who published it first, when, and what do other reliable sources say? Search for the image to find earlier copies. Old photographs return with new captions after every flood, election and protest. A true picture with a false story is more common than a made-up picture.
AI pictures sometimes show odd hands, melted lettering, matching faces in a crowd or shadows that disagree. Programs that claim to detect AI content make mistakes in both directions, so treat their score as one opinion. For documents, contact the institution that issued them. A certificate, bank statement or letter of employment can be edited in minutes, but the issuer's own record is much harder to change.
False news spreads because it makes us feel something. If a post makes you furious or delighted, wait before sharing. Look for a named source, a date and a second independent report. Check whether the page copies the name of a known newspaper with one letter changed. If you shared something false, correct it in the same place where you posted it. Nobody loses respect by saying "I was wrong; here is the correct information."
* Ask who, when and what else confirms it.
* Verify documents with the institution that issued them.
* Strong emotion is a reason to wait.
! Take one viral picture and trace its earliest copy. Write what the caption claims, what you found and how certain you are.
? Your manager's face appears on a video call and asks for an urgent transfer to a new account. What do you do?
+ End the call and ring the manager's saved number
- Transfer, because you can see the face
- Ask the caller to smile
- Transfer half and wait
= A face on a screen can be faked. A saved number is a separate check.
? You see no visual mistakes in a video. What does that tell you?
+ It is not proof that the video is real
- The video must be genuine
- The video was made by a professional journalist
- It was recorded on a new phone
= Good fakes have no obvious faults.
? What is the most reliable way to check a certificate?
+ Ask the institution that issued it
- Look closely at the stamp
- Run it through an AI detector
- Compare its colours with another certificate from the same year
= The issuer's record is harder to alter than a picture.

## Your Phone
### Locking Down the Device
Your phone holds your bank, your messages and your identity. Start with the lock. Use a six-digit PIN or longer, not a birthday, and add fingerprint or face unlock for convenience. Set the screen to lock within a minute. Hide message contents on the lock screen, so that a thief cannot read a code without unlocking the phone.
Add a PIN to your SIM card through the phone's settings, after noting the default PIN and the unlock code from your network. Without it, a thief can place your SIM in another phone and receive your codes. Turn on the service that finds, locks or erases a lost phone, and test it from a computer. Write down the phone's IMEI number, which appears when you dial *#06#, and keep it at home.
Update the system and apps when asked, because many attacks use old faults that have already been repaired. Install apps from the official store only. An app file sent through WhatsApp or a link, even one that seems to come from your bank, can read your messages and control your screen. Back up photos and contacts weekly. Then a stolen phone becomes an expense, and not a disaster.
* Use a strong PIN and hide codes on the lock screen.
* Add a SIM PIN and turn on the find-my-phone service.
* Update, back up and install only from the official store.
! Complete all the steps on your own phone. Then lock it from another device to prove that the lost-phone service works.
### Apps, Permissions and Privacy
Each app asks for access: camera, microphone, contacts, location, messages. Ask whether the request fits the job. A map needs location; a torch does not need your contacts. Open the permission settings, look at each type and remove what makes no sense. Choose "only while using the app" for location. Be most careful with accessibility access and screen sharing, because they allow another program or person to see and press things for you.
Loan apps deserve special care. Some have taken a borrower's contacts and shamed them to friends and employers. Check whether a lender is on the regulator's approved list before you install, and refuse any lender that demands your contacts. Uninstalling the app does not delete information it has already copied.
Share less in public. A birthday, a mother's maiden name, a school and a travel date answer many security questions. Do not post your NIN slip, bank card, boarding pass or a child's school. Avoid banking on public Wi-Fi, and use mobile data for money. Before you sell or repair a phone, back it up, sign out of your accounts and reset it. For a repair, remove the SIM and memory card, or watch the work being done.
* Permission should match what the app does.
* Never share your screen with someone who called you.
* Reset a phone before you sell it.
! Review the permissions of every app that can use your messages, contacts, microphone or accessibility. Record what you removed and why.
? Why add a PIN to the SIM card?
+ A thief cannot use your SIM in another phone to receive codes
- It makes calls cheaper
- It protects your photos from being deleted
- It improves the network signal
= Many accounts are reset through codes sent to the SIM.
? A caller asks you to install an app so that they can "see your screen and help". What do you do?
+ Refuse and end the call
- Install it, but watch closely
- Install it and close your banking app first
- Ask for the caller's staff number and continue
= Screen sharing can show codes and allow control of your phone.
? Which permission request fits the app?
+ A map asks for your location while you use it
- A torch asks for your contacts
- A calculator asks to read your messages
- A wallpaper app asks for accessibility access
= A map needs to know where you are to do its job.

## Accounts and Payments
### Passwords, Codes and WhatsApp
The most damaging habit is one password for everything. When a small website is robbed, thieves try the same email and password on banks, email and social media. Use a different password for each account and let a password manager remember them. For the few you must remember, use four or five unrelated words. Length beats strange symbols.
Protect your email first, because it can reset nearly everything else. Turn on two-step verification. An authenticator app or a passkey is stronger than SMS, but SMS is better than nothing. Save the recovery codes on paper. A passkey uses your phone's lock instead of a password, and it will not work on a false website, which makes it a strong choice where it is offered.
On WhatsApp, turn on two-step verification in the account settings and add a recovery email. Never forward a six-digit code, whatever the story, even to a friend: their account may already be stolen. Check Linked Devices each month and sign out of anything you do not recognise. If you lose the account, register your number again at once, tell your contacts by another route, and warn them not to send money.
* Use a different password everywhere, kept in a manager.
* Secure your email first, with two-step verification.
* Check WhatsApp's Linked Devices every month.
! Change the password on your email, turn on two-step verification for email and WhatsApp, and store the recovery codes on paper.
### Paying and Being Paid Safely
Before you transfer, read the account name that appears. If it does not match the person or business, stop. Send a small amount first to a new supplier, confirm by a call to a known number, then send the rest. For online shopping, prefer a payment page or card with protection to a direct transfer, and pay on delivery where that is offered.
Limit the damage in advance. Keep a separate account with a small balance for daily payments and online purchases. Set daily transfer limits as low as you can live with. Turn on alerts for every transaction. Save your bank's official fraud number in your contacts, and learn the code or menu that blocks your account from another person's phone. These take fifteen minutes now, and may be impossible to find in a panic.
Traders need a rule that staff can follow without feeling rude: "We release goods when it shows in our account." Print it at the counter. Train staff that a customer who is offended by checking is a warning. Match sales to the bank record every evening. If you take POS withdrawals, confirm approval on your own machine or app before you count the cash. A polite rule protects your worker from pressure as much as your money.
* Read the account name before you send.
* Keep daily money separate and limits low.
* Confirm receipts in your own account every time.
! Set transfer limits, save the fraud number, and write a counter sign for a shop that explains the payment rule politely.
? Which account should you protect first?
+ Your main email
- Your music app
- A shop you used once
- An old game
= Email can reset the passwords of the others.
? You are paying a new supplier ₦200,000. What is the safest order?
+ Read the name, send a small amount, confirm by call, send the rest
- Send everything at once so that the supplier respects you
- Send the money, then ask for the account name
- Send it to a relative's account, as the supplier asks
= Small steps limit the loss if something is wrong.
? Why keep a separate account with a small balance for daily payments?
+ A thief can reach only that balance
- It earns more interest
- It avoids all bank charges
- It hides money from your family
= Separating money limits the damage.

## When It Happens, and Helping Others
### The First Hour
If money has gone, speed matters more than shame. Call your bank at once on its official number or through its app. Ask them to block the account or card, report the transaction as fraud and contact the receiving bank. Ask for a complaint number, then send the same facts in writing. Banks have deadlines for reports, and stolen money often moves within minutes, so do not wait for morning.
Next, protect what is left. From another device, change the password of your email and bank, sign out all sessions and remove unknown devices. If your SIM stopped working without warning, contact your network, because someone may have moved your number. If you installed an app at a stranger's request, disconnect the phone from the internet before you do anything else.
Keep evidence. Save screenshots with dates, phone numbers, account numbers, web addresses and receipts, and do not delete the chat. Report to the police, including the national cybercrime centre, and quote the bank's complaint number. Then beware of the second scam: "recovery agents" who contact victims and promise to return the money for a fee. No honest investigator asks for payment first. Results are uncertain, but an early, complete report gives you the best chance.
* Call the bank first, within minutes.
* Secure email, bank and SIM from another device.
* Keep evidence and refuse paid "recovery agents".
! Write a first-hour card with your bank's fraud number, blocking steps, network number and the evidence to save. Keep a paper copy at home.
### Teaching Your Family and Team
Protection fails at the weakest and kindest person: a parent who answers every call, a new cashier, a child with a shared tablet. Teach without mocking. Someone who fears being laughed at will hide a mistake, and hidden mistakes cost more. Say clearly: "If something goes wrong, tell me at once. I will not be angry."
Teach by practice, not lecture. Show one example, ask what feels wrong, and rehearse the sentence "I will call you back." Ten minutes a month is better than one long talk. For older relatives, set up the phone together: large text, low limits, blocked unknown apps and a saved contact named "Call me first". For children, agree on what may be posted and who may message them.
In a business, write one page: who may approve payments, how account changes are confirmed, what staff do with a suspicious message, and who to tell. Test it with a harmless practice message that you have agreed with the owner, and praise those who report it. Never use real fear or private information in a test. Count reports as success. A team that reports ten false alarms will also report the real one.
* Remove shame, so that people report quickly.
* Practise short examples often.
* Write one page of payment and reporting rules.
! Teach one ten-minute session to your family or team. Record what they already knew, what surprised them and what you will repeat next month.
? You have just discovered a fraudulent transfer at 11 pm. What do you do first?
+ Call the bank's fraud line at once
- Wait for the branch to open
- Post about it on social media
- Send the thief a message threatening arrest
= The money may still be stopped, and minutes matter.
? Someone offers to recover your stolen money for a ₦30,000 fee. What is most likely?
+ It is a second scam
- It is a normal police service
- It is the bank's refund department
- It is a lawyer's standard practice
= Victims are often targeted again by false recovery agents.
? A cashier admits that she clicked a bad link. How should the owner respond?
+ Thank her and act on it immediately
- Shout, so that others learn
- Take the loss from her salary
- Say nothing and hope that it was harmless
= Quick, safe reporting limits the damage and encourages others.

@ Safety Plan for a Family or Business
Write and test a complete safety plan for a real household or small business, with the agreement of the people involved.
* Risk list with the five most likely scams and a defence for each
* Completed phone, account and payment checklist for at least two people
* First-hour card and one page of payment and reporting rules
* Notes from a ten-minute training session and one agreed practice test

# ethical-hacking-for-beginners | EHB | Ethical Hacking and Penetration Testing: Find Weaknesses Legally and Report Them Well | Cybersecurity | web-development
> Learn how professional testers get permission, build a practice lab, find common weaknesses and explain how to fix them. You test a deliberately weak practice app in your own lab as your project.

## Law, Ethics and Permission
### What Ethical Hackers Do
A penetration tester is paid to look for weaknesses before a criminal does, and to explain how to repair them. The technical skill may look similar to an attacker's. The difference is permission, purpose and care. A tester agrees on what may be touched, avoids harm, protects anything seen and gives the owner a clear report.
The work is less dramatic than films suggest. Much of it is preparation, note-taking, careful checking and writing. A common engagement has five stages: agree on the scope, gather information, look for weaknesses, prove safely that they matter, and report. Afterwards, the tester may return to confirm that the repairs work. Clients pay for the last two parts, because a weakness that nobody understands is never fixed.
There are related roles. A vulnerability assessor lists weaknesses broadly. A penetration tester shows what a few of them could lead to. A defender, often in a security operations centre, watches for attacks and responds. A secure developer prevents faults in the first place. You do not have to choose now, but notice that every role needs patience, honesty and good writing. A person who cannot be trusted with a client's secrets has no career here.
* Permission, purpose and care separate testers from criminals.
* The report is what the client pays for.
* Trust and clear writing matter as much as tools.
! Read two job adverts for security testers. List the technical skills, the writing skills and the evidence of honesty that each one asks for.
### Permission, Scope and the Law
Entering a computer system without permission is a crime in Nigeria under the Cybercrimes Act, and in most other countries. Good intentions are not a defence you should rely on. "I only wanted to help them" does not replace the owner's written agreement. Testing a school portal, a bank or a neighbour's Wi-Fi without permission can end your career before it starts.
Permission must be written and must come from someone with the right to give it. The document should name the systems included and excluded, the dates and hours, the methods allowed, the emergency contact, how data will be protected and what happens if something breaks. Check hosting too: the client may own the website but not the server under it, and the hosting company may have its own rules.
Stay inside the line even when you see something interesting beyond it. If you find another system through a link, stop and ask. If you see personal records, look at the least needed to prove the problem, do not copy them, and tell the client. If you find signs that a real criminal is already inside, stop testing and call the emergency contact. When in doubt, the question is simple: could I show this step to the client and a judge without embarrassment?
* No written permission means no test.
* The scope names what is included, excluded and when.
* Stop and ask when you reach the edge.
! Write a one-page permission and scope document for testing a friend's practice website, including exclusions and an emergency contact.
? You notice a weakness in your university's portal without having permission to test it. What should you do?
+ Stop, and report what you saw through an official contact
- Test further so that your report is complete
- Post it online to force a repair
- Change your friend's result to prove it
= Going further without permission is illegal, whatever your purpose.
? Who can give valid permission for a test?
+ Someone with authority over the system, in writing
- Any member of staff who is friendly
- A customer who uses the website every day
- Nobody, because testing is always illegal
= Authority and writing protect both sides.
? During a test you reach a system that is not in the scope. What do you do?
+ Stop and ask the client
- Continue, because it belongs to the same company
- Test it quickly and mention it later
- Test it at night
= The agreement covers only what it names.

## Lab and Foundations
### Building a Safe Practice Lab
You learn by practice, and you practise only on systems you own or that were made for it. A lab is a small private network inside your computer. Install a virtual machine program, create one machine for testing and another that is deliberately weak, and connect them on a network that cannot reach your home or the internet.
Free training targets exist for this purpose. OWASP Juice Shop is a pretend online shop full of planned faults. OWASP WebGoat teaches with lessons. Several legal websites offer practice machines with written permission to attack them. Kali Linux collects common testing tools, but you do not need it on the first day. A computer with 8 GB of memory can run a modest lab. If yours is weaker, use a training site in your browser.
Protect yourself. Never place a weak machine on a public network. Take a snapshot, a saved copy of the machine, before each exercise, so that you can return to a clean state. Keep a notebook: date, target, command, result, meaning and next step. Professional testers write as they work, because a finding they cannot repeat is a finding they cannot prove. Begin that habit when nobody is watching.
* Practise only on your own lab or legal training sites.
* Keep weak machines off public networks.
* Take snapshots and notes from the first day.
! Set up one legal training target, on your computer or on a training site. Record its address, who permits the testing and how you will reset it.
### How Networks and Websites Talk
You cannot find what is wrong until you know what is normal. Devices have IP addresses, like house addresses. Services listen on ports, like numbered doors: web pages usually on 80 and 443, secure remote login on 22. A firewall decides which doors are open to whom. DNS turns a name such as example.com into an address.
A website conversation has a request and a response. The browser sends a method, such as GET to read or POST to send, along with a path, headers and sometimes data. The server returns a status: 200 for success, 302 for go elsewhere, 401 for please sign in, 403 for not allowed, 404 for not found and 500 for a fault on the server. A cookie helps the server remember who you are between requests.
Watch it happen. Open your browser's developer tools, choose the network section, load your own practice site and read three requests. Notice what the browser sends and what you could change before it is sent. That one idea explains a large share of web weaknesses: the server must never believe something only because it came from its own page. A visitor controls everything on their side of the connection.
* Addresses find machines; ports find services.
* Learn the common status codes.
* A server must check everything the visitor sends.
! Record three requests and responses from your practice site. Label the method, path, status and cookie, and explain each in one sentence.
? What does the status code 403 tell you?
+ The server understood but does not allow it
- The page was not found
- The request succeeded
- The server has crashed
= 403 means that access is refused.
? Which target is suitable for a beginner's practice?
+ OWASP Juice Shop on your own computer
- Your internet provider's customer portal
- A small shop's live website that looks old
- A government website, tested gently
= It is made for practice, and you control the machine.
? Why take a snapshot before an exercise?
+ To return the machine to a clean state
- To hide your activity
- To make the computer faster
- To share the results on social media
= Exercises often break things, and a clean start makes tests repeatable.

## Finding Weaknesses
### Gathering Information
Testing begins by listing what exists. You cannot protect or test a system that nobody remembers. With the client's list as your guide, record the web addresses, login pages, forms, file uploads, connected services and software versions. Forgotten test sites and old admin pages are common findings, because nobody updates them.
Some information is already public: the company's own pages, job adverts that mention its software, public registers and domain records. Looking at published information is generally lawful, but keep to what the engagement needs. Do not collect private details about staff simply because you can find them. Note where each fact came from and the date, so that your client can remove what should not be public.
Then draw a map. Put each page or service in a box, with arrows for how data moves, and mark where trust changes: visitor to customer, customer to staff, website to payment company. Weaknesses gather at those borders. For every border, ask what is checked, by whom, and what happens if the check is skipped. A tidy map saves hours, and it often shows the client something they did not know they had.
* List everything in scope before testing anything.
* Record the source and date of each fact.
* Weaknesses gather where trust changes.
! Map your practice app: pages, forms, roles and data flows. Mark at least four trust borders and write one question for each.
### Scanning and Confirming
A scanner checks many things quickly: open ports, old versions, missing settings and known faults. In your lab, a port scanner such as Nmap can show which services your own practice machine offers, and a web scanner can suggest problems for you to examine. Outside your lab, scan only what the scope names, at the agreed times, because heavy scanning can slow or stop a fragile service.
Scanners make two mistakes. A false positive reports a problem that is not there. A false negative misses one that is. So each result is a question, not an answer. Read what the tool based its opinion on, repeat the check by hand and look for a second sign. If a scanner says that software is old, confirm the version, then check whether the supplier has already repaired that fault in the same version number.
Rank what remains by real risk: how likely it is to be used, how much harm would follow, and what is exposed. A serious fault on a public login page outranks the same fault on a locked test machine. Suppose a scan lists 40 items, and you confirm 10. Reporting 10 true findings in order is useful. Pasting 40 raw lines into a document is not a penetration test, and experienced clients know the difference.
* A scanner's result is a question to confirm.
* Scan only within the scope and the agreed hours.
* Rank by likelihood, harm and exposure.
! Scan your own practice machine. Choose five results, confirm or reject each by hand and write the evidence for your decision.
? A scanner lists 40 items. You confirm that 10 are real. What percentage were not confirmed?
+ 75%
- 25%
- 30%
- 40%
= 30 of 40 were not confirmed, and 30 ÷ 40 = 0.75.
? What is a false positive?
+ A reported problem that does not exist
- A real problem that the tool missed
- A problem that has already been repaired by the client
- A positive review from a client
= The tool raised an alarm where there was no fault.
? Which weakness should be repaired first?
+ A serious fault on a public login page
- The same fault on a locked test machine
- A missing colour on a button
- A spelling mistake in an error message
= It is easy to reach and the harm would be great.

## Common Weaknesses
### Weaknesses in Web Applications
The OWASP Top 10 is a respected list of common web risks. Broken access control is a leading example: the app knows who you are, but forgets to check what you may open. In your practice app, sign in as one user and request another user's record. If it appears, the repair is a permission check on the server for every record.
Injection happens when an app mixes a visitor's words with its own instructions, so that text is treated as a command. The repair is to keep them separate, by using prepared database queries and by encoding text before showing it on a page. You do not need to memorise attack strings. Understand the cause, and you will recognise it in a search box, a login form or a file name.
Look also for faults in design. Can a discount code be used twice? Can a quantity be negative? Can someone skip the payment step by opening the final page directly? No scanner understands your client's business rules, which is why human testers are still needed. For each weakness, write the cause, the smallest safe proof, the likely harm and the repair. If you cannot explain the repair, you have not finished learning the weakness.
* Broken access control: identity is checked, permission is not.
* Injection: a visitor's text is treated as a command.
* Test business rules that no scanner understands.
! In your practice app, find one access control weakness and one business rule weakness. Write the cause, safe proof, harm and repair for each.
### Passwords, People and Settings
Many break-ins need no brilliant trick. They use a password that was leaked elsewhere, a default login that nobody changed, a storage folder left open to the public or an update that was postponed for a year. These are dull, common and cheap to repair, so check them early.
Good defences are well known. Require long passwords and block those already known to be leaked. Limit repeated attempts. Turn on two-step verification, first for administrators and email. Store passwords only as slow, salted hashes, so that a stolen list is hard to use. Close accounts on the day a worker leaves. Give each account the least access that its job needs.
People are part of the system, but be careful with them. Tests that imitate a deceptive message need specific written approval from senior management, must avoid cruel topics such as salaries or illness, and should never lead to punishment of individuals. Report results as percentages for a group, not as names. If 12 of 60 staff clicked and 24 reported the message, the useful figure is that 40 percent reported it. Your aim is to raise that number, with better training and simpler reporting.
* Check default passwords, open storage and late updates early.
* Two-step verification and least access prevent much harm.
* Test people only with approval and with kindness.
! Write a ten-point settings checklist for a small business and apply it to your own lab. Mark each item as pass, fail or not relevant.
? An app shows another user's invoice when a number in the address is changed. What is this weakness called?
+ Broken access control
- Injection
- A weak password
- A denial of service
= The app did not check whether the record belongs to the user.
? What is the main repair for injection into a database query?
+ Keep instructions and visitors' text separate
- Use a longer web address
- Hide the search box from ordinary visitors
- Ask visitors to be honest
= Prepared queries stop text from being treated as a command.
? Of 60 staff, 24 reported a practice message. What percentage reported it?
+ 40%
- 24%
- 20%
- 60%
= 24 ÷ 60 = 0.4, or 40%.

## Reporting and Career
### Writing a Report That Gets Things Fixed
A report has two kinds of readers. The owner wants to know how bad it is, what it could cost and what to do first. The technical team wants exact steps and a repair. Begin with one page in plain language, without jargon, and then give the detail. State the scope, dates and limits, so that nobody believes that everything was tested.
Write each finding in the same shape: title, risk level, where it is, how to repeat it, evidence, likely harm, repair and how to confirm the repair. "Customers can read other customers' invoices" is a better title than "IDOR in endpoint". Hide personal details in screenshots. Give a repair that fits the client: a small shop may need a changed setting this afternoon and a larger improvement next quarter.
Be fair. Say what was done well. Do not exaggerate a small fault to look clever, and do not soften a serious one to be liked. If you find something dangerous during the test, call the client the same day and do not wait for the report. Send the document in protected form, agree on when your copies will be destroyed, and offer a second check after repairs. That second check is where trust, and repeat work, is built.
* Start with one plain page for the owner.
* Use the same shape for every finding.
* Report dangerous faults the same day.
! Write a full report with a one-page summary and three findings from your lab. Ask someone who is not technical to explain the summary back to you.
### Starting a Legal Career
Employers want evidence. Build a small portfolio: lab reports, notes on practice machines you completed on legal platforms, a checklist you wrote, or a fix you contributed to an open project. Publish write-ups only where the platform's rules allow it, and never publish anything about a real client. One clear report says more than ten tool names on a CV.
Certificates can help you pass a first filter. Compare the cost, the exam style and how often local adverts ask for each one before you pay. Many people enter through related jobs, such as IT support, networking, software development or a security operations team. Those jobs teach what normal looks like, and that knowledge is what makes a good tester.
Bug bounty programmes invite people to report weaknesses under published rules. Read the rules fully, stay within them and do not treat rewards as a salary: many reports earn nothing, because someone else found the fault first. Beware of anyone who asks you to "recover" a social media account, spy on a partner or change a school result. These requests are crimes, and often traps. Your name is your main asset. Refuse in one sentence, and move on.
* A clear report is the best portfolio item.
* Related IT jobs are a realistic way in.
* Refuse illegal requests, whoever asks.
! Prepare a portfolio page with one lab report, a short statement of your ethics and a six-month learning plan with costs.
? Which finding title is clearest to a business owner?
+ Customers can read other customers' invoices
- IDOR in the invoice endpoint
- Medium severity issue number 7
- Improper authorisation of object references in the application
= It says what can happen, in ordinary words.
? You find that anyone can download the client's full customer list. When do you tell the client?
+ The same day, through the agreed contact
- In the final report next month
- After you have downloaded a complete copy
- When they ask how the test is going
= Serious exposure cannot wait for paperwork.
? A stranger offers ₦100,000 to open his partner's email. What do you do?
+ Refuse, because it is a crime
- Accept if he shows a marriage certificate
- Ask for a higher fee
- Accept, but do not read the messages
= Marriage does not give permission to enter another person's account.

@ Penetration Test of Your Own Lab
Complete a full, permitted test of a deliberately weak practice application that you control, and report it as a professional would.
* Written scope and permission, with exclusions and reset plan
* Application map with trust borders and dated notes
* Five confirmed findings, each with safe evidence, harm and repair
* One-page summary for an owner and proof that one repair works
`;
