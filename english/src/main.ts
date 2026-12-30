import { addPractice } from './practice'
import { showIrregularVerbs } from './irregular'
import { tenses, type Tense } from './tenses'

const main = document.querySelector('main')!
const menu = document.querySelector('nav')!
const button = document.querySelector('button')!
const groups = ['Past', 'Present', 'Future'] as const
const title = (t: Tense) => t.time + ' ' + t.form
const slug = (name: string) => '#' + name.toLowerCase().replaceAll(' ', '-')
const sample = (t: Tense) => `She <b>${t.verb}</b> ${t.ending}`
const icon = (path: string) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`
const arrow = icon('M5 12h14m-6-6 6 6-6 6')
const symbols = {
  Past: 'M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v5l-3 2',
  Present: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
  Future: 'M21 4v6h-6m6 0a9 9 0 1 0-1 7M12 7v5l3 2'
}
const grouped = (render: (time: Tense['time'], list: Tense[]) => string) =>
  groups.map(time => render(time, tenses.filter(t => t.time === time))).join('')

menu.innerHTML = `<a href="#overview">${icon('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z')}Overview</a>` +
  grouped((time, list) => `<section class="${time}"><h2>${time}</h2>
    ${list.map(t => `<a href="${slug(title(t))}">${title(t)}</a>`).join('')}</section>`) +
  `<a class="verb-link irregular" href="#irregular-verbs">${icon('M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14')}Irregular Verbs</a>`

function overview() {
  return `<header>
    <div class="eyebrow">Grammar reference</div>
    <h1>English tenses</h1>
    <p>Compare the 12 forms of <em>play</em>. Choose a tense to see when and how to use it.</p>
    <svg class="sketch" aria-hidden="true" viewBox="0 0 215 110">
      <path d="M4 87Q42 55 54 73T34 94Q29 76 123 67" stroke-dasharray="4 6"/>
      <g transform="translate(113 67) rotate(-32)" stroke="#413577" stroke-width="2.4">
        <path fill="#ddd6ff" d="M0 0 23-10H98Q110 0 98 10H23Z"/>
        <path fill="#9482e9" d="M23 2H86V10H23Z"/>
        <path fill="#ffe5ae" d="M0 0 23-10V10Z"/>
        <path fill="#413577" d="M0 0 8-3V3Z"/>
        <path d="M86-10V10M80-10V10M23-3H80"/>
      </g>
      <path d="M87 14q0 12 11 12-11 0-11 12 0-12-11-12 11 0 11-12ZM175 65q0 9 9 9-9 0-9 9 0-9-9-9 9 0 9-9Z" fill="#ffcf78"/>
    </svg>
  </header>
  <div class="grid">${grouped((time, list) => `
    <section class="${time}">
      <h2>${icon(symbols[time])}${time}</h2>
      ${list.map(t => `<a href="${slug(title(t))}"><strong>${title(t)}${arrow}</strong><span>${sample(t)}</span></a>`).join('')}
    </section>`)}</div>
  <footer>${icon('M9 18h6m-5 4h4M9 15c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8z')}
    <div><strong>How to choose a tense</strong><br>Start with the time. Use simple forms for facts or events, continuous forms for actions in progress, perfect forms to look back from a point in time, and perfect continuous forms to focus on duration.</div>
  </footer>`
}

function lesson(t: Tense) {
  const [first, ...rest] = t.verb.split(' ')
  const simple = t.form === 'Simple' && t.time !== 'Future'
  const helper = simple ? (t.time === 'Past' ? 'Did' : 'Does') : first[0].toUpperCase() + first.slice(1)
  const tail = (simple ? 'play' : rest.join(' ')) + ' ' + t.ending
  const lines = [sample(t), `She ${helper.toLowerCase()} not ${tail}`, `${helper} she ${tail.slice(0,-1)}?`]
  const labels = ['Statement', 'Negative', 'Question']
  return `<article class="${t.time}">
    <a class="back" href="#overview">${arrow} All tenses</a>
    <h1>${title(t)}</h1>
    <p class="lead">${t.use}</p>
    <h2>How to form it</h2>
    <div class="patterns">${t.patterns.map((pattern,i) => `<div><strong>${labels[i]}</strong><code>${pattern}</code><span>${lines[i]}</span></div>`).join('')}</div>
    <p>${t.note}</p>
    <h2>Keywords and time expressions</h2>
    ${t.keywords.map(word => `<span class="tag">${word}</span>`).join('')}
    <p>These are clues. Check the meaning of the whole sentence.</p>
    <h2>More examples</h2>
    <ul>${t.examples.map(line => `<li>${line}</li>`).join('')}</ul>
    <footer><div><strong>Compare with <a href="${slug(t.compare)}">${t.compare}</a></strong><br>${t.difference}</div></footer>
  </article>`
}

function closeMenu() {
  button.setAttribute('aria-expanded', 'false')
}

function render() {
  const tense = tenses.find(t => slug(title(t)) === location.hash)
  const irregular = location.hash === '#irregular-verbs'
  const page = irregular ? 'Irregular Verbs' : tense && title(tense)
  document.title = page ? page + ' | English Tenses' : 'English Tenses'
  if (irregular) {
    showIrregularVerbs(main, arrow)
  } else if (tense) {
    main.innerHTML = lesson(tense)
    addPractice(main.querySelector('article')!, tense)
  } else {
    main.innerHTML = overview()
  }
  for (const link of menu.querySelectorAll('a')) {
    if (link.hash === (page ? location.hash : '#overview')) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  }
  closeMenu()
  window.scrollTo(0, 0)
}
button.onclick = () => button.setAttribute('aria-expanded', String(button.getAttribute('aria-expanded') !== 'true'))
menu.onclick = event => {
  if ((event.target as Element).closest('a')) closeMenu()
}
window.onkeydown = event => {
  if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
    closeMenu()
    button.focus()
  }
}
window.onhashchange = () => {
  render()
  main.focus({ preventScroll: true })
}
render()


