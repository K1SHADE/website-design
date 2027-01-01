// Browser regression test. Run on a fresh profile through tests/smoke.py.
() => {
  function check(ok, message) {
    if (!ok) throw Error(location.hash + ' ' + message)
  }
  function click(selector) {
    const button = document.querySelector(selector)
    check(button && !button.disabled, 'missing button ' + selector)
    button.click()
  }
  let slides = 0, answers = 0
  function round(id, set, length) {
    check(attempt.id === id && attempt.n === set, 'wrong activity or rotation')
    check(attempt.questions.length === length, 'wrong question count')
    for (const [index, row] of attempt.questions.entries()) {
      check(row.length === 5 && row.every(x => x.trim()) && new Set(row).size === 5, 'bad question ' + index)
      check($('#prompt').textContent === row[0], 'wrong question')
      const options = [...document.querySelectorAll('.answerGrid button')]
      const correct = options.find(b => b.lastElementChild.textContent === row[1])
      check(correct && options.length === 4, 'missing answer')
      // Pass right at the threshold, including a missed final question.
      const hit = index < length * .8
      const selected = hit ? correct : options.find(b => b !== correct)
      selected.click()
      answers++
      check(attempt.marks[index] === hit, 'incorrect grading')
      if (index < length - 1) click('.resultActions .primary')
      else check($('.victory') && $('#solution').textContent === row[1], 'missing result')
    }
  }
  for (const [index, id] of course.entries()) {
    check(pending() === id && $('#activity-' + id).matches('.current'), 'wrong unlock')
    click('#activity-' + id)
    if (id < 24) {
      for (const text of pages[id]) {
        check($('.mobileText h3').textContent === text.split('\n')[0], 'wrong slide')
        check($('.mobileText').lastChild.textContent.trim(), 'missing text')
        slides++
        click('.advance')
      }
    } else {
      check(gameUnlocked(id - 24), 'game still locked')
      click('.testFooter .primary')
    }
    for (let set = 0; set < 4; set++) {
      if (set) click('[onclick="retryRound()"]')
      round(id, set, id < 24 ? 5 : 20)
      check(done(id) && state.done.length === index + 1, 'incorrect progress')
    }
    click('nav [data-icon=book]')
  }
  for (let c = 0; c < 3; c++) {
    click('nav [data-icon=practice]')
    click('.practiceRow[data-chapter="' + c + '"]')
    for (let set = 0; set < 4; set++) {
      if (set) click('[onclick="retryRound()"]')
      round(-1, set, 5)
    }
  }
  check(state.total === answers * 8 && state.today === 24 && state.claimed.length === 3, 'XP or daily quests')
  check(state.streakInfo.count === 1 && completedChapters().length === 3, 'streak or chapter count')
  return {slides, answers, xp: state.total, completed: state.done.length}
}
