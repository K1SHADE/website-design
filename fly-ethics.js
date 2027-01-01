// Short choices fit the moving signs on the Fly Game's 480 × 360 stage.
// The first choice is correct until the signs are shuffled.
function ethicsRound() {
 const rows = [
  ['What can hide behind high overall accuracy?', 'Group error gaps', 'Equal error rates', 'Balanced examples', 'Consistent labels'],
  ['Which check could reveal bias in speech recognition?', 'Errors by accent', 'Total errors', 'Overall accuracy', 'Average clip length'],
  ['Which dataset better represents a whole school?', 'All grades sampled', 'One class only', 'One club only', 'Only top scorers'],
  ['Who can point out harm from a biased decision?', 'Affected people', 'A ranking model', 'A scoring rule', 'A label guide'],
  ['How can a team test a fairness fix?', 'Retest each group', 'Check total speed', 'Count new samples', 'Compare file sizes'],
  ['A tutor rewards time online. Who might it overlook?', 'Students offline', 'Frequent users', 'Long-session users', 'Daily logins'],
  ['What should a class share to summarize a vote?', 'Vote totals', 'Voter IDs', 'Named choices', 'Each raw ballot'],
  ['Which detail could identify a student?', 'Name and school', 'Class average', 'Subject title', 'Grade count'],
  ['How do you protect chats on a shared computer?', 'Sign out', 'Close the tab', 'Clear search terms', 'Start a new chat'],
  ['What should you check before sharing a chat link?', 'Who has access', 'Storage duration', 'Password strength', 'Chat length'],

  ['What does data minimization mean?', 'Use only needed data', 'Shorter storage', 'Restricted access', 'File compression'],
  ['What is a data leak?', 'Unauthorized sharing', 'A false citation', 'A blocked request', 'An old prediction'],
  ['Which password habit limits damage from a leak?', 'Unique passwords', 'A common password', 'Reusing a phrase', 'One shared PIN'],
  ['An AI summarizes one report. What access does it need?', 'Read that report', 'Edit the report', 'View the folder', 'Manage sharing'],
  ['A document tries to redirect an AI task. What is this?', 'Prompt injection', 'A false citation', 'A data leak', 'A training error'],
  ['What should an assistant do with hidden commands in a report?', 'Treat them as text', 'Give them priority', 'Change the task', 'Use them as rules'],
  ['Before AI sends a private email, who should check it?', 'A responsible user', 'A second bot', 'The mail filter', 'The recipient'],
  ['What is a deepfake?', 'AI imitation media', 'A cropped clip', 'A mislabeled photo', 'A real voice memo'],
  ['Why can a familiar voice alone be misleading?', 'AI can imitate it', 'A match proves ID', 'Accents prove ID', 'Volume proves ID'],
  ['A clip says school is closed. Where should you check?', 'School notices', 'Repost captions', 'Viewer comments', 'Class polls'],

  ['How can you detect old footage shared as new?', 'Check upload dates', 'Compare views', 'Check audio sync', 'Study image quality'],
  ['What can happen when you repost a fake to criticize it?', 'It spreads further', 'Copies stay linked', 'Views reset', 'Reposts expire'],
  ['A friend shares a false claim. What can help?', 'A sourced correction', 'A skeptical repost', 'A comment poll', 'A second repost'],
  ['Which is strongest evidence for a quote?', 'Original recording', 'A short summary', 'Repost captions', 'A paraphrase'],
  ['Who sets the rules for AI use on a school assignment?', 'Your teacher', 'The AI provider', 'Other students', 'The source author'],
  ['What does an AI disclosure explain?', 'How AI helped', 'Source authorship', 'Citation format', 'Course rules'],
  ['What is plagiarism?', 'Taking false credit', 'Citing a quote', 'Original writing', 'Listing sources'],
  ['How should you paraphrase a source?', 'Reword and cite', 'Credit alone', 'Synonyms alone', 'Reorder sentences'],
  ['An AI suggests a reference. What comes next?', 'Find and verify it', 'Check style only', 'Cite the AI alone', 'Check title only'],
  ['AI practice is allowed. What helps you build skill?', 'Solve practice tasks', 'Read worked keys', 'Copy the steps', 'Memorize answers'],

  ['What does upskilling improve?', 'Current job skills', 'A different job', 'Fewer paid hours', 'Full automation'],
  ['Which task can help new workers gain experience?', 'Supervised practice', 'Rapid approvals', 'Reading scores', 'Watching totals'],
  ['How can workers help evaluate a new AI tool?', 'Report real errors', 'Count features', 'Time startup only', 'Repeat sales claims'],
  ['If AI saves time on routine tasks, what might change?', 'Job duties', 'Past shift hours', 'Last pay period', 'Prior work records'],
  ['What helps a worker move into a different role?', 'Relevant retraining', 'Old task drills', 'Higher quotas', 'Output tracking'],
  ['Who should be able to correct a mistaken AI decision?', 'A human reviewer', 'The same model', 'A second score', 'A ranking rule'],
  ['How can someone challenge an automated decision?', 'Ask for a review', 'Repeat the query', 'Compare rankings', 'Save the score'],
  ['When does an AI model use electricity?', 'Training and use', 'Training only', 'Replies only', 'Weight changes'],
  ['Why does a data center’s location matter?', 'Local energy mix', 'Prompt language', 'Reply format', 'Model vocabulary'],
  ['How can a school compare two caption tools fairly?', 'Use the same clip', 'Compare user counts', 'Compare launch cost', 'Count languages']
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
