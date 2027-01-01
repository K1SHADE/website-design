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
const checks=`Why is a chess engine an example of narrow AI?|It specializes in one task|It limits search depth|It plays at a fixed difficulty level|It relies on a small training set
Which filter learns from examples?|One trained on previously flagged messages|One that blocks a fixed word list|One that rejects messages longer than 500 characters|One that checks a sender against a manual blocklist
What can a person bring to an AI recommendation?|Context the system may have missed|Extra examples already in the training set|A ranking calculated from the same scores|A repeat of the model’s prediction
How could a teacher and AI divide up feedback?|AI finds common errors and the teacher decides what to reteach|AI sets the goals and the teacher counts errors by hand|AI decides what to reteach and the teacher formats the report|The teacher checks every spelling and AI sets class priorities
What is the judge trying to do in the Turing Test?|Tell a human from a machine through messages|Choose the participant with more accurate facts|Identify which reply required deeper reasoning|Compare response times
A chatbot fools a judge. What does this show?|It can imitate human conversation in that exchange|It reasons about the story the same way a person does|It can transfer its ability to other unfamiliar tasks|It understands the feelings its replies describe
Which step represents knowledge in a rule system?|Storing the fact that a library book is overdue|Sending a notice to the borrower|Applying the fine after a deadline|Checking whether a due date has passed
An overdue book triggers a fine. A fine triggers a notice. What connects these two rules?|The first result becomes a fact for the second rule|The second rule supplies the first rule’s condition|Both rules check the original due date independently|The first rule changes the wording of the second
Which project uses supervised learning?|Learning from photos labeled by species|Grouping unlabeled photos by similarity|Sorting photos by a hand-coded color rule|Teaching a robot to turn by rewarding successful moves
Which prediction is a classification?|Whether an email is spam|The price of a house|The number of minutes until a bus arrives|Tomorrow’s high temperature in degrees
How does a reinforcement learning agent learn?|It uses rewards from actions to adjust its behavior|It learns by matching moves to supplied labels|It calculates a path from a map before acting|It groups similar situations without scoring actions
Why might an agent try an unfamiliar action?|To discover a better strategy|To reuse a known move|To collect the most reliable known payoff|To follow the route with the best past score
What does a weight control in a neural network?|How strongly one input influences a result|How far a prediction missed the target|How many layers process the input|How many examples train the model
Why can a language model generate a convincing error?|A likely next token can still produce a false claim|The model selects the most widely verified source|The model ranks replies by factual accuracy|Each token represents a fact from a reference book
Which task uses speech recognition?|Producing live captions|Reading text aloud|Sorting recordings by their duration|Recommending podcasts based on listening history
What information would help predict a bus arrival time?|Past trip times and current traffic|The published timetable and ticket prices|Past passenger counts and seat assignments|Route numbers and fare categories
Which prompt sets a clear task and format?|Use my notes to list three causes in bullet points|Use my notes to explain the main reasons|Write bullet points about the topic of my notes|Find three causes worth discussing in class
What should you do if an AI summary is too technical?|Specify the audience and ask it to explain jargon|Ask for a shorter version with the same terminology|Ask for more detail about the underlying theory|Request a table using the original wording
Which example is an AI hallucination?|Inventing a book title and claiming it is real|Rewording a real book title as a labeled paraphrase|Proposing a fictional title for a writing exercise|Omitting a book from a short reading list
How should you verify an AI-generated quote?|Compare it with the original source|Compare it with a summary of the source|Ask a second chatbot|Verify that the author wrote a book on the topic
What does a vision model receive from a digital picture?|Numbers representing pixels|A list of the objects in the scene|Object coordinates|A description of the image’s subject
Which task requires locating objects?|Drawing boxes around birds in a photo|Labeling the whole image as outdoors|Estimating the brightness of the whole scene|Assigning a single mood to a whole photo
Which chart best shows how attendance changes over time?|A line chart|A pie chart|A frequency table|A histogram
How can you check an AI-generated average?|Recalculate it from the original values|Compare the average with the median|Divide the sum by the number of columns|Check whether it falls within the range
What is a training label?|The target answer for an example|An input used to make a prediction|A name for the entire dataset|The model’s guess before correction
Why remove accidental duplicate records?|They can give some examples too much influence|They increase the variety of conditions represented|They make each label equally likely to appear|They indicate that a target value is missing
Why write pseudocode before requesting Java code?|To describe the logic in clear steps|To specify the exact Java syntax|To produce the program’s test results|To replace the step of checking the code
A passing score is 70 or above. Which score exposes a mistake in score > 70?|70|71|69|72
Which dataset helps choose between model versions?|Validation set|Final test set|Training set alone|The combined training and test sets
A spam filter blocks a legitimate message. What is this error called if spam is positive?|False positive|False negative|True positive|True negative
What makes a useful photo training set?|Varied examples of each category|Many similar frames from one session|One backdrop per category|One clear reference image per category
A model fails on dark images. What should you try?|Add varied low-light training examples and reevaluate|Brighten just the validation photos and retest|Collect more daytime photos of each category|Train on the low-light photos reserved for final testing
What should the team define before collecting data?|Who needs the tool and what success means|Which training settings give the highest score|Which version performs best after deployment|How to adjust the model after a pilot
What should happen after deployment?|Monitor mistakes and gather feedback|Use the training score to track live quality|Wait for the next release|Use adoption alone to measure accuracy
How can high overall accuracy hide bias?|One group can still experience many errors|Smaller groups dominate the average|A high score measures equal treatment directly|All groups contribute the same number of cases
What helps identify a gap in speech recognition?|Comparing error rates across accents|Comparing raw error counts|Checking the combined accuracy for all speakers|Comparing the number of recordings per accent
How can you minimize the information in a survey prompt?|Use anonymous totals when that is enough|Replace names but include full written responses|Share the raw survey in a private chat|Upload the responses and request anonymization
What should you check before sharing an AI chat?|Who can open it and what details it contains|How long the service stores the conversation|Whether your account uses a second sign-in step|Whether the latest reply omits names
What is prompt injection?|Untrusted content trying to redirect an AI assistant|A model making up a source in its reply|An assistant showing a file to the wrong person|A user revising instructions in their own prompt
Why limit an assistant’s permissions?|To reduce what it can access or change by mistake|To verify the accuracy of the sources it reads|To make it distinguish every hidden command|To control how long the service stores replies
What is a deepfake?|AI-generated or altered media that imitates someone|A real clip reposted with a misleading date|A genuine recording shortened by an editor|An AI transcript of a person’s actual speech
A clip claims school is canceled. What should you do first?|Verify it through official school channels|Compare the voice with a familiar recording|Count matching reposts|Check whether the clip uses the school logo
What determines whether AI brainstorming is permitted?|The assignment rules and teacher guidance|Whether the final wording is original|Whether the tool is approved for another class|Whether other students use it for planning
What should you do when paraphrasing a source?|Explain it in your own words and credit the source|Change a few words and omit credit|Assume AI rewriting removes the need for credit|List the source but copy its sentences without quotation marks
Why might automating routine tasks affect new workers?|They may lose chances to practice basic skills|Their need for supervised practice may fall|They may qualify for senior roles after fewer tasks|The routine work may shift mainly to new hires
Which example shows upskilling in a current job?|A clerk learns to verify AI-read bills|A clerk retrains as a mechanic|A bot sends every invoice on its own|A manager cuts a shift by two hours
What does meaningful human oversight require?|A reviewer who can check and change an AI decision|A reviewer who logs decisions without seeing evidence|A manager who signs off on the average score|A person who can explain a result but cannot change it
When does AI use electricity?|During training and when generating answers|During training but not during later requests|During individual requests but not training|Only while model weights are changing`.split('\n').map(line=>line.split('|'))
