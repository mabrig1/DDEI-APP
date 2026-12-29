// One "What would you do?" decision per lesson. Format: see ./decisions.js.
module.exports = String.raw`
# build-apps-with-ai
### What AI Builders Can and Cannot Do
% A cooperative asks you to build its savings app with AI as your very first project. What do you say?
+ Offer to build its meeting sign-up page first | You learn on something where a mistake costs nothing, and they see how you work.
- Agree, because AI will handle the difficult parts | AI can miss a fault that loses people's savings, and you would answer for it.
- Agree, but warn them that it may contain mistakes | A warning does not return anybody's money.
### The One-Page Brief
% Halfway through version one, the baker asks for loyalty points and a chat feature. What do you do?
+ Write both on the Later list and finish the order form | She gets something useful soon, and nothing is forgotten.
- Add both quickly while the AI is already open | Each addition can break what works and delay the launch.
- Tell her that the brief can never change | A plan can change. It should just happen after the first version works.
### Prompting in Small Steps
% The last request broke the menu page. The version from ten minutes ago worked. What next?
+ Return to that version and ask in a smaller step | You lose ten minutes instead of an evening.
- Keep asking for repairs until it works again | Repairs on a broken version often add new faults.
- Start the whole app again | You would throw away everything that already works.
### Making It Work on a Phone
% Your page loads slowly on your neighbour's phone. It has eight large photos. What do you try first?
+ Compress the photos and test again | Heavy pictures are the usual cause, and smaller files also save the visitor's data.
- Ask visitors to use faster internet | They will leave instead.
- Remove the photos and all the product details | Speed improves, but customers cannot see what they are buying.
### Storing Information Properly
% Your order form asks for a date of birth, but nothing in the app uses it. What do you do?
+ Remove the question | Information that you never collect cannot leak.
- Keep it, because it may be useful one day | You would be protecting a risk with no benefit.
- Make it optional and explain nothing | Many people will still fill it in, and you will still have to protect it.
### Logins and Permissions
% A tester changes a number in the address and opens another customer's order. How do you fix it?
+ Check on the server that each order belongs to the person asking | The rule then works for every address and every page.
- Make the order numbers longer and harder to guess | Guessing is harder, but anyone with the link still gets in.
- Hide the address bar | The request can be sent without it.
### Debugging Without Panic
% The AI says, "Fixed!", but the button still does nothing. What do you send next?
+ The exact steps, the full error and a request to explain the cause first | Good evidence leads to the real fault.
- "Still not working, try again" | It has nothing new to work with, so it will guess.
- A longer list of other things to fix as well | More changes make the cause harder to find.
### Testing With Real People
% Your tester presses the wrong button and looks at you for help. What do you do?
+ Smile, say nothing and write it down | Real customers will not have you beside them. The pause is your finding.
- Show the right button, so that the test can finish | You have hidden the problem you came to discover.
- Explain why the design makes sense | The page should explain itself.
### Publishing, Domains and Costs
% A client says, "Just register the domain in your own name. It is easier." What do you reply?
+ I will help you register it in your name and email | The business keeps control, and you avoid a quarrel later.
- Agree, and mention it in the invoice | If you fall out or fall ill, they could lose their address.
- Agree, and charge a yearly fee for keeping it | It earns money, but it holds their business in your hands.
### Security, Updates and Honest Selling
% A shop owner asks, "Will this app double my sales?" How do you answer?
+ It will stop orders from getting lost. I cannot promise a sales figure | It is true, and it is still a good reason to buy.
- Yes, most of my clients see that | You cannot support it, and an unhappy client will remember it.
- Yes, if you also pay for my marketing package | A promise with a condition is still a promise that you cannot keep.

# scam-and-deepfake-protection
### The Pattern Behind Every Scam
% A caller says that your account will be blocked in five minutes unless you act now. What do you do?
+ End the call and ring the number on your bank card | You reach the real bank, and a short delay harms nobody.
- Stay on the line and ask for the caller's name and staff number | A thief will happily invent both.
- Answer only the easy questions | Small facts help them to sound real the next time.
### Scams You Will Meet in Nigeria
% A company offers you a job today and asks for ₦15,000 for training materials. What do you do?
+ Refuse, and look up the company through its official contacts | Real employers do not charge applicants.
- Pay, because the salary will cover it | The job usually disappears together with the money.
- Offer to pay half now | Half is still a loss, and it marks you as willing to pay.
### Cloned Voices and False Faces
% Your sister's voice calls from a new number, crying, and needs ₦80,000 for a hospital. What first?
+ End the call and ring her usual number | One minute tells you whether it is really her.
- Send the money first and ask later, because it is urgent | The hurry is the tool. Transfers are hard to reverse.
- Listen carefully for mistakes in the voice | A cloned voice may have no mistakes that you can hear.
### Checking Pictures, Documents and News
% A shocking photo of a flood "in Onitsha today" reaches your group. What do you do before sharing?
+ Search for an earlier copy and a named news source | Old pictures often return with new captions.
- Share it with the words "forwarded as received" | You have still spread it, and people trust you.
- Zoom in to look for signs of AI | A real photograph can still carry a false story.
### Locking Down the Device
% Your bank "sends" a new app file through WhatsApp. What do you do?
+ Ignore the file and check the official app store | Banks do not deliver apps in chats. This one may read your codes.
- Install it, because the logo is correct | A logo can be copied in seconds.
- Install it on an old phone to test it | It may still steal whatever that phone can reach, including your SIM's codes.
### Apps, Permissions and Privacy
% A loan app will not continue unless it can read your contacts. What do you do?
+ Refuse, and look for a lender on the approved list | Your contacts can be used later to shame you.
- Allow it now and remove the permission afterwards | It can copy everything in the first second.
- Allow it, since you intend to repay on time | Your friends' details would still be in its hands.
### Passwords, Codes and WhatsApp
% A friend writes, "I sent a six-digit code to your phone by mistake. Please forward it." What do you do?
+ Do not send it, and call the friend | The code opens your account, and your friend's may already be stolen.
- Send it, because you know this person | You know the friend, but not who is typing.
- Send only the first three digits | They will ask for the rest with a better story.
### Paying and Being Paid Safely
% A customer is angry that you will not release the goods before the money shows in your app. What do you do?
+ Stay polite and wait for it to show | An honest customer loses a few minutes. You could lose the goods.
- Release them, because the SMS alert has arrived | Alerts can be faked. Your balance cannot.
- Release half of the goods | You would still lose half of them.
### The First Hour
% At 11 pm you see a transfer that you did not make. What is your first step?
+ Call the bank's fraud line and ask them to block the account | Stolen money moves within minutes.
- Visit the branch early in the morning | By then it may have passed through several accounts.
- Post the thief's account number online | It does not stop the money, and it may warn them.
### Teaching Your Family and Team
% Your father admits that he gave a caller his card details. What do you say first?
+ "Thank you for telling me. Let us call the bank now." | He will tell you again next time, and you can still act.
- "How could you do that? I warned you!" | He may hide the next mistake, and time is passing.
- "Do not worry, it is probably nothing." | It feels kind, but it wastes the minutes that matter.

# ethical-hacking-for-beginners
### What Ethical Hackers Do
% You found a serious fault. The client's manager does not understand your explanation. What do you do?
+ Explain what could happen to customers, in ordinary words | A fault that nobody understands is never repaired.
- Send more technical detail | It was already too technical.
- Demonstrate it on a real customer's account | You would harm somebody in order to win an argument.
### Permission, Scope and the Law
% A shop owner says on the phone, "Go on, test my website tonight." What do you do?
+ Ask for a short written agreement that names the site and times | It protects both of you, and it takes ten minutes.
- Begin, because the owner said yes | If anything breaks, you cannot prove what was agreed.
- Begin with the gentle tests only | Without a written scope, even gentle tests are a risk.
### Building a Safe Practice Lab
% A friend suggests practising on an old, forgotten company website. What do you say?
+ No. We can use a training target in our own lab | It teaches the same skill, and it is legal.
- Yes, because nobody uses it any more | It still belongs to someone, so entering it is still a crime.
- Yes, if we only look | Looking inside without permission is already unauthorised access.
### How Networks and Websites Talk
% A form lets you choose a quantity from 1 to 5. Your lab request sends 500, and the server accepts it. What does it show?
+ The server trusted the page and did not check for itself | The limit must be enforced on the server.
- The browser is faulty | The browser did what it was told. A visitor controls that side.
- Nothing, because ordinary customers cannot do that | Anyone with free tools can change a request.
### Gathering Information
% While mapping a client's site, you find staff members' home addresses on another website. What do you do?
+ Leave them out, and tell the client that they are public if it matters | Collect only what the engagement needs.
- Save them all in case they are useful | You would now have to protect private details that you never needed.
- Visit the addresses to confirm them | It is frightening, and it is far outside the scope.
### Scanning and Confirming
% Your scanner reports a critical fault, but your check by hand finds nothing. What do you write?
+ That the result was not confirmed, with your evidence | The client can trust what you do report.
- That it is critical, to be safe | They may spend money on a fault that does not exist.
- Nothing, because it makes the tool look bad | A short note stops the next person from repeating the work.
### Weaknesses in Web Applications
% In your lab shop, a quantity of minus 2 lowers the total price. What kind of fault is it?
+ A business rule that the server does not check | Scanners rarely notice it, so a human tester is valuable.
- A design problem that customers will never find | Someone will try it, and then share it.
- A weak password problem | The login has nothing to do with it.
### Passwords, People and Settings
% After a practice message, the manager wants the names of the staff who clicked. What do you do?
+ Give group figures, and suggest short training | People report sooner when they are not afraid.
- Send the list, because the client is paying | Staff will hide the next mistake, and the business becomes less safe.
- Say that nobody clicked | A false report helps no one, and it ends your good name.
### Writing a Report That Gets Things Fixed
% On the first day, you find that customers' records are open to anyone. The report is due in three weeks. What now?
+ Call the agreed contact today | Every day of waiting exposes real people.
- Save it as the strongest finding in the report | It would impress them, but the harm could happen this week.
- Fix it yourself at once | You were asked to test. A change without approval may break something.
### Starting a Legal Career
% A relative asks you to open her husband's WhatsApp, "just this once". What do you say?
+ No, that is a crime. I can help you to secure your own phone | You stay honest, and you still offer something useful.
- Yes, because she is family | It is still unauthorised access, and your career would carry the risk.
- Explain how somebody else could do it | You would be helping with the same offence.

# cloud-computing-for-beginners
### Renting Computers by the Minute
% A church needs a three-page website with service times. What do you suggest?
+ Simple hosting that looks after the machine | It is cheap, and nobody has to update a server.
- A powerful virtual machine, in case it grows | They would pay for power they do not use, and for care nobody gives.
- A computer in the church office | It stops with every power cut.
### Regions, Reliability and Shared Duty
% You must choose a region for a shop with customers in Enugu. How do you decide?
+ Test the delay from two or three regions with a phone in Enugu | You learn what customers will really feel.
- Choose the nearest one on the map | Internet cables do not follow the shortest line on a map.
- Choose the one with the lowest price | It may be cheap, but slow for every customer.
### Servers, Functions and Containers
% A report must be made once every night and takes one minute. Where should it run?
+ In a function that starts on a timer | You pay for about a minute a day.
- On a machine that runs all day | You pay for 1,439 idle minutes.
- On your laptop, before you go to bed | One missed night and there is no report.
### Storage and Databases
% Customers must be able to download their own invoices. How do you store the files?
+ Privately, with a link that expires after a few minutes | Only the right person gets it, and an old link is useless.
- Publicly, with long file names | Anyone who receives the link can open it for ever.
- Publicly, but not listed on the website | Hidden is not the same as private.
### Publishing a Website
% You are about to change the domain settings of a business that uses its email all day. What first?
+ Copy the current settings, and change one record at a time | If something fails, you can put it back in a minute.
- Delete the old records to avoid confusion | The email records would go too.
- Make every change at once, late at night | A fault at midnight is still a fault, and you cannot tell which change caused it.
### Accounts, Roles and Secrets
% The new designer needs to upload pictures. The owner offers the main account's password. What do you advise?
+ Create an account for the designer with upload access only | A mistake then stays small, and you can see who did what.
- Share it, and change it next month | For a month, the designer could delete everything.
- Upload the pictures for the designer every time | It is safe, but you become the bottleneck.
### Backups You Can Trust
% Your backup has run every night for a year. The owner asks whether it works. What do you do?
+ Restore a copy in a test place and count the records | Only a restore proves that a backup works.
- Show the list of successful backups | It proves that files were written, not that they can be read.
- Say yes, because there were no errors | An empty file can also be saved without an error.
### Watching, Alerts and Incidents
% Your team receives 200 alerts a day and missed a real one. What do you change?
+ Keep only the alerts that need action, and add a first step to each | People read alerts when each one matters.
- Add a louder sound | A louder noise is still noise.
- Ask everyone to concentrate more | Nobody can read 200 messages carefully every day.
### Controlling the Bill
% You have just opened a cloud account. What do you do before you build anything?
+ Set a budget with alerts, and note when the free offer ends | A surprise is then small and early.
- Build first, then check the bill at the end of the month | One forgotten machine can run for thirty days.
- Rely on the free offer | Free limits end, and some services are never free.
### Cloud Work and Certificates
% A client asks whether you have managed large systems. You have built two small ones. What do you say?
+ "Two small ones. Here is the restore test I did." | It is true, and the evidence builds trust.
- "Yes, several." | One detailed question will expose it.
- "No, I am only a beginner." | It is honest, but it hides the real work you have done.

# importing-from-china
### How Small Importing Works
% You have ₦50,000 to spare. A friend says, "Borrow ₦200,000 more and order in bulk." What do you do?
+ Order a small test with your own money | You learn about the supplier, the delivery and the demand for a price you can afford.
- Borrow, because bulk is cheaper for each item | It is cheaper only if everything sells. The loan must be paid either way.
- Wait until you have millions | You would learn nothing in the meantime.
### Products That Are Allowed and Sensible
% A face cream is cheap, light and popular. Is it a good first product?
+ No, because cosmetics need NAFDAC approval first | Without approval, you risk seizure and harm to people's skin.
- Yes, if you test it on yourself | Your skin is not a safety approval.
- Yes, if you sell only to friends | The rule is the same, and it is your friends who would be hurt.
### Finding and Checking Suppliers
% One supplier's price is 60 percent lower than all the others. What do you do?
+ Ask the same six questions and order a sample first | The answers and the sample will show whether it is real.
- Order quickly before the price changes | Hurry is exactly what a dishonest seller wants.
- Pay half to a private account to reserve it | You would lose the platform's protection.
### Samples and Clear Orders
% The supplier says, "Do not worry, quality is very good." What do you ask for?
+ The material, size, weight and packing in writing, with photos before shipping | Both sides can check it.
- A promise to replace anything bad | Without a written standard, you will argue about what "bad" means.
- A lower price for the risk | A discount does not make a faulty item sell.
### Working Out Landed Cost
% The website shows a stand at about ₦1,600, and shops sell them at ₦2,800. Is it profitable?
+ You cannot know until you add freight, fees, breakages and transport | In the lesson's example, the same stand cost ₦2,500 on arrival.
- Yes, it makes ₦1,200 each | It leaves out most of the costs.
- Yes, if you order more of them | More units lower some costs, but you still have not counted them.
### Pricing and Profit
% A shop offers ₦3,300 each for all 20 stands. You hoped to sell them singly at ₦4,000. They cost ₦2,500. What do you compare?
+ ₦800 each today with ₦900 each over several weeks | The difference is small, and the money can work again at once.
- Only the prices, so refuse | Selling singly also costs money and time.
- Nothing, because wholesale always wins | Sometimes the retail profit is much higher. Do the sum each time.
### Agents, Air and Sea
% Your box weighs 5 kg, but the agent charges for 12 kg. What do you do first?
+ Measure the box and calculate the volume weight | A large, light box is charged for its space. The charge may be correct.
- Accuse the agent of cheating | You may be wrong, and you need the relationship.
- Pay and say nothing | You will repeat the mistake. Smaller packing might have halved the cost.
### Customs and Keeping Records
% A blog says that small imports are free of duty. How do you plan your order?
+ Read the current notice on the Customs website, and ask your agent for papers | Rules change, and conditions apply.
- Trust it, because several blogs say the same | They may have copied one old article.
- Ignore customs, because agents handle everything | The goods are yours, and so is the problem.
### Selling the First Batch Honestly
% The colour of your stock is duller than the supplier's photo. Which picture do you post?
+ Your own photo in daylight | Buyers get what they expect, and returns are few.
- The supplier's photo, because it sells better | The first complaint will cost more than the sale.
- The supplier's photo with "colour may vary" in small letters | You know that it does vary, so say so clearly.
### Deciding What to Do Next
% Your first 20 items sold in three weeks at a real profit. What do you order next?
+ About six weeks' worth from the same supplier | You grow, and one bad shipment cannot ruin you.
- Two hundred, to get the best price | It could take thirty weeks to sell, with your money locked inside.
- Five new products at once | You would lose the lesson that your first test taught you.
`;
