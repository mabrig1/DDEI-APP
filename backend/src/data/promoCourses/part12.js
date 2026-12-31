// Course text in the format described in ./index.js. The first answer listed
// under each question is the correct one; options are shuffled when loaded.
module.exports = String.raw`
# digital-twins-and-simulation | DTW | Digital Twin and World Model Development: Test Decisions on a Model Before You Pay for Them | Data & Analytics | ai-tools-automation,web-development
> A digital twin lets you ask "What if?" before you spend money. Learn to model a real room, tank or shop in a spreadsheet, feed it with measurements, test it and explain it honestly.

## Models That Help Decisions
### Your Starting Point, Route and Safety Rules
A water tank serves a small estate. On hot days it is empty by evening, and everyone argues. Should they buy a bigger tank, run the pump longer or repair the leaks? You could spend money and hope. Or you could build a small model of the tank, try each idea in minutes and spend once. That is the promise of this course, and it begins with a spreadsheet.
People arrive from different directions. Engineers and technicians know the equipment. Facility managers and shop owners know the decisions. Spreadsheet and data people know the numbers. Choose something near you that you can observe safely every day: a room, a tank, a queue, a freezer, a generator. You will understand it far better than a famous factory that you have only seen in a video.
Follow three safety rules. Your model advises. It does not control real equipment. Never connect a practice project to pumps, power, gas, medical or traffic systems. And never touch electrical or pressurised equipment that you are not qualified to handle. If a decision could injure someone, a qualified engineer must make it. A model can help them think, but it cannot carry their responsibility.
* A model lets you test ideas before you pay for them.
* Choose something close that you can observe safely.
* The model advises, and qualified people decide and control.
$ Twin starting sheet | Something near me that I can observe daily | The decision people argue about | What I already know about it | What I can measure safely | What I must not touch or control | The qualified person I can ask
! Complete the sheet and observe your chosen thing for one day. Write at least eight readings or events with their times.
### What a Digital Twin Really Is
The words are used loosely, so be precise. A drawing or formula that represents something is a model. If data flows by itself from the real thing into the model, but nothing flows back, experts call it a digital shadow. In the strict sense, a digital twin is connected in both directions. In everyday business, the name is also used when a model is updated regularly from the real thing and people act on its advice. That is the kind you will build here. A beautiful 3D picture with no live data and no decision is only a picture.
You may also hear "world model". In artificial intelligence, it means a system that has learned to predict what will happen next in an environment, for example how a scene changes when a robot moves. The idea is similar: predict, then choose. Such a model can be wrong in surprising ways, so it needs the same testing. Here you build simple models whose rules you can read.
Write a statement of use before you build. "This twin helps the estate manager decide each morning how many hours to run the pump, so that the tank does not fall below 1,000 litres." It names the user, the decision and the limit. It also shows what you can leave out. The colour of the tank does not matter. The leak does. If you cannot finish the sentence, you are not ready to build.
* A twin is a model with regular data and a decision.
* A picture without data or a decision is not a twin.
* One sentence names the user, the decision and the limit.
$ Use statement | The real thing | The user | The decision, and how often it is made | What the model must represent | What can be left out | The number that shows a good decision
! Write the use statement for your chosen thing. Then find two online examples called "digital twin" and decide whether each is a picture, a model or a twin.
? Which is closest to a digital twin?
+ A tank model updated daily to plan the pump hours
- A 3D drawing of a tank
- A photograph of a tank
- A long report about tanks, with a section on how they were made in the past
= It has regular data and supports a decision.
? Your practice model says that the pump should stop. What may it do?
+ Advise the manager, who decides
- Switch off the pump automatically
- Send orders to all the pumps in the area
- Change the electrical connection, provided that the spreadsheet has no errors
= A practice model must not control real equipment.
? Why write a use statement first?
+ It shows what to include and what to leave out
- It makes the model look official
- It replaces the need for data
- It allows the builder to add every possible detail without discussing it with the user
= The decision decides the detail.

## The System and Its Rules
### Drawing the Boundary and Listing the Data
Every system is connected to something else, so you must decide where yours ends. Draw a line around it. For the energy use of a small office, the line may include rooms, air conditioners, lights, computers and people. It may leave out the weather's causes, the power company and the car park. What crosses the line is just as important: electricity comes in, heat comes in, cool air leaks out.
For each important part, ask three things. What do we need to know? Where can we get it? How fresh must it be? A monthly plan can use monthly bills. A morning decision about the pump needs this morning's level. Collecting a reading each second for a decision that is made once a month only gives you more to store. Match the data to the decision.
Write the gaps openly. "We do not know how many people were in the office on Saturdays. We assume none." An assumption that is written can be checked, and one that is hidden will surprise you. Mark each item as measured, taken from a document or assumed. If most of your list says "assumed", the model is still useful for thinking, but not yet for spending money.
* Draw the line, and list what crosses it.
* Match the freshness of the data to the decision.
* Mark every item measured, documented or assumed.
$ Boundary and data map | Parts inside the line | Parts left outside, and why | What enters and what leaves | Data needed, with source and freshness | Items that are only assumed | The most important gap to close
! Draw the map for your system. Mark each item M, D or A, then replace one A with a real measurement this week.
### Building a Simple Model That Behaves
A conceptual model says how things affect one another, in words, before any software. "When more people enter, the room becomes warmer. When it is warmer, the air conditioner works longer. When it works longer, the bill rises." Draw arrows between the words. Put a plus where both move in the same direction and a minus where they move in opposite ones.
Then turn the most important arrow into arithmetic. The tank is the friendliest example. Level at the end of the hour equals level at the start, plus water pumped in, minus water used, minus water leaked. That is one line in a spreadsheet, copied down for 24 hours. With it you can already ask when the tank will be empty. It took ten minutes, and it is honest, because anybody can read the rule.
Resist the wish to add everything. Start with the simplest model that could help the decision, and add a part only if the results are not good enough without it. Show the arrows to somebody who works with the system. They will say, "You forgot that the pump cannot run when there is no light." In one sentence they have improved your model more than a week of formulas could.
* Write cause and effect in words before arithmetic.
* Begin with the simplest rule that could help.
* Show it to the person who works with the real thing.
$ Conceptual model sheet | The things that change | Arrows, with plus or minus | The main rule in arithmetic | Limits, such as a full tank or no power | Assumptions | Who checked it, and what they added
! Write the main rule for your system in a spreadsheet and calculate 24 steps. Show the arrows to one person who knows the system and add one thing that they tell you.
? For a decision that is made once a month, how fresh should the data be?
+ Monthly or weekly data may be enough
- One reading each second
- No data is needed
- As much as possible, because a larger file always makes the final decision better
= Freshness should match the decision.
? Level is 3,000 litres. In one hour 500 are pumped in, 700 are used and 50 leak. What is the new level?
+ 2,750 litres
- 3,250 litres
- 2,800 litres
- 4,250 litres, because all of the movements in the tank should be added
= 3,000 plus 500 minus 700 minus 50 is 2,750.
? What should you do with an assumption?
+ Write it down so that it can be checked
- Hide it, to avoid questions
- Treat it as a measurement
- Leave the model unfinished until every possible fact about the system is known
= A visible assumption can be tested and improved.

## What If and What Is
### Scenarios: Trying the Future Safely
Now the model earns its place. Keep a baseline, which is an ordinary day. Then change one thing at a time. What if ten more families arrive? What if there is no power from two until eight? What if the leak is repaired? For each scenario, write what you changed, by how much and why that amount is reasonable. Changing five things together tells you nothing about any of them.
Decide in advance what you will compare. For the tank: the lowest level, the hours below 1,000 litres and the cost of pumping. Use the same measures for every scenario, or you will be tempted to choose the ones that favour your preferred idea. Put the results in one small table. It often surprises people. Repairing a small leak may help more than buying a large tank.
Speak carefully. A scenario is not a prediction. It says, "If these things happened, and if our rule is right, this would follow." Try a range for uncertain numbers, not one value. If the decision is the same whether the leak is 30 or 70 litres an hour, you can stop worrying about the leak. If the decision changes, measure the leak before you spend anything.
* Keep a baseline and change one thing at a time.
* Compare the same measures in each scenario.
* "If this, then that" is not "this will happen".
$ Scenario plan | Baseline, an ordinary day | Scenario 1: what changes, and by how much | Scenario 2: what changes, and by how much | Scenario 3: a disruption | Measures to compare | Uncertain numbers, and the range to try
! Run three scenarios in your spreadsheet, fill the comparison table and find one uncertain number that would change the decision.
### Sensors and Readings You Can Trust
A sensor is only a tireless person with one skill: it writes a number and a time. For a classroom, a small device can record temperature and humidity every ten minutes. Before you buy anything, define the reading completely: what, where, in which unit, how often and how exact. "Temperature" is not enough. "Air temperature at the back of the room, in degrees Celsius, every ten minutes" is.
Sensors make mistakes. One is placed in sunlight and reports 41 degrees. One loses its battery and repeats the same number all night. One loses the network and leaves a gap. Compare the new sensor with a trusted thermometer for a day, and write the difference. Set rules: hold readings outside 10 to 45 degrees, mark a value that repeats twenty times, and never fill a gap silently.
Think about people and safety as well. A sensor that counts movement can show when a teacher leaves early. Tell people what is measured and why, and avoid cameras and microphones when a simple count would do. Change the standard passwords on connected devices. Keep practice devices away from critical equipment. If you cannot buy a sensor, a notebook and a thermometer at fixed times will teach you nearly everything in this lesson.
* Define what, where, unit, how often and how exact.
* Compare each sensor with something trusted.
* Mark strange, repeated and missing readings. Never hide them.
$ Sensor plan | What is measured, and the unit | Exact place and height | How often, and for which decision | Trusted instrument for comparison | Rules for strange, repeated and missing readings | What people will be told, and the security steps
! Take readings by hand or with a sensor for two days at fixed times. Mark every gap and strange value, and calculate the difference from a second instrument.
? You want to know whether repairing the leak helps. What do you change?
+ Only the leak, compared with the baseline
- The leak, the pump and the number of families
- Nothing
- Everything that might be different by the end of next year, all in one step
= One change at a time shows the effect of that change.
? A sensor reports exactly 27.3 degrees all night. What is likely?
+ It may be stuck, so the readings should be marked
- The room was perfectly steady
- The sensor is of very high quality
- The night was not long enough for the temperature of a building to change
= A value that never moves is a common sign of a fault.
? What does a scenario tell you?
+ What would follow if certain things happened and the rule holds
- What will certainly happen
- What happened last year
- Which decision every person in the estate will finally agree to accept
= It is conditional, not a promise.

## Trust and Communication
### Testing the Model Against Reality
Before anyone relies on your model, compare it with what really happened. Let the model calculate the tank's level for seven days that it has not seen, then put the measured levels beside it. Calculate the difference for each reading, ignore the sign and take the average. This is the mean absolute error, and it has the same unit as the reading: "On average, the model is wrong by 120 litres."
Is 120 litres good? It depends on the decision. If the manager needs to know whether the tank will stay above 1,000 litres and it usually ends at 1,800, the model is good enough. If it usually ends at 1,050, it is not. Set the acceptable error before you see the result, and write why. Look also for a pattern. Being wrong by 120 in both directions is different from always being 120 too high.
Say where the model must not be used. "Tested in June, dry days, with 20 families. Not tested in the rainy season or with a power cut longer than six hours." These sentences are not weakness. They are the instructions for safe use. Models also grow old, because pipes leak more and families grow. Set a date to test again, and stop using the model if the error passes your limit.
* Compare with days that the model has not seen.
* Judge the error by the decision that it must support.
* Write where the model must not be used.
$ Validation plan | Measurements to compare with, and dates | Measure of error | Acceptable error, and the reason | Result, and any pattern in the errors | Conditions that were not tested | Date of the next test
! Compare your model with at least ten new measurements, calculate the average error and decide whether it is good enough for your decision.
### A Dashboard That Tells the Truth
A manager has one minute. The page should answer four questions in order. Is everything all right now? What is changing? What happens if I do this? How sure are we? A coloured level, a line for the last week, two or three buttons for scenarios and one sentence about uncertainty are enough. Everything else belongs on a second page.
Show the difference between what was measured, what was estimated and what was simulated. Use a solid line for measurements and a dashed line for the model, and say so in the legend. Write units everywhere. Give the time of the last reading. When the data is six hours old, the page should say it loudly, because an old green light is more dangerous than no light.
Avoid false precision. "1,834.62 litres at 19:00" looks scientific and is untrue if the model is wrong by 120. Write "about 1,800 litres, probably between 1,700 and 1,950". Be careful with 3D pictures and movement. They impress visitors, and they can hide the one number that matters. Test the page with a real user: give them a situation, stay silent and watch what they decide.
* Now, change, what if and how sure.
* Measured, estimated and simulated must look different.
* Round the numbers and show a range.
$ Dashboard sketch | Status now, with its unit and time | Trend shown, and the period | Scenario controls | How measured and simulated values differ in appearance | Sentence about uncertainty | What appears when the data is old
! Sketch the page on paper, give it to someone with a situation to decide, and record what they looked at first and what they misunderstood.
? Errors are 100, 150, 50 and 100 litres. What is the mean absolute error?
+ 100 litres
- 400 litres
- 150 litres
- 50 litres, because the smallest difference shows how good the model can be
= The total is 400, and 400 divided by 4 is 100.
? The model was tested only on dry days. What should the report say?
+ It has not been tested in the rainy season
- It works in all weather
- Rain is not important
- The model is certain to be wrong whenever a user opens it on a rainy day
= Limits tell the user where it is safe to rely on the model.
? The model is usually wrong by about 120 litres. How should you show the level?
+ About 1,800 litres, with a range
- 1,834.62 litres
- Full
- 1,834.62 litres, in large letters, with a moving 3D picture of the water
= Extra decimals would suggest accuracy that does not exist.

## Offer and Final Project
### Selling a Small Pilot
Large promises sink this field. "A digital twin of your whole company" costs too much, takes too long and answers nothing. Offer one asset, one question and six weeks. "Can this shop's cold room keep safe temperatures through a four-hour power cut?" The client understands the question, and you can finish it.
Write the pilot so that both of you know what success is. Weeks one and two: measure and draw the boundary. Weeks three and four: build and check. Weeks five and six: scenarios, page and report. Success might be, "The model predicts the cold room's temperature within 1.5 degrees on seven new days, and the manager uses it to choose between two options." Notice that success includes a decision.
Protect everyone. State who owns the data and the model. Get written permission to place sensors. Say that the pilot does not control equipment and does not replace an engineer, a food safety officer or an electrician. Finish by writing what the pilot proved, what it did not prove and what the next step would cost. A client who receives an honest "not yet" often returns.
* One asset, one question and six weeks.
* Success is an error that is small enough and a decision made.
* Say what was proved and what was not.
$ Pilot brief | The asset, and the one question | The user and the decision | Data, sensors and permission | What is delivered, week by week | Success: error limit and decision | What the pilot will not do or prove
! Write a one-page brief for a cold room, tank, classroom or shop queue, and ask the person who runs it to correct your question.
### Planning Your Final Project and Portfolio
Your final project is a small working twin of something that you can observe. It needs a use statement, a boundary, a rule, at least three days of measurements, three scenarios, a test and a one-page view. A spreadsheet is enough. A careful spreadsheet of a real tank is worth more than an impressive film of an imaginary city.
Plan backwards from the test. If you need three days for building the model and three new days for testing it, begin measuring now, because time is the one thing that you cannot buy later. Keep the test days hidden from yourself while you adjust the rule. If you adjust the model until it fits the test days, you have only taught it the answers.
In your portfolio, show the first model and the improved one, with the error of each. Include the comment from the person who knows the system, and what you changed because of it. State the limits in a box that nobody can miss. In the next 90 days, repeat the test in different weather, offer one pilot to a small business and learn one new tool, such as a simple programming language for simulation or a dashboard tool.
* A careful spreadsheet of a real thing beats a film of an imaginary one.
* Keep the test days separate from the building days.
* Show the error before and after an improvement.
$ Project and 90-day plan | The real thing, and the use statement | Building days and test days | The rule, and its first version | Three scenarios | Acceptable error, decided today | My plan for days 1 to 30, 31 to 60 and 61 to 90
! Complete the sheet, begin measuring today and write your acceptable error before you see any result.
? Which pilot is most likely to finish and help?
+ One cold room, one question, six weeks
- A twin of the entire company
- A film about the future of business
- A project that begins with every machine and chooses a question at the end
= A narrow question can be answered and tested.
? You adjust the model until it fits the test days perfectly. What is wrong?
+ You no longer know how it behaves on new days
- Nothing, because the error is now zero
- The model has become too small
- The test days should have been removed from the calendar before the project began
= The test must use days that the model has not learned from.
? What belongs in a box that nobody can miss?
+ The limits of the model
- The name of the software
- The number of formulas
- A picture of the person who built it standing next to the equipment
= Users need to know when they should not rely on it.
@ Build a Working Twin of Something Real
Choose a tank, room, freezer, queue or similar thing that you can observe safely. Measure it, write its rule, run scenarios, test the model on new days and present one clear page that helps a named person to decide.
* Use statement, boundary map and a log of measurements for at least three building days and three test days
* Spreadsheet model with a readable rule and three scenarios compared with a baseline
* Validation result with the average error, the acceptable limit and conditions not tested
* One-page dashboard and a one-page pilot brief

# multilingual-voice-ai | MVA | Multilingual Voice AI and Speech Technology: Build Voice Tools That Understand How People Really Speak | AI & Automation | ai-tools-automation,content-writing
> Many people would rather speak than type, and in their own language. Learn to record with consent, test speech recognition, write for natural voices and design a helpful voice assistant.

## Voices, Languages and People
### Your Voice, Your Route and Your Promise
Listen to a market for ten minutes. A trader begins in Igbo, gives the price in English, jokes in Pidgin and answers the phone in Hausa. Most voice technology was built for people who speak one language at a time in a quiet room. Somebody must teach it about the rest of us. If you speak two languages, you already own half of the skill that this work needs.
There are several ways in. Teachers and radio people have clear voices and good timing. Translators hear meaning that machines miss. Customer care staff know how real callers speak. Technical people can connect the tools. Choose one, and work with people who have the others. You need a phone that records, headphones, a spreadsheet and patience with the word "again".
Make a promise before you begin. A voice is personal. It can reveal age, health, origin and mood, and today it can be copied. So you will never record a person secretly, never copy a voice without written permission, and never let listeners believe that a machine is a human being. People who trust you with their voices are trusting you with something very close to their name.
* Speaking two languages is already a technical advantage here.
* Choose your way in: voice, translation, customer care or tools.
* No secret recording, no copying without permission, no pretending.
$ Voice starting sheet | Languages and varieties I speak well | People I would like to help | My way in, and what I bring | My recording tools and quiet place | My promise about consent and copying | Someone who speaks a language that I do not
! Complete the sheet. Record yourself for one minute in the way that you really speak, then write down each point at which you changed language.
### The Four Jobs Inside a Voice Tool
A voice tool looks like one thing, but it has several parts. Speech recognition turns sound into text. An understanding part decides what the person wants. A reply part chooses what to say. Speech synthesis turns the answer into sound. Some tools also translate, notice who is speaking, or decide when it is polite to begin. New systems may join these parts, but you still need to test each job.
A weakness early in the chain damages all that follows. If recognition hears "fifteen" as "fifty", a perfect answer to the wrong number is still wrong. So when a tool fails, ask where. Was the sound poor? Was the word misheard? Was the request misunderstood? Was the answer wrong, or only badly pronounced? Each has a different cure, and guessing wastes weeks.
Write what a good conversation sounds like before you choose any software. "A mother calls in Pidgin from a busy street. She learns the clinic's opening hours in under forty seconds, and can speak to a person if she wants." This short scene names the user, the language, the noise, the task and the way out. Read it to someone who would use the service. They will correct something important.
* Recognise, understand, reply and speak.
* When it fails, find which job failed first.
* Write a scene of a good conversation before you choose software.
$ Voice requirements note | The user and the place where they call | Languages and varieties | The task they want to complete | The jobs needed: recognise, understand, reply, speak, translate | What a good conversation sounds like | The way to reach a person
! Write the scene for one real service near you, read it to a possible user and record what they changed.
? A caller says "fifteen" and the tool hears "fifty". Which job failed first?
+ Speech recognition
- Speech synthesis
- Translation
- The manager's decision to open a call centre in a city with too many people
= The sound was turned into the wrong text.
? What does speech synthesis do?
+ Turns text into spoken sound
- Turns sound into text
- Removes noise from a street
- Decides which language a country should use for its official documents
= It produces the voice that the user hears.
? Which promise is essential in this work?
+ Never copy a voice without written permission
- Always use a deep voice
- Never let users speak Pidgin
- Always record callers secretly, so that they will speak in a natural way
= A voice belongs to a person and needs consent.

## Recording and Recognising
### Recording Voices With Respect
Good speech data begins with a conversation, not with a microphone. Tell people what you are making, who will use it, who will hear the recordings, whether they will be paid, how long you will keep them and how to withdraw. Explain it in a language they understand and let them ask questions. Use separate choices for separate uses: "to test our tool", "to train a model" and "to copy my voice" are three different permissions.
Include the people whom the tool will serve. If all your speakers are young graduates in one city, the tool will understand young graduates in one city. Plan for women and men, older and younger people, several areas and different ways of speaking. Do not call one accent correct and the others wrong. Write down only what you need about each speaker, such as age group and area, and use a code, not a name.
Record in conditions like real life, as well as in a quiet room. Hold the phone at the same distance, record ten seconds of silence, and note the device and the place. Check the first recording before you make fifty. Remove phone numbers, addresses and names that people mention by accident. Keep the files locked, and keep the list that joins codes to names somewhere else. If someone withdraws, you must be able to find and delete their voice.
* Ask separately for testing, training and copying a voice.
* Record the people whom the tool will serve.
* Use codes, protect the files and make withdrawal possible.
$ Recording and consent plan | Purpose, and who will use the result | Speakers: ages, areas and varieties | Three separate permissions, in simple words | Recording conditions and devices | Information kept about each speaker | Storage, deletion and how to withdraw
! Write a consent script that takes one minute to read, test it on two people and record thirty seconds from each one who agrees.
### Testing How Well a Machine Listens
To test recognition, first write the truth yourself. Listen carefully and write each word exactly as it was said. This is the reference. Then let the tool write its version, and compare. Count three kinds of mistake: a word replaced, a word missing and a word added. Add them, and divide by the number of words in the reference. This is the word error rate. With 5 mistakes in 50 words, it is 10 percent.
The number is useful but blind. "Take the medicine two times a day" and "Take the medicine ten times a day" differ by one word in seven. A mistake in "um" and a mistake in "ten" count the same. So keep a second list: serious errors. Names, numbers, places, "not" and medical or money words belong there. Report both. A tool with a low error rate and one dangerous mistake is not ready.
Test in groups, not only in total. An average of 12 percent may hide 6 percent for one accent and 30 percent for another. That difference decides who can use your service. Test noise, cheap microphones, fast speech and people who change language in the middle of a sentence. For court, health or money matters, a fluent person must check the text. The machine can write the first draft.
* Mistakes divided by words in the reference gives the word error rate.
* Keep a separate list of serious errors.
* Report each group, because an average can hide unfairness.
$ Recognition test plan | Recordings, languages and accents | Conditions: quiet, street, cheap phone | Names and local terms to include | Reference written and checked by | Word error rate for each group | Serious errors, and who reviews them
! Record 50 words in two conditions, write the reference, run a recognition tool and calculate the word error rate for both. List each serious error.
? A reference has 80 words. The tool makes 4 replacements, 2 omissions and 2 additions. What is the word error rate?
+ 10 percent
- 8 percent
- 5 percent
- 80 percent, because the number of words in the reference is also the error rate
= 4 plus 2 plus 2 is 8, and 8 divided by 80 is 10 percent.
? Which error is most serious in a clinic message?
+ "Two times a day" written as "ten times a day"
- A missing "um"
- "Okay" written as "OK"
- A comma that was left out between two short and friendly greetings
= It could change the dose.
? Someone agreed that you may test a tool with their recording. May you copy their voice?
+ No, that needs a separate permission
- Yes, one permission covers all
- Yes, if the voice is beautiful
- Yes, as long as the copy is used only in advertisements outside the country
= Each use needs its own clear consent.

## Speaking and Translating
### Writing for a Natural Voice
A machine voice reads what you give it, so write for the ear. Use short sentences, with one idea in each. Put the important word near the end, where the listener remembers it. "To hear the opening hours, say Hours" works better than "Say Hours if you would like to be informed about our hours of operation." Then read it aloud. If you run out of breath, so will the voice.
Names, numbers and places are where voices stumble. Test "Nwachukwu", "Ogbomosho", "Plot 15B", "₦12,500" and "08031234567" before you test poetry. If the voice says a name badly, try writing it as it sounds, or use the tool's pronunciation settings. Say phone numbers in small groups. In languages where tone changes meaning, such as Yoruba, a missing mark in the text can turn one word into another, so ask a fluent speaker to listen.
Choose a voice for the listener, not for yourself. Calm and slightly slow suits a clinic. Warm and lively suits a school advert. If you copy a real voice, you need written consent that names the uses, the period and the way to stop. Never make a voice say something that its owner would not accept, never use it to deceive, and tell listeners that they are hearing an artificial voice.
* Write short sentences with the key word near the end.
* Test names, numbers and places first.
* A copied voice needs written consent, clear limits and a label.
$ Voice test script | Sentence with difficult names | Sentence with money, dates and a phone number | Sentence with local places | Pace and mood for this listener | Mistakes heard by a fluent speaker, and the repairs | Consent and label for the voice
! Write a script of six sentences for a clinic or school, produce it with a voice tool and let two people write what they heard. Repair every word that they missed.
### Translation and Mixed Languages
Translation is moving meaning, not words. "Your appointment has been pushed forward" confuses people even in English: is it earlier or later? If the original is unclear, every translation will be unclear. So repair the source first. Write "Your appointment is now on Tuesday, not on Monday." Then decide what must survive: the day, the change and the polite tone.
Mixing languages is not a mistake. "Abeg, my appointment na tomorrow, abi make I come today?" is a complete, sensible question. A tool that rejects it is rejecting the caller. Collect real examples of how your users mix, include them in the tests and let the tool answer in the style that the person chose. Ask before you assume. Some people prefer formal language for serious matters and mixed language for jokes.
Check translation with people. A fluent speaker reads the translation without seeing the original and tells you what it means. If the meaning that returns is the same, you are close. Then ask, "How would your aunt say this?" to repair the tone. For health, law and money, use a qualified translator. Machine translation can prepare a draft, but it may sound confident in languages for which it has seen very few examples.
* Repair an unclear original before you translate.
* Mixed language is normal speech, so test it.
* A fluent person should return the same meaning from the translation.
$ Translation review plan | Original message, made clear | Languages and varieties needed | Meaning that must survive | Mixed examples from real users | Who checks, and how the meaning is returned | Subjects that need a qualified translator
! Write a 25-word notice, translate it into one other language or Pidgin, and ask a fluent speaker to tell you its meaning without seeing the original.
? Which sentence is best for a machine voice?
+ To hear the opening hours, say Hours
- Our hours of operation may be requested at any time by saying the word that represents them
- Hours, say, opening, to hear
- For information concerning the hours, please be informed that you may say it now
= It is short, and the key word comes last.
? A caller mixes Pidgin and English. How should the tool treat this?
+ As normal speech that it should try to understand
- As a mistake to be corrected
- As a reason to end the call
- As proof that the caller needs a language class before using the service
= Mixed language is how many people really speak.
? How can you check a translation simply?
+ Ask a fluent speaker what it means, without showing the original
- Count its words
- Ask the same machine whether it is right
- Compare the length of each line with the length of the lines in the original
= If the meaning returns unchanged, the translation is close.

## Conversations That Work
### Designing a Voice Conversation
On a screen, people can look back. In a voice call, everything disappears as soon as it is said. So offer two or three choices, not nine. Ask for one thing at a time. "Which day would you like?" Wait. "Morning or afternoon?" Wait. Say what you understood: "Tuesday morning. Is that right?" For a date, a name or an amount of money, always confirm before you act.
Plan for the moment when the tool does not understand, because it will come. The first time, ask again in simpler words. The second time, offer an example: "You can say, for instance, Tuesday." The third time, bring a person or take a message. Never blame the caller. "Sorry, I did not catch that" is kind. "Invalid input" is not. Silence also needs a plan: wait a few seconds, then help gently.
Voice does not suit everybody or every place. Some people cannot hear well, some cannot speak clearly and some are on a noisy bus. Offer keys on the phone, a text message or a person. Keep calls short, because airtime costs money. Never ask somebody to say a password or a full card number aloud in public. A good voice service always has a door that is not a voice.
* Ask one thing at a time and confirm what matters.
* After a second failure offer help, and after a third bring a person.
* Always offer a way that does not need speech.
$ Conversation flow | Greeting, with the statement that it is an AI | Questions, one at a time | Confirmation sentence | First, second and third failure | What happens in silence | Other ways: keys, text or a person
! Write a conversation for booking an appointment. Act it out with a friend who mumbles, changes their mind and stays silent once.
### Testing for Fairness and Safety
Build a table before you launch. Down the side, write the groups of speakers: by language, accent, age and gender. Across the top, write the conditions: quiet room, street, cheap phone, poor network. In every box, test the same tasks and record whether the person finished them. The empty boxes are as important as the full ones, because they show whom you have not yet listened to.
Decide what is fair enough. If older women in one area finish 60 percent of tasks and young men finish 95 percent, the average looks acceptable and the service is not. Find the cause. Perhaps their words are different, perhaps the tool interrupts them, perhaps the phones are older. Repair that group first. Then test all the groups again, because a repair for one may harm another.
Protect the people behind the voices. Say at the beginning that the caller is speaking to an AI and whether the call is recorded. Keep recordings only as long as you need them, and limit who can listen. Never use a voice alone to prove who someone is, because voices can be copied. Test misuse: can a stranger get private information by claiming to be the patient's sister? The answer must be a polite no.
* Test the same tasks for each group and in each condition.
* Repair the group with the worst result first.
* Say that it is an AI, and never trust a voice as proof of identity.
$ Voice evaluation table | Groups of speakers | Conditions tested | Tasks, and what counts as finished | Result for each group | Privacy and disclosure wording | Misuse tests, and the expected answers
! Fill the table with at least two groups and two conditions, using people who agree. Name the box with the worst result and one possible cause.
? The caller says an appointment date. What should the tool do next?
+ Repeat it and ask whether it is right
- End the call quickly
- Book three nearby dates
- Ask for the card number, so that the caller cannot change the date again
= Important details need confirmation before action.
? Group A finishes 95 percent of tasks, and Group B finishes 60 percent. What should you do first?
+ Find and repair the cause for Group B
- Report only the average
- Remove Group B from the test
- Ask Group B to practise speaking like Group A before they call the service
= The service must work for those it now fails.
? A caller sounds exactly like the patient. Is this enough to share a test result?
+ No, because voices can be copied
- Yes, if the voice is clear
- Yes, during office hours
- Yes, as long as the caller also knows the name of the clinic and its street
= Identity needs a safer method than a voice.

## Offer and Final Project
### Launching a Small Voice Pilot
Begin with one narrow service that people use often: opening hours, appointment reminders, answers to ten common questions or reading practice for children. A narrow service can be tested completely. A voice assistant that "answers everything in five languages" will disappoint people in five languages. State clearly which languages and varieties it supports today, and which it does not.
Measure what matters to the caller. How many finished the task? How many asked for a person? How many ended the call early? How satisfied were they, in one question? Compare this with the present situation, such as calls that nobody answers. Listen to a small sample of calls with permission, because numbers tell you how many people left and only listening tells you why.
Explain the offer simply. "For six weeks, your clinic's callers can hear opening hours and book in English and Pidgin. A person answers whenever the caller asks. We measure finished bookings and report each week." Include the cost of calls and voice tools, who owns the recordings and what happens at the end. A small pilot that is honest about its limits will open more doors than a large promise that fails in public.
* One narrow service, in the languages that you have tested.
* Measure finished tasks, requests for a person and early endings.
* State the coverage, the costs and who owns the recordings.
$ Voice pilot offer | The organisation and its callers | The one service offered | Languages supported, and not yet supported | How a person can be reached | Measures and the present situation | Costs, ownership and what happens at the end
! Write a one-page offer for a clinic, school or radio station, and ask someone who answers its phone what callers request most often.
### Planning Your Final Project and Portfolio
Your final project is a small voice service or a careful evaluation of one, in at least two languages or varieties. It must include consent, a test of recognition, a script for a voice, a conversation with failures, a fairness table and a clear label that says it is an AI. You can act out the parts that you cannot build. A person who reads the script behind a curtain is a respected way to test an idea early.
Plan around people, because they are harder to arrange than software. Ask six speakers from at least two groups, choose times that suit them and thank them properly. Prepare the consent script before the first meeting. Keep a diary of surprises. The best sentence in your portfolio may be something that an elderly caller said and you had never considered.
Show your work with sound. Prepare a two-minute sample with permission: one good conversation, one failure that recovers and one comparison before and after a repair. Give the error rate for each group, and say who is not yet served well. In the next 90 days, add one group of speakers, offer one pilot and join a community that collects open speech data in African languages. Your language deserves to be understood.
* Consent, recognition, script, conversation, fairness and a label.
* People take longer to arrange than software.
* Let the portfolio be heard, with permission.
$ Project and 90-day plan | The service, and its two languages or varieties | Six speakers from at least two groups | Consent and storage | Parts I will build, and parts I will act out | Tests, and what counts as success | My plan for days 1 to 30, 31 to 60 and 61 to 90
! Complete the sheet, invite the first two speakers with your consent script and record the first ten test sentences.
? Which pilot is the best beginning?
+ Opening hours and booking in two tested languages
- Everything, in every language
- Medical advice for all illnesses
- A service that imitates the director's voice so that callers feel more important
= A narrow and tested service can succeed and be measured.
? What tells you why callers ended the call early?
+ Listening to some calls, with permission
- The number of calls
- The price of the software
- The length of the document that describes the service to the board of directors
= Numbers show that they left. Listening shows the reason.
? You cannot build the understanding part yet. How can you still test the conversation?
+ Let a person follow the script and act as the tool
- Wait for a year
- Test it only in your head
- Tell the callers that a finished machine is answering and record them secretly
= Acting it out, with the callers' agreement, reveals problems early.
@ Create and Test a Two-Language Voice Service
Design a narrow voice service for real people in two languages or varieties. Record with consent, measure how well a machine listens, write and test the voice, act out or build the conversation and show who is served well and who is not yet.
* Consent script, recording plan and speaker codes
* Recognition test with the word error rate for each group and a list of serious errors
* Voice script and conversation flow with confirmation, failures and a way to reach a person
* Fairness table, a two-minute sample made with permission and a one-page pilot offer
`;
