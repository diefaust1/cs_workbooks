import { verbs } from './verbs'

export function showIrregularVerbs(main: HTMLElement, arrow: string) {
  main.innerHTML = `<article class="irregular">
    <a class="back" href="#overview">${arrow} All tenses</a>
    <h1>Irregular Verbs</h1>
    <p class="lead">Choose a verb for its meaning. Then use the form your sentence needs.
      Regular verbs add <em>-ed</em>, as in <em>walk → walked → walked</em>.
      Irregular verbs can change completely, change a little or stay the same.</p>
    <h2>Which form do I need?</h2>
    <div class="patterns">
      <div><strong>Base form</strong><span>After <em>did</em>, <em>didn’t</em> or a modal verb such as <em>can</em>.</span><span>Did you <b>write</b> to Jo?<br>I can <b>write</b> tonight.</span></div>
      <div><strong>Past simple</strong><span>For a finished past event in a positive sentence.</span><span>I <b>wrote</b> to Jo yesterday.</span></div>
      <div><strong>Past participle</strong><span>After <em>have, has</em> or <em>had</em> in perfect forms, or after <em>be</em> in the passive.</span><span>I have <b>written</b> twice.<br>The letter was <b>written</b> by Jo.</span></div>
    </div>
    <h2 id="verb-list">Irregular verb table</h2>
    <p>A slash separates alternative forms. For example, both <em>learnt</em> and <em>learned</em> are common in British English. American English usually uses <em>learned</em>.</p>
    <div class="lookup">
      <label>Search in English or German
        <input type="search" placeholder="Try wrote or schreiben" autocomplete="off" spellcheck="false">
      </label>
      <output aria-live="polite"></output>
    </div>
    <table aria-labelledby="verb-list">
      <thead><tr><th scope="col">Base form</th><th scope="col">Past simple</th><th scope="col">Past participle</th><th scope="col">German</th></tr></thead>
      <tbody></tbody>
    </table>
  </article>`

  const search = main.querySelector('input')!
  const count = main.querySelector('output')!
  const body = main.querySelector('tbody')!
  const display = (form: string) => form.replaceAll('/', ' / ')
  function filter() {
    const query = search.value.trim().toLowerCase()
    const matches = verbs.filter(row => row.some(value => value.toLowerCase().includes(query)))
    count.value = matches.length === 1 ? '1 verb' : `${matches.length} verbs`
    body.innerHTML = matches.map(([base, past, participle, german]) => `
      <tr><th scope="row">${base}</th><td>${display(past)}</td><td>${display(participle)}</td><td lang="de">${german}</td></tr>`).join('') ||
      '<tr><td colspan="4">No match. Check the spelling or try a shorter search.</td></tr>'
  }
  search.oninput = filter
  filter()
}
