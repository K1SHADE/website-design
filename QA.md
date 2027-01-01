# Cache AI debugging report

The starting point was [k1shade/website-design at 8f4f3ea](https://github.com/k1shade/website-design/tree/8f4f3ea24a5b15e601b2837c4d4a437b2a2683c2). The public homepage and 38 referenced resources, including the three game pages, matched the checkout byte for byte. The Cloud browser rejected the live site's certificate, so I compared the live files with curl and ran browser checks against the local copy. These changes have not been deployed.

## Fixes and ways to check them

| Area | What went wrong | What to try now |
| --- | --- | --- |
| Lesson search | Enter opened a locked lesson and immediately activated Close. | Search for The Turing Test on a new profile and press Enter. The notice stays open and offers Level 1. |
| Course map | Choosing a chapter left the previous URL in place. Reloading or leaving a game could lose the position. | Pick AI Ethics, reload, and check the chapter. Open an unlocked game from the map and use Back to map to return to that spot. |
| Quizzes and practice | One shared save meant a second activity could replace the first. | Pause two different rounds, reload, and resume each with its own question, score, and choices. Valid previous single-round saves can still resume. |
| Progress and quests | The quest panel could show a stale count after a correct answer. The two-lesson goal was unclear. | Answer correctly, then go straight to Progress. Look for 10 XP and one answer on a fresh profile. The lesson goal counts two distinct lessons. |
| Browser tabs | A progress summary could disagree with the updated quest cards. | Keep Progress open while finishing a lesson in another tab. Check the level total, streak and XP. |
| Cache Climb | An external font failed to load here. The quiz controls could be clipped on a short screen. | Check the bundled font, touch controls, answer feedback, next question and return button in landscape. Switching windows during play opens the menu. |
| Chameleon’s Flight | The game ignored the site sound setting. Fullscreen targeted only the canvas. | Mute effects before opening the game. Press F where supported and verify that both the canvas and quiz belong to the fullscreen document. |
| Fly Game | Chapter 3 showed the Chapter 1 title, question set and record. | Start the game from AI Ethics. It has 40 new questions with shuffled answer positions and a separate personal best. The original standalone Chapter 1 version remains available. |
| Developer mode | Games could write test scores to regular records. | Start a game in developer mode. Records from that session stay temporary. |
| Paperwork | Four empty cards looked like missing content. | The page now explains that no documents are available and links to the learning path. No paperwork files were supplied. |

## Coverage

- The local Chromium course run visited all 119 text slides across 24 lessons and graded 780 responses. It ran four sets per lesson, chapter test and practice chapter. The scripted learner scored exactly 80%, completed 27 levels, earned 6,240 XP and retained progress on reload. A separate failed quiz checked the retry flow.
- All three Cache Climb maps reached their goals using simulated inputs and correct trivia responses to restore energy. Separate checks exercised checkpoint respawns and all 56 trivia questions.
- Chameleon’s Flight checks included pausing, resuming, clearing obstacles, score gain and loss, restarting, and all 160 question entries. The Fly Game run completed 40 questions and all three golden-fly rounds.
- Other checks covered the leaderboard, profile, settings, shop, Winter Rescue completion with a simulated event state, streaks, locked activities, blocked storage and navigation. Layout checks included viewport widths from 320 to 1,440 pixels, with emulated touch and landscape.
- The tests check application behavior against the supplied answer keys. They do not independently fact-check every answer. Safari, Firefox, physical devices and a published deployment remain unverified.

## Run the regression suite

From the project directory, with Python 3 and Playwright installed, run `python tests/smoke.py`. It starts a temporary local server and uses fresh browser profiles. If Chromium is unavailable, install it with `python -m playwright install chromium`. The optional `CHROMIUM` environment variable selects a browser executable.

The suite covers the main navigation, save, game and course flows. The full Fly Game playthrough, complete trivia sweeps, cross-tab check and viewport sweep were additional checks during debugging.
