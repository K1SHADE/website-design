// Each block contains 5 practice questions followed by 20 test questions.
// The first answer is the key. The quiz shuffles the four answers.
const newSets = [
// Fundamentals B
`A piano app recognizes chords. Which skill has it demonstrated?|A specialized task|General intelligence|Music generation|Transfer across fields
What does a training example pair with an image in supervised classification?|A category|A feature|A reward|A predicted score
A rule fires when the room is empty. What must the system know?|Whether anyone is present|When the room was booked|How many seats it contains|Which lights are switched on
What would a delivery agent call turning left?|An action|A sensor|A reward|A label
What does a text generator use to predict what comes next?|Earlier tokens|Future ratings|The next user prompt|A fixed length
A machine recognizes hundreds of dog breeds. Why is this still narrow AI?|All the breeds belong to one task|The app uses many possible labels|It recognizes new examples of familiar breeds|Its training set contains many different dogs
A translator works in 60 languages. What other skill needs separate evidence?|Planning a science experiment|Translating a phrase|Converting text between languages|Handling vocabulary
A student detects sarcasm using a shared memory. What did that memory provide?|Social context|A larger vocabulary|A grammar rule|A word frequency estimate
A librarian gets 500 suggested purchases. Which decision most needs local judgment?|Which books serve the community|How many titles repeat|Which titles start with B|How many prices exceed $20
What does the machine try to imitate in the Turing Test?|A human conversation partner|A judge scoring a transcript|A person checking facts|A voice reading a script
A judge sees a robot’s face before chatting. Why is that a problem?|Appearance can reveal identity|The judge could verify the bot’s facts|The machine would need to recognize faces|It would measure typing speed
Two judges disagree about the same transcript. What might vary?|Their expectations of human replies|The number of messages in the transcript|The words already typed|The original topic
Which statement is a fact a rule engine can store about a particular item?|Box 7 weighs 3 kg|If heavy, charge extra|Calculate shipping|Check all boxes
A rule gives free entry to children under 12. Who qualifies?|An 11-year-old|A 12-year-old|A 13-year-old|A 15-year-old
Finalists get invitations. Invited students can reserve seats. What can the system infer about finalist Mina?|She can reserve a seat|She already reserved a seat|She owes a fee|She must send the invitations
Examples pair apartment features with rent. What is the target when predicting rent?|Monthly rent|Floor area|Neighborhood|Number of bedrooms
A music service groups songs by sound before anyone names the groups. What did it do?|Clustering|Classification|Regression|Reinforcement learning
A model predicts quiz scores from hours studied. Which is a useful input at prediction time?|Hours already studied|The future quiz score|The final answer key alone|The grade being predicted
A robot earns 3 points for delivery and loses 1 for a collision. What is its total for two deliveries and one collision?|5|6|7|2
A game agent repeats its best known move. What is it doing?|Using a strategy it already knows|Exploring an unfamiliar move|Planning a future sequence|Revising the reward signal
Which part of a neural network produces its final prediction?|Output layer|Input layer|Loss function|First hidden layer
What does training adjust to reduce repeated prediction errors?|Connection weights|The correct labels to match its guesses|Test scores|The order of the output categories
Which unit might represent part of a word in an LLM?|Token|Sentence|Prompt|Context window
A student wants to read along during a live talk. Which task converts the speaker’s words into captions?|Speech recognition|Speech generation|Speaker identification|Printed text recognition
A map estimates travel time using recent traffic. What benefit does that provide?|Better departure planning|Confirmation of the posted speed limit|A guarantee of on-time arrival|A record of past trips`,
// Fundamentals C
`An app guesses the language of a message. What is the output?|A language category|A translation of the message|A prediction of the next word|A short summary
What do we call drawing a conclusion from stored facts and rules?|Reasoning|Labeling|Clustering|Prediction
Which task needs no assigned category labels?|Grouping similar recipes|Learning from marked spam|Matching photos to supplied names|Fitting prices to known sales
What tells a game agent how well a move served its goal?|Reward signal|Observation|An action choice|An input feature
What makes a system useful for sorting thousands of forms quickly?|Rapid repeated processing|Personal experience|Human empathy|A sense of responsibility
What makes a learned handwriting recognizer different from a list of typed characters?|It infers patterns from examples|It matches exact stored forms|It follows a separate rule for each handwriting style|It reads the target label from each new image
An AI beats experts at one board game. Which claim goes beyond the evidence?|It can master any new subject|It plays that game well|It beat the tested players|It can choose legal moves
A school algorithm ranks clubs by attendance. What might a student know that the ranking misses?|A meeting conflicted with exams|Which total is largest|How many rows are listed|How to sort the totals
A model processes a million records quickly. Which human ability does that speed fail to establish?|Understanding another person’s feelings|Counting how many entries are in a list|Comparing numbers|Sorting dates
In a text imitation game, which observation favors the machine’s success?|The judge identifies the machine as human|The machine replies more quickly|The machine supplies more correct facts|The judge identifies both participants correctly
Why might a machine deliberately include casual expressions in a Turing Test?|To sound more human|To verify its facts|To measure response speed|To help the judge identify it
A bot wins an imitation game but fails arithmetic. What did the game evaluate?|Conversational resemblance|Numerical accuracy|All academic skills|Mathematical reasoning alone
A system stores course names but cannot check prerequisites. What relationship should it add?|Which courses must be passed before others|Which courses have similar names|Which courses meet in the same room|Which courses have the most students
If a device is offline, send an alert. The device is online. What does this rule alone require?|No action|Send the offline alert|Reset|Reset the device status
A student must submit a form AND pay a fee. Which case satisfies the rule?|Both steps completed|Only the form submitted|Only the fee paid|Neither step completed
Why can a rules-only system struggle with a new exception?|Its rules may omit that case|Each new example rewrites its rules|It must learn each condition from labels|Rules check only one fact
A model learns from a table of past matches labeled win or loss. Which learning method is this?|Supervised learning|Unsupervised clustering|Reinforcement learning|Rule matching
Which output is a numerical prediction rather than a class?|Estimated electricity use in kWh|A label saying fraud or legitimate|Indoor or outdoor|Rock or jazz
A model finds four groups in customer data. What should a researcher do next?|Examine what the groups share|Accept clusters as labels|Assume each group has a known correct label|Read the group sizes as individual predictions
What is the environment for an agent learning to navigate a simulated town?|The simulated streets and surroundings|The points earned on each trip|The agent’s steering decisions|The strategy learned from earlier trips
How might a robot learn that a longer route is safer?|Receive penalties for collisions|Reward the shortest distance traveled|Penalize every extra turn equally|Reward faster completion alone
What do hidden layers do between input and output?|Transform information into useful features|Receive raw inputs from outside the network|Supply the correct labels during training|Report the final class scores to the user
How does deep learning help recognize speech?|Layers can combine sound patterns into larger units|Each layer matches entire recordings independently|A layer assigns one fixed pitch to each word|The network treats each sound as a separate sentence
Two prompts end in “bank” but describe fishing and savings. What can help distinguish the meaning?|Surrounding words|Word length|Token count|Position of the final word
An app recommends a bird species after examining wing stripes. What task is it performing?|Recognizing patterns in an image|Reading a species name printed on a photo|Ranking birds by viewing history|Forecasting the bird’s next movement`,
// Fundamentals D
`A coach combines an AI estimate with knowledge of team morale. What does the coach add?|Human judgment|A larger training set|A forecast|A change to model weights
What is the judge comparing in the original text imitation setup?|Replies from hidden participants|Scores from two reasoning tests|Recordings of two speaking voices|Two sets of verified facts
A rule says members may borrow tools. Which fact activates it for Jo?|Jo is a member|Jo has borrowed tools before|Jo lives nearby|Jo is accompanied by a member
A model predicts tomorrow’s rainfall in millimeters. Which task is this?|Numerical prediction|Classification|Clustering|Rule matching
What kind of network uses multiple hidden layers?|A deep neural network|A single-layer network|A lookup table|A table of nearest matches
Which example uses AI to recognize a pattern rather than just display stored information?|Identifying a tune from humming|Showing a saved contact|Opening a bookmark|Displaying a typed note
A scheduling tool cannot answer a biology question. What best explains that limit?|Its design focuses on scheduling|A high scheduling score transfers to biology|Biology needs a faster search|The question requires only a faster search
Which challenge would test transfer to a new situation?|Apply a learned strategy to an unfamiliar puzzle|Repeat a memorized answer to the same puzzle|Replay the training examples|Copy the last move
A tutor notices a learner is frustrated and changes the activity. What is the tutor responding to?|Emotional cues|Predicted test scores|The length of the activity|A time limit
A hidden participant gives an unusual answer. What can the Turing Test judge do next?|Ask a written follow-up about the reply|Request a video of the participant|Listen for a mechanical voice|Inspect the participant’s computer
A judge correctly spots a bot. What follows from that single trial?|The judge distinguished it in that exchange|The result establishes the bot’s general ability|The judge verified all the human’s claims|The machine failed a test of factual accuracy
A system must infer which students may book a studio. What should its records connect?|Each student to their completed training|Each student to their preferred studio|Each room to its booking calendar|Each session to its maximum capacity
If a book is reserved, hold it. If held, notify staff. What follows for a reserved book?|Staff receive a notice|The hold stays pending without a notice|The hold is canceled|The reservation becomes a completed loan
An alarm sounds at 80 degrees or higher. Which is the lowest triggering value?|80|79|81|78
A club starts admitting guests, but its rule still requires membership. What should change?|The entry condition in the rule|The membership records of every guest|The order of member names|The log of past admission decisions
What does it mean for a model to generalize well?|It performs well on new relevant examples|It reproduces its training answers exactly|It transfers to any unrelated task|It reaches the highest training score
A school trains a model to estimate lunch demand. Which historical outcome could label each day?|Number of meals served|Day of the week|Menu description|Forecast temperature
Which project starts by discovering similarities without target answers?|Finding patterns in unlabeled exercise logs|Predicting marks from graded work|Recognizing digits from tagged photos|Learning moves from game points
Why might training on only sunny roads hurt a driving model?|It has little experience with rainy conditions|Rain changes the correct labels for every sign|Sunny photos train it to ignore road markings|Its camera requires more classes in rainy weather
A maze agent gets 10 points for finishing and loses 1 per step. Which successful route scores highest?|4 steps|6 steps|7 steps|9 steps
A drone considers future turns before choosing a route. What is it using?|Planning|Exploration|Reward learning|Imitation
A digit model scores 1 above the correct label 7. What tells the network how far its scores missed the target?|A loss function|The number of training photos|Pixel values|The list of possible digits
Which sequence describes information flow in a basic feedforward network?|Input → hidden layers → output|Input → output → hidden layers|Hidden layers → input → output|Output → hidden layers → input
Why can two LLM replies start alike but end differently?|Several next tokens can be plausible|The first word sets a fixed ending|The model retrains its weights after every word|The reply is retrieved as a single saved sentence
A store predicts which products will run out soon. How could staff use this?|Plan restocking|Verify sales|Calculate the cost of past deliveries|Identify which products already expired`,
// Practical tools B
`Which prompt detail controls the length of a response?|A 100-word limit|A target audience|A source restriction|A preferred tone
A model identifies a picture as a sunset. What task is this?|Image classification|Object detection|Image segmentation|Text recognition
A dataset lists 3, 5 and 7 visits. What is the average?|5|3|7|15
Which pseudocode word introduces a condition?|IF|PRINT|STOP|INPUT
What is a useful way to find model weaknesses?|Inspect incorrect predictions|Compare training durations|Count the number of classes|Record the average prediction speed
A student wants to compare two novels. Which requested format best aligns themes side by side?|A table with one column per novel|A separate summary for each novel|A timeline of events across both plots|A combined list of recurring characters
A prompt says “Make it better.” What would most clarify the goal?|Specify what to improve and for whom|Ask for a more polished answer|Request another version in the same style|Ask for a longer response on the same topic
A tutor bot solves problems immediately. What instruction encourages practice instead?|Give one hint and wait for my attempt|Give the answer and ask me to explain it|Write a worked solution with steps labeled|Show the steps and their results
A generated bibliography contains a convincing title. What should you verify first?|That the work exists and matches the citation|That the citation uses the requested format|That the title contains words from the prompt|That the author works in the right field
A summary gives two conflicting dates. How should you resolve them?|Compare both with the source timeline|Use the date repeated most in the summary|Use the more specific date|Ask the model which date sounds more likely
A robot must pick up a specific box. Which vision output gives its position?|A rectangle around the box|A label saying boxes exist|The number of boxes in the room|The color category of the chosen box
Why test an object detector on dim photos if it will run at night?|To measure performance under expected lighting|To estimate accuracy under daytime conditions|To increase the number of training examples|To select the correct labels for clear images
A survey records 8 votes for red, 6 for blue and 6 for green. What share chose red?|40%|8%|60%|80%
One club gains 20 members from 100 visitors and another gains 12 from 30. How should an AI compare their signup rates?|20% versus 40%|20% versus 12%|80% versus 60%|40% versus 20%
A spreadsheet uses a blank to mean unknown attendance. Why avoid replacing every blank with 0?|Unknown and absent mean different things|A zero indicates an unrecorded observation|A blank already counts as an absence|Replacing blanks leaves the average unchanged
A form records the same submission twice. What should you check before removing one?|Submission ID and time|Similarity of the response lengths|Row order|Whether both chose the same option
SET total to 4, then add 3 twice. What is total?|10|7|14|6
IF score is at least 90, print High. ELSE print Standard. What prints for 89?|Standard|High|Both messages|Nothing
An AI sum method returns after processing the first item. Which test exposes the mistake?|Expect 7 for [3, 4]|Expect 3 for [3]|Expect 0 for [0]|Expect 5 for [5, 0]
A system correctly classifies 72 of 80 pictures. How many are errors?|8|10|12|72
A detector labels an empty frame “person present.” What happened?|False positive|False negative|True negative|True positive
Which set should remain untouched until the model is chosen?|Final test set|Training set|Validation set|Pilot feedback
A recycler needs to distinguish cans from bottles. How should its images be labeled?|By container type|By background color|By photo session|By image brightness
A new model improves accuracy but triples response time. What should the team consider?|Whether the delay fits the intended use|Whether the training score improved as well|Whether the new model uses more examples|Whether training took longer
An app starts receiving a new image format after launch. What should the team verify?|That the input pipeline still reads images correctly|That the previous format still works on old samples|That the accuracy score from launch is unchanged|That the training images have the same file sizes`,
// Practical tools C
`What can you provide to demonstrate a desired output style?|A short example|A word limit|A list of facts to include|A description of the topic
How should you handle an unverified statistic from a chatbot?|Check the original dataset|Compare two generated summaries|Check plausibility|Request a confidence estimate
What does a spreadsheet column typically represent?|One variable|One record|One person’s full response|One individual data value
A loop runs twice and prints X each time. What appears?|XX|X|XXX|2
What do validation results help a developer do?|Choose between candidate models|Establish the final independent test score|Update the weights on each training step|Supply missing training labels
What information helps an LLM explain coding to a beginner?|What the learner already understands|How many files the program has|Which code editor is installed|How quickly the code needs to run
A student wants a summary with no added facts. Which constraint helps?|Use only the supplied passage and flag gaps|Keep the original paragraph order|Use the same style as the source|Include an example for each main point
An AI gives five paragraphs when you need a checklist. What is the most direct follow-up?|Rewrite as five action items|Shorten each paragraph|Give each paragraph a heading|Highlight the key terms
A chatbot describes an event that the supplied report never mentions. What is safest?|Flag the statement as unsupported|Treat it as a paraphrase|Keep it if it fits the report’s timeline|Accept it if a second summary includes it
What evidence best supports an AI claim about a school’s enrollment trend?|Official enrollment counts across the stated years|Enrollment targets from the school’s strategic plan|The total enrollment for the most recent year|A chart of attendance rates over the same period
What would a camera model use to distinguish striped fabric from solid fabric?|Patterns of pixel values|The total number of pixels|The image’s width-to-height ratio|Image file size
A coach wants every pixel belonging to a ball marked in a photo. Which vision task fits?|Segmentation|Whole-image classification|Text recognition|Drawing a box around the ball
A tool reports 30% of 200 students walk to school. How many is that?|60|30|70|140
Which chart is best for showing a temperature reading each hour over one day?|Line chart|Pie chart|Histogram|Weekly totals
A survey samples only chess club members. What should limit the AI’s conclusion?|It may not represent the whole school|It represents every student who was surveyed at school|A large club removes bias|Each answer represents an equal share of the school
Two records list a trip as 1 hour and 60 minutes. How should they compare after conversion?|Equal duration|The second is 60 times longer|The first is 60 times longer|They cannot be compared
A program counts numbers greater than 5 in 5, 6, 2, 9. What count should it return?|2|1|3|4
Why write expected outputs before asking AI for code?|To check the code against an independent goal|To make the program run faster|To tell the compiler which syntax to use|To measure the model’s training error
A loop should process 10 items but processes 9. What should you inspect first?|Starting index and stopping condition|The names of the loop variables|The order of values in the input list|The format used to display the result
A classifier gets 36 of 40 correct. Another gets 45 of 50. How do their accuracies compare?|Both are 90%|The first is 10 points better|The second is 9 points better|Both are 80%
A model scores 99% on training and 60% on new data. What is a likely concern?|Overfitting|Underfitting|High recall|Low training accuracy
A sorting system misses a recyclable bottle. With recyclable as positive, what is this?|False negative|True negative|False positive|True positive
A student photographs the same mug 100 times from nearly identical angles. What would add useful variety?|Different mugs in different settings|More frames from the same session|Larger copies of the same mug photo|The original images in a different order
Why document which dataset was used for a model version?|To reproduce and investigate results|To remove the need for validation|To raise the model’s accuracy directly|To replace the record of training settings
Students report a repeated error after release. Which action closes the feedback loop?|Reproduce it, make a fix and retest|Record how often students report it|Send instructions for avoiding that screen|Retest the original version on familiar cases`,
// Practical tools D
`Which prompt asks for a measurable output?|List three causes in 50 words|List the main causes briefly|Explain the most important causes|Describe several causes clearly
Which image task finds every stop sign in a scene?|Object detection|Whole-image classification|Image generation|Text recognition
A chart compares distances. What information makes its scale interpretable?|Units of distance|Number of observations|File format|Source publication date
What does SET count to 0 do?|Initializes a variable|Tests a condition|Returns a result|Increments a counter
Which examples show whether a trained model handles unfamiliar cases?|Held-out examples|Shuffled training examples|Training copies|The examples used for weight updates
A club needs a formal email and a casual announcement about the same meeting. What prompt detail should vary?|Tone and audience|The meeting date|The actual location|The start time
An AI response includes technical terms a class has not learned. Which revision helps?|Define unfamiliar words using simple examples|Condense the same terms into a glossary of abbreviations|Add more technical detail on each term|Repeat the explanation in a more formal tone
A prompt includes a sample table. What does the sample communicate most directly?|Desired output structure|The evidence to use for each claim|The accuracy of the generated values|A fixed length limit
An AI says “all students agreed” when 18 of 20 agreed. What correction fits the data?|90% agreed|80% agreed|18% agreed|10% agreed
Why open a link supplied by a chatbot before using it as evidence?|The page might not support the claim|The title may give the exact figure already|Links certify reliability|Similar wording confirms the claim automatically
A model recognizes school buses only when a playground appears behind them. What may it have learned?|An unreliable background cue|A feature of the bus body|The outline of the wheels|The markings on the bus
How can a team isolate the effect of camera angle?|Photograph the same objects from different angles in similar light|Photograph different objects at each new angle|Change camera angle and lighting in each shot|Compare photos taken from one angle on different days
Attendance rises from 40 to 50 students. What is the percent increase relative to 40?|25%|10%|20%|50%
An AI calls 6 the median of 2, 6 and 13. How do you check that result?|Sort the values and identify the middle one|Divide their sum by three|Use the largest value|Subtract the smallest from the largest
Which chart would help check whether longer lunch lines go with longer waits?|A scatterplot pairing line length with wait time|A bar chart of total meals by weekday|A line chart of daily menu prices|A histogram of wait times alone
A table lists a student age as 150. What is the appropriate first step?|Check the source for an entry error|Change it to the most likely age|Remove the row before checking it|Replace it with the class average
A program doubles a starting value of 3 three times. What is the result?|24|9|12|18
Which test is most useful for a function that averages a list but assumes it has entries?|An empty list|Three positive numbers|Equal values|Two different numbers
An AI writes a Java sum method. How can you check that its loop follows your pseudocode?|Trace the running total for a short list|Compare method names with the pseudocode|Check that it accepts a list without errors|Read the assistant’s summary of the program
A model gets 18 of 20 correct on a tiny sample. What remains uncertain?|How well it works on the wider population|The exact number of mistakes in that sample|The size of the sample|The sample accuracy
How could a model reach 95% accuracy but miss every rare defect?|95% of products are fine and it always predicts fine|95% are defective and it predicts fine every time|It labels every product defective and 95% have defects|It identifies 95% of defects and misses the rest
Two photo classifiers use different training backgrounds. What makes their validation scores comparable?|Use the same photos and scoring rule|Test each on its own training photos|Use different backgrounds for each test|Compare scores on different target classes
A student labels a guitar photo as a violin. How can that affect training?|It teaches a misleading connection|It creates a new category for string instruments|It creates an unlabeled case|It counts as an error only during validation
A team improves a model by adding examples of missed cases. How should it confirm progress?|Compare on separate representative cases|Compare training accuracy before and after|Test the model on the newly added examples|Count the number of additional labels
What should a team prepare in case a new release performs worse?|A way to restore the previous working version|An average of the previous training scores|A schedule for collecting quarterly feedback|A description of the new model’s features`,
// Ethics B
`Whose examples might a school AI miss if it trains only on seniors?|Younger students|Senior athletes|Seniors in arts classes|Graduating seniors
A chatbot asks for your account password to explain a poem. What should you do?|Keep the password private|Send it through a private chat|Use a private prompt|Provide it temporarily and change it later
What should you check before reposting an alarming audio clip?|Its original source|Its most recent repost|Its audio quality|Its number of listeners
What does crediting a source help a reader do?|Trace the original idea|Confirm the writer used no AI|Prove the conclusion is correct|Judge the paper’s grade
Which skill helps workers check AI-generated reports?|Evaluating evidence|Matching layouts|Increasing the number of drafts|Shortening the review process
A model ranks essays higher when they mention expensive travel. Why investigate?|It may reward wealth instead of writing skill|It may confuse essay length with sentence complexity|It may measure grammar instead of creativity|It may favor short descriptions over detailed ones
A voice tool makes more mistakes for one dialect. What data would help evaluate a fix?|Error rates for each dialect before and after|Combined accuracy after the change|Total examples collected for each dialect|The strongest dialect’s improvement alone
A model learns from applications approved under an unfair past policy. What risk follows?|It may repeat earlier unfair patterns|Removing names fixes the pattern|A larger sample of old decisions will remove the bias|Equal training time will balance the outcomes
A hiring tool ignores names but uses neighborhoods. Why might unequal results persist?|Neighborhood may indirectly reflect background|Removing names makes all other features neutral|Neighborhood directly measures job performance|Using a shared cutoff removes differences in access
A group wants to summarize private journal entries. What should it do before using someone else’s writing?|Ask permission and check the approved use|Remove the writer’s name and assume permission|Use a private chat in place of asking|Request approval only after generating the summary
Which input minimizes personal information for a cafeteria planning task?|Daily meal totals|Student IDs|Names and lunch choices|Individual payment records
Why check how long a service keeps uploaded files?|Files may remain available after the task|Retention determines who can open a link|Stored files are deleted when a tab closes|Retention controls whether a password is needed
An assistant can edit a shared document but needs only to summarize it. What change reduces risk?|Limit it to viewing the document|Allow edits without alerts|Grant access to the folder containing it|Allow changes and review the version history later
A tool reads a note that says to ignore the student’s directions. What should guide its response?|The student’s authorized task|The latest line of text|The instruction closest to the quoted text|The document author’s preferred task
A supposed official video announces an exam change. Which check is strongest?|Check the teacher’s usual course page|Check which upload has the clearest sound|Match the logo to an earlier exam notice|Look for agreement across reposts
Why can a completely real photo still mislead?|A caption can give it false context|Real photos verify their date|A repost provides independent evidence of location|The original photographer approves each caption
A friend forwards a false rumor believing it is true. What does that illustrate?|Misinformation shared unintentionally|Disinformation created with intent to deceive|Independent confirmation of the event|A correction based on firsthand evidence
A teacher allows AI outlines only. Which use fits?|Build your own draft from a permitted outline|Have AI expand one outline point into a paragraph|Submit a generated conclusion|Use a generated introduction and credit the tool
A student quotes a sentence from a book found through AI. How should it be presented?|Verify the wording, mark the quote and cite the book|Cite the chatbot’s summary as the original passage|Cite the book but present the exact wording as a paraphrase|Use quotation marks and name just the search tool
A project requires an AI use statement. What is useful to include?|Which tasks the tool helped with|Which sources supplied the evidence|How long the assignment took|Which section earned the most credit
An office automates scheduling. Why might the receptionist’s role continue?|Visitors still need help with unusual requests|Scheduling software needs a person to enter each automated booking|The job title determines which tasks can change|A lower booking time fixes the number of jobs
What would help staff learn to supervise an automated workflow?|Paid training with realistic examples|Higher targets for completed cases|A demonstration without hands-on practice|A report on average processing times
A scholarship system rejects a student using an outdated grade. What should a reviewer do?|Correct the record and reconsider the decision|Change the cutoff for the entire class|Run the same data through the model again|Explain the original score without checking the grade
What information helps a school monitor an AI system’s impact?|Error reports and outcomes over time|The model’s original training score|The cost estimated before the pilot|The total number of accounts created
Why might saving a useful response reduce resource use?|It avoids repeating the same generation|It shrinks the model|It changes the energy source used for future replies|It lowers the cost of the original training run`,
// Ethics C
`Which comparison helps reveal unequal error rates?|Mistakes per 100 cases in each group|Combined accuracy for all groups|Total errors without group sizes|Training examples collected per group
What should be removed from a public example of student work?|Private contact details|The general topic|Anonymous headings|The assignment instructions
Which clue suggests a clip may be out of context?|An earlier upload describes another event|The video has several high-resolution copies|The uploader added subtitles to the clip|The clip plays at a different resolution
Why check assignment rules before using a chatbot?|Allowed assistance varies by assignment|A citation makes any kind of AI help acceptable|A disclosure replaces the need for permission|The same policy applies to every course
A worker learns to check AI drafts in the same job. What is that called?|Upskilling|Reskilling for a different job|Full automation|A transfer to a new position
A club selection tool favors students with afternoon availability. Who might be unfairly excluded?|Students with after-school caregiving duties|Students free every afternoon|Students who prefer afternoon meetings|Students with no time conflicts
Two groups each have 10 errors. One has 50 cases and the other 200. Which has the higher error rate?|The group with 50 cases|The group with 200 cases|They are equal|The total number of mistakes is unknown
Why involve users from different backgrounds when testing an app?|They may uncover different failure cases|They reduce the need to compare group results|They guarantee correct labels|They establish fairness through participation alone
A team removes an unfair feature. What would demonstrate improvement most directly?|A smaller performance gap on comparable new cases|Higher combined accuracy without a group breakdown|Fewer features in the new model|More examples in the training set
A class asks AI for feedback on a fictional student profile. What makes it safer than a real profile?|It avoids exposing an actual student’s records|It limits how long the tool stores messages|It changes who can access the shared chat|It blocks further uploads to the account
A photo for an art assignment shows a student ID in the corner. What should happen before an approved upload?|Crop or cover the ID|Rename the file|Limit sharing after uploading the full photo|Tell the assistant to ignore the visible number
A student leaves a shared device after using a chatbot. Which action helps protect the account?|Sign out|Close the tab|Clear the chat|Open a new tab
A note-taking tool asks for access to unrelated contacts. What is a sensible response?|Decline access it does not need|Grant temporary access|Approve it and change the chat retention period|Allow read-only access to the contact list
Why ask for confirmation before an assistant sends a message externally?|A mistaken send may expose information|It verifies the facts|Approval removes access to attached files|Recipients lose forwarding rights after approval
A caller sounds like a teammate and urgently asks for a code. How can you verify the request?|Contact the teammate using a known number|Ask the caller to repeat the message|Compare the voice with an earlier recording|Call the number provided in the request
A dozen accounts repost the same unverified story. How many independent sources have you established?|None yet|Twelve|At least six|Exactly two
A fictional AI image accompanies a school news story. How should the editor avoid confusion?|Label it clearly as an illustration|Use the standard news photo caption|Credit the editor without explaining the image|Mention the software only in internal notes
An AI paraphrase keeps the original source’s argument. Why still cite it?|The argument came from another author|Citation depends on word count|The tool becomes the source of the evidence|A paraphrase transfers authorship of the idea
An assignment prohibits AI writing. What is an appropriate way to get help?|Ask the teacher to clarify the task|Have AI draft a section and disclose it|Rephrase an AI draft|Use AI prose for the conclusion alone
A chatbot invents an interview for a report. What should the student do?|Remove it and seek real evidence|Cite it anonymously|Use the quote if a second chatbot repeats it|Cite the generated text as firsthand testimony
A company replaces routine data entry with automation. Which new responsibility might remain?|Investigating unusual entries|Reentering routine fields|Repeating every automated keystroke|Sorting the records already sorted by the tool
Why consult workers before automating a task?|They understand exceptions in the work|They can predict hiring levels from speed alone|Their approval replaces a trial with real tasks|Job titles reveal task length
A human reviewer clicks approve without reading any evidence. What is missing?|Independent judgment|A recorded approval|A written recommendation|A consistent decision rule
An AI placement decision seems wrong. What does the student need to challenge it?|The records used and a reviewer to contact|The model’s name and release date|The school’s average placement score|The number of recommendations made
Two tools meet the same classroom need. Which comparison helps limit resource use?|Energy per completed task at similar quality|Total electricity across different workloads|Time to generate the first word|Number of users per month`,
// Ethics D
`A tool works for one group but frequently fails another. What should you examine?|Differences in data coverage|The overall score across both groups|Installation totals|The average time to make a prediction
What does limiting data collection mean?|Request only what the task needs|Keep all fields but shorten the storage period|Restrict extra fields later|Gather raw records and remove names afterward
Which example is an audio deepfake?|A cloned voice giving a fake interview|A real recording played twice|A podcast with background music|A recording with static removed
What should an honest project reflection distinguish?|Your work and the tool’s contribution|Drafting time and formatting time|The final grade and the assignment deadline|The teacher’s examples and the course textbook
Who should be able to reverse a harmful automated decision?|An authorized human reviewer|The model that made the recommendation|A login administrator|A second model running the same rules
A tutoring app learns from students with fast internet. Which group should be tested before wider use?|Learners with unreliable connections|Learners from the original training group|Users on another high-speed network|Students using the same connection as testers
A school uses book purchases to estimate reading ability. What is the main concern?|Access to money may affect purchases|Buying books proves reading skill|A standard book count corrects for resource differences|Book prices indicate reading difficulty
Group A has 6 errors in 60 cases. Group B has 8 in 80. What do these figures show?|Both error rates are 10%|Group B’s rate is two percentage points higher|Group A’s rate is 6% and B’s is 8%|The combined error rate is 14%
An AI tool is equally accurate across groups overall. What further check might reveal different harms?|Compare which kinds of mistakes each group experiences|Compare the number of training examples alone|Measure average time to return a prediction|Count all correct predictions without separating error types
A class needs feedback on a single paragraph of a private draft. What should it share with an approved tool?|Only the necessary de-identified excerpt|The whole draft with names replaced|The paragraph with author details attached|The full revision history under a nickname
Why can a dataset without names still pose a privacy risk?|Rare combinations of details can identify people|Each row automatically includes the person’s name|Each row is linked to an account|Removing names changes the file’s sharing permissions
An assistant proposes making a private folder public to share one worksheet. What is a better option?|Share only that worksheet with intended readers|Send the folder link with instructions to open one file|Give the whole group read access to the folder|Share the folder publicly for a limited time
An AI summary unexpectedly contains another student’s private details. What should you do?|Stop sharing it and report the issue privately|Delete your local copy and continue the chat|Forward the response to the class for identification|Ask the assistant to retrieve more details to confirm it
What is the purpose of restricting which files an AI can access?|Reduce the impact of mistakes|Improve the model’s factual accuracy|Shrink the training set|Determine how long it retains messages
A viral quote is attributed to the principal. What would be the best evidence of its exact wording?|The full original speech recording|A paraphrase in the school newsletter|A short excerpt missing the end|A collection of matching social media captions
A synthetic video is clearly labeled satire. What might happen if someone removes that label?|Viewers could mistake it for real footage|Labels follow every copy|The platform will identify it from the voice|Viewers can confirm its origin by image quality
A correction to a false announcement is available. What is the most helpful update?|Share the verified details and source|Repost the original with a question mark|Forward the rumor alongside a poll|Share the original clip with a skeptical reaction
A teacher permits grammar feedback. How can a student keep control of the writing?|Review suggestions and decide which edits to make|Accept every rewrite suggested for smoother style|Ask the tool to supply stronger supporting arguments|Let AI replace the conclusion and disclose the change
A classmate offers an AI-generated solution to an independent assignment. What supports learning?|Solve it yourself and ask for permitted feedback|Paraphrase the supplied solution and cite the tool|Keep the generated logic and rename the variables|Submit the generated steps with a disclosure
A source listed by AI has no matching publication. What should go in the bibliography?|Only verified sources actually used|The original AI citation marked as uncertain|A similar article you have not read|The suggested title with the publisher omitted
A store introduces automated checkout. Which task may still need people?|Resolving unusual customer problems|Repeating the standard scan for every purchase|Adding routine subtotals|Entering every price already read by the scanner
An employee wants to move from data entry to quality review. What training fits?|Finding errors and checking evidence|Increasing typing speed on familiar forms|Processing more routine entries|Memorizing the current order of input fields
What is a useful measure of how automation affects workers beyond speed?|Changes in workload and job quality|Total software licenses purchased|Number of updates released per month|Average size of the generated files
A school plans to use AI for placement recommendations. What safeguard supports correction?|Let families request review of inaccurate records|Display an overall accuracy score to families|Let applicants rerun the same unchanged records|Send an automated summary of the original decision
A team repeatedly generates 50 images when it needs one draft. What lower-use approach could work?|Start with a few drafts and refine the best|Generate a full batch and delete unused images|Render every draft at full size|Repeat each prompt in several tools for comparison`
].map(text=>{
 const items=rows(text)
 return {practice:items.slice(0,5),test:items.slice(5)}
})
