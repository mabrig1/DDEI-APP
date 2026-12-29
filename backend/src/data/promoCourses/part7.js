module.exports = String.raw`
# cloud-computing-for-beginners | CCB | Cloud Computing for Beginners: Host, Secure and Control the Cost of Real Projects | Cloud & Infrastructure | web-development
> Understand servers, storage, databases, security and bills in plain language, then use them. You publish a small site with backups, alerts and a cost limit as your project.

## What the Cloud Is
### Renting Computers by the Minute
The cloud is other people's computers, rented through the internet. Instead of buying a server, paying for power and hiring someone to guard it, you rent what you need and stop when you finish. The machines are in large data centres, and the providers keep the buildings, power and hardware working.
Compare it with electricity. A shop could buy a generator, with a large cost at the start and repairs for ever, or it could pay for what it uses. The cloud is similar: small cost to begin, quick to grow, easy to stop. It also has the same weakness, because careless use produces a surprising bill. And if your internet fails, you may lose access, even though the service itself is still running.
Services come in three levels. With infrastructure, you rent a machine and manage everything on it. With a platform, you bring your code, and the provider runs the machine. With software, you simply use a finished product, such as webmail. More control means more work. A beginner's first website usually belongs on a platform or simple web hosting, not on a server that must be updated every week.
* The cloud is rented computing that you can stop.
* It starts cheaply, but careless use costs money.
* More control brings more responsibility.
! List five online services you use. Mark each as infrastructure, platform or software, and say what the provider looks after for you.
### Regions, Reliability and Shared Duty
Providers place data centres in regions around the world. The region affects speed, price, the services available and the law that applies to your data. For visitors in Nigeria, compare the delay from regions in Europe and South Africa by testing, and do not guess. If you hold personal information, check whether your client or regulator limits where it may be kept.
Reliability is given as a percentage. A service that promises 99.9 percent in a 30-day month may be unavailable for about 43 minutes and still keep its promise. At 99 percent, it is more than seven hours. Decide what your project really needs. A church notice page can survive an hour's silence. A pharmacy's ordering system may not.
Security is shared. The provider protects the building, hardware and basic services. You protect your accounts, passwords, settings, data and code. Many cloud leaks happen because a customer left a storage folder open, not because the provider was broken into. When you choose any service, write two columns: "They look after" and "I look after". If the second column contains something nobody in your team knows how to do, choose a simpler service.
* Test speed from where your users are.
* 99.9% still allows about 43 minutes of silence a month.
* The provider secures the cloud; you secure what you put in it.
! Choose a small project. Write its region, the longest silence it can survive and a two-column list of who looks after what.
? A service promises 99% availability in a 30-day month of 720 hours. How long may it be unavailable?
+ 7.2 hours
- 43 minutes
- 1 hour
- 72 hours
= 1% of 720 hours = 7.2 hours.
? Who is responsible when a customer leaves a storage folder open to the public?
+ The customer
- The cloud provider
- The internet company
- The visitor who opened it
= Settings on your own data are your side of the shared duty.
? Which level suits a beginner's first small website?
+ A platform or simple hosting
- A server you must update yourself
- Ten servers in three regions
- A private data centre in the shop
= The provider does the maintenance, and you concentrate on the site.

## The Main Building Blocks
### Servers, Functions and Containers
A virtual machine is a complete rented computer. You choose its memory and processor, install what you like and pay while it runs. It is flexible, but you must update it, watch it and secure it. Switching it off usually stops the charge for the processor, while its disk may still cost money.
A container packs a program with everything it needs, so that it runs in the same way on your laptop and in the cloud. A function is smaller still: a piece of code that wakes when something happens, does one job and sleeps. For example, when a customer uploads a photo, a function makes a small copy. You pay for the moments it works, which suits jobs that happen now and then.
Choose by the shape of the work. Steady work all day suits a machine or container. Occasional short jobs suit a function. A simple website that only shows pages may need no server at all, because files can be sent directly from storage. Start with the simplest that works. If a machine costs $0.01 an hour and runs all month, about 730 hours, that is $7.30. The same machine used for two hours a day costs about $0.60.
* A virtual machine is flexible, but needs care.
* Functions suit short, occasional jobs.
* Begin with the simplest option that works.
! For three tasks (a school website, a nightly report and a photo resizer), choose a machine, container, function or plain storage. Defend each choice in two sentences.
### Storage and Databases
Object storage holds files such as photos, videos, documents and backups. Each file has an address, and you decide who may read it. It is cheap and nearly endless, but it is not a place to search for "all orders from Aba last week". That is a database's job.
Use a relational database for organised records with clear links: customers, orders, payments. Use a document database when records vary in shape. If you are not sure, a relational database is a sound first choice for business records. A managed database costs more than installing one yourself, but the provider handles updates and routine backups, which are the jobs that beginners forget.
Think about how long data must stay, and how often it is read. Photos viewed daily belong in standard storage. Records kept for years and rarely opened can go to a cheaper archive, which is slower and may charge for retrieval. Keep everything private by default, and open only the files that visitors must see. For a private file, create a link that expires after a few minutes. Then test it as a stranger, in a private browser window.
* Files go in object storage; records go in a database.
* A managed database handles updates and routine backups.
* Private by default, public only when necessary.
! Draw where each type of data in your project will live, who may read it and how long it must be kept.
? A small server costs $0.02 an hour and runs for 730 hours in a month. What is the bill?
+ $14.60
- $7.30
- $1.46
- $36.50
= 730 × $0.02 = $14.60.
? Which job suits a function best?
+ Making a small copy whenever a photo is uploaded
- Running a busy game server all day and night
- Storing ten years of invoices
- Holding the customer list
= It is short, occasional and started by an event.
? Where should customer orders be kept?
+ In a database
- In a public folder of text files
- In the browser of each customer
- In a single large image
= A database can search, link and protect organised records.

## Putting a Project Online
### Publishing a Website
Begin with a site that only shows pages: a portfolio, a price list or an event page. Create an account with a host, upload your files or connect your code repository, and you will receive a free address. Every change you save can then be published automatically, which prevents the "which copy is the latest?" problem.
Next, connect a domain name. DNS records tell the internet where the name leads. A CNAME or A record points the site to your host, and MX records direct email. Change one record at a time and write down the old value first, because a mistake in an MX record can stop a business's email. Changes may take from minutes to a day or two to reach everyone.
Check the padlock. HTTPS encrypts the conversation between the visitor and your site, and most hosts provide the certificate without charge. Then test like a visitor: on mobile data, on a cheap phone, with the full address and with the short one. A content delivery network keeps copies of your files near visitors, which makes distant pages faster. Finish by writing down how to return to the previous version. If you cannot undo a release, you are not ready to make one.
* Start with a site that only shows pages.
* Record the old DNS value before you change it.
* Know how to undo a release before you make one.
! Publish a three-page site on a free plan. Record the address, the steps, the load time on mobile data and how to undo the last release.
### Accounts, Roles and Secrets
The first account you create can do anything, including spend money and delete everything. Protect it with a long password and two-step verification, keep its recovery codes on paper, and then stop using it for daily work. Create a second account for yourself with only the access you need.
Give access by role. A designer may upload pictures. A developer may publish the site. An accountant may see bills only. This is called least privilege: each person or program has just enough access for its job. When someone leaves, remove the account that day. Never share one login among five people, because afterwards you cannot know who did what.
Programs need secrets too, such as database passwords and API keys. Do not write them in your code, a chat or a spreadsheet. Use the host's secret store or environment settings, give each key a narrow permission, and replace it regularly. If a key leaks, cancel it first and investigate second. Criminals search public code for cloud keys all day, and they use them to run expensive machines in your name. That bill arrives with your address on it.
* Keep the main account for emergencies.
* Give each person and program only what it needs.
* Cancel a leaked key first, then investigate.
! Draw a role table for a team of four. Turn on two-step verification, and move any secret out of your code into the host's secret store.
? Before you change a DNS record, what should you do first?
+ Write down the current value
- Delete all the other records
- Switch off the website
- Cancel the email service
= If something fails, you can restore it.
? What does least privilege mean?
+ Each account has only the access its job needs
- New staff have no access for a year
- Only the owner may use a computer
- Everyone shares the main account to save time
= Limited access limits the harm from a mistake or theft.
? You accidentally published a cloud key. What comes first?
+ Cancel the key
- Read the logs for an hour
- Delete the public post and hope
- Ask the team who saw it
= The key may already have been copied. Make it useless at once.

## Safety and Reliability
### Backups You Can Trust
A backup is a second copy that survives the loss of the first. A live copy that repeats every change is not a backup, because it will repeat a deletion as well. Use the 3-2-1 rule: three copies, on two kinds of storage or service, with one in another place or account.
Decide two numbers with the owner. How much recent work can be lost? If the answer is one day, back up daily. How long can the business wait for recovery? If it is four hours, your method must be faster than that. A pharmacy may choose one hour and one hour. A personal blog may accept a week. Shorter times cost more, so match them to the real harm.
Then practise. A backup that nobody has restored is only a hope. Once a month, restore a copy to a separate test place, open it, count the records and note the time it took. Keep at least one copy that ordinary accounts cannot delete, because a criminal who enters your system will look for backups first. Write the restore steps so that a colleague could follow them at 2 am without calling you.
* Three copies, two kinds, one elsewhere.
* Agree on acceptable loss and acceptable waiting time.
* Restore a copy every month to prove that it works.
! Back up your practice project, delete the original copy and restore it. Record the time, the number of records and any step that confused you.
### Watching, Alerts and Incidents
You should learn that your site is down from an alert, not from an angry customer. Begin with an outside check that opens your page every few minutes and sends a message if it fails. Then watch four signs: how many requests arrive, how slow they are, how many fail and how full the machine is.
Make alerts useful. An alert should mean that somebody must act now. If a team receives 200 messages a day, it will ignore the one that matters. Include in each alert what is wrong, where to look and the first step to try. Logs, which are dated records of what happened, help you find the cause. Do not write passwords, card numbers or private messages into them.
When something fails, stay calm and follow an order: confirm the problem, tell people, reduce the harm, repair, then learn. Returning to the previous version is often the quickest way to reduce harm. Post an honest short update: "Ordering is unavailable. We are working on it. Next update at 3 pm." Afterwards, write what happened, why, and what will change, without blaming a person. Blame teaches people to hide faults.
* An alert should require action.
* Reduce harm first, then find the cause.
* Review failures without blame.
! Set up an outside check on your site. Cause a harmless failure, record how long the alert took and write a half-page incident review.
? Every change to your live files is copied at once to a second folder. Why is this not a full backup?
+ A deletion is copied too
- The second folder has a different name
- Copies are illegal
- It uses too little storage
= You need an earlier copy that a mistake cannot reach.
? The owner can accept losing at most one day of orders. How often should you back up?
+ At least daily
- Weekly
- Monthly
- Only when something breaks
= The gap between backups is the most you can lose.
? A new release has broken the ordering page. What usually reduces harm fastest?
+ Returning to the previous version
- Finding out who caused it
- Rewriting the page from the beginning
- Waiting for traffic to fall
= Restore service first, and study the cause afterwards.

## Cost and Career
### Controlling the Bill
Cloud bills surprise people because many small meters run at once: machine hours, disk space, data sent out, requests, addresses kept but not used. Free offers have limits and end dates, and they change. Read the provider's current page before you sign up, and write the end date in your calendar.
On the first day, before you build anything, set a budget and alerts at 50, 80 and 100 percent. Check whether the alert only warns you or actually stops the spending. Often it only warns. Name every item with the project and owner, so that you can find what belongs to what. Each Friday, look for machines nobody uses, old disks and forgotten test projects.
Estimate before you build. Suppose a site sends 50 GB to visitors each month, and the provider charges $0.10 per GB after the first 20 GB free. You pay for 30 GB, which is $3. Now add exchange rate risk: a $20 bill is ₦30,000 at ₦1,500 to the dollar, and ₦34,000 at ₦1,700. If your client pays in naira, agree on who carries that change. Local hosting in naira may be the better choice for a small, simple site.
* Set a budget alert before you build.
* Delete what you no longer use, every week.
* Plan for exchange rate changes.
! Create a budget alert on a free plan, then prepare a monthly estimate in dollars and naira for a site with 1,000 visitors.
### Cloud Work and Certificates
Cloud jobs include support, system administration, cloud engineering, security, data engineering and cost management. Beginners often start in IT support or web development and take on cloud tasks. Small businesses also need modest help: moving email, setting up backups, securing accounts and lowering a bill. Those jobs are real experience, and you can do them well with the skills in this course.
Large providers offer entry-level certificates, such as AWS Certified Cloud Practitioner, Microsoft Azure Fundamentals and Google Cloud Digital Leader. They prove that you know the vocabulary, not that you can run a system. Look at the adverts you want to answer, choose one provider and check the current price and exam rules before you pay. Free official training is available for each.
Show working evidence. A strong beginner's portfolio has one live project, a diagram, a cost estimate, a backup test with times and an incident review. Explain the decisions: why this region, why this database, what you would change with more visitors. Be honest about your level. "I have built and restored two small projects" is believable. When you work for clients, keep accounts in the client's name, hand over all access, and never keep a secret key "just in case".
* Small businesses need backups, security and lower bills.
* A certificate shows vocabulary; a project shows ability.
* Keep client accounts in the client's name.
! Compare three job adverts and one certificate. Write a six-month plan with dates, costs and the portfolio evidence you will produce.
? A site sends 80 GB in a month. The first 20 GB are free, and the rest cost $0.10 per GB. What is the charge?
+ $6
- $8
- $2
- $10
= 80 − 20 = 60 GB, and 60 × $0.10 = $6.
? What does a budget alert usually do?
+ Warns you, without always stopping the spending
- Pays the bill
- Lowers the provider's price
- Deletes your account at the limit
= Check your provider's rules, because many alerts only send a message.
? Which item is the best evidence of practical ability?
+ A live project with a tested restore
- A list of twenty tools
- A photograph with a laptop
- A certificate in an unrelated subject from many years ago
= It shows that you can build something and recover it.

@ A Small Cloud Project You Can Restore
Publish and operate a small website for a real or practice organisation, within a budget you set in advance.
* Live site with HTTPS, architecture diagram and region choice explained
* Role table, two-step verification and secrets kept out of the code
* Backup and timed restore, plus an outside check with a tested alert
* Monthly cost estimate in dollars and naira with a budget alert

# importing-from-china | IFC | Importing From China: Start Small, Check Everything and Protect Your Money | Trade & E-commerce | digital-marketing
> Find suppliers, work out the true cost of each item, order a small test and sell it honestly in Nigeria. You complete a costed first order plan as your project.

## Before You Spend
### How Small Importing Works
Small importers buy modest quantities from factories or wholesalers in China, bring them to Nigeria through a freight company and sell to shops or directly to customers. The usual path is: choose a product, find a supplier, order a sample, pay, have the goods collected at a warehouse in China, ship by air or sea, clear customs, receive and sell.
Can you begin with ₦50,000? You can run a small test, usually with light items and shared shipping. Treat it as the price of learning, not as a business that will feed you next month. One test tells you whether the supplier is honest, how long delivery takes, what the goods are really like and whether anybody buys. If the test fails, you have lost a small sum and gained facts.
Know the common losses before you start: goods that differ from the picture, breakages, delays, a changing exchange rate, unexpected charges and items that nobody wants. Never use school fees, rent or borrowed money for a first order. A good test answers one question at a time. Ten colours of a new product in a new market with a new supplier teaches you nothing, because you cannot tell what went wrong.
* A small budget buys a test, not a finished business.
* Expect delays, differences and exchange rate changes.
* Never import with money you cannot lose.
! Write your test budget, the most you can afford to lose and the one question your first order must answer.
### Products That Are Allowed and Sensible
Check the law before the price. Some goods may not be imported at all, and others need approval. The Nigeria Customs Service publishes prohibited and restricted lists. Food, drinks, cosmetics, medicines and medical devices need NAFDAC approval. Many electrical and other products must meet the standards body's (SON) requirements. Phones and radio devices are controlled by the NCC. Copies of famous brands are illegal, whatever the seller calls them.
Then choose for a beginner's purse. Good first products are light, small, hard to break, not perishable, simple to explain and without sizes. Phone stands, cable organisers, kitchen tools and craft supplies are typical examples. Avoid batteries, liquids, powders, magnets and sharp items at first, because carriers limit them. Avoid clothes and shoes until you understand sizes and returns.
Look for demand with evidence. See how many Nigerian sellers offer the item, at what price, and what buyers complain about. Post a photo of a similar item that you can obtain locally, with a price, and count how many people ask to buy. If five people ask, find out what would make them pay. If the item sells in Computer Village or Balogun Market for less than your landed cost, choose something else.
* Check prohibited, restricted and approval lists first.
* Choose light, strong, simple items without sizes.
* Compare with local market prices before ordering.
! List ten possible products. Remove those that are banned, need approval, break easily or already sell for less locally. Rank the rest.
? Which product is the most sensible first test?
+ Silicone cable organisers
- Branded trainers at a very low price
- Skin-lightening cream
- Power banks
= They are light, strong and simple, and they need no special approval as food or cosmetics do.
? Your first test order fails to sell. If you planned it well, what have you gained?
+ Facts about the supplier, delivery and demand
- Nothing at all
- A right to a refund from Customs
- Proof that importing never works
= A small, planned test is a purchase of information.
? A supplier offers "high copy" designer bags. What should you do?
+ Refuse, because counterfeit goods are illegal
- Buy only a few
- Sell them as "inspired by" the brand
- Remove the labels and import them
= Counterfeits can be seized and can lead to prosecution.

## Suppliers and Samples
### Finding and Checking Suppliers
Large marketplaces connect buyers with Chinese suppliers. Some serve international buyers in English and offer payment protection. Others are built for buyers in China and are cheaper, but you will need translation and an agent. Search with several words, open at least ten listings and compare the price, minimum quantity, years active and detailed reviews with buyers' photographs.
Remember that a badge or a long history lowers risk but does not remove it. Ask the same six questions to three suppliers: material, exact size and weight, price at your quantity, packing, production time and what happens if items are faulty. Clear, consistent answers are a good sign. A supplier who avoids questions before payment will not become helpful afterwards.
Watch for warnings: a price far below everyone else's, pressure to pay today, a request to leave the marketplace and pay a private account, photographs that appear in many other shops, or a company name that changes between documents. Save every conversation inside the marketplace, because you may need it as evidence. Keep a comparison table and score each supplier. Choose the best total, not the lowest price.
* Compare at least three suppliers with the same questions.
* Badges reduce risk; they do not remove it.
* Paying outside the platform removes your protection.
! Contact three suppliers with the same six questions. Score their answers in a table and mark any warning signs.
### Samples and Clear Orders
A sample costs more per item, but it is the cheapest insurance you can buy. When it arrives, measure, weigh, use, wash, drop and photograph it. Compare it with the listing. Give it to two people and ask what they would pay. Record the number of days from payment to delivery, because you will quote that time to customers.
Then write a specification that nobody can misunderstand: product name and link, material, exact colour with a code or photo, dimensions in centimetres, weight, quantity of each type, packing, labels, plug type and voltage where relevant, and acceptable fault rate. "Good quality" is not a specification. "Silicone, 8 cm long, black, 20 pieces, each in a separate bag" is.
Ask for photographs or a short video of your finished goods before they leave, and compare them with the sample. For larger orders, pay an inspection company. Agree in advance what happens with faults: replacement in the next order, part refund or full refund. Suppose you accept up to 2 faulty items in 50, which is 4 percent. If 6 arrive faulty, that is 12 percent, and your written agreement tells both sides what follows.
* Test a sample before you buy a quantity.
* Write exact materials, sizes, colours and quantities.
* Agree on faults and refunds before payment.
! Write a full order specification for your product, including acceptable faults and the photographs you want before shipping.
? A supplier asks you to pay a private account to "save the platform fee". What is the main danger?
+ You lose the platform's payment protection
- The goods will arrive too quickly
- You will pay more tax in China
- The supplier will earn less
= If something goes wrong outside the platform, it usually cannot help.
? You ordered 50 items and 6 are faulty. What is the fault rate?
+ 12%
- 6%
- 3%
- 8%
= 6 ÷ 50 = 0.12, or 12%.
? Which line belongs in a specification?
+ Silicone, black, 8 cm long, each in a separate bag
- Good quality
- Same as the picture, please
- The best one you have, well packed and very nice
= It can be checked by both sides.

## The True Cost
### Working Out Landed Cost
The price on the website is not your cost. Landed cost is everything you spend until the item is in your hand, divided by the number you can sell. Include the goods, delivery inside China, agent and payment fees, freight, customs charges where they apply, and transport in Nigeria.
Here is an example with invented prices. Twenty phone stands at ¥8 cost ¥160, and delivery to the warehouse costs ¥20, so ¥180 in all. If your bank or agent charges ₦200 for each yuan, that is ₦36,000. Add an agent's fee of 5 percent, ₦1,800; freight for 2 kg at ₦4,500 a kilogram, ₦9,000; and local transport, ₦3,200. The total is ₦50,000, or ₦2,500 for each stand.
Now be realistic. If two arrive broken, you can sell only 18, and each costs about ₦2,778. If the rate moves from ₦200 to ₦220, the goods alone rise by ₦3,600. So add a margin for bad news, perhaps 10 percent, before you decide on a price. Use the rate that you will actually pay, not the one you see on a search page. A product that is only profitable when nothing goes wrong is not profitable.
* Divide the total cost by the items you can sell.
* Use the exchange rate you will really pay.
* Add a margin for breakages and rate changes.
! Build a landed cost sheet for your product. Calculate the cost per item for the normal case, with 10 percent faulty and with a 10 percent weaker naira.
### Pricing and Profit
Begin with the landed cost and add the cost of selling: packaging, delivery you pay for, payment charges, adverts, data and your own time. In our example, a stand costs ₦2,500 landed. If you sell at ₦4,000 and spend ₦600 on selling, your profit is ₦900, which is 22.5 percent of the selling price.
Check that against the market. If similar stands sell for ₦3,000, your price of ₦4,000 needs a real reason: better quality, quicker delivery, a guarantee or a useful bundle. If you have none, do not import the item. Wholesale is a different sum: a shop may take all twenty at ₦3,300. You earn ₦800 each with little selling cost, and your money returns in one day instead of six weeks.
Speed matters as much as margin. ₦900 profit on an item that sells this week can beat ₦2,000 on one that sits for four months. Work out your break-even number as well. If the whole order cost ₦50,000 and you keep ₦3,400 after selling costs on each, you must sell 15 to recover your money, because 14 gives ₦47,600 and 15 gives ₦51,000. Write that number on the box.
* Include selling costs before you call it profit.
* A higher price needs a reason customers can see.
* Know how many you must sell to recover your money.
! Set a retail and a wholesale price. Calculate profit per item, percentage of price and break-even number for each.
? An order costs ₦60,000 in total. You received 25 items, but 1 is broken. What is the cost per item you can sell?
+ ₦2,500
- ₦2,400
- ₦2,609
- ₦3,000
= ₦60,000 ÷ 24 = ₦2,500.
? Landed cost is ₦2,000, selling costs are ₦500 and the price is ₦3,500. What is the profit?
+ ₦1,000
- ₦1,500
- ₦3,000
- ₦500
= ₦3,500 − ₦2,000 − ₦500 = ₦1,000.
? Which exchange rate should you use in your cost sheet?
+ The rate your bank or agent will charge you
- The lowest rate you can find online
- Last year's average
- The rate that makes the product profitable
= Your cost depends on what you actually pay.

## Shipping and Customs
### Agents, Air and Sea
A freight forwarder collects goods from suppliers at a warehouse in China, combines them with other people's goods and ships them to Nigeria. This makes small orders possible. Compare at least three. Ask for the price per kilogram or cubic metre, what that includes, the minimum charge, usual delivery time, insurance, and what happens if goods are lost.
Air is quicker and suits small, light goods. Sea is slower, often by several weeks, and suits heavy or bulky goods. Light but large parcels are charged by volume. A common formula for air is length × width × height in centimetres, divided by 6,000, though some companies divide by 5,000. A box of 60 × 40 × 30 cm has a volume weight of 12 kg. If it really weighs 5 kg, you pay for 12.
Test the forwarder with a small parcel. Mark your goods clearly with your name and code. Send the tracking number, photographs and a packing list. Ask for a written receipt that shows the weight. Read how claims work before you need one, since some companies pay only a small amount per kilogram when goods disappear. Beware of agents who suggest a false description or value. The penalty may fall on you, and your goods may be seized.
* Compare three forwarders on total price and claims.
* Large, light boxes are charged by volume.
* Never agree to a false description or value.
! Request quotations from three forwarders for the same box. Calculate actual and volume weight, and compare the full price to your door.
### Customs and Keeping Records
Goods entering Nigeria are subject to customs rules. What you pay depends on the type of goods and their value, freight and insurance. In September 2025, Customs announced that low-value consignments up to $300 would not pay import duty, for goods that are not prohibited or restricted, and newspapers reported a limit of four a year. Rules like this can change, so read the current notice on the Customs website before you order.
Ask your forwarder a direct question: "Does your price include customs charges, and what document will I receive?" A price that seems to cover everything may hide goods moving without proper papers. For a larger order, speak to a licensed customs agent before you pay the supplier, and not after the container has arrived.
Keep a file for every order: supplier's invoice, proof of payment, specification, chats, packing list, freight receipt, customs papers and photographs of the goods on arrival. These records settle disputes, show your true profit and help with tax and loans. They also support your registration with the Corporate Affairs Commission when the business grows. If a customer is hurt by a faulty item, you must be able to say where it came from.
* Read the current Customs notice before each order.
* Ask what the freight price includes, and get papers.
* Keep one complete file for each order.
! Find the current Customs guidance for your product. Note the date you read it, and prepare an empty order file with all the headings.
? A box measures 50 × 40 × 30 cm. Dividing by 6,000, what is its volume weight?
+ 10 kg
- 12 kg
- 6 kg
- 60 kg
= 50 × 40 × 30 = 60,000, and 60,000 ÷ 6,000 = 10 kg.
? An agent offers to describe your goods as "gifts" to lower the charges. What should you do?
+ Refuse, because a false declaration is an offence
- Agree, since everyone does it
- Agree only for small orders
- Ask for the discount in writing
= Goods can be seized, and you may be held responsible.
? Your parcel is large but light. How will air freight probably be charged?
+ By its volume weight
- By its real weight only
- By the number of items
- By the colour of the box
= Carriers charge for the space when that is greater than the weight.

## Selling and Growing
### Selling the First Batch Honestly
Open every carton in front of a phone camera. Count, check for faults and separate anything you would not give to a friend. Take your own photographs in daylight, with a hand or a common object for size. Do not use the supplier's pictures if your item looks different.
Describe the product truthfully: material, size, what it does, what it does not do and how long delivery takes. If you are taking orders before the goods arrive, say so clearly: "Pre-order. Delivery in 3 to 5 weeks. Full refund if it has not arrived by 30 June." Do not spend pre-order money on anything else until you have delivered. More young importers lose their name through silent delays than through bad products.
Sell first to people who can reply quickly: contacts, local groups that allow selling, nearby shops. Ask the first ten buyers for an honest review and one improvement. Track enquiries, sales, returns and the reason for each. If 30 people ask and 6 buy, your rate is 20 percent. If the others say that the price is too high, that is information. If they say the photos are unclear, that is easier to fix.
* Check every item, and photograph your own stock.
* State pre-order times and refund terms clearly.
* Track enquiries, sales and reasons.
! Write an honest listing with your own photographs, a returns rule and a pre-order notice. Show it to three strangers and ask what is unclear.
### Deciding What to Do Next
When the first batch is finished, hold a short review before you order again. Compare the plan with reality: total cost, days to arrive, faults, days to sell, profit after all costs and complaints. If you planned ₦900 and earned ₦400 an item, find out where ₦500 went. Often it is delivery, discounts or breakages.
Choose one of three decisions. Repeat, if it sold quickly at a real profit: order more, but not more than you can sell in about six weeks. Change, if there was demand but a clear problem: improve the packing, supplier or price, and test again. Stop, if few people wanted it. Stopping early is a skill. Selling old stock at cost returns money that you can use for a better test.
Grow in steps. Double an order only after two good rounds with the same supplier. Keep stock money apart from household money, and keep a reserve for a delayed shipment. Register the business, open a business account and get advice on tax. Think about partnership too: several small importers who share freight and information can lower costs. Put the agreement in writing first: who pays, who holds the goods and what happens if some are lost.
* Compare the plan with the result before you reorder.
* Repeat, change or stop: decide with numbers.
* Grow in steps, and separate business money.
! Complete a one-page review for a real or practice order, choose repeat, change or stop, and defend the decision with three numbers.
? Your goods will take four weeks to arrive, and a customer wants to pay now. What is the honest approach?
+ Say that it is a pre-order, with a date and refund terms
- Say that it is in stock and explain later
- Take the money and stop replying until it arrives
- Promise two days to close the sale
= Clear terms keep the customer and your name.
? 40 people ask about your product and 10 buy. What is the conversion rate?
+ 25%
- 10%
- 40%
- 4%
= 10 ÷ 40 = 0.25, or 25%.
? The first batch sold in five days with a good profit. What is a sensible next order?
+ Somewhat more, limited to about six weeks of sales
- Ten times as many, using a loan
- A completely different product from a new supplier
- Nothing, because success never repeats
= Grow in steps, so that one bad shipment cannot ruin you.

@ A Costed First Import Order
Prepare a complete, lawful plan for one small import order. You may place the order, but it is not required.
* Product decision with proof of demand and the approval rules you checked, with dates
* Comparison of three suppliers, a sample report and a full specification
* Landed cost sheet with normal, 10% faulty and weaker naira cases
* Freight comparison, honest listing and a repeat, change or stop rule
`;
