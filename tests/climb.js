// Each token gives the held controls and number of 60 Hz frames.
// L/R move, U jumps or climbs, and - releases all controls.
inputs => {
  for (const [i, level] of LEVELS.entries()) {
    if (!unlocked(i)) throw Error(level.name+' is still locked')
    start(i)
    for (const token of inputs[level.id].split(' ')) {
      const count = Number(token.match(/\d+$/)[0])
      for (let frame = 0; frame < count; frame++) {
        if (S.energy < 15 && !token.includes('U')) {
          openQuiz()
          answer(current.options.indexOf(current.answer))
          closeQuiz()
        }
        keys.left = token.includes('L')
        keys.right = token.includes('R')
        keys.up = token.includes('U')
        stats.time += 1/60
        update()
        if (stats.falls) throw Error(level.name+' failed at '+S.t)
      }
    }
    if (screen !== 'win' || !S.won) throw Error(level.name+' is no longer reachable')
  }
  return true
}
