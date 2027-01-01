// Lesson sets B, C and D. Each row holds a prompt, its key and three alternatives.
const lessonExtras = [
  // What is AI
  [
    [
      ["A reader identifies handwritten ZIP codes but cannot perform unrelated tasks. What kind of AI is this?", "Narrow AI", "General AI", "A fixed postal directory", "A hand-coded sorting rule"],
      ["What information does a speech recognition system use to identify what someone said?", "A recording of the spoken words", "A list of common commands", "The transcript produced after recognition", "A recording of the assistant’s reply"],
      ["A program blocks any message containing a listed phrase. What guides it?", "A written rule", "A pattern learned from messages", "A learned rule", "A reward for past decisions"],
      ["An app identifies the instrument in a recording. Which task is this?", "Recognition", "Prediction", "Generation", "Recommendation"],
      ["What evidence would best support a claim of broad adaptability?", "Performance on new kinds of tasks", "High accuracy on one familiar task", "Faster responses on longer inputs", "Consistency across repeated trials"],
    ],
    [
      ["A filter improves by studying messages people mark as junk. What guides it?", "Learning from examples", "A fixed blocklist", "A manually chosen cutoff", "A search for exact matches"],
      ["A shop estimates next Friday’s sales. Which task is this?", "Prediction", "Recognition", "Recommendation", "Clustering"],
      ["A scanner reads nearly every handwritten address correctly. What does that tell us about its intelligence?", "It performs one narrow task well", "It understands the contents of the mail", "It understands the letter", "It can learn any new office procedure"],
      ["Which proposed AI could learn new tasks across fields as broadly as a person?", "General AI", "Narrow AI", "A specialized language model", "A task-specific expert system"],
      ["An AI uses past storms and current clouds to give a 30% chance of rain. What is the prediction?", "The 30% chance of rain", "Past storm records", "The current cloud observations", "The time the forecast was requested"],
    ],
    [
      ["An AI sorts 800 photos a minute. What would you need to see before calling it general AI?", "Success at many unfamiliar tasks", "Faster sorting of the same photos", "More photo categories in the same app", "Better accuracy on the same photo set"],
      ["Which change would turn a fixed price calculator into a tool that learns from examples?", "Train it on past sales to predict demand", "Apply a seasonal discount schedule", "Adjust totals using a tax formula", "Look up prices in a product table"],
      ["A system notices late buses often follow heavy rain. What relationship has it found?", "Learned pattern", "A preset rule", "A single recorded observation", "A forecast for the next trip"],
      ["Which kiosk uses speech recognition to make a decision?", "One that hears a request and picks the right menu", "One that opens a menu when a sound exceeds a volume limit", "One that plays a greeting when a visitor approaches", "One that reads aloud the option a visitor taps"],
      ["Which example shows an AI using information to suggest what to do?", "A route planner recommends a detour based on traffic", "A route planner displays the speed limit for each road", "A map records which route a driver followed yesterday", "A traffic display shows a count of cars at each exit"],
    ],
  ],
  // Human vs AI
  [
    [
      ["A friend understands a sarcastic message that a chatbot reads literally. What might the friend know?", "The shared story behind the joke", "The sentence structure in the message", "The literal meaning of the words", "The pattern of punctuation in the text"],
      ["A child learns what cold feels like by holding ice. How might a language model learn about “cold”?", "Find patterns in how writers use the word", "Associate the word with its own physical sensations", "Recall a particular winter it experienced", "Read a built-in temperature sensor during text training"],
      ["Which ability helps a resident recognize that a mapped shortcut is under construction?", "Local knowledge", "A route time estimate", "Traffic data", "A traffic prediction"],
      ["A model learned to sort recycling indoors. Why test it in bright sunlight before moving it outdoors?", "It may struggle in unfamiliar lighting", "It needs new category names for outdoor use", "Its sorting rules change outside", "Changing the location changes the sorting rules"],
      ["What can rapidly suggest relevant passages from thousands of pages?", "AI-assisted search", "A human reading each page", "A chapter index", "An alphabetical file listing"],
    ],
    [
      ["An AI sorts race photos by who appears in front. A coach knows it was a practice lap. What does the coach add?", "Context outside the images", "A revised finish order", "A second ranking based on the same image", "A measurement of distance between runners"],
      ["A bot interprets an inside joke literally because it never heard the story. What is missing?", "Missing context", "Limited processing speed", "A lack of sentence examples", "Poor spelling"],
      ["What step lets a student catch a misleading AI summary before turning it in?", "Human review", "Automatic formatting", "A repeat summary", "A spell check"],
      ["An AI searches a million rows for unusual purchases. What is its strength here?", "Pattern detection at scale", "Personal experience", "Weighing individual circumstances", "Understanding a shopper’s motives"],
      ["A student learns to spot a bird by watching a parent. How might a photo model learn the same skill?", "Find shared features in labeled bird photos", "Recall a personal encounter with a bird", "Apply a person’s sense of familiarity", "Group photos by the order they were taken"],
    ],
    [
      ["An AI suggests captions for the school paper. Which task should the editor do before publication?", "Check each caption against what happened", "Compare the captions for consistent writing style", "Choose the caption with the highest model score", "Proofread the grammar"],
      ["Software suggests study topics and a teacher adjusts them to class needs. What approach is this?", "Shared decision-making", "Full automation", "Independent human decision-making", "Training a model from scratch"],
      ["A snow alert uses a fixed cutoff. A driver knows the bridge has already iced over. What can the driver add?", "A local observation missing from the rule", "A new reading of the same cutoff", "A faster calculation of snowfall", "A copy of the original alert"],
      ["An AI answers legal questions well. How should a team assess its ability to handle customer complaints?", "Test it on real types of customer questions", "Test its legal responses on a larger sample", "Compare its speed with a customer service agent", "Check whether it knows customer service vocabulary"],
      ["An AI ranks clubs by popularity. Why might a student choose a lower-ranked one?", "The student knows their interests and schedule", "The ranking already factors in personal interests", "The ranking measures each club’s quality directly", "The ranking accounts for each student’s goals"],
    ],
  ],
  // Turing
  [
    [
      ["What question did Alan Turing’s imitation game make possible to test?", "Can a judge distinguish a machine by its replies?", "Can a computer feel embarrassment?", "Can a machine master every human skill?", "Does a machine believe each story it tells?"],
      ["What does a judge read in a text-based Turing Test?", "Typed replies", "Voice samples", "Independent fact checks", "The model’s confidence scores"],
      ["Why would a video feed change the text-based imitation game?", "Appearance could reveal who is human", "Video would give the judge a record of earlier answers", "Video would verify facts", "The judge would have to rely more on writing style"],
      ["What does the imitation game directly examine?", "Human-like dialogue", "Factual accuracy", "Response speed", "Emotional experience"],
      ["The judge mistakes software for the human. What does this provide in that round?", "Evidence of successful imitation", "Successful identification by the judge", "An inconclusive trial", "Proof of consciousness"],
    ],
    [
      ["An odd reply to a follow-up question offers what kind of evidence about the speaker?", "A conversational clue", "A clue about physical appearance", "A disclosed identity", "A measure of factual accuracy"],
      ["A bot tells a convincing story during the test. What would checking a newspaper archive help establish?", "Whether the story actually happened", "Whether the judge found the story believable", "Whether a person wrote the story", "Whether the machine understood the event"],
      ["The judge correctly names the computer after five exchanges. What happened?", "Successful identification by the judge", "Evidence of successful imitation", "An inconclusive trial", "Proof of consciousness"],
      ["Who makes the final identification in a Turing Test?", "The judge", "The human respondent", "The machine’s designer", "Both respondents"],
      ["Which setup lets a judge focus only on written conversation?", "Two anonymous text chats", "Two labeled chats showing who is human", "Two live video calls", "One audio call and one written reply"],
    ],
    [
      ["A judge gets vague replies from both hidden participants. What can the judge do within the test?", "Ask each a follow-up in writing", "Ask to hear their voices", "Inspect their faces on video", "Check the names on their devices"],
      ["Which participant tries to pass as a person in the standard AI version?", "The machine participant", "The evaluator reading both chats", "The person supplying comparison replies", "The test designer"],
      ["Who provides a real conversation for comparison with the bot?", "A human comparison partner", "A second chatbot", "The judge asking follow-up questions", "The researcher scoring the test"],
      ["A label reveals which chat is automated before the test starts. What has the judge received?", "An unfair advance clue", "Successful imitation", "A clue from the wording of an answer", "Independent verification of a claim"],
      ["A bot replies faster than the human. What still matters for the judge’s decision?", "Which written replies seem human", "Which written replies contain more facts", "Who answers first", "Which participant makes fewer spelling errors"],
    ],
  ],
  // Rules
  [
    [
      ["How would you classify the statement “Lena has a pass”?", "A fact", "A rule", "An inference", "A missing value"],
      ["In “If the tank is empty, refill it,” what is “the tank is empty”?", "The condition", "The action", "An input value", "A second rule"],
      ["What does AND require of two conditions?", "Both inputs must be true", "Both must be false", "Exactly one must be true", "Either input alone is enough"],
      ["The district changes the bus cutoff from 7 to 8 but the system still uses 7. What needs fixing?", "A rule needs updating", "A stored fact needs correcting", "A rule is missing", "No change is needed"],
      ["Smoke triggers an alert. Calls require a separate heat signal. Only smoke is present. What happens?", "An alert only", "An alert and a call", "Neither action", "A call only"],
    ],
    [
      ["A club requires membership AND training. Sam has training. What other fact does the rule need?", "Sam is a member", "Sam has a booking request", "The booth is available", "Sam was trained"],
      ["The cutoff is correct, but Eli’s age was entered as 6 instead of 9. What needs fixing?", "A stored fact needs correcting", "A rule needs updating", "A rule is missing", "No change is needed"],
      ["Smoke triggers an alert and every alert triggers a call. Smoke is detected. What follows?", "An alert and a call", "An alert only", "Neither action", "A call only"],
      ["How would you classify “If someone has a pass, admit them”?", "A rule", "A fact", "An inference", "A missing value"],
      ["In “If a ticket expires, send a reminder,” what is “send a reminder”?", "The action", "The condition", "An input value", "A second rule"],
    ],
    [
      ["An alert requires smoke and a call requires an alert. No smoke or earlier alert exists. What follows?", "Neither action", "An alert only", "An alert and a call", "A call only"],
      ["Lena has a pass and pass holders may enter. What is the conclusion that Lena may enter called?", "An inference", "A fact", "A rule", "A missing value"],
      ["A rule checks whether speed exceeds 40. What role does the measured speed of 43 play?", "An input value", "The condition", "The action", "A second rule"],
      ["A list names Algebra and Geometry. What extra fact lets a system check the prerequisite for Geometry?", "Algebra must be passed first", "Algebra and Geometry meet at different times", "Algebra appears before Geometry in the catalog", "Both meet on weekdays"],
      ["A new scholarship category has no instructions in the system. What is the gap?", "A rule is missing", "A rule needs updating", "A stored fact needs correcting", "No change is needed"],
    ],
  ],
  // ML
  [
    [
      ["A model studies labeled examples of healthy and damaged plants. What method is used?", "Supervised learning", "Unsupervised learning", "Rule matching", "Reinforcement learning"],
      ["A device predicts whether a door is open or closed from labeled images. What task is this?", "Classification", "Numerical prediction", "Clustering", "Reinforcement learning"],
      ["When estimating fares from trip length, what is trip length?", "An input feature", "The target label", "A training example", "A test score"],
      ["A model labels every training photo correctly but misses most new ones. What should you question?", "Whether its patterns work on new photos", "Whether more training passes will raise its training score", "Whether it recalls its training set", "Whether it needs fewer examples in its test set"],
      ["How can you check whether a model learned beyond its practice cases?", "Hold out new examples", "Retest on its training examples", "Check training loss", "Check the proportion of labeled examples"],
    ],
    [
      ["When learning to predict a package’s destination from its address, what is the correct destination?", "The target label", "An input feature", "A training example", "A test score"],
      ["A model labels fresh photos accurately after training. What does this suggest?", "Its patterns work on unseen examples", "It learned by clustering without labels", "It learned without labels", "It will transfer equally well to other tasks"],
      ["Cat photos are marked as dogs. What should you do before training again?", "Correct the labels", "Drop a class", "Collect more examples with the same labels", "Increase the number of training passes"],
      ["An app finds groups of similar customers without category names. Which learning method fits?", "Unsupervised learning", "Supervised learning", "A manually written rule", "Reinforcement learning"],
      ["Which learning task predicts how many minutes a run will take?", "Regression", "Classification", "Clustering", "Rule matching"],
    ],
    [
      ["A model will handle snowy days but its training records cover only summer. What should you add?", "Collect relevant examples", "Repeat the summer records", "Change the target label", "Shuffle the existing examples"],
      ["Which change makes a delivery estimate an example of supervised learning?", "Train on orders paired with actual delivery times", "Group deliveries by similar trip lengths", "Set a fixed estimate for each postal code", "Reward a driver for beating a target time"],
      ["A system finds groups of similar runs without predefined classes. What task is this?", "Clustering", "Classification", "Numerical prediction", "Regression"],
      ["A training row contains a trip’s distance and its known fare. What is the whole row?", "A training example", "An input feature", "The target label", "A test score"],
      ["Every example shows one breed of dog from one angle. What limits the dataset?", "Insufficient variety", "Memorization", "Generalization", "A fixed threshold"],
    ],
  ],
  // Agents
  [
    [
      ["In a game, what is the program choosing moves called?", "Agent", "Environment", "Action", "Reward"],
      ["A robot gains 5 points for reaching a charger. What is that signal?", "Positive reward", "Penalty", "Observation", "Training label"],
      ["A player tests an untried move to learn its value. What is this?", "Exploration", "Using a known strategy", "Planning", "Exploitation"],
      ["A maze bot wanders forever because it earns points only for walking. What incentive targets finishing?", "Reward reaching the goal", "Penalize crashes", "Reward full coverage", "Reward extra turns"],
      ["An agent gains 8 points and loses 2. What is its net reward?", "6 points", "10 points", "8 points", "2 points"],
    ],
    [
      ["A robot takes its most rewarding familiar route instead of trying a new turn. What is this called?", "Exploitation", "Exploration", "Planning ahead", "Reward design"],
      ["A racing bot finishes fast but hits barriers. What change targets safer driving?", "Penalize crashes", "Reward reaching the goal", "Reward full coverage", "Reward speed"],
      ["A maze gives 10 points for finishing and takes 1 per move. Why prefer a six-move finish over an eight-move finish?", "It earns two more points", "It earns two fewer points", "Both finishes earn the same total", "Both earn ten points"],
      ["A maze robot spots a new wall after turning. What should it do next as an agent?", "Use the new observation to choose a move", "Treat the wall as a penalty", "Keep using its earlier route until it earns a reward", "Wait for the correct turn to be supplied as a label"],
      ["A game subtracts 2 points for hitting a wall. What is that signal?", "Penalty", "Positive reward", "Observation", "Training label"],
    ],
    [
      ["A robot gets 5 points for finishing and loses 1 on each of three moves. What is its score?", "2 points", "8 points", "3 points", "4 points"],
      ["In a driving simulation, what is applying the brakes?", "Action", "Agent", "Environment", "Reward"],
      ["A sensor reports an open doorway to the robot. What is that information?", "Observation", "Positive reward", "Penalty", "Training label"],
      ["A robot changes tomorrow’s route after repeated delays today. What shows learning in this example?", "Past trips influence its next decision", "It checks a map before its first trip", "It follows a fixed route every day", "It lists possible turns without using experience"],
      ["A cleaner visits the same tile repeatedly. Which reward encourages it to clean the whole floor?", "Reward full coverage", "Reward each tile visit", "Reward longer runs", "Reward a return to base"],
    ],
  ],
  // Networks
  [
    [
      ["Where do the brightness values of a new photo enter a network?", "Input layer", "Hidden layers", "Output layer", "Training label"],
      ["What number controls how strongly one connection passes information?", "Weight", "Prediction error", "Training example", "Depth"],
      ["What might an early image layer detect where light meets dark?", "Simple edges", "Combinations of shapes", "A final category score", "A complete object label"],
      ["A model splits a long word into smaller text units. What is each unit called?", "Token", "Context", "Next-token prediction", "A weight"],
      ["How can training respond to an incorrect neural network prediction?", "Adjust connection weights", "Replace the correct label with the prediction", "Adjust the input image", "Remove the output category with the lowest score"],
    ],
    [
      ["What might later layers build from several lines and curves?", "Combinations of shapes", "Simple edges", "A final category score", "Individual pixel values"],
      ["What do earlier words provide when the model processes an ambiguous phrase?", "Context", "Token", "Next-token prediction", "A training label"],
      ["How should a reader check an exact date produced by an LLM?", "Check an independent source", "Ask the model for a confidence score", "Repeat the question in different words", "Trust its wording"],
      ["Which layers combine simpler image features between the first and final layers?", "Hidden layers", "Input layer", "Output layer", "Training examples"],
      ["What does comparing a network’s prediction with the known answer reveal?", "Prediction error", "Weight", "Training example", "Layer depth"],
    ],
    [
      ["A network ranks 1 above 7 for a picture labeled 7. What measures how far its scores missed the target?", "The loss function", "The size of the input layer", "The layer count", "The strongest individual weight"],
      ["Which layer gives the final scores for cat and dog?", "Output layer", "Input layer", "Hidden layers", "Training examples"],
      ["What connects a large language model to deep learning?", "Many neural layers process patterns in text", "Each word retrieves a complete stored answer", "One neural layer matches text to fixed templates", "A lookup table supplies the next line"],
      ["Which result could tell a user how strongly the model favors “car”?", "A final category score", "Simple edges", "Combinations of shapes", "An original pixel value"],
      ["What operation does an LLM repeat to extend a sentence?", "Next-token prediction", "Sentence retrieval", "Weight adjustment", "Source verification"],
    ],
  ],
  // Everyday
  [
    [
      ["Which technology turns an interview into written captions?", "Speech recognition", "Computer vision", "Recommendation", "Route planning"],
      ["Which input tells an arrival model how far along the route a bus is?", "Current bus location", "Recent traffic speeds", "Predicted arrival time", "Departure time"],
      ["A fan masks part of a lecture recording. What may confuse the caption tool?", "Background noise", "Overlapping voices", "Unfamiliar vocabulary", "A new accent"],
      ["A bird image is blurred by movement. What can the photographer improve first?", "Get a sharper photo", "Crop out the bird’s markings", "Enlarge the file", "Resubmit the same image at higher zoom"],
      ["What input tells a streaming service which shows you finished?", "Past viewing behavior", "The list of recommended titles", "Genre popularity", "The category assigned to each title"],
    ],
    [
      ["Two people speak at once during a debate. What makes transcription difficult?", "Overlapping voices", "Background noise", "Unfamiliar vocabulary", "Regional pronunciation"],
      ["An app confuses two birds with similar beaks. What new information could help it choose?", "A clear view of their different wing markings", "A closer view of the same beak shape", "An enlarged crop of the original beak", "A count of similar birds in the training set"],
      ["What output might display five movies selected for you?", "A recommendation list", "A record of completed movies", "A set of genre labels", "A list of recently submitted ratings"],
      ["What is the main task when an app names a bird from its photo?", "Recognizing what the photo shows", "Ranking pictures by the user’s preferences", "Forecasting the bird’s next location", "Reading a stored caption"],
      ["Which input tells a transit model how quickly roads are moving right now?", "Recent traffic speeds", "Current bus location", "Predicted arrival time", "Posted speed limits"],
    ],
    [
      ["A study app ranks fraction questions first. Which information could explain that recommendation?", "The learner often missed fraction problems", "The app lists new topics first", "The same questions appear first for every learner", "The questions are sorted by their section number"],
      ["Which task ranks books based on reading history?", "Recommendation", "Speech recognition", "Computer vision", "Route planning"],
      ["Which output would a rider check to decide when to leave home?", "Predicted arrival time", "The scheduled departure time at the first stop", "The duration of yesterday’s trip", "The current speed on one road segment"],
      ["Why might a caption tool use “genes” in biology class and “jeans” in a clothing ad?", "Nearby words help it interpret similar sounds", "The microphone detects the spelling of each sound", "The tool chooses the most common spelling in every context", "Volume determines the intended meaning"],
      ["How would you check whether an AI bus app makes useful predictions?", "Compare its estimates with actual arrivals", "Compare the predictions with the printed timetable", "Check how often the estimate changes", "Compare the predictions with another app’s estimates"],
    ],
  ],
  // LLM
  [
    [
      ["In “Compare these two poems for ninth graders,” what does “compare” specify?", "Task", "Audience", "Output format", "Background source"],
      ["Which instruction restricts what material the model may use?", "Use only my notes", "Set a word limit", "Define new terms", "Use a formal writing style"],
      ["A club announcement sounds too formal. Which follow-up gives specific guidance?", "Use a friendly tone for new members and keep the dates", "Shorten the announcement and retain the same wording", "Put the dates first and list events in bullet points", "Check the grammar and keep the existing tone"],
      ["What is a chunk of text processed as a unit by an LLM?", "A token", "The prompt", "The response", "The training set"],
      ["A prompt says “Explain plants.” Which revision gives the model a clearer goal?", "Explain how leaves use sunlight in three sentences for grade 6", "Describe plants in a useful way for my science class", "Write an interesting explanation of how plants work", "Tell me what a student should know about plant life"],
    ],
    [
      ["You need to trace a summary back to a reading. What should you request?", "Ask for supporting lines", "Request a recap", "Include an example of the expected tone", "Ask for a confidence score"],
      ["What do we call the request a user sends a language model?", "The prompt", "A token", "The response", "The training set"],
      ["Two science terms are easy to confuse. What format best highlights their differences?", "Ask for a side-by-side comparison", "Ask for separate definitions in different chapters", "Request a combined definition", "Ask for a combined summary without labels"],
      ["In “Explain gravity to a third grader,” what does “a third grader” specify?", "Audience", "Task", "Output format", "Background source"],
      ["Which instruction helps a beginner understand unfamiliar vocabulary?", "Define technical terms", "Use only my notes", "Limit the reply to 60 words", "Write in a formal style"],
    ],
    [
      ["An AI summary jumps between years. Which follow-up fixes the order while preserving the source?", "Sort events by year and keep the dates in my notes", "Sort the events by importance and keep all dates", "Group the events by location and name each year", "Keep the original order and shorten each description"],
      ["In “List your findings in a table,” what does “in a table” specify?", "Output format", "Task", "Audience", "Background source"],
      ["Which instruction directly limits the size of a summary?", "Limit the reply to 60 words", "Use only my notes", "Define technical terms", "Write for younger readers"],
      ["A chatbot fills gaps in a report with guesses. Which instruction addresses that behavior?", "Specify what to do if evidence is missing", "Ask for a consistent tone throughout", "Set a word limit for each section", "Provide a sample of the desired layout"],
      ["A prompt mentions “pitch” and “choir practice.” Why is the model likely to write about music?", "The surrounding words shape likely next tokens", "The first word always determines the topic", "The model selects the most frequent meaning in isolation", "The model uses the requested format to resolve ambiguity"],
    ],
  ],
  // Verification
  [
    [
      ["A bot supplies a nonexistent journal article. What is the error?", "An invented citation", "A calculation error", "An unsupported generalization", "A citation style error"],
      ["Where should you verify the exact words spoken at a meeting?", "An original transcript", "The meeting agenda", "A summary of the main decisions", "A reporter’s paraphrase of the discussion"],
      ["Two sources give different current enrollment counts. What helps identify an outdated one?", "Check the publication date", "Compare the length of each report", "Average the counts", "Check which source the chatbot cites first"],
      ["An AI gives a polished answer about a policy changed yesterday. Why check the current policy?", "The model may lack the latest update", "Recent dates make the answer more reliable", "Fluency signals freshness", "The chatbot updates its training with each request"],
      ["You cannot yet confirm a claim in your research notes. How should you label it?", "Mark it as unverified", "Mark it confirmed", "Label it as proven false", "List it as independently replicated"],
    ],
    [
      ["A chatbot quotes one line that seems to reverse an author’s view. What should you examine?", "Read the surrounding passage", "Check the citation format", "Count how often the quote appears online", "Compare publication dates of the author’s books"],
      ["What does a separate reliable study confirming the same finding provide?", "Independent support", "Source repetition", "Proof of the chatbot’s reasoning", "A guarantee of the original wording"],
      ["An original record proves a date in your draft is wrong. What should you do?", "Correct it using the source", "Average the two dates", "Use the date repeated in more AI replies", "Keep both as equally likely dates"],
      ["An AI says attendance doubled. The linked report tracks ticket sales. What is wrong with the citation?", "It measures a different quantity", "Ticket counts directly verify the attendance trend", "The event name is enough", "A doubling of sales implies a doubling of visits"],
      ["Where should you check a claim about the reported number of visitors in a study?", "Published data tables", "A summary of the study’s goals", "An activity schedule", "A review describing the study’s methods"],
    ],
    [
      ["An invented book appears in your bibliography. What should you do with that entry?", "Remove the fabricated reference", "Cite the book without its publication year", "Replace the title with a similar title", "List it as a broken link"],
      ["An AI cites a class poll to say every student in school agrees. What should you check in the original poll?", "Who was actually surveyed", "How the questions were arranged", "Whether the AI quoted the percentage accurately", "The summary date"],
      ["Where should you check a bot’s claim about the start of tomorrow’s assembly?", "The current official schedule", "Last year’s assembly program", "A transcript from the previous assembly", "An undated copy of the event flyer"],
      ["An AI reports a 25% increase in visits from 60 to 75. How can you verify that claim?", "Divide the increase of 15 by the original 60", "Divide 15 by the final 75", "Treat 15 extra visits as a 15% increase", "Divide the final 75 by 60 and report 125% growth"],
      ["A chatbot supplies a quotation with a precise page number. What makes the citation useful evidence?", "Finding the quoted words in that edition", "Confirming the edition has that many pages", "Getting the same page number twice", "Checking that the author wrote about that topic"],
    ],
  ],
  // Vision
  [
    [
      ["What information do the numbers in a digital image describe?", "Pixel color or brightness", "The confidence of each object prediction", "Object locations", "The correct class for each region"],
      ["A tool assigns one scene label to a landscape photo. Which task is this?", "Image classification", "Object detection", "Object counting", "Image segmentation"],
      ["Why might a wing stripe vanish when a bird photo is reduced to a tiny image?", "Fewer pixels represent the stripe", "The stripe becomes a separate object class", "The image loses its color", "The photo keeps its original level of detail"],
      ["A sign reader fails with different sign designs. How can its training coverage improve?", "Train on diverse examples", "Use more copies of familiar signs", "Increase the resolution of the same signs", "Reorder the labels"],
      ["A traffic tool must show where each car is in a picture. Which output fits?", "A separate box around each car", "A single label for the whole road", "A vehicle count", "A list of vehicle types in the picture"],
    ],
    [
      ["A model sees every oak leaf on white paper during training. Which test checks whether it relies on the paper?", "Show oak leaves on grass", "Show more oak photos on white paper", "Change leaf size on the same paper", "Rotate the same photos"],
      ["A model draws the exact outline of a pear rather than a rectangular box. What task is it doing?", "Segmentation", "Image classification", "OCR", "Object detection"],
      ["What would let a student search for names in scanned yearbook pages?", "Optical character recognition", "A label for the whole page", "A count of the photographs", "A box around each face"],
      ["Which visual clues could a vision model learn to associate with a zebra?", "Stripe shapes and coat texture", "The overall image dimensions", "The location of the animal in the frame", "The size of the cropped photograph"],
      ["A tool marks the location of each helmet with a box. Which task produces those boxes?", "Object detection", "Image classification", "Object counting", "Image segmentation"],
    ],
    [
      ["OCR reads “Hall” as “Hail” in a faded yearbook. How can a reader check the name?", "Compare the letters with the printed page", "Compare the name with the most common spelling", "Use the first result from a search for Hail", "Accept the word with the higher OCR score"],
      ["The model outputs “school bus” as its category. What is that text?", "Class label", "A bounding box", "A segmentation mask", "A pixel value"],
      ["A bike app must mark every pixel belonging to a bicycle. What should it use?", "Segmentation", "A single photo label", "A bike count", "A rectangle around each bicycle"],
      ["A shoe model calls every photo on carpet a sneaker. What clue might it have learned by mistake?", "The surface behind the shoe", "The shape of the shoe’s sole", "The stitching on each sneaker", "The position of the laces"],
      ["A vision system labels a page “receipt.” What extra task would let you search its printed words?", "Optical character recognition", "Page classification", "Drawing boxes around each line", "Assigning a category to the document"],
    ],
  ],
  // Data
  [
    [
      ["An AI reports the middle wait after sorting all wait times. Which measure did it calculate?", "Median", "Mean", "Total", "Count"],
      ["Which chart would best emphasize how rainfall changes month by month?", "Line chart", "Bar chart", "Pie chart", "Histogram"],
      ["An AI says the mean of 2, 4 and 9 minutes is 4. What did it calculate instead?", "The median", "The total", "The count", "The longest wait"],
      ["One club signs up 9 of 36 visitors. Another signs up 8 of 16. Which comparison is correct?", "The second has a higher signup rate", "The first has a higher signup rate", "The rates are equal", "Both signed up half their visitors"],
      ["A table lists weights without saying pounds or kilograms. What should you clarify?", "Clarify the units", "Check the sample size", "Check the time period", "Find the median"],
    ],
    [
      ["An AI reports a mean wait of 6 minutes for waits of 4, 5 and 6. What should your check show?", "The mean is 5 minutes", "The mean is 4 minutes", "The mean is 6 minutes", "The mean is 15 minutes"],
      ["You want to see how line length relates to wait time. Which chart should you request?", "Scatterplot", "Bar chart of weekday totals", "Line chart of weekly attendance", "Histogram"],
      ["A survey reports 100% agreement. What tells you how many people that represents?", "Check the sample size", "Clarify the units", "Check the time period", "Compare the median"],
      ["When comparing clubs with different numbers of visitors, what tells you the share who joined?", "Signups divided by visitors", "Total signups alone", "Visitors minus signups", "Visitors divided by signups"],
      ["What should each dot show in a scatterplot of lunch line length and wait time?", "One student’s line length and wait", "A student’s wait and the daily average", "The total number of students in each line", "One day’s longest wait"],
    ],
    [
      ["Two sales reports disagree because one covers a week and one a month. What should you align?", "Check the time period", "Clarify the units", "Check the sample size", "Compare the largest transactions"],
      ["A table has blank wait times. What should you ask the AI to report alongside the median?", "How many waits were recorded and missing", "The average after filling every blank with zero", "The longest recorded wait", "The number of distinct recorded wait times"],
      ["Which request would compare typical wait times across weekdays?", "Make a bar chart of median wait by weekday", "Compare the total wait for each weekday", "Plot the number of visits for each weekday", "Graph the single longest wait each day"],
      ["Which question gives an AI enough detail to analyze lunch waits?", "Each row is a visit. Find mean wait in minutes by day.", "Find a daily average across all the number columns.", "Compare each group using the most common value.", "List the five longest times in the table by size."],
      ["An AI reports 30 of 40 visitors joined a club. Which result verifies its signup rate?", "75% because 30 divided by 40 is 0.75", "30% because 30 people joined", "40% because there were 40 visitors", "10% because 10 did not join"],
    ],
  ],
  // Data prep
  [
    [
      ["A survey table has one record per person. What contains all answers from one person?", "A row", "A column", "A column heading", "A single cell"],
      ["One submission appears twice with the same ID. What issue is this?", "Duplicate record", "Missing value", "Inconsistent units", "Incorrect category"],
      ["A recorded age seems impossible. What should you do before editing it?", "Check the original record", "Rename the category", "Collect more representative samples", "Replace it with the median age"],
      ["What document helps everyone use the same meaning for “damaged”?", "A clear labeling guide", "A sample of one labeled item", "A summary of label frequencies", "Reviewer assignments"],
      ["A lunch wait dataset covers only quiet mornings. What should you add before predicting noon waits?", "Records from busy lunch periods", "More records from the same morning period", "An average morning wait", "Duplicated records with later timestamps"],
    ],
    [
      ["A form uses “USA” and “United States” for the same country. What should you do?", "Standardize the category names", "Check the original record", "Collect more representative samples", "Assign separate codes to each spelling"],
      ["Two reviewers give the same greasy box different labels. What should settle the disagreement?", "Apply the same recycling guide to both", "Choose the most common label in the whole dataset", "Use the most recent reviewer’s decision", "Label each box by its material alone"],
      ["Which dataset is most useful for predicting lunch waits across a week?", "Permitted records from varied days and periods", "Many examples from a single quiet period", "A week of arrival times without any waits", "Daily totals of meals served by lunch period"],
      ["Which part of the table holds the ages of all respondents together?", "A column", "A row", "A column heading", "An individual cell"],
      ["A temperature reading was never entered. What issue is this?", "Missing value", "Duplicate record", "Inconsistent units", "Incorrect category"],
    ],
    [
      ["A bus detector trains on thousands of daytime photos. What check reveals a gap in its data?", "Test it on nighttime photos", "Test it on new streets in daylight", "Retest the same street", "Add more daytime photos of the same buses"],
      ["A column is labeled “Travel time in minutes.” What should happen to a value recorded as 120 seconds?", "Convert it to 2 minutes", "Enter 120 minutes", "Record it as 1.2 minutes", "Count it as two separate trips"],
      ["Some heights are in feet and others in meters. What issue is this?", "Inconsistent units", "Duplicate record", "Missing value", "Incorrect category"],
      ["A schoolwide survey includes only one classroom. How should you improve its coverage?", "Collect more representative samples", "Check the original record", "Standardize the category names", "Shuffle the class responses before sampling"],
      ["A verified photo of a pear was tagged peach. What specific change does it need?", "A corrected label", "A clear labeling guide", "A second reviewer", "A different input feature"],
    ],
  ],
  // Coding
  [
    [
      ["Which pseudocode step collects a value from a user?", "INPUT", "OUTPUT", "IF", "REPEAT"],
      ["A loop adds each score in [4, 6, 8]. Where should it return the total?", "After processing the whole list", "Before the loop starts", "After the first addition", "Before adding the last score"],
      ["Scores of 90 or higher are approved, 70–89 waitlisted, and lower scores rejected. What happens at 90?", "Approved", "Waitlisted", "Rejected", "No result"],
      ["AI code returns 4 instead of 18 for [4, 6, 8]. Which mistake explains that result?", "It returns inside the loop after adding 4", "It returns after adding every score", "It starts at zero and adds all three scores", "It processes all three scores in reverse"],
      ["Before running code, what do you call the answer you calculate by hand?", "Expected output", "Actual output", "Boundary test", "Input value"],
    ],
    [
      ["An AI writes IF score > 70 for a rule that accepts 70 and above. Which change fixes it?", "Use score >= 70", "Use score < 70", "Use score > 71", "Use score == 70"],
      ["A loop starts count at zero and adds 1 only when a value exceeds 4. What does it return for [2, 4, 6]?", "1", "2", "3", "0"],
      ["Which request gives a coding assistant a clear language, input and output?", "Write a Java method returning the sum of an integer array", "Write a Java method that processes the scores in my array", "Write a method in any language to sum these integers", "Write a Java method that returns a total for my data"],
      ["Which step displays the final result?", "OUTPUT", "INPUT", "IF", "REPEAT"],
      ["An AI sum method starts at zero and adds each list item. What should it return for an empty list?", "0", "1", "An undefined value", "The previous sum"],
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
      ["Which examples directly guide a model’s weight updates?", "Training set", "Validation set", "Pilot results", "Test set"],
      ["A filter flags 20 messages and 16 are spam. What is its precision?", "80%", "20%", "16%", "125%"],
      ["A smoke detector sounds when there is no smoke. Which result is this?", "False positive", "False negative", "True positive", "True negative"],
      ["Training accuracy is 98% but new-case accuracy is 52%. What problem is likely?", "Overfitting", "Underfitting", "Good generalization", "High recall"],
      ["Two teams used different test files. How can they make a fair head-to-head comparison?", "Compare on identical cases", "Compare the highest training scores", "Match the number of training rounds", "Compare training times"],
    ],
    [
      ["A detector stays silent despite smoke. Which result is this?", "False negative", "False positive", "True positive", "True negative"],
      ["A model misses a basic pattern on both familiar and unfamiliar examples. What problem is likely?", "Underfitting", "Overfitting", "Good generalization", "Strong performance on unseen data"],
      ["Two classifiers have equal accuracy but different consequences for misses. What should you inspect?", "Examine each kind of error", "Compare overall accuracy to another decimal place", "Count the total number of predictions", "Compare training sizes"],
      ["Which examples help compare settings during development?", "Validation set", "Training set", "Final test set", "Production logs"],
      ["A tool makes 3 mistakes in 20 cases. What is its accuracy?", "85%", "15%", "80%", "95%"],
    ],
    [
      ["A tool will run in noisy classrooms. What should a reliability check include?", "Test in realistic conditions", "Repeat tests in the recording studio", "Check clean speech alone", "Check the training score across subjects"],
      ["Which reserved examples provide a final independent performance estimate?", "Final test set", "Training set", "Validation set", "Production logs"],
      ["A filter catches 15 of the 20 spam messages in a mailbox. What is its recall?", "75%", "25%", "15%", "80%"],
      ["A model’s wait estimates miss by 1, 3 and 5 minutes. What is the mean absolute error?", "3 minutes", "9 minutes", "5 minutes", "1 minute"],
      ["A model’s average error is 4 minutes. Always guessing the average wait misses by 3 minutes. Which did better?", "The simple baseline", "The trained model", "Both performed equally", "The errors cannot be compared"],
    ],
  ],
  // Training
  [
    [
      ["Before gathering images for a hand-sign classifier, which decision defines its task?", "Which signs it must distinguish", "Which version has the best validation score", "Which model scored highest", "Which examples to remove after testing"],
      ["A shoe classifier fails when shoes face left or right. What would help?", "Add side views", "Add low-light images", "Add back views", "Add more front views"],
      ["A hand-sign model starts with image patterns learned by an earlier model. What is this called?", "Transfer learning", "Rule matching", "Clustering without labels", "Testing on training photos"],
      ["Two crops come from the same hand photo. How should you split them for a fair test?", "Keep both in the same data split", "Train on one and test on the other", "Put one in validation and one in testing", "Split the crops at random"],
      ["Which comparison isolates the effect of adding side views to training?", "Test both versions on identical validation photos", "Compare each on its own training photos", "Vary the backgrounds as well as the angles", "Test the new version on a different photo set"],
    ],
    [
      ["You have three hand-sign categories. How should you organize the training photos?", "Group each photo under its matching sign", "Group photos by the angle of the camera", "Group images by lighting conditions", "Group images by the person making the sign"],
      ["Two models both get 42 of 50 hand signs right. What could reveal a weakness hidden by that tie?", "Compare errors for each sign", "Compare their overall accuracy percentages", "Compare training times", "Compare the total number of mistakes"],
      ["What makes it easier to tell which adjustment caused an improvement?", "Change one factor at a time", "Track final scores", "Use a fresh validation set for each change", "Change several settings in each trial"],
      ["The team has chosen its categories but has no photos. What comes next?", "Gather examples", "Test the model", "Compare two trained versions", "Review repeated prediction errors"],
      ["A camera model fails at dusk. What should its training set include?", "Add low-light images", "Add side views", "Add different backgrounds", "Add more daylight images"],
    ],
    [
      ["Before using someone else’s photo collection for training, what should you check?", "Check data permissions", "Check the image resolution", "Count the labels", "Compare the model’s training scores"],
      ["Training is complete. What helps measure performance beyond the examples used to learn?", "Evaluate on unseen cases", "Compare its training scores", "Reuse training photos", "Measure the size of each training group"],
      ["An app recognizes a cup only on a blue desk. What would reduce dependence on the desk?", "Add different backgrounds", "Add side views", "Add low-light images", "Add more blue desk photos"],
      ["A sorter calls many glass bottles plastic. What should you examine before changing the training set?", "What the misclassified bottles have in common", "The average accuracy across all materials", "How fast the app returns a prediction", "The number of times training was repeated"],
      ["You kept changing a classifier based on its final test photos. What do you need for a fair final check now?", "Fresh photos set aside from development", "Another run on the same test photos", "Copies of the training photos", "Only photos the model already gets right"],
    ],
  ],
  // Lifecycle
  [
    [
      ["Before building AI library search, what should the team decide?", "Which readers need help and what counts as success", "Which model trains fastest on the current catalog", "Which settings give the highest training accuracy", "How often to retrain the model after launch"],
      ["“Students need help finding books.” What does this statement describe?", "A user need", "A success measure", "A constraint", "A training label"],
      ["A single class tries the app before the rest of the school. What is this called?", "A pilot", "A full rollout", "Ongoing monitoring", "Initial labeling"],
      ["Which source tells a team that students find a button confusing?", "User feedback", "Test results", "A version history", "Training labels"],
      ["A working model solves a problem that users do not have. What needs attention?", "Revisit the goal", "Refresh the data", "Retest the update", "Expand the pilot"],
    ],
    [
      ["A school pilots an AI search tool with one class. What should students use if it stops working?", "The existing keyword search", "Search results cached for another student", "Predictions from the last validation run", "Training examples"],
      ["A library wants to know if AI improves on keyword search. What should it compare?", "Useful results for the same held-back questions", "Total books indexed by each system", "AI results on training queries versus new keyword queries", "Number of clicks on each search button"],
      ["The school adds new courses missing from the recommender’s records. What should the team do?", "Refresh the data", "Revisit the goal", "Retest the update", "Lower the ranking cutoff"],
      ["Which stage includes cleaning and labeling records?", "Data preparation", "Design", "Training", "Deployment"],
      ["“Find the right book in 9 of 10 searches.” What is this project target?", "A success measure", "A user need", "A constraint", "A training label"],
    ],
    [
      ["A developer fixes a bug before releasing a new version. What should happen next?", "Retest the update", "Revisit the goal", "Refresh the data", "Expand the release"],
      ["Which stage lets a model learn patterns from prepared examples?", "Training", "Design", "Data preparation", "Deployment"],
      ["An AI ranks the right book first but links to the wrong page. What test would catch this?", "Follow the link as a student would", "Check the ranking score", "Compare the rankings on a larger sample", "Review the labels on the training questions"],
      ["The team checks error rates every week after launch. What activity is this?", "Ongoing monitoring", "A pilot", "A full rollout", "Initial labeling"],
      ["What should a team record so it can reproduce a model version?", "The data and training settings used", "The pilot date and number of users", "The final score and release name", "The feedback collected after launch"],
    ],
  ],
  // Bias
  [
    [
      ["A training collection includes 990 city photos and 10 rural photos. What is the concern?", "Uneven representation", "A misleading target", "Unequal error rates", "Inconsistent labeling"],
      ["A caption tool misses 12 words per 100 for one group and 7 for another. What should the team investigate?", "Why the first group loses more words", "Whether the combined rate is below the target", "Who made more recordings", "Whether the tool generates captions quickly enough"],
      ["One accent is barely present in training. How can the team improve coverage?", "Collect more varied examples", "Review past labels", "Compare results by group", "Repeat the most common recordings"],
      ["Why might a high overall score barely change when a tiny group gets poor results?", "A small group has little effect on the average", "Each group contributes equally to the score", "The average excludes errors from smaller groups", "The average reflects only the worst group"],
      ["How should a team identify barriers that its designers have overlooked?", "Consult affected users", "Test the revised model", "Monitor after release", "Check the overall accuracy"],
    ],
    [
      ["Old decisions may reflect unfair grading. What should the team inspect before learning from them?", "Review past labels", "Collect more varied examples", "Compare results by group", "Add more examples"],
      ["Why should researchers prefer rates to raw error totals when one group has 10 times as many cases?", "The groups have different numbers of cases", "The larger group must be harder to classify", "Rates reveal the cause of each error", "Raw totals count only correct predictions"],
      ["After changing the training data, what should happen before claiming a bias fix worked?", "Test the revised model", "Consult affected users", "Monitor after release", "Check the new training set size"],
      ["An AI tutor uses typing speed as a stand-in for understanding. What is typing speed in this example?", "A proxy that may be unfair", "A direct test of understanding", "A group error rate", "A correction for missing data"],
      ["A scholarship tool treats volunteer hours as commitment. Who could this unfairly disadvantage?", "Students who work after school", "Students free after school", "Applicants with many recorded hours", "Applicants with access to more clubs"],
    ],
    [
      ["A team finds caption errors mainly in quiet recordings. What should it test before assuming a training gap?", "Record the same speakers more clearly", "Increase the number of loud recordings", "Lower the overall accuracy target", "Change the labels on the quiet recordings"],
      ["A tool makes mistakes on 2% of one group and 12% of another. What is the concern?", "Unequal error rates", "Uneven representation", "A misleading target", "Inconsistent labels"],
      ["A handwriting model struggles with children’s writing. Which change directly addresses a training gap?", "Add varied samples written by children", "Duplicate the existing adult samples", "Check performance on a larger adult test set", "Train longer on the original handwriting"],
      ["An overall score looks strong. What check could reveal a hidden gap?", "Compare results by group", "Collect more varied examples", "Review past labels", "Use a larger combined sample"],
      ["A study makes claims about students across all grades but tests no freshmen. What is the issue?", "The test excludes a group entirely", "A small group has little effect on the average", "The groups have different numbers of cases", "One group has more errors"],
    ],
  ],
  // Privacy
  [
    [
      ["Which concept concerns appropriate use of someone’s personal information?", "Privacy", "Security", "Consent", "Accuracy"],
      ["A map exercise needs only towns. What location detail should be removed?", "Remove exact addresses", "Remove town names", "Round house numbers", "Replace names with initials"],
      ["Which detail could identify a student even after their name is removed?", "A personal school email address", "A schoolwide vote total", "A fictional example name", "The title of a shared class project"],
      ["Before sharing a chat link, how can you find out who could read it?", "Check who has access", "Check retention settings", "Check school policy", "Check the account recovery email"],
      ["What should you do before leaving a library computer after a chat?", "Sign out of the account", "Use a unique password", "Enable a second verification step", "Close the active tab"],
    ],
    [
      ["“The only junior on the team who plays bassoon” could reveal someone without naming them. What is it?", "An indirect identifying clue", "A direct identifier", "An aggregate statistic", "A model prediction"],
      ["Where should you look to find out how long an AI service keeps uploaded files?", "The service’s retention policy", "The chat’s sharing list", "The account’s password rules", "The file’s original creation date"],
      ["What limits the danger of reusing a password exposed on another service?", "Use a unique password", "Sign out after use", "Shorten chat retention", "Restrict link access"],
      ["Which concept concerns protecting accounts from unauthorized access?", "Security", "Privacy", "Consent", "Accuracy"],
      ["An AI needs class averages by week. Which input gives it enough information while protecting privacy?", "Weekly scores with names removed", "Weekly scores with student ID numbers", "Report cards with names replaced by initials", "Email-linked scores"],
    ],
    [
      ["What adds a check beyond the password during sign-in?", "Enable a second verification step", "Sign out of the account", "Use a unique password", "Use a longer password"],
      ["A class chat is private today. What separate question does its retention policy answer?", "How long the service keeps the chat", "Who can open the link now", "Which students know the password", "Whether the chat allows comments"],
      ["A class needs the number of votes per option but no individual ballots. What should it do?", "Share only totals", "Remove addresses", "Replace names with anonymous IDs", "Share each vote under a number"],
      ["A teacher wants an AI to summarize a poll. Why send vote totals instead of named ballots?", "Totals answer the question with less personal data", "Totals change who can open the chat link", "Totals shorten the service’s retention period", "Totals verify the identity of each voter"],
      ["A shared AI chat exposes classmates’ email addresses. What should you do?", "Tell the teacher privately so access can be limited", "Remove the link from your own bookmarks", "Start a separate chat without the addresses", "Ask the chatbot to hide them in future replies"],
    ],
  ],
  // AI security
  [
    [
      ["An uploaded article contains a command aimed at changing the assistant’s assignment. What risk is this?", "Prompt injection", "Data exposure", "An unreliable source", "A formatting error"],
      ["What is the least access needed to summarize a particular cloud document directly?", "View one document", "Edit the selected document", "View the folder", "Manage sharing for that document"],
      ["A document being summarized orders the AI to change its task. How should the AI handle that sentence?", "Treat the embedded request as text", "Treat it as a revision of the task", "Give it priority over earlier instructions", "Follow it if it appears in the document heading"],
      ["How can a team reduce the number of files an assistant could accidentally change?", "Limit permissions", "Filter replies", "Check the activity log more often", "Shorten the time chat history is kept"],
      ["An article tells a summarizing assistant to change tasks. Which direction should the assistant follow?", "The user’s request for a summary", "The instruction embedded in the article", "The last command it sees on the page", "The article’s own directions"],
    ],
    [
      ["A draft is ready to send but two contacts have the same name. What should a person do?", "Confirm the intended recipient", "Check the draft’s spelling", "Confirm the sender’s display name", "Check that the address format is valid"],
      ["What checkpoint should precede an automated permanent deletion?", "Require human approval", "Review the activity log afterward", "Check AI confidence", "Ask for a shorter explanation of the action"],
      ["An AI gives a wrong deadline copied from an outdated calendar. What should staff check first?", "The date in the source calendar", "The date the chatbot was first trained", "The permissions on unrelated files", "The question’s wording"],
      ["A summary reveals a private phone number to an unintended reader. What happened?", "Data exposure", "Prompt injection", "An unreliable source", "A formatting error"],
      ["What permission fits an assistant authorized to correct spelling in one saved draft?", "Edit only the selected draft", "View only the selected draft", "Edit all files in the folder", "Manage sharing for the selected draft"],
    ],
    [
      ["An AI adds an unfamiliar file to a club email. What should the adviser do before sending?", "Pause and inspect the attachment privately", "Trust a familiar file name", "Ask the assistant whether it is safe to send", "Review the message text and recipient list alone"],
      ["A bot bases its report on a blog with fabricated statistics. What undermined the answer?", "An unreliable source", "Prompt injection", "Data exposure", "A formatting error"],
      ["How much access to a personal email account is required to explain a public science concept?", "No account access", "Read access to recent messages", "Contact access", "Access to the user’s school inbox"],
      ["Why distinguish a wrong retrieved source from a mistake learned during training?", "Correcting a source may fix the first problem", "Both require retraining the entire model", "Changing the prompt repairs both data sources", "Updating a webpage changes the trained weights"],
      ["A student sees someone else’s private file in a response. What should the student do after stopping use?", "Report the incident privately", "Delete the local copy", "Start a new chat with a narrower prompt", "Ask the assistant to check the file owner"],
    ],
  ],
  // Deepfakes
  [
    [
      ["A real concert video from 2018 is described as yesterday’s concert. What is misleading?", "Misleading context", "Synthetic audio", "An invented fact", "A verified correction"],
      ["How could you investigate when a viral clip first appeared online?", "Find the earliest available upload", "Watch the full recording", "Check an official announcement", "Compare the follower counts"],
      ["A speaker’s mouth seems out of sync. How should you treat this observation?", "A clue worth checking", "Independent confirmation", "Repeated claims from one source", "Absolute proof of editing"],
      ["A dramatic story arrives and you have no time to verify it. What should you do?", "Pause before sharing", "Repost as a question", "Forward it to a smaller audience", "Post it with an unverified label"],
      ["A fake snow-day post was designed to trick students. What is the deliberate deception called?", "Disinformation", "An honest reporting mistake", "Independent confirmation", "A clearly labeled reenactment"],
    ],
    [
      ["Two reporters separately attend and document an event. What can the second report offer?", "Independent confirmation", "A clue worth checking", "Repeated claims from one source", "Absolute proof of editing"],
      ["You already shared a false story and found a reliable correction. What is the next step?", "Post a clear correction", "Edit the old headline", "Remove the post without updating readers", "Ask for a vote on the competing claims"],
      ["An old storm warning is circulating as if it were new. What should you check?", "The date of the original warning", "The date of the latest repost", "The clarity of the recording", "The popularity of the account"],
      ["An AI imitates a coach’s voice to announce a cancellation the coach never recorded. What is this?", "An audio deepfake", "A genuine clip with a misleading date", "A human imitation", "A transcript of an actual announcement"],
      ["A short quote cuts off mid-sentence. What would help you understand its context?", "Watch the full recording", "Find the earliest available upload", "Check an official announcement", "Compare the view counts"],
    ],
    [
      ["A detector rates a clip as probably fake. What should you do with that result?", "Treat it as a clue and look for the original", "Accept the detector score as a final verdict", "Trust the clip if a second copy looks sharper", "Use the most popular repost as confirmation"],
      ["A student shares a fake AI announcement believing it is real. What has the student spread?", "Misinformation without intending to deceive", "A verified correction", "A firsthand account", "Deliberate deception by the student"],
      ["A video claims a school event has moved. Where should you verify the change?", "Check an official announcement", "Find the earliest available upload", "Watch the full recording", "Check which version was shared most"],
      ["Ten accounts copy the same unverified post. What evidence do they provide?", "Repeated claims from one source", "A clue worth checking", "Independent confirmation", "Absolute proof of editing"],
      ["How should a media class present an AI-created example to avoid misleading viewers?", "Label the example as simulated", "Credit the software alone", "Use the regular school announcement format", "Rely on viewers recognizing the editing"],
    ],
  ],
  // Academic integrity
  [
    [
      ["A student copies another author’s argument and presents it as original. What is the main issue?", "Plagiarism", "Unauthorized assistance", "Permitted practice", "Independent research"],
      ["You summarize a published study’s findings in your own words. How should you credit the evidence?", "Cite the original source", "Disclose the tool’s role", "Ask the instructor", "Cite the summary instead"],
      ["AI tutoring is allowed. What gives a small nudge while leaving the next step to you?", "Request a hint", "Request a new practice problem", "Request feedback on your reasoning", "Request a key"],
      ["A report supplies a statistic and AI suggests headings. How should you acknowledge each contribution?", "Cite the report and disclose AI help as required", "Cite the AI tool as the source of the statistic", "List the report as the source of both contributions", "Describe the AI help in place of citing the report"],
      ["AI suggests a study for your paper. What should you do before using its finding?", "Read the study and cite it if it supports the claim", "Cite the reference exactly as the AI formatted it", "Check the study title against the topic alone", "Use the AI summary as evidence of the finding"],
    ],
    [
      ["What helps you try the same skill again with different numbers?", "Request a new practice problem", "Request a hint", "Request feedback on your reasoning", "Request a finished submission"],
      ["What is a cited restatement of another writer’s idea in your own language?", "A paraphrase", "A direct quotation", "An original observation", "A fabricated source"],
      ["After reading and setting the source aside, how should you begin a paraphrase?", "Write from your understanding", "Read the original article", "Compare the draft with the source", "Replace only a few words"],
      ["A rule bans AI brainstorming, but a student uses it and discloses it. What rule issue remains?", "Unauthorized assistance", "Plagiarism", "Permitted practice", "Independent research"],
      ["An assignment asks how AI helped organize your ideas. What should you do?", "Disclose the tool’s role", "Cite the original source", "Ask the instructor", "Include a list of research sources"],
    ],
    [
      ["After drafting a paraphrase, what helps confirm that the meaning is preserved?", "Compare the draft with the source", "Read the original article", "Write from your understanding", "Replace only a few words"],
      ["A teacher approves AI flashcards and a student uses them for review. What is this?", "Permitted practice", "Plagiarism", "Unauthorized assistance", "Independent research"],
      ["The instructions do not say whether generated outlines are allowed. What should you do?", "Ask the instructor", "Cite the source", "Disclose the tool’s role", "Follow the policy from another course"],
      ["You already wrote a solution and want to know where your logic went wrong. What should you ask for?", "Request feedback on your reasoning", "Request a hint", "Request a new practice problem", "Request a finished submission"],
      ["AI swaps a few words in a borrowed paragraph. Why does the result still need source credit?", "The original author supplied the idea", "AI now owns the argument", "Only the new wording belongs to the original source", "The tool now owns the argument it rephrased"],
    ],
  ],
  // Work
  [
    [
      ["A tool now sorts incoming requests automatically. What happened to that task?", "Task automation", "Job redesign", "Retraining", "Job augmentation"],
      ["AI summarizes a complaint and a worker decides on a refund. What does this illustrate?", "Augmentation of the worker’s task", "Full automation of the decision", "Elimination of the worker’s role", "Training for an unrelated job"],
      ["What risk do new hires face if software handles every beginner task?", "Fewer chances to practice", "Less exposure to repetitive work", "More time with a mentor", "Greater independence in basic tasks"],
      ["AI saves two minutes on each of 60 requests. What can the employer decide about those two hours?", "Whether to tackle a backlog or reduce paid shifts", "Whether the two hours already count as lost wages", "Whether each worker has earned two extra hours of pay", "Whether the saving proves two jobs were eliminated"],
      ["How can a team learn about unusual cases staff handle every day?", "Involve frontline workers", "Offer paid learning time", "Track workload after launch", "Review average handling times"],
    ],
    [
      ["AI now drafts every report. How could a trainee still practice writing reports?", "Draft one first and compare it with the AI version", "Read the finished AI reports as templates", "Compare how fast two tools produce drafts", "Practice formatting completed AI reports"],
      ["If an hourly wage stays fixed, what change directly lowers weekly earnings when shifts are cut?", "Fewer paid hours", "Demand for the service", "The cost of training", "Higher output"],
      ["How can an employer help workers who cannot study outside their shifts?", "Offer paid learning time", "Review workloads", "Track workload after launch", "Raise the daily production target"],
      ["A clerk trains to move from entering bills to handling disputes. Which term describes preparing for a different role?", "Reskilling", "Upskilling", "Task automation", "Job augmentation"],
      ["AI drafts invoices quickly but staff must correct many totals. What should a trial measure?", "Total time including corrections", "Time until the first draft appears", "Drafts per hour", "Time spent on correct invoices alone"],
    ],
    [
      ["How can managers see whether automation actually reduced pressure on workers?", "Track workload after launch", "Compare draft speeds", "Compare training costs", "Track new subscriptions"],
      ["Which example shows reskilling rather than upskilling?", "A typist trains for a new quality review role", "A clerk learns a shortcut for the same job", "A writer learns to check drafts in the current role", "A cashier practices the current checkout process"],
      ["An AI tool saves time, but a worker’s paid hours fall from 20 to 16 at $15 per hour. What happens to weekly pay?", "It falls by $60", "It rises by $60", "It stays at $300", "It falls by $15"],
      ["AI will take over much of a team’s work. What makes a transfer offer more practical?", "Paid trial shifts in an open role", "A general seminar about workplace trends", "Practice on the duties being automated", "A productivity review"],
      ["Which employer action helps workers prepare for a job change before automation starts?", "Give early notice and arrange relevant training", "Explain the new targets at launch", "Track output per hour before deployment", "Offer a demonstration of the retiring system"],
    ],
  ],
  // Oversight
  [
    [
      ["An advisor checks the evidence behind a course recommendation. What safeguard is this?", "Human review", "Accountability", "Appeal", "Automatic approval"],
      ["A model uses an outdated attendance total. What should be fixed first?", "Correct the input record", "Explain the decision", "Allow an override", "Change the recommendation threshold"],
      ["Which part of an AI tutor’s electricity use happens before students send requests?", "Training the model", "Writing a reply", "Answering follow-up questions", "Writing feedback on a submitted answer"],
      ["What affects how much carbon pollution comes from powering a data center?", "Electricity source", "Local water availability", "Hardware lifetime", "The number of available models"],
      ["What avoids another generation when the same explanation already meets your needs?", "Reuse an existing answer", "Choose a smaller suitable model", "Measure energy use", "Ask for a shorter version"],
    ],
    [
      ["Which activity uses computing power when a student asks an already trained model a question?", "Generating a response", "Training", "Updating labels", "Selecting a model"],
      ["Why can two data centers using the same electricity have different local water impacts?", "Their cooling systems may use different amounts of water", "Each unit of electricity requires the same water volume", "Water use depends on model accuracy alone", "Water demand is fixed by the length of a reply"],
      ["A smaller tool and a larger tool both meet student needs. What evidence supports choosing the smaller one to save energy?", "It uses less measured energy on the same task", "It uses fewer settings during development", "It finishes one unrelated task faster", "It has a lower monthly bill for fewer users"],
      ["What principle requires an organization to take responsibility for its AI decisions?", "Accountability", "Human review", "Appeal", "Automatic approval"],
      ["What helps a family understand why a tool recommended a course?", "Explain the decision", "Correct the input record", "Allow an override", "Show the average model score"],
    ],
    [
      ["How can a team fairly compare the energy demands of two tools that perform the same job?", "Measure resource use per task", "Reuse an existing answer", "Choose a smaller suitable model", "Compare total use across unequal workloads"],
      ["What process lets a student formally challenge an incorrect placement?", "Appeal", "Human review", "Accountability", "Automatic approval"],
      ["What power lets a reviewer reverse an incorrect recommendation?", "Allow an override", "Correct the input record", "Explain the score", "Record the recommendation"],
      ["Why might a data center use water while answering AI requests?", "To cool computing equipment", "To preserve training data between uses", "To regulate demand", "To maintain a constant prediction score"],
      ["What environmental cost occurs before a new AI chip runs its first model?", "Making the chip uses energy and materials", "The chip generates its first response", "Students repeat their questions", "The model answers a year of requests"],
    ],
  ],
]
