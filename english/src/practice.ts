import type { Tense } from './tenses'
import { questions } from './questions'

function normalize(text: string) {
  return text.trim().toLowerCase().replace(/\s+/g, ' ').replace(/’/g, "'")
}

export function addPractice(article: HTMLElement, tense: Tense) {
  const items = questions[`${tense.time} ${tense.form}`]
  const form = document.createElement('form')
  form.className = 'practice'
  form.setAttribute('aria-labelledby', 'practice-title')
  form.innerHTML = `
    <h2 id="practice-title">Quick practice</h2>
    <p>Fill each gap with the <strong>${tense.time} ${tense.form}</strong> form of the verb in brackets.</p>
    ${items.map(([sentence, cue], i) => {
      const [before, after] = sentence.split('_')
      return `<div class="question">
        <label><b>${i + 1}.</b> ${before}<input aria-describedby="hint-${i}" autocomplete="off" spellcheck="false">${after} <em>(${cue})</em></label>
        <span id="hint-${i}"></span>
      </div>`
    }).join('')}
    <div class="actions">
      <button type="submit">Check answers</button>
      <button type="reset">Try again</button>
      <output aria-live="polite"></output>
    </div>`
  article.append(form)

  const score = form.querySelector('output')!
  const inputs = [...form.querySelectorAll('input')]
  const hints = form.querySelectorAll('.question span')
  function clearFeedback(i: number) {
    inputs[i].removeAttribute('aria-invalid')
    hints[i].textContent = ''
    score.value = ''
  }
  inputs.forEach((input, i) => input.oninput = () => clearFeedback(i))
  form.onreset = () => {
    inputs.forEach((_, i) => clearFeedback(i))
    inputs[0].focus()
  }
  form.onsubmit = event => {
    event.preventDefault()
    let correct = 0
    inputs.forEach((input, i) => {
      const [, , ...solutions] = items[i]
      const answer = normalize(input.value)
      const match = solutions.some(solution => normalize(solution) === answer)
      if (match) correct++
      input.setAttribute('aria-invalid', String(!match))
      hints[i].textContent = match ? 'Correct' : `Answer: ${solutions[0]}`
    })
    score.value = `${correct} out of ${items.length} correct`
  }
}
