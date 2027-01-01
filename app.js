const $=s=>document.querySelector(s),modal=$('dialog'),panel=$('#panel')
const paths={
ranks:"M8 21H3V10H8M8 21V4H16V21ZM16 13H21V21H16",
calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2M7 3v4m10-4v4M3 10h18M9 15l2 2 4-4',
book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
practice:'M2 10v4m3-7v10m3-12v14m8-14v14m3-12v10m3-7v4M8 12h8',
shop:'M3 9l2-6h14l2 6M3 9q3 6 6 0 3 6 6 0 3 6 6 0M4 12v9h16v-9M10 21v-6h4v6',
search:'M17 17l5 5M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
gear:'M10 2h4l1 3 2 1 3-.5 2 3.5-2 2v2l2 2-2 3.5-3-.5-2 1-1 3h-4l-1-3-2-1-3 .5L2 15l2-2v-2L2 9l2-3.5 3 .5 2-1ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
close:'M5 5l14 14M19 5L5 19',down:'M6 9l6 6 6-6',check:'M4 12l5 5L20 6',play:'M6 4v16l14-8Z',
lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 15v2'}
const icon=k=>`<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`
document.querySelectorAll('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',drawings[b.dataset.icon]?draw(b.dataset.icon):icon(b.dataset.icon)))
const chapters=['AI Fundamentals','Practical AI Tools','AI Ethics']
const routes=['fundamentals','practical-tools','ethics']
const maps=[[0,1,2,3,4,5,6,7,24],[8,9,10,11,12,13,14,15,16,25],[17,18,19,20,21,22,23,26]]
const lessons=['What is AI?','Human vs. Artificial Intelligence','The Turing Test','Rules, Representation & Reasoning','Machine Learning','Reinforcement Learning & Agents','Neural Networks & LLMs','AI in Everyday Life','LLMs & Prompt Writing','Hallucinations & Verification','Computer Vision','Interpreting Data','Data Quality & Preparation','Pseudocode & AI Coding','Testing & Evaluating Models','Training Your Own AI','The AI Development Lifecycle','Bias in AI','Privacy & Security','AI Security & Cyber Threats','Misinformation & Deepfakes','Plagiarism & Responsible AI','AI & Job Security','Oversight & Environmental Impact']
// Two checks per deck. The correct choice comes first before shuffling.
const checks=`Why is a chess engine an example of narrow AI?|It specializes in one task|It can learn any profession|It never makes mistakes|It uses only a small amount of memory
Which filter learns from examples?|One trained on previously flagged messages|One that blocks a fixed word list|One that rejects messages longer than 500 characters|One that checks a sender against a manual blocklist
What can a person bring to an AI recommendation?|Context the system may have missed|A guarantee of perfect accuracy|The ability to process every record instantly|An automatic update to the model’s training data
How could a teacher and AI divide up feedback?|AI finds common errors and the teacher decides what to reteach|AI decides every grade without review|The teacher assumes every suggestion is true|Have AI choose the learning goals before the teacher reads the work
What is the judge trying to do in the Turing Test?|Tell a human from a machine through messages|Measure a robot’s walking speed|Find the machine with the most memory|Measure how quickly the computer calculates
A chatbot fools a judge. What does this show?|It can imitate human conversation in that exchange|It has developed real feelings about the person judging it|Its facts are always accurate|The chatbot understands every subject
Which step represents knowledge in a rule system?|Storing the fact that a library book is overdue|Printing a paper receipt for the customer at the front desk|Restarting the computer|Running the same query twice
An overdue book triggers a fine. A fine triggers a notice. What connects these two rules?|The first result becomes a fact for the second rule|Both rules have to pick random numbers before they can run|The second rule replaces the first|The two rules must run independently
Which project uses supervised learning?|Learning from photos labeled by species|Grouping unlabeled photos by similarity|Applying a fixed price rule|Teaching a robot to turn by rewarding successful moves
Which prediction is a classification?|Whether an email is spam|The price of a house|The number of minutes until a bus arrives|Tomorrow’s high temperature in degrees
How does a reinforcement learning agent learn?|It uses rewards from actions to adjust its behavior|It copies every action forever|It receives the correct action label at every step|By copying a fixed list of answers without feedback
Why might an agent try an unfamiliar action?|To discover a better strategy|To erase its rewards|To avoid gathering information|To guarantee the highest reward on this turn
What does a weight control in a neural network?|How strongly one input influences a result|How large the screen is|How many people can use it|The number of examples in a dataset
Why can a language model generate a convincing error?|A likely next token can still produce a false claim|It checks every sentence against a textbook|It can only repeat verified quotes|Every sentence comes from a verified source
Which task uses speech recognition?|Producing live captions|Predicting bus arrivals|Recommending movies|Matching faces in a photograph
What information would help predict a bus arrival time?|Past trip times and current traffic|The paint color of the bus|The driver’s favorite song|The color of the bus seats
Which prompt sets a clear task and format?|Use my notes to list three causes in bullet points|Help me out with this thing I have, whatever you think is best|Tell me everything|Write about something related to science
What should you do if an AI summary is too technical?|Specify the audience and ask it to explain jargon|Repeat the same vague prompt|Assume longer words make it more accurate|Ask for more specialized terminology
Which example is an AI hallucination?|Inventing a book title and claiming it is real|Correctly summarizing a paragraph|Asking for clarification|A spelling mistake in the user’s question
How should you verify an AI-generated quote?|Compare it with the original source|Ask for a more confident answer|Check whether it sounds formal|Count how often the chatbot repeats it
What does a vision model receive from a digital picture?|Numbers representing pixels|A complete written explanation|Only the filename|A list of verified object names
Which task requires locating objects?|Drawing boxes around birds in a photo|Labeling the whole image as outdoors|Reading the file size|Assigning a single mood to a whole photo
Which chart best shows how attendance changes over time?|A line chart|A single pie chart|A list of names|A histogram of attendance counts
How can you check an AI-generated average?|Recalculate it from the original values|Ask for a brighter chart|Trust the number of decimal places|Compare it to the largest value only
What is a training label?|The target answer for an example|The file extension|The number of rows|The address of the training folder
Why remove accidental duplicate records?|They can give some examples too much influence|They guarantee balanced data|They always represent new cases|To make every category equally common
Why write pseudocode before requesting Java code?|To describe the logic in clear steps|To skip testing|To compile English directly|To guarantee that the code compiles
A passing score is 70 or above. Which score exposes a mistake in score > 70?|70|71|69|72
Which dataset helps choose between model versions?|Validation set|Final test set|Training set alone|A list of model names
A spam filter blocks a legitimate message. What is this error called if spam is positive?|False positive|False negative|True positive|True negative
What makes a useful photo training set?|Varied examples of each category|Repeated copies of one photo|Only perfect studio lighting|A large set of photos with randomly assigned labels
A model fails on dark images. What should you try?|Add varied low-light training examples and reevaluate|Delete all difficult tests|Train on the final test set|Report only the average score across all lighting conditions
What should the team define before collecting data?|Who needs the tool and what success means|The final accuracy before testing|The launch party date|The exact number of errors the trained model will make
What should happen after deployment?|Monitor mistakes and gather feedback|Stop checking predictions|Assume the environment never changes|Use the original training score as the only measure of success
How can high overall accuracy hide bias?|One group can still experience many errors|All groups must have equal error rates|Accuracy only measures speed|An average gives equal weight to every group
What helps identify a gap in speech recognition?|Comparing error rates across accents|Counting only total users|Testing one speaker repeatedly|Compare only the lengths of recordings
How can you minimize the information in a survey prompt?|Use anonymous totals when that is enough|Include every student ID|Attach the full class roster|Paste the full survey and ask the AI to remove names afterward
What should you check before sharing an AI chat?|Who can open it and what details it contains|Only the length of the title|Whether the font is readable|How many messages the chat contains
What is prompt injection?|Untrusted content trying to redirect an AI assistant|A spelling correction made by a keyboard while someone types|A scheduled software update|A model memorizing its training examples
Why limit an assistant’s permissions?|To reduce what it can access or change by mistake|To guarantee that every answer it gives is completely perfect|To make its writing more formal|To increase its vocabulary
What is a deepfake?|AI-generated or altered media that imitates someone|An original recording that nobody has edited in any way at all|A link to a news article|A video that loads slowly
A clip claims school is canceled. What should you do first?|Verify it through official school channels|Share it to see if others agree|Trust it because the voice sounds real|Trust the clip if it includes the school logo
What determines whether AI brainstorming is permitted?|The assignment rules and teacher guidance|Whether the tool is free|How quickly it responds|Whether classmates use the same tool
What should you do when paraphrasing a source?|Explain it in your own words and credit the source|Change a few words and omit credit|Assume AI rewriting removes the need for credit|List the source but copy its sentences without quotation marks
Why might automating routine tasks affect new workers?|They may lose chances to practice basic skills|Every job disappears on the same day it is automated|Training becomes unnecessary|It guarantees more entry-level tasks
Which example shows upskilling in a current job?|A clerk learns to verify AI-read bills|A clerk retrains as a mechanic|A bot sends every invoice on its own|A manager cuts a shift by two hours
What does meaningful human oversight require?|A reviewer who can check and change an AI decision|Automatic acceptance of every recommendation|Keeping the reason for a decision secret|A reviewer who cannot override the output
When does AI use electricity?|During training and when generating answers|Only when a user creates an account|Only when a model is first trained|Only while a response is displayed`.split('\n').map(line=>line.split('|'))
