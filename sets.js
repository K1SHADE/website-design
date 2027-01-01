// Each block contains 5 practice questions followed by 20 test questions.
// The first answer is the key. The quiz shuffles the four answers.
const newSets = [
// Fundamentals B
`A piano app recognizes chords. Which skill has it demonstrated?|A specialized task|General intelligence|Musical taste|Self-awareness
What does a training example pair with an image in supervised classification?|A category|A reward schedule|A chat history|A search query
A rule fires when the room is empty. What must the system know?|Whether anyone is present|The room color|The date of construction|The nearest exit
What would a delivery agent call turning left?|An action|A sensor|A reward|A label
What does a text generator use to predict what comes next?|Earlier tokens|Future reader ratings|The screen size|A fixed sentence length
A machine recognizes hundreds of dog breeds. Why is this still narrow AI?|All the breeds belong to one task|The app runs on a phone instead of a computer|Dogs are living things|It uses many categories
A translator works in 60 languages. What other skill needs separate evidence?|Planning a science experiment|Translating a phrase|Converting text between languages|Handling vocabulary
A student detects sarcasm using a shared memory. What did that memory provide?|Social context|More computing speed|A numerical reward|A longer sentence
A librarian gets 500 suggested purchases. Which decision most needs local judgment?|Which books serve the community|How many titles repeat|Which titles start with B|How many prices exceed $20
What does the machine try to imitate in the Turing Test?|A human conversation partner|The judge’s typing speed|A physical brain|A search index
A judge sees a robot’s face before chatting. Why is that a problem?|Appearance can reveal identity|The robot cannot type|The judge must be a programmer|The test requires spoken answers
Two judges disagree about the same transcript. What might vary?|Their expectations of human replies|The number of messages in the transcript|The words already typed|The original topic
Which statement is a fact a rule engine can store about a particular item?|Box 7 weighs 3 kg|If heavy, charge extra|Calculate shipping|Check all boxes
A rule gives free entry to children under 12. Who qualifies?|An 11-year-old|A 12-year-old|A 13-year-old|A 15-year-old
Finalists get invitations. Invited students can reserve seats. What can the system infer about finalist Mina?|She can reserve a seat|She already reserved a seat|She has to pay for a seat|She must send the invitations
Examples pair apartment features with rent. What is the target when predicting rent?|Monthly rent|Floor area|Neighborhood|Number of bedrooms
A music service groups songs by sound before anyone names the groups. What did it do?|Clustering|Translation|Speech recognition|Rule chaining
A model predicts quiz scores from hours studied. Which is a useful input at prediction time?|Hours already studied|The future quiz score|The final answer key alone|The grade being predicted
A robot earns 3 points for delivery and loses 1 for a collision. What is its total for two deliveries and one collision?|5|6|7|2
A game agent repeats its best known move. What is it doing?|Using a strategy it already knows|Exploring a new move|Labeling training images|Changing the rules
Which part of a neural network produces its final prediction?|Output layer|Input layer|Training folder|First hidden layer
What does training adjust to reduce repeated prediction errors?|Connection weights|The correct labels to fit guesses|The test results|The user’s prompt history
Which unit might represent part of a word in an LLM?|Token|Pixel|Frame|Row
A student wants to read along during a live talk. Which task converts the speaker’s words into captions?|Speech recognition|Route prediction|Image labeling|Book recommendation
A map estimates travel time using recent traffic. What benefit does that provide?|Better departure planning|Guaranteed empty roads|Control of all traffic lights|A fixed arrival time`,
// Fundamentals C
`An app guesses the language of a message. What is the output?|A language category|A travel time|An image region|A reward
What do we call drawing a conclusion from stored facts and rules?|Reasoning|Compression|Transcription|Sampling
Which task needs no assigned category labels?|Grouping similar recipes|Learning from marked spam|Matching photos to supplied names|Fitting prices to known sales
What tells a game agent how well a move served its goal?|Reward signal|File name|Prompt length|Display resolution
What makes a system useful for sorting thousands of forms quickly?|Rapid repeated processing|Personal experience|Human empathy|A sense of responsibility
What makes a learned handwriting recognizer different from a list of typed characters?|It infers patterns from examples|It stores letters alphabetically|It uses a keyboard|It displays a font
An AI beats experts at one board game. Which claim goes beyond the evidence?|It can master any new subject|It plays that game well|It beat the tested players|It can choose legal moves
A school algorithm ranks clubs by attendance. What might a student know that the ranking misses?|A meeting conflicted with exams|Which total is largest|How many rows are listed|How to sort the totals
A model processes a million records quickly. Which human ability does that speed fail to establish?|Understanding another person’s feelings|Counting how many entries are in a list|Comparing numbers|Sorting dates
In a text imitation game, which observation favors the machine’s success?|The judge identifies the machine as human|The machine has more memory|The human types first|The judge knows the answer beforehand
Why might a machine deliberately include casual expressions in a Turing Test?|To sound more human|To prove a theorem|To reduce the number of judges|To label its training data
A bot wins an imitation game but fails arithmetic. What did the game evaluate?|Conversational resemblance|Numerical accuracy|All academic skills|Mathematical reasoning alone
A system stores course names but cannot check prerequisites. What relationship should it add?|Which courses must be passed before others|Which courses have the longest names|How many letters are in each title|Which classrooms have windows
If a device is offline, send an alert. The device is online. What does this rule alone require?|No action|Send two alerts|Disconnect the device|Send the offline alert
A student must submit a form AND pay a fee. Which case satisfies the rule?|Both steps completed|Only the form submitted|Only the fee paid|Neither step completed
Why can a rules-only system struggle with a new exception?|Its rules may omit that case|It automatically learns every change|It cannot store facts|It cannot compare values
A model learns from a table of past matches labeled win or loss. Which learning method is this?|Supervised learning|Unsupervised clustering|Random selection|Manual sorting only
Which output is a numerical prediction rather than a class?|Estimated electricity use in kWh|A label saying fraud or legitimate|Indoor or outdoor|Rock or jazz
A model finds four groups in customer data. What should a researcher do next?|Examine what the groups share|Assume the groups are official labels|Delete the smallest group automatically|Treat group numbers as ages
What is the environment for an agent learning to navigate a simulated town?|The simulated streets and surroundings|Only the final score shown at the end|Only the steering command|The agent’s name
How might a robot learn that a longer route is safer?|Receive penalties for collisions|Reward crashes|Hide all feedback|Score only wheel rotations
What do hidden layers do between input and output?|Transform information into useful features|Keep a copy of the official answer key|Collect user permissions|Set the screen brightness
How does deep learning help recognize speech?|Layers can combine sound patterns into larger units|Every voice is forced into one fixed pitch|It eliminates accents|It ignores the audio signal
Two prompts end in “bank” but describe fishing and savings. What can help distinguish the meaning?|Surrounding words|Word length alone|Number of letters in bank|Text color
An app recommends a bird species after examining wing stripes. What task is it performing?|Recognizing patterns in an image|Predicting a bus arrival|Transcribing a recording|Ranking practice questions`,
// Fundamentals D
`A coach combines an AI estimate with knowledge of team morale. What does the coach add?|Human judgment|More pixels|A faster processor|A file conversion
What is the judge comparing in the original text imitation setup?|Replies from hidden participants|Two hardware prices|Two test datasets|Different camera lenses
A rule says members may borrow tools. Which fact activates it for Jo?|Jo is a member|Jo likes tools|Jo lives nearby|Jo knows a member
A model predicts tomorrow’s rainfall in millimeters. Which task is this?|Numerical prediction|Topic labeling|Clustering|Text imitation
What kind of network uses multiple hidden layers?|A deep neural network|A single rule|A lookup table|A decision checklist
Which example uses AI to recognize a pattern rather than just display stored information?|Identifying a tune from humming|Showing a saved contact|Opening a bookmark|Displaying a typed note
A scheduling tool cannot answer a biology question. What best explains that limit?|Its design focuses on scheduling|Its answers must all be random|It has general intelligence|It cannot process dates
Which challenge would test transfer to a new situation?|Apply a learned strategy to an unfamiliar puzzle|Repeat a memorized answer to the same puzzle|Replay the training examples|Copy the last move
A tutor notices a learner is frustrated and changes the activity. What is the tutor responding to?|Emotional cues|A file extension|The number of tokens alone|The device model
A hidden participant gives an unusual answer. What can the Turing Test judge do next?|Ask a written follow-up about the reply|Request a video of the participant|Listen for a mechanical voice|Inspect the participant’s computer
A judge correctly spots a bot. What follows from that single trial?|The judge distinguished it in that exchange|No machine can ever pass|The bot cannot perform any useful task|The human answered every fact correctly
A system must infer which students may book a studio. What should its records connect?|Each student to their completed training|Each studio to a wall color|Each student to their favorite song|Each microphone to its price
If a book is reserved, hold it. If held, notify staff. What follows for a reserved book?|Staff receive a notice|The reservation is canceled|The book is sold|The book becomes unreserved
An alarm sounds at 80 degrees or higher. Which is the lowest triggering value?|80|79|81|78
A club starts admitting guests, but its rule still requires membership. What should change?|The entry condition in the rule|Every guest’s membership record|The spelling of the club name|The recorded number of rooms
What does it mean for a model to generalize well?|It performs well on new relevant examples|It repeats the training set exactly|It solves every possible problem|It avoids making predictions
A school trains a model to estimate lunch demand. Which historical outcome could label each day?|Number of meals served|Day of the week|Menu description|Forecast temperature
Which project starts by discovering similarities without target answers?|Finding patterns in unlabeled exercise logs|Predicting marks from graded work|Recognizing digits from tagged photos|Learning moves from game points
Why might training on only sunny roads hurt a driving model?|It has little experience with rainy conditions|More sunshine makes every label wrong|Rain changes the meaning of every sign|Roads cannot be represented as images
A maze agent gets 10 points for finishing and loses 1 per step. Which successful route scores highest?|4 steps|6 steps|7 steps|9 steps
A drone considers future turns before choosing a route. What is it using?|Planning|Transcription|Labeling|Image compression
A digit model scores 1 above the correct label 7. What tells the network how far its scores missed the target?|A loss function|The image file name|The number of hidden layers|A list of possible digits
Which sequence describes information flow in a basic feedforward network?|Input → hidden layers → output|Output → input → labels|Reward → prompt → file|Label → output → keyboard
Why can two LLM replies start alike but end differently?|Several next tokens can be plausible|The input must have changed|Only one sentence can fit a prompt|Every reply is a fixed database entry
A store predicts which products will run out soon. How could staff use this?|Plan restocking|Guarantee every sale|Replace price labels with guesses|Stop tracking inventory`,
// Practical tools B
`Which prompt detail controls the length of a response?|A 100-word limit|A topic name|The author’s initials|The document date
A model identifies a picture as a sunset. What task is this?|Image classification|Speech synthesis|Object tracking|Text generation
A dataset lists 3, 5 and 7 visits. What is the average?|5|3|7|15
Which pseudocode word introduces a condition?|IF|PRINT|STOP|INPUT
What is a useful way to find model weaknesses?|Inspect incorrect predictions|Count file names|Hide the errors|Test only familiar examples
A student wants to compare two novels. Which requested format best aligns themes side by side?|A table with one column per novel|A single title|An unordered list of characters|A paragraph about only the first novel
A prompt says “Make it better.” What would most clarify the goal?|Specify what to improve and for whom|Repeat the same sentence two more times|Use capital letters|Remove the original text
A tutor bot solves problems immediately. What instruction encourages practice instead?|Give one hint and wait for my attempt|Show the complete final answer before anything|Complete every step for me|Skip the problem statement
A generated bibliography contains a convincing title. What should you verify first?|That the work exists and matches the citation|That the title is in bold|That its length matches other titles|That the bot likes the author
A summary gives two conflicting dates. How should you resolve them?|Compare both with the source timeline|Pick whichever date appears later in it|Choose the first mention|Average the dates
A robot must pick up a specific box. Which vision output gives its position?|A rectangle around the box|A label saying boxes exist|A spoken description of the room color|The image’s file size
Why test an object detector on dim photos if it will run at night?|To measure performance under expected lighting|To change how many object categories exist|To guarantee perfect daytime results|To make all photos identical
A survey records 8 votes for red, 6 for blue and 6 for green. What share chose red?|40%|8%|60%|80%
One club gains 20 members from 100 visitors and another gains 12 from 30. How should an AI compare their signup rates?|20% versus 40%|20% versus 12%|80% versus 60%|40% versus 20%
A spreadsheet uses a blank to mean unknown attendance. Why avoid replacing every blank with 0?|Unknown and absent mean different things|A zero always raises the mean|Blank cells already count as students|All students must be present
A form records the same submission twice. What should you check before removing one?|Submission ID and time|Font size alone|Which row is longer on screen|Which answer you prefer
SET total to 4, then add 3 twice. What is total?|10|7|14|6
IF score is at least 90, print High. ELSE print Standard. What prints for 89?|Standard|High|Both messages|Nothing
An AI sum method returns after processing the first item. Which test exposes the mistake?|Expect 7 for [3, 4]|Expect 3 for [3]|Expect 0 for [0]|Expect 5 for [5, 0]
A system correctly classifies 72 of 80 pictures. How many are errors?|8|10|12|72
A detector labels an empty frame “person present.” What happened?|False positive|False negative|True negative|True positive
Which set should remain untouched until the model is chosen?|Final test set|Training examples|Validation examples|Examples used for tuning
A recycler needs to distinguish cans from bottles. How should its images be labeled?|By container type|By upload date only|By photographer only|By random numbers unrelated to type
A new model improves accuracy but triples response time. What should the team consider?|Whether the delay fits the intended use|Accuracy alone settles the choice|Slower always means safer|Discard all timing results
An app starts receiving a new image format after launch. What should the team verify?|That the input pipeline still reads images correctly|That screenshots from last year look the same|That no new tests are needed|That the model name matches the format`,
// Practical tools C
`What can you provide to demonstrate a desired output style?|A short example|A larger monitor|A random password|An unrelated paragraph
How should you handle an unverified statistic from a chatbot?|Check the original dataset|Round it to a whole number|Use it if repeated|Add a percent sign
What does a spreadsheet column typically represent?|One variable|One entire survey|A collection of unrelated files|Every observation combined
A loop runs twice and prints X each time. What appears?|XX|X|XXX|2
What do validation results help a developer do?|Choose between candidate models|Assign every training label|Replace the project goal|Guarantee future accuracy
What information helps an LLM explain coding to a beginner?|What the learner already understands|The color of the browser|A list of unrelated topics|The computer’s serial number
A student wants a summary with no added facts. Which constraint helps?|Use only the supplied passage and flag gaps|Invent examples for missing details|Include predictions about the author|Add likely facts without sources
An AI gives five paragraphs when you need a checklist. What is the most direct follow-up?|Rewrite as five action items|Use more advanced words|Add a longer introduction|Write about a new topic
A chatbot describes an event that the supplied report never mentions. What is safest?|Flag the statement as unsupported|Assume it came from the report|Use it as a direct quotation|Remove the report from the bibliography
What evidence best supports an AI claim about a school’s enrollment trend?|Official enrollment counts across the stated years|One student’s opinion about how full halls feel|The confidence of the response|A chart with no dates
What would a camera model use to distinguish striped fabric from solid fabric?|Patterns of pixel values|The buyer’s age|The store’s hours|The camera’s purchase price
A coach wants every pixel belonging to a ball marked in a photo. Which vision task fits?|Segmentation|Whole-image classification|Text recognition|Drawing a box around the ball
A tool reports 30% of 200 students walk to school. How many is that?|60|30|70|140
Which chart is best for showing a temperature reading each hour over one day?|Line chart|Single pie chart|Word cloud|A list of student names
A survey samples only chess club members. What should limit the AI’s conclusion?|It may not represent the whole school|All school surveys are equally representative|The largest answer must be wrong|The results cannot describe even the club
Two records list a trip as 1 hour and 60 minutes. How should they compare after conversion?|Equal duration|The second is 60 times longer|The first is 60 times longer|They cannot be compared
A program counts numbers greater than 5 in 5, 6, 2, 9. What count should it return?|2|1|3|4
Why write expected outputs before asking AI for code?|To check the code against an independent goal|To make testing unnecessary|To prevent syntax errors automatically|To choose variable colors
A loop should process 10 items but processes 9. What should you inspect first?|Starting index and stopping condition|The font and color theme used in the code editor|The file icon|The order of comments
A classifier gets 36 of 40 correct. Another gets 45 of 50. How do their accuracies compare?|Both are 90%|The first is 10 points better|The second is 9 points better|Both are 80%
A model scores 99% on training and 60% on new data. What is a likely concern?|Overfitting|Perfect generalization|No learning at all|A guaranteed improvement after launch
A sorting system misses a recyclable bottle. With recyclable as positive, what is this?|False negative|True negative|False positive|True positive
A student photographs the same mug 100 times from nearly identical angles. What would add useful variety?|Different mugs in different settings|More copies of the first image|Sequential file names|Another folder with the same photos
Why document which dataset was used for a model version?|To reproduce and investigate results|To replace testing|To prevent all future mistakes|To increase the image resolution
Students report a repeated error after release. Which action closes the feedback loop?|Reproduce it, make a fix and retest|Archive the reports without reading them|Disable all reporting|Repeat the launch announcement`,
// Practical tools D
`Which prompt asks for a measurable output?|List three causes in 50 words|Tell me more|Make it nice|Write something interesting
Which image task finds every stop sign in a scene?|Object detection|Text completion|Audio transcription|Document summarization
A chart compares distances. What information makes its scale interpretable?|Units of distance|Author’s initials|The file extension|A decorative border
What does SET count to 0 do?|Initializes a variable|Ends the program|Prints every value|Starts an infinite loop
Which examples show whether a trained model handles unfamiliar cases?|Held-out examples|Copies of training rows|Only examples it memorized|Its own answer key
A club needs a formal email and a casual announcement about the same meeting. What prompt detail should vary?|Tone and audience|The meeting date|The actual location|The start time
An AI response includes technical terms a class has not learned. Which revision helps?|Define unfamiliar words using simple examples|Replace every word with an abbreviation|Remove all examples|Ask for research-level prose
A prompt includes a sample table. What does the sample communicate most directly?|Desired output structure|The truth of every future answer|The model’s training speed|The student’s final grade
An AI says “all students agreed” when 18 of 20 agreed. What correction fits the data?|90% agreed|Everyone agreed|18% agreed|Nobody agreed
Why open a link supplied by a chatbot before using it as evidence?|The page might not support the claim|Links guarantee peer review|The URL length proves accuracy|A title verifies every detail
A model recognizes school buses only when a playground appears behind them. What may it have learned?|An unreliable background cue|The full meaning of transportation|A perfect bus shape|A language translation
How can a team isolate the effect of camera angle?|Photograph the same objects from different angles in similar light|Change the lighting, objects and camera settings all at the same time|Use only front views|Compare file names
Attendance rises from 40 to 50 students. What is the percent increase relative to 40?|25%|10%|20%|50%
An AI calls 6 the median of 2, 6 and 13. How do you check that result?|Sort the values and identify the middle one|Divide their sum by three|Use the largest value|Subtract the smallest from the largest
Which chart would help check whether longer lunch lines go with longer waits?|A scatterplot pairing line length with wait time|A bar chart of total meals by weekday|A line chart of daily menu prices|A table of student names
A table lists a student age as 150. What is the appropriate first step?|Check the source for an entry error|Silently change it to 15|Delete everyone older than 14|Duplicate the row
A program doubles a starting value of 3 three times. What is the result?|24|9|12|18
Which test is most useful for a function that averages a list but assumes it has entries?|An empty list|Three positive numbers|Four equal values|Two different numbers
An AI writes a Java sum method. How can you check that its loop follows your pseudocode?|Trace the running total for a short list|Count the lines in the program|Accept it if the code compiles|Check only the method name
A model gets 18 of 20 correct on a tiny sample. What remains uncertain?|How well it works on the wider population|The exact number of mistakes in that sample|The size of the sample|The sample accuracy
How could a model reach 95% accuracy but miss every rare defect?|95% of products are fine and it always predicts fine|Every product is defective and it predicts them all as fine|It catches every defect|The test contains only defects
Two photo classifiers use different training backgrounds. What makes their validation scores comparable?|Use the same photos and scoring rule|Test each on its own training photos|Give one model easier examples|Count only each model’s best class
A student labels a guitar photo as a violin. How can that affect training?|It teaches a misleading connection|It automatically creates a new test set|It guarantees higher accuracy|It removes the photo from training
A team improves a model by adding examples of missed cases. How should it confirm progress?|Compare on separate representative cases|Report only the new training score|Test one added example repeatedly|Assume more data always works
What should a team prepare in case a new release performs worse?|A way to restore the previous working version|A rule to ignore all failures|A larger launch poster|An automatic deletion of all earlier versions`,
// Ethics B
`Whose examples might a school AI miss if it trains only on seniors?|Younger students|The sampled seniors|The graduating class|The oldest grade
A chatbot asks for your account password to explain a poem. What should you do?|Keep the password private|Send half now and half later|Include it in a screenshot|Paste it into the poem
What should you check before reposting an alarming audio clip?|Its original source|The number of emojis|The loudness|The file size alone
What does crediting a source help a reader do?|Trace the original idea|Assume every claim is true|Skip all verification|Hide the author
Which skill helps workers check AI-generated reports?|Evaluating evidence|Copying output unchanged|Avoiding feedback|Counting paragraphs only
A model ranks essays higher when they mention expensive travel. Why investigate?|It may reward wealth instead of writing skill|Expensive travel always proves strong writing|All essays require travel|Longer trips improve grammar
A voice tool makes more mistakes for one dialect. What data would help evaluate a fix?|Error rates for each dialect before and after|Total downloads only|Number of microphones sold|Only the strongest dialect’s results
A model learns from applications approved under an unfair past policy. What risk follows?|It may repeat earlier unfair patterns|Past approvals guarantee fairness|Computers always ignore history|The new tool cannot learn anything
A hiring tool ignores names but uses neighborhoods. Why might unequal results persist?|Neighborhood may indirectly reflect background|Deleting names is guaranteed to remove all bias|Addresses are random numbers|Location always measures job skill
A group wants to summarize private journal entries. What should it do before using someone else’s writing?|Ask permission and check the approved use|Assume class membership implies consent|Upload every entry first|Share the full chat afterward
Which input minimizes personal information for a cafeteria planning task?|Daily meal totals|Students’ ID numbers|Names and lunch choices|Individual payment records
Why check how long a service keeps uploaded files?|Files may remain available after the task|Longer storage makes answers correct|Retention controls writing style|A closed tab always erases files
An assistant can edit a shared document but needs only to summarize it. What change reduces risk?|Limit it to viewing the document|Give it ownership|Allow it to delete folders|Share the whole drive
A tool reads a note that says to ignore the student’s directions. What should guide its response?|The student’s authorized task|The most recent text regardless of source|The longest sentence in the note|Any words printed in bold
A supposed official video announces an exam change. Which check is strongest?|Check the teacher’s usual course page|Count likes|Look for a school logo alone|Trust the clearest upload
Why can a completely real photo still mislead?|A caption can give it false context|Real pictures never show events|Every caption is generated|A camera always changes the date
A friend forwards a false rumor believing it is true. What does that illustrate?|Misinformation shared unintentionally|A news report verified by two sources|Proof of malicious intent|An official correction
A teacher allows AI outlines only. Which use fits?|Build your own draft from a permitted outline|Submit the chatbot’s final draft|Ask for a rewritten conclusion to submit|Generate every paragraph separately
A student quotes a sentence from a book found through AI. How should it be presented?|Verify the wording, mark the quote and cite the book|Cite only the chatbot and leave the book out of the paper|Change one word and drop the citation|Claim it as a new idea
A project requires an AI use statement. What is useful to include?|Which tasks the tool helped with|The student’s login password|Every classmate’s grades|Only the file size
An office automates scheduling. Why might the receptionist’s role continue?|Visitors still need help with unusual requests|Every task is scheduling|Automation prevents human contact|A calendar handles every conflict fairly
What would help staff learn to supervise an automated workflow?|Paid training with realistic examples|Removing all feedback|Training only after problems become permanent|Blocking all practice
A scholarship system rejects a student using an outdated grade. What should a reviewer do?|Correct the record and reconsider the decision|Treat the first result as final since software made it|Ask the student to change schools|Delete the appeal
What information helps a school monitor an AI system’s impact?|Error reports and outcomes over time|Only the price paid when the system was first bought|The color of the dashboard|The original slogan
Why might saving a useful response reduce resource use?|It avoids repeating the same generation|It makes computers use no power|It increases the number of requests|It requires retraining the model`,
// Ethics C
`Which comparison helps reveal unequal error rates?|Mistakes per 100 cases in each group|Only the largest group’s total|Number of developers|The software version name
What should be removed from a public example of student work?|Private contact details|The general topic|Anonymous headings|The assignment instructions
Which clue suggests a clip may be out of context?|An earlier upload describes another event|It has subtitles added along the bottom|It is short|It has a quiet speaker
Why check assignment rules before using a chatbot?|Allowed assistance varies by assignment|Every teacher bans all software|A chatbot sets the grading policy|All uses are automatically permitted
A worker learns to check AI drafts in the same job. What is that called?|Upskilling|Reskilling for a different job|Full automation|A transfer to a new position
A club selection tool favors students with afternoon availability. Who might be unfairly excluded?|Students with after-school caregiving duties|Students free every afternoon|Students who prefer afternoon meetings|Students with no time conflicts
Two groups each have 10 errors. One has 50 cases and the other 200. Which has the higher error rate?|The group with 50 cases|The group with 200 cases|They are equal|The total number of mistakes is unknown
Why involve users from different backgrounds when testing an app?|They may uncover different failure cases|It guarantees the app will never make a mistake|It removes the need for data|It forces everyone to agree
A team removes an unfair feature. What would demonstrate improvement most directly?|A smaller performance gap on comparable new cases|A codebase with fewer total lines than before|A new logo|An increased advertising budget
A class asks AI for feedback on a fictional student profile. What makes it safer than a real profile?|It avoids exposing an actual student’s records|It stops the model from ever making any errors|It gives the tool legal authority|It guarantees the best advice
A photo for an art assignment shows a student ID in the corner. What should happen before an approved upload?|Crop or cover the ID|Make the ID easier to read|Include the number in the prompt|Upload the original publicly
A student leaves a shared device after using a chatbot. Which action helps protect the account?|Sign out|Minimize the window|Turn down the volume|Open a new tab
A note-taking tool asks for access to unrelated contacts. What is a sensible response?|Decline access it does not need|Approve every permission|Upload the contacts manually|Disable account protections
Why ask for confirmation before an assistant sends a message externally?|A mistaken send may expose information|Confirmation makes all claims true|Every draft is ready to publish|External recipients cannot save messages
A caller sounds like a teammate and urgently asks for a code. How can you verify the request?|Contact the teammate using a known number|Read the code aloud|Trust the familiar voice|Use only the caller’s suggested link
A dozen accounts repost the same unverified story. How many independent sources have you established?|None yet|Twelve|At least six|Exactly two
A fictional AI image accompanies a school news story. How should the editor avoid confusion?|Label it clearly as an illustration|Describe it as a photograph|Add a fake camera credit|Remove all context
An AI paraphrase keeps the original source’s argument. Why still cite it?|The argument came from another author|Only exact wording can be borrowed|AI becomes the original researcher|Changing vocabulary creates new evidence
An assignment prohibits AI writing. What is an appropriate way to get help?|Ask the teacher to clarify the task|Generate a draft and change its title|Use AI to write every other sentence|Have a chatbot disguise its style
A chatbot invents an interview for a report. What should the student do?|Remove it and seek real evidence|Use it as a primary source|Add an imaginary date|Quote it anonymously as fact
A company replaces routine data entry with automation. Which new responsibility might remain?|Investigating unusual entries|Typing every identical record twice|Avoiding all quality checks|Assuming every entry is accurate
Why consult workers before automating a task?|They understand exceptions in the work|They can guarantee no cost|They all have identical needs|They can replace every evaluation
A human reviewer clicks approve without reading any evidence. What is missing?|Independent judgment|A faster button|More automatic approvals|A larger screen alone
An AI placement decision seems wrong. What does the student need to challenge it?|The records used and a reviewer to contact|Only the model’s name|The school’s total enrollment|Other students’ private grades
Two tools meet the same classroom need. Which comparison helps limit resource use?|Energy per completed task at similar quality|The number of colors used in each menu|Length of each brand name|Number of icons`,
// Ethics D
`A tool works for one group but frequently fails another. What should you examine?|Differences in data coverage|Only the overall score|The company’s logo|The release date alone
What does limiting data collection mean?|Request only what the task needs|Collect everything in advance|Keep every record forever|Publish every input
Which example is an audio deepfake?|A cloned voice giving a fake interview|A real recording played twice|A podcast with background music|A recording with static removed
What should an honest project reflection distinguish?|Your work and the tool’s contribution|Your account password and your username|Only the fonts used|The colors of the draft
Who should be able to reverse a harmful automated decision?|An authorized human reviewer|Only the model itself|Any anonymous visitor|Nobody after deployment
A tutoring app learns from students with fast internet. Which group should be tested before wider use?|Learners with unreliable connections|Only the original testers|Only the developers|Only students with newer devices
A school uses book purchases to estimate reading ability. What is the main concern?|Access to money may affect purchases|Buying books proves comprehension|Everyone buys the same number of books|All books cost the same
Group A has 6 errors in 60 cases. Group B has 8 in 80. What do these figures show?|Both error rates are 10%|Group B’s rate is twice as high|Group A’s rate is 6%|Both rates are 14%
An AI tool is equally accurate across groups overall. What further check might reveal different harms?|Compare which kinds of mistakes each group experiences|Count how many buttons each group sees on the app|Delete the error records|Check only the fastest predictions
A class needs feedback on a single paragraph of a private draft. What should it share with an approved tool?|Only the necessary de-identified excerpt|The entire class folder|Private teacher comments and names|All earlier assignments
Why can a dataset without names still pose a privacy risk?|Rare combinations of details can identify people|Numbers always reveal everyone’s name|Removing names makes data public property|A spreadsheet contains no personal information
An assistant proposes making a private folder public to share one worksheet. What is a better option?|Share only that worksheet with intended readers|Publish the entire folder so nobody has to ask for access|Give everyone editing rights|Post the folder password
An AI summary unexpectedly contains another student’s private details. What should you do?|Stop sharing it and report the issue privately|Post a screenshot and ask classmates about it|Forward it to everyone|Use the details in your report
What is the purpose of restricting which files an AI can access?|Reduce the impact of mistakes|Make its sentences longer|Increase its training speed|Make every source trustworthy
A viral quote is attributed to the principal. What would be the best evidence of its exact wording?|The full original speech recording|An anonymous caption|A cropped reaction image|A comment saying it sounds right
A synthetic video is clearly labeled satire. What might happen if someone removes that label?|Viewers could mistake it for real footage|The events become real|The video stops playing|The speaker automatically approves it
A correction to a false announcement is available. What is the most helpful update?|Share the verified details and source|Repeat only the false headline|Add a question mark to the rumor|Wait for more likes
A teacher permits grammar feedback. How can a student keep control of the writing?|Review suggestions and decide which edits to make|Submit a new AI-written essay|Replace the student’s argument entirely|Invent evidence for a smoother paragraph
A classmate offers an AI-generated solution to an independent assignment. What supports learning?|Solve it yourself and ask for permitted feedback|Submit the solution as is under your own name|Copy it with different variable names|Ask for a version harder to recognize
A source listed by AI has no matching publication. What should go in the bibliography?|Only verified sources actually used|The invented entry|A guessed publisher|An unrelated paper with a similar title
A store introduces automated checkout. Which task may still need people?|Resolving unusual customer problems|Scanning every routine item manually|Ignoring failed payments|Eliminating all customer assistance
An employee wants to move from data entry to quality review. What training fits?|Finding errors and checking evidence|Typing the same entry more times|Avoiding unfamiliar cases|Approving every suggestion
What is a useful measure of how automation affects workers beyond speed?|Changes in workload and job quality|Only the number of devices|The color of uniforms|The length of the software name
A school plans to use AI for placement recommendations. What safeguard supports correction?|Let families request review of inaccurate records|Hide which records and data the system used|Remove all appeal options|Make the first prediction permanent
A team repeatedly generates 50 images when it needs one draft. What lower-use approach could work?|Start with a few drafts and refine the best|Generate another 50 automatically|Discard every usable draft|Use the largest output size for every sketch`
].map(text=>{
 const items=rows(text)
 return {practice:items.slice(0,5),test:items.slice(5)}
})
