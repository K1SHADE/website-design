// Lesson sets B, C and D. Each row holds a prompt, its key and three alternatives.
const lessonExtras = [
  // What is AI
  [
    [
      ["A reader identifies handwritten ZIP codes but cannot perform unrelated tasks. What kind of AI is this?", "Narrow AI", "General AI", "Fixed arithmetic", "File storage"],
      ["What information does a speech recognition system use to identify what someone said?", "A recording of the spoken words", "The finished transcript it must produce", "A list of future appointments", "The number of replies it has written"],
      ["A program blocks any message containing a listed phrase. What guides it?", "A written rule", "Learning from examples", "A fixed recording", "A random choice"],
      ["An app identifies the instrument in a recording. Which task is this?", "Recognition", "Prediction", "Generation", "Storage"],
      ["What evidence would best support a claim of broad adaptability?", "Performance on new kinds of tasks", "High accuracy on one familiar task", "Processing speed", "File size"],
    ],
    [
      ["A filter improves by studying messages people mark as junk. What guides it?", "Learning from examples", "A written rule", "A fixed recording", "A random choice"],
      ["A shop estimates next Friday’s sales. Which task is this?", "Prediction", "Recognition", "Generation", "Storage"],
      ["A scanner reads nearly every handwritten address correctly. What does that tell us about its intelligence?", "It performs one narrow task well", "It can learn any office job", "It understands what each letter says", "It must follow only hand-written rules"],
      ["Which proposed AI could learn new tasks across fields as broadly as a person?", "General AI", "Narrow AI", "Fixed arithmetic", "File storage"],
      ["An AI uses past storms and current clouds to give a 30% chance of rain. What is the prediction?", "The 30% chance of rain", "The list of past storms", "The current cloud observations", "The time the forecast was requested"],
    ],
    [
      ["An AI sorts 800 photos a minute. What would you need to see before calling it general AI?", "Success at many unfamiliar tasks", "Faster sorting of the same photos", "More photo categories in the same app", "Better accuracy on the same photo set"],
      ["Which change would turn a fixed price calculator into a tool that learns from examples?", "Train it on past sales to predict demand", "Add a rule for a holiday discount", "Use a formula to add sales tax", "Display a fixed price list"],
      ["A system notices late buses often follow heavy rain. What relationship has it found?", "Learned pattern", "Input", "Output", "Power supply"],
      ["Which kiosk uses speech recognition to make a decision?", "One that hears a request and picks the right menu", "One that repeats a recorded greeting", "One that displays prices in large type", "One that plays a welcome video on a timer"],
      ["Which example shows an AI using information to suggest what to do?", "A route planner recommends a detour based on traffic", "A clock shows the current time", "A folder stores a street map", "A screen repeats a recorded announcement"],
    ],
  ],
  // Human vs AI
  [
    [
      ["A friend understands a sarcastic message that a chatbot reads literally. What might the friend know?", "The shared story behind the joke", "The number of letters in the text", "The order of the words", "The punctuation in the message"],
      ["A child learns what cold feels like by holding ice. How might a language model learn about “cold”?", "Find patterns in how writers use the word", "Feel ice melt in its hand", "Recall its first winter outdoors", "Measure its own reaction to ice"],
      ["Which ability helps a resident recognize that a mapped shortcut is under construction?", "Local knowledge", "Numerical comparison", "Ethical judgment", "Typing speed"],
      ["A model learned to sort recycling indoors. Why test it in bright sunlight before moving it outdoors?", "It may struggle in unfamiliar lighting", "It can apply every skill in any setting", "Sunlight gives it new training labels", "It learns the new setting before seeing it"],
      ["What can rapidly suggest relevant passages from thousands of pages?", "AI-assisted search", "Human review", "Human responsibility", "Automatic copying"],
    ],
    [
      ["An AI sorts race photos by who appears in front. A coach knows it was a practice lap. What does the coach add?", "Context outside the images", "A faster way to sort photos", "More pixels in each photo", "Another copy of the same prediction"],
      ["A bot interprets an inside joke literally because it never heard the story. What is missing?", "Missing context", "A change in conditions", "An unclear goal", "A larger sample"],
      ["What step lets a student catch a misleading AI summary before turning it in?", "Human review", "AI-assisted search", "Human responsibility", "Automatic copying"],
      ["An AI searches a million rows for unusual purchases. What is its strength here?", "Pattern detection at scale", "Human empathy", "Shared decision-making", "Random selection"],
      ["A student learns to spot a bird by watching a parent. How might a photo model learn the same skill?", "Find shared features in labeled bird photos", "Recall a family walk in the woods", "Remember hearing its first bird call", "Ask how it felt to see the bird"],
    ],
    [
      ["An AI suggests captions for the school paper. Which task should the editor do before publication?", "Check each caption against what happened", "Accept every caption with fluent wording", "Rank captions only by generation speed", "Treat the longest caption as the most accurate"],
      ["Software suggests study topics and a teacher adjusts them to class needs. What approach is this?", "Shared decision-making", "Human empathy", "Pattern detection at scale", "Random selection"],
      ["A snow alert uses a fixed cutoff. A driver knows the bridge has already iced over. What can the driver add?", "A local observation missing from the rule", "A new reading of the same cutoff", "A faster calculation of snowfall", "A copy of the original alert"],
      ["An AI answers legal questions well. How should a team assess its ability to handle customer complaints?", "Test it on real types of customer questions", "Rely on its legal question score", "Count how many laws it can name", "Check its speed on the old task"],
      ["An AI ranks clubs by popularity. Why might a student choose a lower-ranked one?", "The student knows their interests and schedule", "The most popular club always fits best", "The ranking includes every personal preference", "The student can count votes faster"],
    ],
  ],
  // Turing
  [
    [
      ["What question did Alan Turing’s imitation game make possible to test?", "Can a judge distinguish a machine by its replies?", "Can a computer feel embarrassment?", "Can a machine master every human skill?", "Does a machine believe each story it tells?"],
      ["What does a judge read in a text-based Turing Test?", "Typed replies", "Hidden identities", "A human comparison partner", "A physical obstacle course"],
      ["Why would a video feed change the text-based imitation game?", "Appearance could reveal who is human", "The judge could no longer ask follow-ups", "The game would measure only factual accuracy", "Both participants would have to be machines"],
      ["What does the imitation game directly examine?", "Human-like dialogue", "Factual accuracy", "Speed", "Physical coordination"],
      ["The judge mistakes software for the human. What does this provide in that round?", "Evidence of successful imitation", "Successful identification by the judge", "An inconclusive trial", "Proof of consciousness"],
    ],
    [
      ["An odd reply to a follow-up question offers what kind of evidence about the speaker?", "A conversational clue", "A visual clue", "An unfair advance clue", "An accuracy score"],
      ["A bot tells a convincing story during the test. What would checking a newspaper archive help establish?", "Whether the story actually happened", "Whether the judge saw the speaker", "Whether the machine has feelings", "Whether the bot can do every other task"],
      ["The judge correctly names the computer after five exchanges. What happened?", "Successful identification by the judge", "Evidence of successful imitation", "An inconclusive trial", "Proof of consciousness"],
      ["Who makes the final identification in a Turing Test?", "The judge", "Alan Turing", "The machine participant", "The audience"],
      ["Which setup lets a judge focus only on written conversation?", "Two anonymous text chats", "Two labeled chats showing who is human", "Two live video calls", "One audio call and one written reply"],
    ],
    [
      ["A judge gets vague replies from both hidden participants. What can the judge do within the test?", "Ask each a follow-up in writing", "Ask to hear their voices", "Inspect their faces on video", "Check the names on their devices"],
      ["Which participant tries to pass as a person in the standard AI version?", "The machine participant", "The human who judges the chat", "The judge", "The audience"],
      ["Who provides a real conversation for comparison with the bot?", "A human comparison partner", "Typed replies", "Hidden identities", "A physical obstacle course"],
      ["A label reveals which chat is automated before the test starts. What has the judge received?", "An unfair advance clue", "A visual clue", "A conversational clue", "An accuracy score"],
      ["A bot replies faster than the human. What still matters for the judge’s decision?", "Which written replies seem human", "Which keyboard costs more", "Which participant uses less power", "Which device can store more messages"],
    ],
  ],
  // Rules
  [
    [
      ["How would you classify the statement “Lena has a pass”?", "A fact", "A rule", "An inference", "A missing value"],
      ["In “If the tank is empty, refill it,” what is “the tank is empty”?", "The condition", "The action", "An input value", "A second rule"],
      ["What does AND require of two conditions?", "Both inputs must be true", "At least one input must be true", "The condition must be false", "Exactly one input must be true"],
      ["The district changes the bus cutoff from 7 to 8 but the system still uses 7. What needs fixing?", "A rule needs updating", "A stored fact needs correcting", "A rule is missing", "No change is needed"],
      ["Smoke triggers an alert. Calls require a separate heat signal. Only smoke is present. What happens?", "An alert only", "An alert and a call", "Neither action", "A call only"],
    ],
    [
      ["A club requires membership AND training. Sam has training. What other fact does the rule need?", "Sam is a member", "The booth is popular", "Sam prefers mornings", "Training finished early"],
      ["The cutoff is correct, but Eli’s age was entered as 6 instead of 9. What needs fixing?", "A stored fact needs correcting", "A rule needs updating", "A rule is missing", "No change is needed"],
      ["Smoke triggers an alert and every alert triggers a call. Smoke is detected. What follows?", "An alert and a call", "An alert only", "Neither action", "A call only"],
      ["How would you classify “If someone has a pass, admit them”?", "A rule", "A fact", "An inference", "A missing value"],
      ["In “If a ticket expires, send a reminder,” what is “send a reminder”?", "The action", "The condition", "An input value", "A second rule"],
    ],
    [
      ["An alert requires smoke and a call requires an alert. No smoke or earlier alert exists. What follows?", "Neither action", "An alert only", "An alert and a call", "A call only"],
      ["Lena has a pass and pass holders may enter. What is the conclusion that Lena may enter called?", "An inference", "A fact", "A rule", "A missing value"],
      ["A rule checks whether speed exceeds 40. What role does the measured speed of 43 play?", "An input value", "The condition", "The action", "A second rule"],
      ["A list names Algebra and Geometry. What extra fact lets a system check the prerequisite for Geometry?", "Algebra must be passed first", "The courses have different names", "Both courses teach math", "Both courses meet on weekdays"],
      ["A new scholarship category has no instructions in the system. What is the gap?", "A rule is missing", "A rule needs updating", "A stored fact needs correcting", "No change is needed"],
    ],
  ],
  // ML
  [
    [
      ["A model studies labeled examples of healthy and damaged plants. What method is used?", "Supervised learning", "Unsupervised learning", "A manually written rule", "Random assignment"],
      ["A device predicts whether a door is open or closed from labeled images. What task is this?", "Classification", "Numerical prediction", "Clustering", "Translation"],
      ["When estimating fares from trip length, what is trip length?", "An input feature", "The target label", "A training example", "A test score"],
      ["A model labels every training photo correctly but misses most new ones. What should you question?", "Whether its patterns work on new photos", "Whether the training score is high", "Whether the labels have names", "Whether any training photos exist"],
      ["How can you check whether a model learned beyond its practice cases?", "Hold out new examples", "Correct the labels", "Collect relevant examples", "Repeat the same row"],
    ],
    [
      ["When learning to predict a package’s destination from its address, what is the correct destination?", "The target label", "An input feature", "A training example", "A test score"],
      ["A model labels fresh photos accurately after training. What does this suggest?", "Its patterns work on unseen examples", "It can only repeat its training labels", "It learned without any examples", "It will never make a mistake"],
      ["Cat photos are marked as dogs. What should you do before training again?", "Correct the labels", "Hold out new examples", "Collect relevant examples", "Repeat the same row"],
      ["An app finds groups of similar customers without category names. Which learning method fits?", "Unsupervised learning", "Supervised learning", "A manually written rule", "Random assignment"],
      ["Which learning task predicts how many minutes a run will take?", "Regression", "Classification", "Clustering", "Grouping without labels"],
    ],
    [
      ["A model will handle snowy days but its training records cover only summer. What should you add?", "Collect relevant examples", "Hold out new examples", "Correct the labels", "Repeat the same row"],
      ["Which change makes a delivery estimate an example of supervised learning?", "Train on orders paired with actual delivery times", "Always promise delivery in three days", "Group customers without delivery times", "Set a fixed shipping fee per order"],
      ["A system finds groups of similar runs without predefined classes. What task is this?", "Clustering", "Classification", "Numerical prediction", "Translation"],
      ["A training row contains a trip’s distance and its known fare. What is the whole row?", "A training example", "An input feature", "The target label", "A test score"],
      ["Every example shows one breed of dog from one angle. What limits the dataset?", "Insufficient variety", "Memorization", "Generalization", "A fixed threshold"],
    ],
  ],
  // Agents
  [
    [
      ["In a game, what is the program choosing moves called?", "Agent", "Environment", "Action", "Reward"],
      ["A robot gains 5 points for reaching a charger. What is that signal?", "Positive reward", "Penalty", "Observation", "Training label"],
      ["A player tests an untried move to learn its value. What is this?", "Exploration", "Using a known strategy", "Planning", "Image labeling"],
      ["A maze bot wanders forever because it earns points only for walking. What incentive targets finishing?", "Reward reaching the goal", "Penalize crashes", "Reward full coverage", "Reward extra turns"],
      ["An agent gains 8 points and loses 2. What is its net reward?", "6 points", "4 points", "2 points", "0 points"],
    ],
    [
      ["A robot takes its most rewarding familiar route instead of trying a new turn. What is this called?", "Exploitation", "Exploration", "A penalty", "A new observation"],
      ["A racing bot finishes fast but hits barriers. What change targets safer driving?", "Penalize crashes", "Reward reaching the goal", "Reward full coverage", "Reward extra turns"],
      ["A maze gives 10 points for finishing and takes 1 per move. Why prefer a six-move finish over an eight-move finish?", "It earns two more points", "It earns two fewer points", "Both finishes earn the same total", "Exploring always earns a bonus"],
      ["A maze robot spots a new wall after turning. What should it do next as an agent?", "Use the new observation to choose a move", "Treat the wall as a reward", "Repeat the turn regardless of the wall", "Assume the maze is solved"],
      ["A game subtracts 2 points for hitting a wall. What is that signal?", "Penalty", "Positive reward", "Observation", "Training label"],
    ],
    [
      ["A robot gets 5 points for finishing and loses 1 on each of three moves. What is its score?", "2 points", "6 points", "4 points", "0 points"],
      ["In a driving simulation, what is applying the brakes?", "Action", "Agent", "Environment", "Reward"],
      ["A sensor reports an open doorway to the robot. What is that information?", "Observation", "Positive reward", "Penalty", "Training label"],
      ["A robot changes tomorrow’s route after repeated delays today. What shows learning in this example?", "Past trips influence its next decision", "It checks a map before its first trip", "It follows a fixed route every day", "It lists possible turns without using experience"],
      ["A cleaner visits the same tile repeatedly. Which reward encourages it to clean the whole floor?", "Reward full coverage", "Reward reaching the goal", "Penalize crashes", "Reward extra turns"],
    ],
  ],
  // Networks
  [
    [
      ["Where do the brightness values of a new photo enter a network?", "Input layer", "Hidden layers", "Output layer", "Training label"],
      ["What number controls how strongly one connection passes information?", "Weight", "Prediction error", "Training example", "Image resolution"],
      ["What might an early image layer detect where light meets dark?", "Simple edges", "Combinations of shapes", "A final category score", "A folder name"],
      ["A model splits a long word into smaller text units. What is each unit called?", "Token", "Context", "Next-token prediction", "A source citation"],
      ["How can training respond to an incorrect neural network prediction?", "Adjust connection weights", "Check an independent source", "Test on unfamiliar inputs", "Trust fluent wording"],
    ],
    [
      ["What might later layers build from several lines and curves?", "Combinations of shapes", "Simple edges", "A final category score", "A folder name"],
      ["What do earlier words provide when the model processes an ambiguous phrase?", "Context", "Token", "Next-token prediction", "A source citation"],
      ["How should a reader check an exact date produced by an LLM?", "Check an independent source", "Adjust connection weights", "Test on unfamiliar inputs", "Trust fluent wording"],
      ["Which layers combine simpler image features between the first and final layers?", "Hidden layers", "Input layer", "Output layer", "Training label"],
      ["What does comparing a network’s prediction with the known answer reveal?", "Prediction error", "Weight", "Training example", "Image resolution"],
    ],
    [
      ["A network ranks 1 above 7 for a picture labeled 7. What measures how far its scores missed the target?", "The loss function", "The input pixels", "The number of tokens", "The layer count"],
      ["Which layer gives the final scores for cat and dog?", "Output layer", "Input layer", "Hidden layers", "Training label"],
      ["What connects a large language model to deep learning?", "Many neural layers process patterns in text", "A single fixed rule selects every reply", "A dictionary stores a full reply for each prompt", "A list of facts replaces learned weights"],
      ["Which result could tell a user how strongly the model favors “car”?", "A final category score", "Simple edges", "Combinations of shapes", "A folder name"],
      ["What operation does an LLM repeat to extend a sentence?", "Next-token prediction", "Token", "Context", "A source citation"],
    ],
  ],
  // Everyday
  [
    [
      ["Which technology turns an interview into written captions?", "Speech recognition", "Computer vision", "Recommendation", "Route planning"],
      ["Which input tells an arrival model how far along the route a bus is?", "Current bus location", "Recent traffic speeds", "Predicted arrival time", "Bus paint color"],
      ["A fan masks part of a lecture recording. What may confuse the caption tool?", "Background noise", "Overlapping voices", "Unfamiliar vocabulary", "Screen brightness"],
      ["A bird image is blurred by movement. What can the photographer improve first?", "Get a sharper photo", "Compare with a field guide", "Include varied examples in training", "Accept the first suggestion"],
      ["What input tells a streaming service which shows you finished?", "Past viewing behavior", "A recommendation list", "User feedback", "GPS directions"],
    ],
    [
      ["Two people speak at once during a debate. What makes transcription difficult?", "Overlapping voices", "Background noise", "Unfamiliar vocabulary", "Screen brightness"],
      ["An app confuses two birds with similar beaks. What new information could help it choose?", "A clear view of their different wing markings", "A second copy of the same blurry photo", "A crop hiding both wings", "A list of the photographer’s favorite birds"],
      ["What output might display five movies selected for you?", "A recommendation list", "Past viewing behavior", "User feedback", "GPS directions"],
      ["What is the main task when an app names a bird from its photo?", "Recognizing what the photo shows", "Predicting when a bus arrives", "Ranking a list of songs", "Turning speech into captions"],
      ["Which input tells a transit model how quickly roads are moving right now?", "Recent traffic speeds", "Current bus location", "Predicted arrival time", "Bus paint color"],
    ],
    [
      ["A study app ranks fraction questions first. Which information could explain that recommendation?", "The learner often missed fraction problems", "The bus arrived five minutes late", "The microphone picked up a second voice", "The camera detected a striped wing"],
      ["Which task ranks books based on reading history?", "Recommendation", "Speech recognition", "Computer vision", "Route planning"],
      ["Which output would a rider check to decide when to leave home?", "Predicted arrival time", "Current bus location", "Recent traffic speeds", "Bus paint color"],
      ["Why might a caption tool use “genes” in biology class and “jeans” in a clothing ad?", "Nearby words help it interpret similar sounds", "The speaker must spell every word aloud", "Both words always have the same meaning", "The app uses only the volume of the voice"],
      ["How would you check whether an AI bus app makes useful predictions?", "Compare its estimates with actual arrivals", "Count how many routes it lists", "Measure how often the display refreshes", "Check how many riders use the app"],
    ],
  ],
  // LLM
  [
    [
      ["In “Compare these two poems for ninth graders,” what does “compare” specify?", "Task", "Audience", "Output format", "Background source"],
      ["Which instruction restricts what material the model may use?", "Use only my notes", "Define technical terms", "Limit the reply to 60 words", "Add unrelated examples"],
      ["A club announcement sounds too formal. Which follow-up gives specific guidance?", "Use a friendly tone for new members and keep the dates", "Write the same announcement again", "Add three more dates and locations", "Make every sentence longer"],
      ["What is a chunk of text processed as a unit by an LLM?", "A token", "The prompt", "The response", "The training set"],
      ["A prompt says “Explain plants.” Which revision gives the model a clearer goal?", "Explain how leaves use sunlight in three sentences for grade 6", "Tell me something good about plants", "Write the best possible plant answer", "Explain plants again in a different way"],
    ],
    [
      ["You need to trace a summary back to a reading. What should you request?", "Ask for supporting lines", "Add an example of the desired style", "Specify what to do if evidence is missing", "Remove the source"],
      ["What do we call the request a user sends a language model?", "The prompt", "A token", "The response", "The training set"],
      ["Two science terms are easy to confuse. What format best highlights their differences?", "Ask for a side-by-side comparison", "Ask for one hint at a time", "Request a step-by-step explanation", "Ask for the final answer alone"],
      ["In “Explain gravity to a third grader,” what does “a third grader” specify?", "Audience", "Task", "Output format", "Background source"],
      ["Which instruction helps a beginner understand unfamiliar vocabulary?", "Define technical terms", "Use only my notes", "Limit the reply to 60 words", "Add unrelated examples"],
    ],
    [
      ["An AI summary jumps between years. Which follow-up fixes the order while preserving the source?", "Sort events by year and keep the dates in my notes", "Give every event a new date", "Add background from other periods", "Group events by the length of their names"],
      ["In “List your findings in a table,” what does “in a table” specify?", "Output format", "Task", "Audience", "Background source"],
      ["Which instruction directly limits the size of a summary?", "Limit the reply to 60 words", "Use only my notes", "Define technical terms", "Add unrelated examples"],
      ["A chatbot fills gaps in a report with guesses. Which instruction addresses that behavior?", "Specify what to do if evidence is missing", "Add an example of the desired style", "Ask for supporting lines", "Remove the source"],
      ["A prompt mentions “pitch” and “choir practice.” Why is the model likely to write about music?", "The surrounding words shape likely next tokens", "The word pitch has only one meaning", "The model always uses the first dictionary entry", "The reply length decides the meaning"],
    ],
  ],
  // Verification
  [
    [
      ["A bot supplies a nonexistent journal article. What is the error?", "An invented citation", "A calculation error", "An unsupported generalization", "A formatting preference"],
      ["Where should you verify the exact words spoken at a meeting?", "An original transcript", "Published data tables", "The current official schedule", "A repost without a source"],
      ["Two sources give different current enrollment counts. What helps identify an outdated one?", "Check the publication date", "Read the surrounding passage", "Recalculate the result", "Ask for a more confident tone"],
      ["An AI gives a polished answer about a policy changed yesterday. Why check the current policy?", "The model may lack the latest update", "Fluent wording guarantees recent data", "The old policy must still apply", "A longer reply would prove the date"],
      ["You cannot yet confirm a claim in your research notes. How should you label it?", "Mark it as unverified", "Correct it using the source", "Remove the fabricated reference", "Keep it because it sounds plausible"],
    ],
    [
      ["A chatbot quotes one line that seems to reverse an author’s view. What should you examine?", "Read the surrounding passage", "Check the publication date", "Recalculate the result", "Ask for a more confident tone"],
      ["What does a separate reliable study confirming the same finding provide?", "Independent support", "Language fluency", "Traceability", "Proof of expertise"],
      ["An original record proves a date in your draft is wrong. What should you do?", "Correct it using the source", "Mark it as unverified", "Remove the fabricated reference", "Keep it because it sounds plausible"],
      ["An AI says attendance doubled. The linked report tracks ticket sales. What is wrong with the citation?", "It measures a different quantity", "It confirms the attendance claim", "It proves the AI used current figures", "It shows the event was canceled"],
      ["Where should you check a claim about the reported number of visitors in a study?", "Published data tables", "An original transcript", "The current official schedule", "A repost without a source"],
    ],
    [
      ["An invented book appears in your bibliography. What should you do with that entry?", "Remove the fabricated reference", "Mark it as unverified", "Correct it using the source", "Keep it because it sounds plausible"],
      ["An AI cites a class poll to say every student in school agrees. What should you check in the original poll?", "Who was actually surveyed", "How many words the summary uses", "How quickly the AI responded", "Whether the chart has a title"],
      ["Where should you check a bot’s claim about the start of tomorrow’s assembly?", "The current official schedule", "An original transcript", "Published data tables", "A repost without a source"],
      ["An AI reports a 25% increase in visits from 60 to 75. How can you verify that claim?", "Divide the increase of 15 by the original 60", "Divide 15 by the final 75", "Treat 15 extra visits as a 15% increase", "Count the digits in the report"],
      ["A chatbot supplies a quotation with a precise page number. What makes the citation useful evidence?", "Finding the quoted words in that edition", "Seeing a page number with three digits", "Receiving the same answer twice", "Recognizing the author’s name"],
    ],
  ],
  // Vision
  [
    [
      ["What information do the numbers in a digital image describe?", "Pixel color or brightness", "The name of the photographer", "The reason the photo was taken", "The correct label for every object"],
      ["A tool assigns one scene label to a landscape photo. Which task is this?", "Image classification", "Object detection", "Object counting", "Speech recognition"],
      ["Why might a wing stripe vanish when a bird photo is reduced to a tiny image?", "Fewer pixels represent the stripe", "The bird changes species", "The model gains more visual detail", "The label replaces the pixels"],
      ["A sign reader fails with different sign designs. How can its training coverage improve?", "Train on diverse examples", "Check the category labels", "Use separate test photos", "Copy every training photo"],
      ["A traffic tool must show where each car is in a picture. Which output fits?", "A separate box around each car", "A single label for the whole road", "A list of street names", "A transcript of traffic noise"],
    ],
    [
      ["A model sees every oak leaf on white paper during training. Which test checks whether it relies on the paper?", "Show oak leaves on grass", "Show the same photos again", "Collect more white paper photos only", "Sort the files by date"],
      ["A model draws the exact outline of a pear rather than a rectangular box. What task is it doing?", "Segmentation", "Image classification", "Text recognition", "Speech recognition"],
      ["What would let a student search for names in scanned yearbook pages?", "Optical character recognition", "A label for the whole page", "A count of the photographs", "A box around each face"],
      ["Which visual clues could a vision model learn to associate with a zebra?", "Stripe shapes and coat texture", "The file’s download time", "The order of photos in a folder", "The photographer’s name"],
      ["A tool marks the location of each helmet with a box. Which task produces those boxes?", "Object detection", "Image classification", "Object counting", "Speech recognition"],
    ],
    [
      ["OCR reads “Hall” as “Hail” in a faded yearbook. How can a reader check the name?", "Compare the letters with the printed page", "Count the portraits on the page", "Ask for larger boxes around faces", "Change the file name"],
      ["The model outputs “school bus” as its category. What is that text?", "Class label", "Pixel", "Pattern", "Frame rate"],
      ["A bike app must mark every pixel belonging to a bicycle. What should it use?", "Segmentation", "A single photo label", "A count of bicycles", "A rectangle around each bicycle"],
      ["A shoe model calls every photo on carpet a sneaker. What clue might it have learned by mistake?", "The surface behind the shoe", "The shape of the shoe’s sole", "The stitching on each sneaker", "The position of the laces"],
      ["A vision system labels a page “receipt.” What extra task would let you search its printed words?", "Optical character recognition", "Classifying the page again", "Counting the paper’s corners", "Marking the paper’s outline"],
    ],
  ],
  // Data
  [
    [
      ["An AI reports the middle wait after sorting all wait times. Which measure did it calculate?", "Median", "Mean", "Total", "Count"],
      ["Which chart would best emphasize how rainfall changes month by month?", "Line chart", "Bar chart", "Pie chart", "Word cloud"],
      ["An AI says the mean of 2, 4 and 9 minutes is 4. What did it calculate instead?", "The median", "The total", "The count", "The longest wait"],
      ["One club signs up 9 of 36 visitors. Another signs up 8 of 16. Which comparison is correct?", "The second has a higher signup rate", "The first has a higher signup rate", "The rates are equal", "Both signed up half their visitors"],
      ["A table lists weights without saying pounds or kilograms. What should you clarify?", "Clarify the units", "Check the sample size", "Check the time period", "Change the chart colors"],
    ],
    [
      ["An AI reports a mean wait of 6 minutes for waits of 4, 5 and 6. What should your check show?", "The mean is 5 minutes", "The mean is 4 minutes", "The mean is 6 minutes", "The mean is 15 minutes"],
      ["You want to see how line length relates to wait time. Which chart should you request?", "Scatterplot", "Bar chart of weekday totals", "Line chart of weekly attendance", "Table of student names"],
      ["A survey reports 100% agreement. What tells you how many people that represents?", "Check the sample size", "Clarify the units", "Check the time period", "Change the chart colors"],
      ["When comparing clubs with different numbers of visitors, what tells you the share who joined?", "Signups divided by visitors", "Total signups alone", "Visitors minus signups", "The largest crowd"],
      ["What should each dot show in a scatterplot of lunch line length and wait time?", "One student’s line length and wait", "One weekday’s name", "The average of all waits alone", "The total number of blank rows"],
    ],
    [
      ["Two sales reports disagree because one covers a week and one a month. What should you align?", "Check the time period", "Clarify the units", "Check the sample size", "Change the chart colors"],
      ["A table has blank wait times. What should you ask the AI to report alongside the median?", "How many waits were recorded and missing", "The alphabetical order of student names", "The number of words in the prompt", "The sum of weekday numbers"],
      ["Which request would compare typical wait times across weekdays?", "Make a bar chart of median wait by weekday", "Show a single total for the entire week", "List all students by name", "Plot only the longest wait of the week"],
      ["Which question gives an AI enough detail to analyze lunch waits?", "Each row is a visit. Find mean wait in minutes by day.", "Look at these numbers and tell me something.", "Find the most interesting column.", "Make the biggest number stand out."],
      ["An AI reports 30 of 40 visitors joined a club. Which result verifies its signup rate?", "75% because 30 divided by 40 is 0.75", "30% because 30 people joined", "40% because there were 40 visitors", "10% because 10 did not join"],
    ],
  ],
  // Data prep
  [
    [
      ["A survey table has one record per person. What contains all answers from one person?", "A row", "A column", "A column heading", "A chart title"],
      ["One submission appears twice with the same ID. What issue is this?", "Duplicate record", "Missing value", "Inconsistent units", "Incorrect category"],
      ["A recorded age seems impossible. What should you do before editing it?", "Check the original record", "Standardize the category names", "Collect more representative samples", "Replace every answer with zero"],
      ["What document helps everyone use the same meaning for “damaged”?", "A clear labeling guide", "A second reviewer", "A corrected label", "A new file format"],
      ["A lunch wait dataset covers only quiet mornings. What should you add before predicting noon waits?", "Records from busy lunch periods", "Copies of the morning rows", "A new name for the time column", "A fixed zero for every noon wait"],
    ],
    [
      ["A form uses “USA” and “United States” for the same country. What should you do?", "Standardize the category names", "Check the original record", "Collect more representative samples", "Replace every answer with zero"],
      ["Two reviewers give the same greasy box different labels. What should settle the disagreement?", "Apply the same recycling guide to both", "Keep whichever label comes first", "Use a different rule for each reviewer", "Delete all examples of pizza boxes"],
      ["Which dataset is most useful for predicting lunch waits across a week?", "Permitted records from varied days and periods", "One quiet five-minute interval", "Repeated copies of Monday’s first wait", "A list of favorite meals without waits"],
      ["Which part of the table holds the ages of all respondents together?", "A column", "A row", "A column heading", "A chart title"],
      ["A temperature reading was never entered. What issue is this?", "Missing value", "Duplicate record", "Inconsistent units", "Incorrect category"],
    ],
    [
      ["A bus detector trains on thousands of daytime photos. What check reveals a gap in its data?", "Test it on nighttime photos", "Count daytime photos again", "Repeat tests on the same sunny street", "Rename each image by bus number"],
      ["A column is labeled “Travel time in minutes.” What should happen to a value recorded as 120 seconds?", "Convert it to 2 minutes", "Record it as 120 minutes", "Replace it with zero", "Count it as two separate trips"],
      ["Some heights are in feet and others in meters. What issue is this?", "Inconsistent units", "Duplicate record", "Missing value", "Incorrect category"],
      ["A schoolwide survey includes only one classroom. How should you improve its coverage?", "Collect more representative samples", "Check the original record", "Standardize the category names", "Replace every answer with zero"],
      ["A verified photo of a pear was tagged peach. What specific change does it need?", "A corrected label", "A clear labeling guide", "A second reviewer", "A new file format"],
    ],
  ],
  // Coding
  [
    [
      ["Which pseudocode step collects a value from a user?", "INPUT", "OUTPUT", "IF", "REPEAT"],
      ["A loop adds each score in [4, 6, 8]. Where should it return the total?", "After processing the whole list", "Before the loop starts", "After the first addition", "Before adding the last score"],
      ["Scores of 90 or higher are approved, 70–89 waitlisted, and lower scores rejected. What happens at 90?", "Approved", "Waitlisted", "Rejected", "No result"],
      ["AI code returns 4 instead of 18 for [4, 6, 8]. Which mistake explains that result?", "It returns inside the loop after adding 4", "It returns after adding every score", "It starts at zero and adds all three scores", "It processes all three scores in reverse"],
      ["Before running code, what do you call the answer you calculate by hand?", "Expected output", "Actual output", "Boundary test", "Programming language"],
    ],
    [
      ["An AI writes IF score > 70 for a rule that accepts 70 and above. Which change fixes it?", "Use score >= 70", "Use score < 70", "Use score > 71", "Use score == 70"],
      ["A loop starts count at zero and adds 1 only when a value exceeds 4. What does it return for [2, 4, 6]?", "1", "2", "3", "0"],
      ["Which request gives a coding assistant a clear language, input and output?", "Write a Java method returning the sum of an integer array", "Write some code that handles scores", "Make my program work better", "Read these numbers in any language"],
      ["Which step displays the final result?", "OUTPUT", "INPUT", "IF", "REPEAT"],
      ["An AI sum method starts at zero and adds each list item. What should it return for an empty list?", "0", "1", "The previous list’s total", "The first item of the previous list"],
    ],
    [
      ["A program should admit visitors aged 18 or older. Which test separates “age > 18” from “age >= 18”?", "An 18-year-old should enter", "A 17-year-old should be denied", "A 19-year-old should enter", "A 20-year-old should enter"],
      ["Which keyword starts a conditional choice?", "IF", "INPUT", "OUTPUT", "REPEAT"],
      ["A sum loop sets total to zero at the start of every iteration. What will it return for [3, 5, 9]?", "9", "17", "3", "0"],
      ["A rule approves 90 and above, waitlists 70–89, and rejects lower scores. What happens at 69?", "Rejected", "Approved", "Waitlisted", "No result"],
      ["Which test checks whether a sum method handles a single score without adding it twice?", "Input [4] should return 4", "Input [4] should return 8", "Input [] should return 0", "Input [4, 4] should return 8"],
    ],
  ],
  // Evaluation
  [
    [
      ["Which examples directly guide a model’s weight updates?", "Training set", "Validation set", "Final test set", "Production logs"],
      ["A filter flags 20 messages and 16 are spam. What is its precision?", "80%", "20%", "16%", "125%"],
      ["A smoke detector sounds when there is no smoke. Which result is this?", "False positive", "False negative", "True positive", "True negative"],
      ["Training accuracy is 98% but new-case accuracy is 52%. What problem is likely?", "Overfitting", "Underfitting", "Good generalization", "A perfect training score"],
      ["Two teams used different test files. How can they make a fair head-to-head comparison?", "Compare on identical cases", "Examine each kind of error", "Test in realistic conditions", "Report only the best example"],
    ],
    [
      ["A detector stays silent despite smoke. Which result is this?", "False negative", "False positive", "True positive", "True negative"],
      ["A model misses a basic pattern on both familiar and unfamiliar examples. What problem is likely?", "Underfitting", "Overfitting", "Good generalization", "A perfect training score"],
      ["Two classifiers have equal accuracy but different consequences for misses. What should you inspect?", "Examine each kind of error", "Compare on identical cases", "Test in realistic conditions", "Report only the best example"],
      ["Which examples help compare settings during development?", "Validation set", "Training set", "Final test set", "Production logs"],
      ["A tool makes 3 mistakes in 20 cases. What is its accuracy?", "85%", "80%", "95%", "100%"],
    ],
    [
      ["A tool will run in noisy classrooms. What should a reliability check include?", "Test in realistic conditions", "Compare on identical cases", "Examine each kind of error", "Report only the best example"],
      ["Which reserved examples provide a final independent performance estimate?", "Final test set", "Training set", "Validation set", "Production logs"],
      ["A filter catches 15 of the 20 spam messages in a mailbox. What is its recall?", "75%", "25%", "15%", "80%"],
      ["A model’s wait estimates miss by 1, 3 and 5 minutes. What is the mean absolute error?", "3 minutes", "9 minutes", "5 minutes", "1 minute"],
      ["A model’s average error is 4 minutes. Always guessing the average wait misses by 3 minutes. Which did better?", "The simple baseline", "The trained model", "Both performed equally", "Neither made an error"],
    ],
  ],
  // Training
  [
    [
      ["Before gathering images for a hand-sign classifier, which decision defines its task?", "Which signs it must distinguish", "Which test photo to reuse for training", "How to display a perfect result", "How many training runs to publish"],
      ["A shoe classifier fails when shoes face left or right. What would help?", "Add side views", "Add low-light images", "Add different backgrounds", "Duplicate one front view"],
      ["A hand-sign model starts with image patterns learned by an earlier model. What is this called?", "Transfer learning", "Manual rule writing", "Clustering without labels", "Testing on training photos"],
      ["Two crops come from the same hand photo. How should you split them for a fair test?", "Keep both in the same data split", "Train on one and test on the other", "Use both in every split", "Give each crop a different label"],
      ["Which comparison isolates the effect of adding side views to training?", "Test both versions on identical validation photos", "Give the new version easier photos", "Change labels and camera angle together", "Compare scores from different tasks"],
    ],
    [
      ["You have three hand-sign categories. How should you organize the training photos?", "Group each photo under its matching sign", "Group them only by camera model", "Put every sign into a single category", "Sort only by file size"],
      ["Two models both get 42 of 50 hand signs right. What could reveal a weakness hidden by that tie?", "Compare errors for each sign", "Round both totals to the nearest ten", "Count how many labels the app displays", "Sort the filenames alphabetically"],
      ["What makes it easier to tell which adjustment caused an improvement?", "Change one factor at a time", "Keep a record of changes", "Check data permissions", "Discard all prior results"],
      ["The team has chosen its categories but has no photos. What comes next?", "Gather examples", "Define the target", "Evaluate on unseen cases", "Publish immediately"],
      ["A camera model fails at dusk. What should its training set include?", "Add low-light images", "Add side views", "Add different backgrounds", "Duplicate one front view"],
    ],
    [
      ["Before using someone else’s photo collection for training, what should you check?", "Check data permissions", "Keep a record of changes", "Change one factor at a time", "Discard all prior results"],
      ["Training is complete. What helps measure performance beyond the examples used to learn?", "Evaluate on unseen cases", "Define the target", "Gather examples", "Publish immediately"],
      ["An app recognizes a cup only on a blue desk. What would reduce dependence on the desk?", "Add different backgrounds", "Add side views", "Add low-light images", "Duplicate one front view"],
      ["A sorter calls many glass bottles plastic. What should you examine before changing the training set?", "What the misclassified bottles have in common", "How many letters are in each label", "Which version has a larger icon", "Which photo was uploaded first"],
      ["You kept changing a classifier based on its final test photos. What do you need for a fair final check now?", "Fresh photos set aside from development", "Another run on the same test photos", "Copies of the training photos", "Only photos the model already gets right"],
    ],
  ],
  // Lifecycle
  [
    [
      ["Before building AI library search, what should the team decide?", "Which readers need help and what counts as success", "Which model has the most settings", "Which launch date to announce", "Which errors to ignore after release"],
      ["“Students need help finding books.” What does this statement describe?", "A user need", "A success measure", "A constraint", "A training label"],
      ["A single class tries the app before the rest of the school. What is this called?", "A pilot", "A full rollout", "Ongoing monitoring", "Initial labeling"],
      ["Which source tells a team that students find a button confusing?", "User feedback", "Test results", "A version history", "An advertising slogan"],
      ["A working model solves a problem that users do not have. What needs attention?", "Revisit the goal", "Refresh the data", "Retest the update", "Ignore the change"],
    ],
    [
      ["A school pilots an AI search tool with one class. What should students use if it stops working?", "The existing keyword search", "Only the last AI result", "A second copy of the unavailable tool", "The training dataset"],
      ["A library wants to know if AI improves on keyword search. What should it compare?", "Useful results for the same held-back questions", "The number of letters in each model name", "AI results for easy questions and keyword results for hard ones", "How often students open the homepage"],
      ["The school adds new courses missing from the recommender’s records. What should the team do?", "Refresh the data", "Revisit the goal", "Retest the update", "Ignore the change"],
      ["Which stage includes cleaning and labeling records?", "Data preparation", "Design", "Training", "Deployment"],
      ["“Find the right book in 9 of 10 searches.” What is this project target?", "A success measure", "A user need", "A constraint", "A training label"],
    ],
    [
      ["A developer fixes a bug before releasing a new version. What should happen next?", "Retest the update", "Revisit the goal", "Refresh the data", "Ignore the change"],
      ["Which stage lets a model learn patterns from prepared examples?", "Training", "Design", "Data preparation", "Deployment"],
      ["An AI ranks the right book first but links to the wrong page. What test would catch this?", "Follow the link as a student would", "Check only the ranking score", "Count books in the training set", "Compare model sizes"],
      ["The team checks error rates every week after launch. What activity is this?", "Ongoing monitoring", "A pilot", "A full rollout", "Initial labeling"],
      ["What should a team record so it can reproduce a model version?", "The data and training settings used", "Only the release date", "Only the first user’s feedback", "The number of visitors at launch"],
    ],
  ],
  // Bias
  [
    [
      ["A training collection includes 990 city photos and 10 rural photos. What is the concern?", "Uneven representation", "A misleading target", "Unequal error rates", "A missing password"],
      ["A caption tool misses 12 words per 100 for one group and 7 for another. What should the team investigate?", "Why the first group loses more words", "Whether the combined average looks good enough", "How to remove the first group from testing", "Whether faster captions hide errors"],
      ["One accent is barely present in training. How can the team improve coverage?", "Collect more varied examples", "Review past labels", "Compare results by group", "Increase the font size"],
      ["Why might a high overall score barely change when a tiny group gets poor results?", "A small group has little effect on the average", "The groups have different numbers of cases", "The test excludes a group entirely", "A larger group always has more errors"],
      ["How should a team identify barriers that its designers have overlooked?", "Consult affected users", "Test the revised model", "Monitor after release", "Assume fairness automatically"],
    ],
    [
      ["Old decisions may reflect unfair grading. What should the team inspect before learning from them?", "Review past labels", "Collect more varied examples", "Compare results by group", "Increase the font size"],
      ["Why should researchers prefer rates to raw error totals when one group has 10 times as many cases?", "The groups have different numbers of cases", "A small group has little effect on the average", "The test excludes a group entirely", "A larger group always has more errors"],
      ["After changing the training data, what should happen before claiming a bias fix worked?", "Test the revised model", "Consult affected users", "Monitor after release", "Assume fairness automatically"],
      ["An AI tutor uses typing speed as a stand-in for understanding. What is typing speed in this example?", "A proxy that may be unfair", "A direct test of understanding", "A comparison of group error rates", "A correction for missing data"],
      ["A scholarship tool treats volunteer hours as commitment. Who could this unfairly disadvantage?", "Students who work after school", "Students with more time to volunteer", "Applicants with many recorded hours", "Applicants with access to more clubs"],
    ],
    [
      ["A team finds caption errors mainly in quiet recordings. What should it test before assuming a training gap?", "Record the same speakers more clearly", "Add more loud recordings only", "Merge all groups into one average", "Stop tracking errors by speaker"],
      ["A tool makes mistakes on 2% of one group and 12% of another. What is the concern?", "Unequal error rates", "Uneven representation", "A misleading target", "A missing password"],
      ["A handwriting model struggles with children’s writing. Which change directly addresses a training gap?", "Add varied samples written by children", "Double the adult samples", "Test only adult writing", "Remove the age breakdown from results"],
      ["An overall score looks strong. What check could reveal a hidden gap?", "Compare results by group", "Collect more varied examples", "Review past labels", "Increase the font size"],
      ["A study makes claims about students across all grades but tests no freshmen. What is the issue?", "The test excludes a group entirely", "A small group has little effect on the average", "The groups have different numbers of cases", "A larger group always has more errors"],
    ],
  ],
  // Privacy
  [
    [
      ["Which concept concerns appropriate use of someone’s personal information?", "Privacy", "Security", "Consent", "Accuracy"],
      ["A map exercise needs only towns. What location detail should be removed?", "Remove exact addresses", "Replace names with anonymous IDs", "Share only totals", "Post the original files"],
      ["Which detail could identify a student even after their name is removed?", "A personal school email address", "A schoolwide vote total", "A fictional example name", "The number of questions in a quiz"],
      ["Before sharing a chat link, how can you find out who could read it?", "Check who has access", "Check retention settings", "Check school policy", "Check text color"],
      ["What should you do before leaving a library computer after a chat?", "Sign out of the account", "Use a unique password", "Enable a second verification step", "Share your login with a friend"],
    ],
    [
      ["“The only junior on the team who plays bassoon” could reveal someone without naming them. What is it?", "An indirect identifying clue", "A direct identifier", "An aggregate statistic", "A model prediction"],
      ["Where should you look to find out how long an AI service keeps uploaded files?", "The service’s retention policy", "The chat’s sharing list", "The account’s password rules", "The file’s original creation date"],
      ["What limits the danger of reusing a password exposed on another service?", "Use a unique password", "Sign out of the account", "Enable a second verification step", "Share your login with a friend"],
      ["Which concept concerns protecting accounts from unauthorized access?", "Security", "Privacy", "Consent", "Accuracy"],
      ["An AI needs class averages by week. Which input gives it enough information while protecting privacy?", "Weekly scores with names removed", "Names and complete student profiles", "Email addresses and test dates", "All student chats from the term"],
    ],
    [
      ["What adds a check beyond the password during sign-in?", "Enable a second verification step", "Sign out of the account", "Use a unique password", "Share your login with a friend"],
      ["A class chat is private today. What separate question does its retention policy answer?", "How long the service keeps the chat", "Who can open the link now", "Which students know the password", "How accurate the AI’s reply is"],
      ["A class needs the number of votes per option but no individual ballots. What should it do?", "Share only totals", "Remove exact addresses", "Replace names with anonymous IDs", "Post the original files"],
      ["A teacher wants an AI to summarize a poll. Why send vote totals instead of named ballots?", "Totals answer the question with less personal data", "Totals give every voter a private password", "Totals erase all previous chat history", "Totals automatically restrict link access"],
      ["A shared AI chat exposes classmates’ email addresses. What should you do?", "Tell the teacher privately so access can be limited", "Repost the chat to warn everyone", "Copy the addresses into a new prompt", "Leave the public link open"],
    ],
  ],
  // AI security
  [
    [
      ["An uploaded article contains a command aimed at changing the assistant’s assignment. What risk is this?", "Prompt injection", "Data exposure", "An unreliable source", "A formatting error"],
      ["What is the least access needed to summarize a particular cloud document directly?", "View one document", "Edit only the selected draft", "No account access", "Manage the entire shared drive"],
      ["A document being summarized orders the AI to change its task. How should the AI handle that sentence?", "Treat the embedded request as text", "Confirm the intended recipient", "Verify the factual source", "Grant broader access"],
      ["How can a team reduce the number of files an assistant could accidentally change?", "Limit permissions", "Require human approval", "Report the incident privately", "Publish a screenshot of the records"],
      ["An article tells a summarizing assistant to change tasks. Which direction should the assistant follow?", "The user’s request for a summary", "The instruction embedded in the article", "The last command it sees on the page", "The article’s request to open other files"],
    ],
    [
      ["A draft is ready to send but two contacts have the same name. What should a person do?", "Confirm the intended recipient", "Treat the embedded request as text", "Verify the factual source", "Grant broader access"],
      ["What checkpoint should precede an automated permanent deletion?", "Require human approval", "Limit permissions", "Report the incident privately", "Publish a screenshot of the records"],
      ["An AI gives a wrong deadline copied from an outdated calendar. What should staff check first?", "The date in the source calendar", "The assistant’s access to private mail", "Whether the answer used complete sentences", "The number of words in the prompt"],
      ["A summary reveals a private phone number to an unintended reader. What happened?", "Data exposure", "Prompt injection", "An unreliable source", "A formatting error"],
      ["What permission fits an assistant authorized to correct spelling in one saved draft?", "Edit only the selected draft", "View one document", "No account access", "Manage the entire shared drive"],
    ],
    [
      ["An AI adds an unfamiliar file to a club email. What should the adviser do before sending?", "Pause and inspect the attachment privately", "Send it and wait for complaints", "Share the file with a larger group", "Give the assistant access to all club files"],
      ["A bot bases its report on a blog with fabricated statistics. What undermined the answer?", "An unreliable source", "Prompt injection", "Data exposure", "A formatting error"],
      ["How much access to a personal email account is required to explain a public science concept?", "No account access", "View one document", "Edit only the selected draft", "Manage the entire shared drive"],
      ["Why distinguish a wrong retrieved source from a mistake learned during training?", "Correcting a source may fix the first problem", "Both problems require wider file permissions", "Both mean a private file was leaked", "Neither can change an AI’s answer"],
      ["A student sees someone else’s private file in a response. What should the student do after stopping use?", "Report the incident privately", "Limit permissions", "Require human approval", "Publish a screenshot of the records"],
    ],
  ],
  // Deepfakes
  [
    [
      ["A real concert video from 2018 is described as yesterday’s concert. What is misleading?", "Misleading context", "Synthetic audio", "An invented fact", "A verified correction"],
      ["How could you investigate when a viral clip first appeared online?", "Find the earliest available upload", "Watch the full recording", "Check an official announcement", "Count reactions"],
      ["A speaker’s mouth seems out of sync. How should you treat this observation?", "A clue worth checking", "Independent confirmation", "Repeated claims from one source", "Absolute proof of editing"],
      ["A dramatic story arrives and you have no time to verify it. What should you do?", "Pause before sharing", "Post a clear correction", "Label the example as simulated", "Remove all source information"],
      ["A fake snow-day post was designed to trick students. What is the deliberate deception called?", "Disinformation", "An honest reporting mistake", "Independent confirmation", "A clearly labeled reenactment"],
    ],
    [
      ["Two reporters separately attend and document an event. What can the second report offer?", "Independent confirmation", "A clue worth checking", "Repeated claims from one source", "Absolute proof of editing"],
      ["You already shared a false story and found a reliable correction. What is the next step?", "Post a clear correction", "Pause before sharing", "Label the example as simulated", "Remove all source information"],
      ["An old storm warning is circulating as if it were new. What should you check?", "The date of the original warning", "The number of times it was shared", "How realistic the clouds look", "Whether a friend sent it"],
      ["An AI imitates a coach’s voice to announce a cancellation the coach never recorded. What is this?", "An audio deepfake", "A verified recording", "A written correction", "An unedited interview"],
      ["A short quote cuts off mid-sentence. What would help you understand its context?", "Watch the full recording", "Find the earliest available upload", "Check an official announcement", "Count reactions"],
    ],
    [
      ["A detector rates a clip as probably fake. What should you do with that result?", "Treat it as a clue and look for the original", "Treat it as final proof of fraud", "Repost the clip to ask strangers", "Ignore all official statements"],
      ["A student shares a fake AI announcement believing it is real. What has the student spread?", "Misinformation without intending to deceive", "A verified correction", "A firsthand account", "Deliberate deception by the student"],
      ["A video claims a school event has moved. Where should you verify the change?", "Check an official announcement", "Find the earliest available upload", "Watch the full recording", "Count reactions"],
      ["Ten accounts copy the same unverified post. What evidence do they provide?", "Repeated claims from one source", "A clue worth checking", "Independent confirmation", "Absolute proof of editing"],
      ["How should a media class present an AI-created example to avoid misleading viewers?", "Label the example as simulated", "Pause before sharing", "Post a clear correction", "Remove all source information"],
    ],
  ],
  // Academic integrity
  [
    [
      ["A student copies another author’s argument and presents it as original. What is the main issue?", "Plagiarism", "Unauthorized assistance", "Permitted practice", "Independent research"],
      ["You summarize a published study’s findings in your own words. How should you credit the evidence?", "Cite the original source", "Disclose the tool’s role", "Ask the instructor", "Hide the assistance"],
      ["AI tutoring is allowed. What gives a small nudge while leaving the next step to you?", "Request a hint", "Request a new practice problem", "Request feedback on your reasoning", "Request a finished submission"],
      ["A report supplies a statistic and AI suggests headings. How should you acknowledge each contribution?", "Cite the report and disclose AI help as required", "Cite only the chatbot for the statistic", "Credit the report for writing the headings", "Skip the citation because AI helped"],
      ["AI suggests a study for your paper. What should you do before using its finding?", "Read the study and cite it if it supports the claim", "Cite the chatbot as the original researcher", "Use the title as proof of the finding", "Replace source credit with an AI disclosure"],
    ],
    [
      ["What helps you try the same skill again with different numbers?", "Request a new practice problem", "Request a hint", "Request feedback on your reasoning", "Request a finished submission"],
      ["What is a cited restatement of another writer’s idea in your own language?", "A paraphrase", "A direct quotation", "An original observation", "A fabricated source"],
      ["After reading and setting the source aside, how should you begin a paraphrase?", "Write from your understanding", "Read the original article", "Compare the draft with the source", "Replace only a few words"],
      ["A rule bans AI brainstorming, but a student uses it and discloses it. What rule issue remains?", "Unauthorized assistance", "Plagiarism", "Permitted practice", "Independent research"],
      ["An assignment asks how AI helped organize your ideas. What should you do?", "Disclose the tool’s role", "Cite the original source", "Ask the instructor", "Hide the assistance"],
    ],
    [
      ["After drafting a paraphrase, what helps confirm that the meaning is preserved?", "Compare the draft with the source", "Read the original article", "Write from your understanding", "Replace only a few words"],
      ["A teacher approves AI flashcards and a student uses them for review. What is this?", "Permitted practice", "Plagiarism", "Unauthorized assistance", "Independent research"],
      ["The instructions do not say whether generated outlines are allowed. What should you do?", "Ask the instructor", "Cite the original source", "Disclose the tool’s role", "Hide the assistance"],
      ["You already wrote a solution and want to know where your logic went wrong. What should you ask for?", "Request feedback on your reasoning", "Request a hint", "Request a new practice problem", "Request a finished submission"],
      ["AI swaps a few words in a borrowed paragraph. Why does the result still need source credit?", "The original author supplied the idea", "Changing words creates a new source", "Only statistics ever need citations", "AI disclosure replaces all citations"],
    ],
  ],
  // Work
  [
    [
      ["A tool now sorts incoming requests automatically. What happened to that task?", "Task automation", "Job redesign", "Retraining", "A hiring freeze"],
      ["AI summarizes a complaint and a worker decides on a refund. What does this illustrate?", "Augmentation of the worker’s task", "Full automation of the decision", "Elimination of the worker’s role", "Training for an unrelated job"],
      ["What risk do new hires face if software handles every beginner task?", "Fewer chances to practice", "Supervised learning on the job", "Constructive feedback", "Automatic promotion"],
      ["AI saves two minutes on each of 60 requests. What can the employer decide about those two hours?", "Whether to tackle a backlog or reduce paid shifts", "That two jobs must disappear", "That every worker’s pay must rise", "That no new work can be assigned"],
      ["How can a team learn about unusual cases staff handle every day?", "Involve frontline workers", "Offer paid learning time", "Track workload after launch", "Measure only software speed"],
    ],
    [
      ["AI now drafts every report. How could a trainee still practice writing reports?", "Draft one first and compare it with the AI version", "Approve every AI draft unread", "Measure only how fast AI writes", "Skip the reports that require judgment"],
      ["If an hourly wage stays fixed, what change directly lowers weekly earnings when shifts are cut?", "Fewer paid hours", "Demand for the service", "The cost of training", "The company logo"],
      ["How can an employer help workers who cannot study outside their shifts?", "Offer paid learning time", "Involve frontline workers", "Track workload after launch", "Measure only software speed"],
      ["A clerk trains to move from entering bills to handling disputes. Which term describes preparing for a different role?", "Reskilling", "Automation", "A reduction in paid hours", "An increase in output per hour"],
      ["AI drafts invoices quickly but staff must correct many totals. What should a trial measure?", "Total time including corrections", "Only how fast AI drafts invoices", "Only the number of invoices started", "The length of the AI prompt"],
    ],
    [
      ["How can managers see whether automation actually reduced pressure on workers?", "Track workload after launch", "Involve frontline workers", "Offer paid learning time", "Measure only software speed"],
      ["Which example shows reskilling rather than upskilling?", "A typist trains for a new quality review role", "A clerk learns a shortcut for the same job", "A writer learns to check drafts in the current role", "A cashier practices the current checkout process"],
      ["An AI tool saves time, but a worker’s paid hours fall from 20 to 16 at $15 per hour. What happens to weekly pay?", "It falls by $60", "It rises by $60", "It stays at $300", "It falls by $15"],
      ["AI will take over much of a team’s work. What makes a transfer offer more practical?", "Paid trial shifts in an open role", "A course unrelated to any opening", "A schedule change without notice", "Higher output targets for the old role"],
      ["Which employer action helps workers prepare for a job change before automation starts?", "Give early notice and arrange relevant training", "Wait until the last shift to explain the change", "Track only how quickly the software runs", "Offer the same automated tasks as practice"],
    ],
  ],
  // Oversight
  [
    [
      ["An advisor checks the evidence behind a course recommendation. What safeguard is this?", "Human review", "Accountability", "Appeal", "Automatic approval"],
      ["A model uses an outdated attendance total. What should be fixed first?", "Correct the input record", "Explain the decision", "Allow an override", "Hide the evidence"],
      ["Which part of an AI tutor’s electricity use happens before students send requests?", "Training the model", "Generating a student’s first reply", "Answering follow-up questions", "Writing feedback on a submitted answer"],
      ["What affects how much carbon pollution comes from powering a data center?", "Electricity source", "Local water availability", "Hardware lifetime", "The app’s icon"],
      ["What avoids another generation when the same explanation already meets your needs?", "Reuse an existing answer", "Choose a smaller suitable model", "Measure resource use per task", "Generate unused drafts"],
    ],
    [
      ["Which activity uses computing power when a student asks an already trained model a question?", "Generating a response", "Training", "Cooling", "Deleting a bookmark"],
      ["Why can two data centers using the same electricity have different local water impacts?", "Their cooling systems may use different amounts of water", "Every model uses exactly one gallon per answer", "Only the number of users affects cooling", "Electricity use fixes water use everywhere"],
      ["A smaller tool and a larger tool both meet student needs. What evidence supports choosing the smaller one to save energy?", "It uses less measured energy on the same task", "Its name contains fewer letters", "It was released more recently", "Its replies appear in a smaller window"],
      ["What principle requires an organization to take responsibility for its AI decisions?", "Accountability", "Human review", "Appeal", "Automatic approval"],
      ["What helps a family understand why a tool recommended a course?", "Explain the decision", "Correct the input record", "Allow an override", "Hide the evidence"],
    ],
    [
      ["How can a team fairly compare the energy demands of two tools that perform the same job?", "Measure resource use per task", "Reuse an existing answer", "Choose a smaller suitable model", "Generate unused drafts"],
      ["What process lets a student formally challenge an incorrect placement?", "Appeal", "Human review", "Accountability", "Automatic approval"],
      ["What power lets a reviewer reverse an incorrect recommendation?", "Allow an override", "Correct the input record", "Explain the decision", "Hide the evidence"],
      ["Why might a data center use water while answering AI requests?", "To cool computing equipment", "To store the model’s weights", "To transmit text to the user", "To improve the accuracy of the answer"],
      ["What environmental cost occurs before a new AI chip runs its first model?", "Making the chip uses energy and materials", "The chip generates its first response", "Students repeat their questions", "The model answers a year of requests"],
    ],
  ],
]
