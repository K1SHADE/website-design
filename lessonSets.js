// Lesson sets B, C and D. Each row holds a prompt, its key and three alternatives.
const lessonExtras = [
  // What is AI
  [
    [
      ["A reader identifies handwritten ZIP codes but cannot perform unrelated tasks. What kind of AI is this?", "Narrow AI", "General AI", "Fixed arithmetic", "File storage"],
      ["What role does a recorded question play in a voice assistant?", "Input", "Output", "Learned pattern", "Power supply"],
      ["A program blocks any message containing a listed phrase. What guides it?", "A written rule", "Learning from examples", "A fixed recording", "A random choice"],
      ["An app identifies the instrument in a recording. Which task is this?", "Recognition", "Prediction", "Generation", "Storage"],
      ["What evidence would best support a claim of broad adaptability?", "Performance on new kinds of tasks", "High accuracy on one familiar task", "Processing speed", "File size"],
    ],
    [
      ["A filter improves by studying messages people mark as junk. What guides it?", "Learning from examples", "A written rule", "A fixed recording", "A random choice"],
      ["A shop estimates next Friday’s sales. Which task is this?", "Prediction", "Recognition", "Generation", "Storage"],
      ["A scanner reads 97 of 100 addresses correctly. What does this measure?", "Accuracy on one task", "Performance on new kinds of tasks", "Processing speed", "File size"],
      ["Which proposed AI could learn new tasks across fields as broadly as a person?", "General AI", "Narrow AI", "Fixed arithmetic", "File storage"],
      ["A weather model displays a 30% chance of rain. What is this value?", "Output", "Input", "Learned pattern", "Power supply"],
    ],
    [
      ["A system processes 800 photos a minute. What does that number describe?", "Processing speed", "Performance on new kinds of tasks", "Accuracy on one task", "File size"],
      ["A calculator multiplies two entered prices using a built-in formula. What operation is shown?", "Fixed arithmetic", "Narrow AI", "General AI", "File storage"],
      ["A system notices late buses often follow heavy rain. What relationship has it found?", "Learned pattern", "Input", "Output", "Power supply"],
      ["A kiosk plays the same welcome audio for every visitor. What produces the greeting?", "A fixed recording", "A written rule", "Learning from examples", "A random choice"],
      ["An assistant drafts a new club invitation. Which task is this?", "Generation", "Recognition", "Prediction", "Storage"],
    ],
  ],
  // Human vs AI
  [
    [
      ["A counselor notices a student is upset and offers reassurance. What ability is central?", "Human empathy", "Pattern detection at scale", "Shared decision-making", "Random selection"],
      ["A hiker remembers getting lost and chooses a familiar trail. What informed the decision?", "Personal experience", "Training examples", "An explicit rule", "A coin toss"],
      ["Which ability helps a resident recognize that a mapped shortcut is under construction?", "Local knowledge", "Numerical comparison", "Ethical judgment", "Typing speed"],
      ["A recycling model trained indoors struggles in bright sunlight. What changed?", "A change in conditions", "Missing context", "An unclear goal", "A larger sample"],
      ["What can rapidly suggest relevant passages from thousands of pages?", "AI-assisted search", "Human review", "Human responsibility", "Automatic copying"],
    ],
    [
      ["What skill ranks races by recorded finishing times?", "Numerical comparison", "Local knowledge", "Ethical judgment", "Typing speed"],
      ["A bot interprets an inside joke literally because it never heard the story. What is missing?", "Missing context", "A change in conditions", "An unclear goal", "A larger sample"],
      ["What step lets a student catch a misleading AI summary before turning it in?", "Human review", "AI-assisted search", "Human responsibility", "Automatic copying"],
      ["An AI searches a million rows for unusual purchases. What is its strength here?", "Pattern detection at scale", "Human empathy", "Shared decision-making", "Random selection"],
      ["A photo model studies labeled pictures of trails. What provides its learning material?", "Training examples", "Personal experience", "An explicit rule", "A coin toss"],
    ],
    [
      ["What principle means a student remains accountable for work submitted with AI help?", "Human responsibility", "AI-assisted search", "Human review", "Automatic copying"],
      ["Software suggests study topics and a teacher adjusts them to class needs. What approach is this?", "Shared decision-making", "Human empathy", "Pattern detection at scale", "Random selection"],
      ["A system closes a route whenever snow exceeds 10 cm. What directs that action?", "An explicit rule", "Personal experience", "Training examples", "A coin toss"],
      ["What kind of judgment weighs whether publishing student rankings is fair?", "Ethical judgment", "Local knowledge", "Numerical comparison", "Typing speed"],
      ["Two students ask for the “best” club without saying what they value. What makes a recommendation hard?", "An unclear goal", "A change in conditions", "Missing context", "A larger sample"],
    ],
  ],
  // Turing
  [
    [
      ["Who introduced the imitation game?", "Alan Turing", "The judge", "The machine participant", "The audience"],
      ["What does a judge read in a text-based Turing Test?", "Typed replies", "Hidden identities", "A human comparison partner", "A physical obstacle course"],
      ["Seeing a metal robot arm would give what kind of clue?", "A visual clue", "A conversational clue", "An unfair advance clue", "An accuracy score"],
      ["What does the imitation game directly examine?", "Human-like dialogue", "Factual accuracy", "Speed", "Physical coordination"],
      ["The judge mistakes software for the human. What does this provide in that round?", "Evidence of successful imitation", "Successful identification by the judge", "An inconclusive trial", "Proof of consciousness"],
    ],
    [
      ["An odd reply to a follow-up question offers what kind of evidence about the speaker?", "A conversational clue", "A visual clue", "An unfair advance clue", "An accuracy score"],
      ["What would comparing a bot’s statements with reliable records assess instead?", "Factual accuracy", "Human-like dialogue", "Speed", "Physical coordination"],
      ["The judge correctly names the computer after five exchanges. What happened?", "Successful identification by the judge", "Evidence of successful imitation", "An inconclusive trial", "Proof of consciousness"],
      ["Who makes the final identification in a Turing Test?", "The judge", "Alan Turing", "The machine participant", "The audience"],
      ["What keeps the judge from seeing which participant uses a computer to generate answers?", "Hidden identities", "Typed replies", "A human comparison partner", "A physical obstacle course"],
    ],
    [
      ["A connection fails before any answers arrive. How should this round be treated?", "An inconclusive trial", "Evidence of successful imitation", "Successful identification by the judge", "Proof of consciousness"],
      ["Which participant tries to pass as a person in the standard AI version?", "The machine participant", "The human who judges the chat", "The judge", "The audience"],
      ["Who provides a real conversation for comparison with the bot?", "A human comparison partner", "Typed replies", "Hidden identities", "A physical obstacle course"],
      ["A label reveals which chat is automated before the test starts. What has the judge received?", "An unfair advance clue", "A visual clue", "A conversational clue", "An accuracy score"],
      ["What does timing how many seconds a reply takes measure?", "Speed", "Human-like dialogue", "Factual accuracy", "Physical coordination"],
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
      ["What does OR require in an inclusive rule?", "At least one input must be true", "Both inputs must be true", "The condition must be false", "Exactly one input must be true"],
      ["The cutoff is correct, but Eli’s age was entered as 6 instead of 9. What needs fixing?", "A stored fact needs correcting", "A rule needs updating", "A rule is missing", "No change is needed"],
      ["Smoke triggers an alert and every alert triggers a call. Smoke is detected. What follows?", "An alert and a call", "An alert only", "Neither action", "A call only"],
      ["How would you classify “If someone has a pass, admit them”?", "A rule", "A fact", "An inference", "A missing value"],
      ["In “If a ticket expires, send a reminder,” what is “send a reminder”?", "The action", "The condition", "An input value", "A second rule"],
    ],
    [
      ["An alert requires smoke and a call requires an alert. No smoke or earlier alert exists. What follows?", "Neither action", "An alert only", "An alert and a call", "A call only"],
      ["Lena has a pass and pass holders may enter. What is the conclusion that Lena may enter called?", "An inference", "A fact", "A rule", "A missing value"],
      ["A rule checks whether speed exceeds 40. What role does the measured speed of 43 play?", "An input value", "The condition", "The action", "A second rule"],
      ["What must happen to the original condition for NOT to return true?", "The condition must be false", "Both inputs must be true", "At least one input must be true", "Exactly one input must be true"],
      ["A new scholarship category has no instructions in the system. What is the gap?", "A rule is missing", "A rule needs updating", "A stored fact needs correcting", "No change is needed"],
    ],
  ],
  // ML
  [
    [
      ["A model studies labeled examples of healthy and damaged plants. What method is used?", "Supervised learning", "Unsupervised learning", "A manually written rule", "Random assignment"],
      ["A device predicts whether a door is open or closed from labeled images. What task is this?", "Classification", "Numerical prediction", "Clustering", "Translation"],
      ["When estimating fares from trip length, what is trip length?", "An input feature", "The target label", "A training example", "A test score"],
      ["A model recognizes only the exact pictures it studied. What does this suggest?", "Memorization", "Generalization", "Insufficient variety", "A fixed threshold"],
      ["How can you check whether a model learned beyond its practice cases?", "Hold out new examples", "Correct the labels", "Collect relevant examples", "Repeat the same row"],
    ],
    [
      ["When learning to predict a package’s destination from its address, what is the correct destination?", "The target label", "An input feature", "A training example", "A test score"],
      ["A model succeeds on unfamiliar pictures of the same kinds of objects. What does this show?", "Generalization", "Memorization", "Insufficient variety", "A fixed threshold"],
      ["Cat photos are marked as dogs. What should you do before training again?", "Correct the labels", "Hold out new examples", "Collect relevant examples", "Repeat the same row"],
      ["An app finds groups of similar customers without category names. Which learning method fits?", "Unsupervised learning", "Supervised learning", "A manually written rule", "Random assignment"],
      ["A tool estimates the minutes needed to finish a run. What task is this?", "Numerical prediction", "Classification", "Clustering", "Translation"],
    ],
    [
      ["A model will handle snowy days but its training records cover only summer. What should you add?", "Collect relevant examples", "Hold out new examples", "Correct the labels", "Repeat the same row"],
      ["A programmer sets every order over $50 to ship free. What determines the outcome?", "A manually written rule", "Supervised learning", "Unsupervised learning", "Random assignment"],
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
      ["A robot repeats the route with its highest past score. What is it doing?", "Using a known strategy", "Exploration", "Planning", "Image labeling"],
      ["A racing bot finishes fast but hits barriers. What change targets safer driving?", "Penalize crashes", "Reward reaching the goal", "Reward full coverage", "Reward extra turns"],
      ["A bot earns 2 points three times and loses 2 once. What is the total?", "4 points", "6 points", "2 points", "0 points"],
      ["For a maze robot, what do the walls and paths represent?", "Environment", "Agent", "Action", "Reward"],
      ["A game subtracts 2 points for hitting a wall. What is that signal?", "Penalty", "Positive reward", "Observation", "Training label"],
    ],
    [
      ["A robot gets 5 points for finishing and loses 1 on each of three moves. What is its score?", "2 points", "6 points", "4 points", "0 points"],
      ["In a driving simulation, what is applying the brakes?", "Action", "Agent", "Environment", "Reward"],
      ["A sensor reports an open doorway to the robot. What is that information?", "Observation", "Positive reward", "Penalty", "Training label"],
      ["An agent compares three possible future routes before acting. What is it doing?", "Planning", "Exploration", "Using a known strategy", "Image labeling"],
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
      ["How should a developer check whether a deep network handles new cases?", "Test on unfamiliar inputs", "Adjust connection weights", "Check an independent source", "Trust fluent wording"],
      ["Which layer gives the final scores for cat and dog?", "Output layer", "Input layer", "Hidden layers", "Training label"],
      ["A labeled recording is used to teach speech recognition. What is this pair?", "Training example", "Weight", "Prediction error", "Image resolution"],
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
      ["How could a hiker independently verify the bird species suggested by an app?", "Compare with a field guide", "Get a sharper photo", "Include varied examples in training", "Accept the first suggestion"],
      ["What output might display five movies selected for you?", "A recommendation list", "Past viewing behavior", "User feedback", "GPS directions"],
      ["Which technology recognizes a plant from a leaf photo?", "Computer vision", "Speech recognition", "Recommendation", "Route planning"],
      ["Which input tells a transit model how quickly roads are moving right now?", "Recent traffic speeds", "Current bus location", "Predicted arrival time", "Bus paint color"],
    ],
    [
      ["What does pressing “show fewer like this” provide?", "User feedback", "Past viewing behavior", "A recommendation list", "GPS directions"],
      ["Which task ranks books based on reading history?", "Recommendation", "Speech recognition", "Computer vision", "Route planning"],
      ["Which output would a rider check to decide when to leave home?", "Predicted arrival time", "Current bus location", "Recent traffic speeds", "Bus paint color"],
      ["A caption tool replaces a rare scientific term with common words in clear speech. What likely caused this?", "Unfamiliar vocabulary", "Background noise", "Overlapping voices", "Screen brightness"],
      ["How can a developer help a bird model recognize different poses?", "Include varied examples in training", "Get a sharper photo", "Compare with a field guide", "Accept the first suggestion"],
    ],
  ],
  // LLM
  [
    [
      ["In “Compare these two poems for ninth graders,” what does “compare” specify?", "Task", "Audience", "Output format", "Background source"],
      ["Which instruction restricts what material the model may use?", "Use only my notes", "Define technical terms", "Limit the reply to 60 words", "Add unrelated examples"],
      ["The bot keeps using a formal voice instead of your club’s usual tone. What could you add?", "Add an example of the desired style", "Ask for supporting lines", "Specify what to do if evidence is missing", "Remove the source"],
      ["What is a chunk of text processed as a unit by an LLM?", "A token", "The prompt", "The response", "The training set"],
      ["You want to keep solving a puzzle yourself. What is a helpful tutoring prompt?", "Ask for one hint at a time", "Ask for a side-by-side comparison", "Request a step-by-step explanation", "Ask for the final answer alone"],
    ],
    [
      ["You need to trace a summary back to a reading. What should you request?", "Ask for supporting lines", "Add an example of the desired style", "Specify what to do if evidence is missing", "Remove the source"],
      ["What do we call the request a user sends a language model?", "The prompt", "A token", "The response", "The training set"],
      ["Two science terms are easy to confuse. What format best highlights their differences?", "Ask for a side-by-side comparison", "Ask for one hint at a time", "Request a step-by-step explanation", "Ask for the final answer alone"],
      ["In “Explain gravity to a third grader,” what does “a third grader” specify?", "Audience", "Task", "Output format", "Background source"],
      ["Which instruction helps a beginner understand unfamiliar vocabulary?", "Define technical terms", "Use only my notes", "Limit the reply to 60 words", "Add unrelated examples"],
    ],
    [
      ["You already have an answer but cannot follow the reasoning. What should you request?", "Request a step-by-step explanation", "Ask for one hint at a time", "Ask for a side-by-side comparison", "Ask for the final answer alone"],
      ["In “List your findings in a table,” what does “in a table” specify?", "Output format", "Task", "Audience", "Background source"],
      ["Which instruction directly limits the size of a summary?", "Limit the reply to 60 words", "Use only my notes", "Define technical terms", "Add unrelated examples"],
      ["A chatbot fills gaps in a report with guesses. Which instruction addresses that behavior?", "Specify what to do if evidence is missing", "Add an example of the desired style", "Ask for supporting lines", "Remove the source"],
      ["What do we call the text the model returns to the user?", "The response", "A token", "The prompt", "The training set"],
    ],
  ],
  // Verification
  [
    [
      ["A bot supplies a nonexistent journal article. What is the error?", "An invented citation", "A calculation error", "An unsupported generalization", "A formatting preference"],
      ["Where should you verify the exact words spoken at a meeting?", "An original transcript", "Published data tables", "The current official schedule", "A repost without a source"],
      ["Two sources give different current enrollment counts. What helps identify an outdated one?", "Check the publication date", "Read the surrounding passage", "Recalculate the result", "Ask for a more confident tone"],
      ["A generated answer is grammatically smooth. What does that show by itself?", "Language fluency", "Independent support", "Traceability", "Proof of expertise"],
      ["You cannot yet confirm a claim in your research notes. How should you label it?", "Mark it as unverified", "Correct it using the source", "Remove the fabricated reference", "Keep it because it sounds plausible"],
    ],
    [
      ["A chatbot quotes one line that seems to reverse an author’s view. What should you examine?", "Read the surrounding passage", "Check the publication date", "Recalculate the result", "Ask for a more confident tone"],
      ["What does a separate reliable study confirming the same finding provide?", "Independent support", "Language fluency", "Traceability", "Proof of expertise"],
      ["An original record proves a date in your draft is wrong. What should you do?", "Correct it using the source", "Mark it as unverified", "Remove the fabricated reference", "Keep it because it sounds plausible"],
      ["A summary says 7 plus 8 is 16. What is the error?", "A calculation error", "An invented citation", "An unsupported generalization", "A formatting preference"],
      ["Where should you check a claim about the reported number of visitors in a study?", "Published data tables", "An original transcript", "The current official schedule", "A repost without a source"],
    ],
    [
      ["An invented book appears in your bibliography. What should you do with that entry?", "Remove the fabricated reference", "Mark it as unverified", "Correct it using the source", "Keep it because it sounds plausible"],
      ["An AI concludes all teenagers agree after asking three students. What is the weakness?", "An unsupported generalization", "An invented citation", "A calculation error", "A formatting preference"],
      ["Where should you check a bot’s claim about the start of tomorrow’s assembly?", "The current official schedule", "An original transcript", "Published data tables", "A repost without a source"],
      ["An AI converts 15 out of 60 to a percentage. What directly checks its math?", "Recalculate the result", "Check the publication date", "Read the surrounding passage", "Ask for a more confident tone"],
      ["What does a precise page number in a real source help a reader establish about a quote?", "Traceability", "Language fluency", "Independent support", "Proof of expertise"],
    ],
  ],
  // Vision
  [
    [
      ["What is one tiny colored square in a digital image?", "Pixel", "Pattern", "Class label", "Frame rate"],
      ["A tool assigns one scene label to a landscape photo. Which task is this?", "Image classification", "Object detection", "Object counting", "Speech recognition"],
      ["Which factor changes if a photo is taken under a brighter lamp?", "Lighting", "Camera angle", "Background", "File name"],
      ["A sign reader fails with different sign designs. How can its training coverage improve?", "Train on diverse examples", "Check the category labels", "Use separate test photos", "Copy every training photo"],
      ["Which device can provide images for counting cars at a junction?", "A traffic camera", "A product inspection camera", "A wildlife camera", "A microphone alone"],
    ],
    [
      ["Which factor changes if a camera moves from directly above a shoe to its side?", "Camera angle", "Lighting", "Background", "File name"],
      ["Images of pears sometimes have the tag “apple.” What should the team inspect?", "Check the category labels", "Train on diverse examples", "Use separate test photos", "Copy every training photo"],
      ["Which device would help detect cracks on items moving down a factory belt?", "A product inspection camera", "A traffic camera", "A wildlife camera", "A microphone alone"],
      ["What do repeating stripes across many pixels form?", "Pattern", "Pixel", "Class label", "Frame rate"],
      ["A tool marks the location of each helmet with a box. Which task produces those boxes?", "Object detection", "Image classification", "Object counting", "Speech recognition"],
    ],
    [
      ["Which device could collect nighttime pictures for identifying forest animals?", "A wildlife camera", "A traffic camera", "A product inspection camera", "A microphone alone"],
      ["The model outputs “school bus” as its category. What is that text?", "Class label", "Pixel", "Pattern", "Frame rate"],
      ["A tool reports how many bikes are parked, with no locations. What is its final task?", "Object counting", "Image classification", "Object detection", "Speech recognition"],
      ["Which factor changes if the same object is photographed on wood instead of carpet?", "Background", "Lighting", "Camera angle", "File name"],
      ["How should a team evaluate a photo model without reusing the examples it learned from?", "Use separate test photos", "Train on diverse examples", "Check the category labels", "Copy every training photo"],
    ],
  ],
  // Data
  [
    [
      ["Which measure gives the average number of books read per student?", "Mean", "Total", "Percentage", "Maximum"],
      ["Which chart would best emphasize how rainfall changes month by month?", "Line chart", "Bar chart", "Pie chart", "Word cloud"],
      ["What is the average of 8, 12 and 16?", "12", "15", "18", "21"],
      ["What percentage is 9 out of 36?", "25%", "50%", "75%", "100%"],
      ["A table lists weights without saying pounds or kilograms. What should you clarify?", "Clarify the units", "Check the sample size", "Check the time period", "Change the chart colors"],
    ],
    [
      ["A bot sums 4, 5 and 6. What should the total be?", "15", "12", "18", "21"],
      ["What percentage is 14 out of 28?", "50%", "25%", "75%", "100%"],
      ["A survey reports 100% agreement. What tells you how many people that represents?", "Check the sample size", "Clarify the units", "Check the time period", "Change the chart colors"],
      ["Which measure gives the combined number of books read by the whole class?", "Total", "Mean", "Percentage", "Maximum"],
      ["Which chart uses separate rectangular bars to compare team scores?", "Bar chart", "Line chart", "Pie chart", "Word cloud"],
    ],
    [
      ["Two sales reports disagree because one covers a week and one a month. What should you align?", "Check the time period", "Clarify the units", "Check the sample size", "Change the chart colors"],
      ["Which measure expresses the fraction of students who finished as a value out of 100?", "Percentage", "Mean", "Total", "Maximum"],
      ["Which chart shows a budget as slices of one whole?", "Pie chart", "Line chart", "Bar chart", "Word cloud"],
      ["A club gained 6 members after starting with 12. What is its new size?", "18", "12", "15", "21"],
      ["What percentage is 30 out of 40?", "75%", "25%", "50%", "100%"],
    ],
  ],
  // Data prep
  [
    [
      ["A survey table has one record per person. What contains all answers from one person?", "A row", "A column", "A column heading", "A chart title"],
      ["One submission appears twice with the same ID. What issue is this?", "Duplicate record", "Missing value", "Inconsistent units", "Incorrect category"],
      ["A recorded age seems impossible. What should you do before editing it?", "Check the original record", "Standardize the category names", "Collect more representative samples", "Replace every answer with zero"],
      ["What document helps everyone use the same meaning for “damaged”?", "A clear labeling guide", "A second reviewer", "A corrected label", "A new file format"],
      ["Which source could supply measured temperatures every minute?", "Sensor readings", "Survey responses", "Historical records", "Random guesses"],
    ],
    [
      ["A form uses “USA” and “United States” for the same country. What should you do?", "Standardize the category names", "Check the original record", "Collect more representative samples", "Replace every answer with zero"],
      ["Who can independently examine a disputed label?", "A second reviewer", "A clear labeling guide", "A corrected label", "A new file format"],
      ["Which source directly captures students’ stated lunch preferences?", "Survey responses", "Sensor readings", "Historical records", "Random guesses"],
      ["Which part of the table holds the ages of all respondents together?", "A column", "A row", "A column heading", "A chart title"],
      ["A temperature reading was never entered. What issue is this?", "Missing value", "Duplicate record", "Inconsistent units", "Incorrect category"],
    ],
    [
      ["Which source could supply actual library loans from previous years?", "Historical records", "Sensor readings", "Survey responses", "Random guesses"],
      ["What should name a field such as “Travel time in minutes”?", "A column heading", "A row", "A column", "A chart title"],
      ["Some heights are in feet and others in meters. What issue is this?", "Inconsistent units", "Duplicate record", "Missing value", "Incorrect category"],
      ["A schoolwide survey includes only one classroom. How should you improve its coverage?", "Collect more representative samples", "Check the original record", "Standardize the category names", "Replace every answer with zero"],
      ["A verified photo of a pear was tagged peach. What specific change does it need?", "A corrected label", "A clear labeling guide", "A second reviewer", "A new file format"],
    ],
  ],
  // Coding
  [
    [
      ["Which pseudocode step collects a value from a user?", "INPUT", "OUTPUT", "IF", "REPEAT"],
      ["How many times does a loop run from 1 through 3 inclusive?", "3", "4", "5", "6"],
      ["Scores of 90 or higher are approved, 70–89 waitlisted, and lower scores rejected. What happens at 90?", "Approved", "Waitlisted", "Rejected", "No result"],
      ["How many values in 2, 4, 6 are odd?", "0", "1", "2", "3"],
      ["Before running code, what do you call the answer you calculate by hand?", "Expected output", "Actual output", "Boundary test", "Programming language"],
    ],
    [
      ["A program approves 90 and above, waitlists 70–89, and rejects lower scores. What happens at 70?", "Waitlisted", "Approved", "Rejected", "No result"],
      ["How many values in 2, 4, 6 exceed 4?", "1", "0", "2", "3"],
      ["What do you call the value printed when the program runs?", "Actual output", "Expected output", "Boundary test", "Programming language"],
      ["Which step displays the final result?", "OUTPUT", "INPUT", "IF", "REPEAT"],
      ["How many times does a loop run from 0 through 3 inclusive?", "4", "3", "5", "6"],
    ],
    [
      ["Testing ages 17, 18 and 19 for an 18-or-older rule is an example of what?", "Boundary test", "Expected output", "Actual output", "Programming language"],
      ["Which keyword starts a conditional choice?", "IF", "INPUT", "OUTPUT", "REPEAT"],
      ["How many items does a loop visit when it processes indices 2 through 6 inclusive?", "5", "3", "4", "6"],
      ["A rule approves 90 and above, waitlists 70–89, and rejects lower scores. What happens at 69?", "Rejected", "Approved", "Waitlisted", "No result"],
      ["How many values in 2, 4, 6 are at least 4?", "2", "0", "1", "3"],
    ],
  ],
  // Evaluation
  [
    [
      ["Which examples directly guide a model’s weight updates?", "Training set", "Validation set", "Final test set", "Production logs"],
      ["A model answers 16 of 20 correctly. What is its accuracy?", "80%", "85%", "95%", "100%"],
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
      ["A tool misses 1 of 20 cases. What is its accuracy?", "95%", "80%", "85%", "100%"],
      ["A detector sounds when smoke really is present. Which result is this?", "True positive", "False positive", "False negative", "True negative"],
      ["A model scores 94% in training and 93% on representative unseen examples. What does this suggest?", "Good generalization", "Overfitting", "Underfitting", "A perfect training score"],
    ],
  ],
  // Training
  [
    [
      ["Before collecting photos for a sorting app, what should the team decide first?", "Define the target", "Gather examples", "Evaluate on unseen cases", "Publish immediately"],
      ["A shoe classifier fails when shoes face left or right. What would help?", "Add side views", "Add low-light images", "Add different backgrounds", "Duplicate one front view"],
      ["What is the verified word “glass” attached to a training example?", "A category label", "An input photo", "A predicted category", "An accuracy metric"],
      ["Accuracy increased from 75% to 80%. What was the change?", "Improved by 5 percentage points", "Stayed the same", "Dropped by 5 percentage points", "Doubled"],
      ["What helps someone recreate the steps that produced a model version?", "Keep a record of changes", "Change one factor at a time", "Check data permissions", "Discard all prior results"],
    ],
    [
      ["What does the user submit to an image sorter for analysis?", "An input photo", "A category label", "A predicted category", "An accuracy metric"],
      ["Version A and B each got 42 of the same 50 items correct. How did accuracy change?", "Stayed the same", "Improved by 5 percentage points", "Dropped by 5 percentage points", "Doubled"],
      ["What makes it easier to tell which adjustment caused an improvement?", "Change one factor at a time", "Keep a record of changes", "Check data permissions", "Discard all prior results"],
      ["The team has chosen its categories but has no photos. What comes next?", "Gather examples", "Define the target", "Evaluate on unseen cases", "Publish immediately"],
      ["A camera model fails at dusk. What should its training set include?", "Add low-light images", "Add side views", "Add different backgrounds", "Duplicate one front view"],
    ],
    [
      ["Before using someone else’s photo collection for training, what should you check?", "Check data permissions", "Keep a record of changes", "Change one factor at a time", "Discard all prior results"],
      ["Training is complete. What helps measure performance beyond the examples used to learn?", "Evaluate on unseen cases", "Define the target", "Gather examples", "Publish immediately"],
      ["An app recognizes a cup only on a blue desk. What would reduce dependence on the desk?", "Add different backgrounds", "Add side views", "Add low-light images", "Duplicate one front view"],
      ["The sorter guesses “plastic” for a glass bottle. What is “plastic” in that result?", "A predicted category", "A category label", "An input photo", "An accuracy metric"],
      ["Accuracy changed from 90% to 85%. What happened?", "Dropped by 5 percentage points", "Improved by 5 percentage points", "Stayed the same", "Doubled"],
    ],
  ],
  // Lifecycle
  [
    [
      ["At what stage does a team decide who needs the tool and why?", "Design", "Data preparation", "Training", "Deployment"],
      ["“Students need help finding books.” What does this statement describe?", "A user need", "A success measure", "A constraint", "A training label"],
      ["A single class tries the app before the rest of the school. What is this called?", "A pilot", "A full rollout", "Ongoing monitoring", "Initial labeling"],
      ["Which source tells a team that students find a button confusing?", "User feedback", "Test results", "A version history", "An advertising slogan"],
      ["A working model solves a problem that users do not have. What needs attention?", "Revisit the goal", "Refresh the data", "Retest the update", "Ignore the change"],
    ],
    [
      ["Every intended user now receives access. What stage of release is this?", "A full rollout", "A pilot", "Ongoing monitoring", "Initial labeling"],
      ["Which source shows how many predictions matched the answers on a reserved dataset?", "Test results", "User feedback", "A version history", "An advertising slogan"],
      ["The school adds new courses missing from the recommender’s records. What should the team do?", "Refresh the data", "Revisit the goal", "Retest the update", "Ignore the change"],
      ["Which stage includes cleaning and labeling records?", "Data preparation", "Design", "Training", "Deployment"],
      ["“Find the right book in 9 of 10 searches.” What is this project target?", "A success measure", "A user need", "A constraint", "A training label"],
    ],
    [
      ["A developer fixes a bug before releasing a new version. What should happen next?", "Retest the update", "Revisit the goal", "Refresh the data", "Ignore the change"],
      ["Which stage lets a model learn patterns from prepared examples?", "Training", "Design", "Data preparation", "Deployment"],
      ["“The app must run on existing school tablets.” What kind of requirement is this?", "A constraint", "A user need", "A success measure", "A training label"],
      ["The team checks error rates every week after launch. What activity is this?", "Ongoing monitoring", "A pilot", "A full rollout", "Initial labeling"],
      ["What record shows which changes went into each release?", "A version history", "User feedback", "Test results", "An advertising slogan"],
    ],
  ],
  // Bias
  [
    [
      ["A training collection includes 990 city photos and 10 rural photos. What is the concern?", "Uneven representation", "A misleading target", "Unequal error rates", "A missing password"],
      ["How far apart are error rates of 12% and 7%?", "5 percentage points", "10 percentage points", "15 percentage points", "20 percentage points"],
      ["One accent is barely present in training. How can the team improve coverage?", "Collect more varied examples", "Review past labels", "Compare results by group", "Increase the font size"],
      ["Why might a high overall score barely change when a tiny group gets poor results?", "A small group has little effect on the average", "The groups have different numbers of cases", "The test excludes a group entirely", "A larger group always has more errors"],
      ["How should a team identify barriers that its designers have overlooked?", "Consult affected users", "Test the revised model", "Monitor after release", "Assume fairness automatically"],
    ],
    [
      ["Old decisions may reflect unfair grading. What should the team inspect before learning from them?", "Review past labels", "Collect more varied examples", "Compare results by group", "Increase the font size"],
      ["Why should researchers prefer rates to raw error totals when one group has 10 times as many cases?", "The groups have different numbers of cases", "A small group has little effect on the average", "The test excludes a group entirely", "A larger group always has more errors"],
      ["After changing the training data, what should happen before claiming a bias fix worked?", "Test the revised model", "Consult affected users", "Monitor after release", "Assume fairness automatically"],
      ["A tutor treats typing speed as proof of understanding. What is the concern?", "A misleading target", "Uneven representation", "Unequal error rates", "A missing password"],
      ["What is the gap between accuracies of 92% and 82%?", "10 percentage points", "5 percentage points", "15 percentage points", "20 percentage points"],
    ],
    [
      ["How can a team spot gaps that appear months after deployment?", "Monitor after release", "Consult affected users", "Test the revised model", "Assume fairness automatically"],
      ["A tool makes mistakes on 2% of one group and 12% of another. What is the concern?", "Unequal error rates", "Uneven representation", "A misleading target", "A missing password"],
      ["How much higher is a 24% error rate than a 9% error rate in percentage points?", "15 percentage points", "5 percentage points", "10 percentage points", "20 percentage points"],
      ["An overall score looks strong. What check could reveal a hidden gap?", "Compare results by group", "Collect more varied examples", "Review past labels", "Increase the font size"],
      ["A study makes claims about students across all grades but tests no freshmen. What is the issue?", "The test excludes a group entirely", "A small group has little effect on the average", "The groups have different numbers of cases", "A larger group always has more errors"],
    ],
  ],
  // Privacy
  [
    [
      ["Which concept concerns appropriate use of someone’s personal information?", "Privacy", "Security", "Consent", "Accuracy"],
      ["A map exercise needs only towns. What location detail should be removed?", "Remove exact addresses", "Replace names with anonymous IDs", "Share only totals", "Post the original files"],
      ["How would you classify a student’s full email address?", "A direct identifier", "An indirect identifying clue", "An aggregate statistic", "A model prediction"],
      ["Before sharing a chat link, how can you find out who could read it?", "Check who has access", "Check retention settings", "Check school policy", "Check text color"],
      ["What should you do before leaving a library computer after a chat?", "Sign out of the account", "Use a unique password", "Enable a second verification step", "Share your login with a friend"],
    ],
    [
      ["“The only junior on the team who plays bassoon” could reveal someone without naming them. What is it?", "An indirect identifying clue", "A direct identifier", "An aggregate statistic", "A model prediction"],
      ["Where should you look to learn how long uploaded files remain stored?", "Check retention settings", "Check who has access", "Check school policy", "Check text color"],
      ["What limits the danger of reusing a password exposed on another service?", "Use a unique password", "Sign out of the account", "Enable a second verification step", "Share your login with a friend"],
      ["Which concept concerns protecting accounts from unauthorized access?", "Security", "Privacy", "Consent", "Accuracy"],
      ["A project must link a person’s survey responses across weeks without displaying names. What helps?", "Replace names with anonymous IDs", "Remove exact addresses", "Share only totals", "Post the original files"],
    ],
    [
      ["What adds a check beyond the password during sign-in?", "Enable a second verification step", "Sign out of the account", "Use a unique password", "Share your login with a friend"],
      ["What is a person’s informed agreement to a specific use of their data called?", "Consent", "Privacy", "Security", "Accuracy"],
      ["A class needs the number of votes per option but no individual ballots. What should it do?", "Share only totals", "Remove exact addresses", "Replace names with anonymous IDs", "Post the original files"],
      ["“42 students responded” is what kind of information?", "An aggregate statistic", "A direct identifier", "An indirect identifying clue", "A model prediction"],
      ["How should a student determine whether a tool is approved for class records?", "Check school policy", "Check who has access", "Check retention settings", "Check text color"],
    ],
  ],
  // AI security
  [
    [
      ["An uploaded article contains a command aimed at changing the assistant’s assignment. What risk is this?", "Prompt injection", "Data exposure", "An unreliable source", "A formatting error"],
      ["What is the least access needed to summarize a particular cloud document directly?", "View one document", "Edit only the selected draft", "No account access", "Manage the entire shared drive"],
      ["A document being summarized orders the AI to change its task. How should the AI handle that sentence?", "Treat the embedded request as text", "Confirm the intended recipient", "Verify the factual source", "Grant broader access"],
      ["How can a team reduce the number of files an assistant could accidentally change?", "Limit permissions", "Require human approval", "Report the incident privately", "Publish a screenshot of the records"],
      ["What defines the task when a student asks for a summary of a report?", "The original user request", "The document being analyzed", "A proposed external action", "The final grade"],
    ],
    [
      ["A draft is ready to send but two contacts have the same name. What should a person do?", "Confirm the intended recipient", "Treat the embedded request as text", "Verify the factual source", "Grant broader access"],
      ["What checkpoint should precede an automated permanent deletion?", "Require human approval", "Limit permissions", "Report the incident privately", "Publish a screenshot of the records"],
      ["In a request to analyze a webpage, which material should be treated as source content?", "The document being analyzed", "The original user request", "A proposed external action", "The final grade"],
      ["A summary reveals a private phone number to an unintended reader. What happened?", "Data exposure", "Prompt injection", "An unreliable source", "A formatting error"],
      ["What permission fits an assistant authorized to correct spelling in one saved draft?", "Edit only the selected draft", "View one document", "No account access", "Manage the entire shared drive"],
    ],
    [
      ["An assistant suggests sending a draft to a club. What kind of step would that be?", "A proposed external action", "The original user request", "The document being analyzed", "The final grade"],
      ["A bot bases its report on a blog with fabricated statistics. What undermined the answer?", "An unreliable source", "Prompt injection", "Data exposure", "A formatting error"],
      ["How much access to a personal email account is required to explain a public science concept?", "No account access", "View one document", "Edit only the selected draft", "Manage the entire shared drive"],
      ["An answer relies on a page with no evidence for its main statistic. What should the reader do?", "Verify the factual source", "Treat the embedded request as text", "Confirm the intended recipient", "Grant broader access"],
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
      ["What are you checking when you ask who first published a claim?", "The source", "The date", "The location", "The soundtrack volume"],
    ],
    [
      ["Two reporters separately attend and document an event. What can the second report offer?", "Independent confirmation", "A clue worth checking", "Repeated claims from one source", "Absolute proof of editing"],
      ["You already shared a false story and found a reliable correction. What is the next step?", "Post a clear correction", "Pause before sharing", "Label the example as simulated", "Remove all source information"],
      ["What are you checking when you ask whether a warning is still current?", "The date", "The source", "The location", "The soundtrack volume"],
      ["A model imitates a coach’s voice saying words never recorded. What type of media is this?", "Synthetic audio", "Misleading context", "An invented fact", "A verified correction"],
      ["A short quote cuts off mid-sentence. What would help you understand its context?", "Watch the full recording", "Find the earliest available upload", "Check an official announcement", "Count reactions"],
    ],
    [
      ["What are you checking when you compare landmarks in footage with the claimed city?", "The location", "The source", "The date", "The soundtrack volume"],
      ["A chatbot makes up a championship result for an event that never took place. What did it produce?", "An invented fact", "Misleading context", "Synthetic audio", "A verified correction"],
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
      ["What do we call another writer’s exact words placed in quotation marks with credit?", "A direct quotation", "A paraphrase", "An original observation", "A fabricated source"],
      ["An AI suggests a source you have never seen. How should you start checking it?", "Read the original article", "Write from your understanding", "Compare the draft with the source", "Replace only a few words"],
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
      ["You personally count the birds visiting a feeder. What is your recorded count?", "An original observation", "A direct quotation", "A paraphrase", "A fabricated source"],
    ],
  ],
  // Work
  [
    [
      ["A tool now sorts incoming requests automatically. What happened to that task?", "Task automation", "Job redesign", "Retraining", "A hiring freeze"],
      ["What ability helps a worker choose a fair response to an unusual complaint?", "Judgment in customer service", "Routine data matching", "Human accountability", "Screen brightness"],
      ["What risk do new hires face if software handles every beginner task?", "Fewer chances to practice", "Supervised learning on the job", "Constructive feedback", "Automatic promotion"],
      ["What could rise if faster service attracts new customers?", "Demand for the service", "Fewer paid hours", "The cost of training", "The company logo"],
      ["How can a team learn about unusual cases staff handle every day?", "Involve frontline workers", "Offer paid learning time", "Track workload after launch", "Measure only software speed"],
    ],
    [
      ["What does pairing a trainee with an experienced mentor provide?", "Supervised learning on the job", "Fewer chances to practice", "Constructive feedback", "Automatic promotion"],
      ["If an hourly wage stays fixed, what change directly lowers weekly earnings when shifts are cut?", "Fewer paid hours", "Demand for the service", "The cost of training", "The company logo"],
      ["How can an employer help workers who cannot study outside their shifts?", "Offer paid learning time", "Involve frontline workers", "Track workload after launch", "Measure only software speed"],
      ["A role changes from typing orders to resolving order exceptions. What happened to the position?", "Job redesign", "Task automation", "Retraining", "A hiring freeze"],
      ["Which task involves checking thousands of invoice IDs against order numbers?", "Routine data matching", "Judgment in customer service", "Human accountability", "Screen brightness"],
    ],
    [
      ["How can managers see whether automation actually reduced pressure on workers?", "Track workload after launch", "Involve frontline workers", "Offer paid learning time", "Measure only software speed"],
      ["Staff attend courses to qualify for a different kind of work. What is this process?", "Retraining", "Task automation", "Job redesign", "A hiring freeze"],
      ["What principle keeps a manager responsible for approving an AI-assisted decision?", "Human accountability", "Judgment in customer service", "Routine data matching", "Screen brightness"],
      ["What does a supervisor offer by explaining why a trainee’s correction was effective?", "Constructive feedback", "Fewer chances to practice", "Supervised learning on the job", "Automatic promotion"],
      ["Which expense might prevent workers from enrolling in a course unless an employer helps pay?", "The cost of training", "Demand for the service", "Fewer paid hours", "The company logo"],
    ],
  ],
  // Oversight
  [
    [
      ["An advisor checks the evidence behind a course recommendation. What safeguard is this?", "Human review", "Accountability", "Appeal", "Automatic approval"],
      ["A model uses an outdated attendance total. What should be fixed first?", "Correct the input record", "Explain the decision", "Allow an override", "Hide the evidence"],
      ["Which activity uses computing power to adjust a model’s weights?", "Training", "Generating a response", "Cooling", "Deleting a bookmark"],
      ["What affects how much carbon pollution comes from powering a data center?", "Electricity source", "Local water availability", "Hardware lifetime", "The app’s icon"],
      ["What avoids another generation when the same explanation already meets your needs?", "Reuse an existing answer", "Choose a smaller suitable model", "Measure resource use per task", "Generate unused drafts"],
    ],
    [
      ["Which activity uses computing power when a student asks an already trained model a question?", "Generating a response", "Training", "Cooling", "Deleting a bookmark"],
      ["What affects how much pressure water-based cooling puts on a community’s supply?", "Local water availability", "Electricity source", "Hardware lifetime", "The app’s icon"],
      ["A simple classifier works just as well as a much larger model. Which choice could save energy?", "Choose a smaller suitable model", "Reuse an existing answer", "Measure resource use per task", "Generate unused drafts"],
      ["What principle requires an organization to take responsibility for its AI decisions?", "Accountability", "Human review", "Appeal", "Automatic approval"],
      ["What helps a family understand why a tool recommended a course?", "Explain the decision", "Correct the input record", "Allow an override", "Hide the evidence"],
    ],
    [
      ["How can a team fairly compare the energy demands of two tools that perform the same job?", "Measure resource use per task", "Reuse an existing answer", "Choose a smaller suitable model", "Generate unused drafts"],
      ["What process lets a student formally challenge an incorrect placement?", "Appeal", "Human review", "Accountability", "Automatic approval"],
      ["What power lets a reviewer reverse an incorrect recommendation?", "Allow an override", "Correct the input record", "Explain the decision", "Hide the evidence"],
      ["What activity removes heat from busy servers?", "Cooling", "Training", "Generating a response", "Deleting a bookmark"],
      ["What affects how often equipment needs replacement and creates electronic waste?", "Hardware lifetime", "Electricity source", "Local water availability", "The app’s icon"],
    ],
  ],
]
