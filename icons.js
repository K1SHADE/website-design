// Shared 40-unit grid for menu, path, and reward symbols.
const lightning = '<path d="M22 3Q26 0 25 6L23 16H33Q37 16 34 19L18 37Q14 40 15 34L17 24H7Q3 24 6 21Z"/>'
const drawings = {
 more: `<g fill="currentColor"><circle cx="7" cy="20" r="3.5"/><circle cx="20" cy="20" r="3.5"/><circle cx="33" cy="20" r="3.5"/></g>`,
 paperwork: `<path fill="#329da6" d="M7 6Q7 3 10 3H24L34 13V34Q34 37 31 37H10Q7 37 7 34Z"/><path fill="#a7e8e7" d="M24 3V13H34Z"/><path stroke="white" stroke-width="3" d="M14 20H27M14 27H23"/>`,
 book: `<path fill="#4fc84a" d="M3 8Q3 5 6 5Q14 5 18.5 9V35Q13 31 6 31Q3 31 3 28Z"/>
        <path fill="#25ae61" d="M37 8Q37 5 34 5Q26 5 21.5 9V35Q27 31 34 31Q37 31 37 28Z"/>`,
 practice: `<g transform="rotate(-40 20 20)" stroke="#9462e5"><path stroke-width="5" d="M4 20H36"/><path stroke-width="7" d="M10 11V29M30 11V29"/><path stroke-width="4" d="M3 16V24M37 16V24"/></g>`,
 ranks: `<path d="M12 9H4Q4 21 16 21M28 9H36Q36 21 24 21M20 22V33M13 34H27" stroke="#ef951f" stroke-width="4" fill="none"/>
         <path fill="#ffbe2e" d="M9 6q0-2 2-2h18q2 0 2 2v8a11 11 0 0 1-22 0Z"/>`,
 calendar: `<rect x="4" y="6" width="32" height="30" rx="6" fill="#ff676b"/>
            <path stroke="white" stroke-width="3.5" fill="none" d="m14 22 4 4 8-9"/><path stroke="#cb4356" stroke-width="4" d="M12 4V10M28 4V10"/>`,
 shop: `<path fill="#398cf1" d="M6 15H34V32Q34 36 30 36H24V25H16V36H10Q6 36 6 32Z"/>
        <path fill="#6fc9ff" d="M3 14 7 6Q8 4 11 4H29Q32 4 33 6L37 14Q37 23 26 18Q20 22 14 18Q3 23 3 14Z"/>
        <path fill="#d9f4ff" d="M14 18 17 4H23L26 18Q20 22 14 18Z"/>`,
 star: `<path fill="#fff" d="M17 5Q20 -1 23 5L27 13L36 14Q42 15 37 20L31 26L32 35Q33 40 27 37L20 33L12 37Q6 40 8 33L9 26L3 20Q-2 15 4 14L13 13Z"/>`,
 lock: `<path d="M11 18V13a9 9 0 0 1 18 0v5" stroke="currentColor" fill="none" stroke-width="5"/><rect x="5" y="16" width="30" height="21" rx="6" fill="currentColor"/>`,
 zap: `<g fill="#22a9ee">${lightning}</g>`,
 clockfire: `<path fill="#ff783e" d="M19 2Q32 9 34 20C38 41 6 45 6 24Q6 17 11 12L14 18Q20 11 19 2Z"/><path fill="#ffcd57" d="M21 18Q33 35 20 36Q9 35 16 25L18 27Z"/>`,
 bolt: `<g fill="#ffb623">${lightning}</g>`,
 lesson: `<rect x="5" y="3" width="29" height="34" rx="5" fill="#458ff4"/>
          <path stroke="#fff" stroke-width="3" d="M13 30H34M13 12H25"/>`,
 target: `<circle cx="20" cy="20" r="17" fill="#fa6171"/><circle cx="20" cy="20" r="10" stroke="white" stroke-width="4" fill="none"/>`,
 brain: `<path fill="#fa789d" d="M18.5 6A7 7 0 0 0 6 11Q-1 15 4 22Q0 29 8 32Q12 39 18.5 34ZM21.5 6A7 7 0 0 1 34 11Q41 15 36 22Q40 29 32 32Q28 39 21.5 34Z"/>
         <path stroke="#ffd7e5" stroke-width="3" fill="none" d="M5 13Q5 19 11 19M35 13Q35 19 29 19M8 31Q8 26 12 26M32 31Q32 26 28 26"/>`,
 bot: `<path stroke="#458ff4" stroke-width="4" d="M20 6v9"/><rect x="3" y="11" width="34" height="25" rx="9" fill="#458ff4"/>
       <path stroke="white" stroke-width="4" d="M13 21v5M27 21v5"/>`
}
const draw=(name,style='glyph')=>`<svg viewBox="0 0 40 40" class="${style}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${drawings[name]}</svg>`
const art=name=>name==='Fire'?'<img src="Fire.svg" alt="">':draw(({book:'lesson',cup:'ranks'})[name]||name,'art')
