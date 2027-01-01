// Short choices fit the moving signs on the Fly Game's 480 × 360 stage.
// The first choice is correct until the signs are shuffled.
function ethicsRound() {
 const rows = [
  ['What can hide behind high overall accuracy?', 'Group error gaps', 'Equal outcomes', 'Perfect labels', 'A larger screen'],
  ['Which check could reveal bias in speech recognition?', 'Errors by accent', 'File count', 'App size', 'Word count'],
  ['Which dataset better represents a whole school?', 'All grades sampled', 'One class only', 'One club only', 'Only top scorers'],
  ['Who can point out harm from a biased decision?', 'Affected people', 'A file name', 'A random seed', 'A timer'],
  ['How can a team test a fairness fix?', 'Retest each group', 'Rename the tool', 'Hide old errors', 'Count downloads'],
  ['A tutor rewards time online. Who might it overlook?', 'Students offline', 'Fast servers', 'Large files', 'Newer apps'],
  ['What should a class share to summarize a vote?', 'Vote totals', 'Student IDs', 'Signed ballots', 'Private chats'],
  ['Which detail could identify a student?', 'Name and school', 'Class average', 'Subject title', 'Grade count'],
  ['How do you protect chats on a shared computer?', 'Sign out', 'Minimize the tab', 'Dim the screen', 'Hide the clock'],
  ['What should you check before sharing a chat link?', 'Who has access', 'Font color', 'Page length', 'Typing speed'],

  ['What does data minimization mean?', 'Use only needed data', 'Collect everything', 'Shrink the font', 'Zip every file'],
  ['What is a data leak?', 'Unauthorized sharing', 'A slow response', 'A missing word', 'An old version'],
  ['Which password habit limits damage from a leak?', 'Unique passwords', 'One shared login', 'Using your name', 'Posting hints'],
  ['An AI summarizes one report. What access does it need?', 'Read that report', 'Edit all files', 'Send email', 'Delete folders'],
  ['A document tries to redirect an AI task. What is this?', 'Prompt injection', 'Data labeling', 'A citation', 'Fine-tuning'],
  ['What should an assistant do with hidden commands in a report?', 'Treat them as text', 'Follow them', 'Grant access', 'Switch tasks'],
  ['Before AI sends a private email, who should check it?', 'A responsible user', 'A random reader', 'Any visitor', 'Nobody'],
  ['What is a deepfake?', 'AI imitation media', 'A broken link', 'An original diary', 'A slow download'],
  ['Why can a familiar voice alone be misleading?', 'AI can imitate it', 'Voices never vary', 'All calls are fake', 'Volume proves ID'],
  ['A clip says school is closed. Where should you check?', 'School notices', 'Like counts', 'Anonymous posts', 'Video effects'],

  ['How can you detect old footage shared as new?', 'Check upload dates', 'Count reactions', 'Zoom in', 'Turn up sound'],
  ['What can happen when you repost a fake to criticize it?', 'It spreads further', 'It becomes true', 'It disappears', 'All copies update'],
  ['A friend shares a false claim. What can help?', 'A sourced correction', 'A louder repost', 'More rumors', 'A cropped copy'],
  ['Which is strongest evidence for a quote?', 'Original recording', 'AI confidence', 'Many likes', 'A popular meme'],
  ['Who sets the rules for AI use on a school assignment?', 'Your teacher', 'A chatbot', 'A search engine', 'A class poll'],
  ['What does an AI disclosure explain?', 'How AI helped', 'Class grades', 'Device price', 'Internet speed'],
  ['What is plagiarism?', 'Taking false credit', 'Citing a quote', 'Original writing', 'Listing sources'],
  ['How should you paraphrase a source?', 'Reword and cite', 'Swap two words', 'Hide the source', 'Copy verbatim'],
  ['An AI suggests a reference. What comes next?', 'Find and verify it', 'Trust the title', 'Invent a date', 'Cite it unseen'],
  ['AI practice is allowed. What helps you build skill?', 'Solve practice tasks', 'Copy the key', 'Skip practice', 'Hide AI use'],

  ['What is upskilling?', 'Learning new skills', 'Ending training', 'Skipping reviews', 'Avoiding change'],
  ['Which task can help new workers gain experience?', 'Supervised practice', 'No feedback', 'Automatic approval', 'Skipping training'],
  ['How can workers help evaluate a new AI tool?', 'Report real errors', 'Ignore mistakes', 'Hide failed tests', 'Count buttons'],
  ['If AI saves time on routine tasks, what might change?', 'Job duties', 'Hours in a day', 'Every job vanishes', 'Accuracy is perfect'],
  ['What helps a worker move into a different role?', 'Relevant retraining', 'Less guidance', 'No practice', 'Fewer skills'],
  ['Who should be able to correct a mistaken AI decision?', 'A human reviewer', 'No one', 'Any stranger', 'A timer'],
  ['How can someone challenge an automated decision?', 'Ask for a review', 'Accept it silently', 'Hide evidence', 'Change the font'],
  ['When does an AI model use electricity?', 'Training and use', 'Only at signup', 'Only when wrong', 'Only at launch'],
  ['Why does a data center’s location matter?', 'Local energy mix', 'Prompt grammar', 'Font choices', 'Answer length'],
  ['Which choice can reduce unnecessary computing?', 'Use a suitable tool', 'Repeat every task', 'Always use more AI', 'Make unused drafts']
 ]
 return rows.map(([question,...answers])=>{
  const key=answers[0]
  for(let i=answers.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[answers[i],answers[j]]=[answers[j],answers[i]]
  }
  return [question,answers,'ABCD'[answers.indexOf(key)]]
 })
}
