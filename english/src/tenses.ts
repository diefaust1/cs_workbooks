export type Tense = {
  time: 'Past' | 'Present' | 'Future'
  form: 'Simple' | 'Continuous' | 'Perfect' | 'Perfect Continuous'
  verb: string
  ending: string
  use: string
  examples: [string, string]
  patterns: [string, string, string]
  keywords: string[]
  note: string
  compare: string
  difference: string
}

export const tenses: Tense[] = [
  {
    time: 'Past', form: 'Simple', verb: 'played', ending: 'yesterday.',
    use: 'Describe a finished event or a habit in a finished period of time.',
    examples: ['We saw a fox on the way home last night.', 'As a child, I walked to school every day.'],
    patterns: ['subject + past form', 'subject + did not + base verb', 'Did + subject + base verb?'],
    keywords: ['yesterday', 'last week', 'two days ago', 'in 2019'],
    note: 'Regular verbs take -ed. Irregular verbs change in other ways (go → went). After did, use the base verb. For be, use was or were without did.',
    compare: 'Present Perfect', difference: '“I lost my keys yesterday” tells us when. “I have lost my keys” explains why I cannot get in now.'
  },
  {
    time: 'Past', form: 'Continuous', verb: 'was playing', ending: 'at noon.',
    use: 'Show an action in progress at a past moment, often as the background to a shorter event.',
    examples: ['I was cooking when the lights went out.', 'While we were walking home, it started to snow.'],
    patterns: ['subject + was/were + verb-ing', 'subject + was/were not + verb-ing', 'Was/Were + subject + verb-ing?'],
    keywords: ['while', 'when', 'at that moment', 'at eight last night'],
    note: 'Use was with I, he, she and it. Use were with you, we and they.',
    compare: 'Past Simple', difference: '“I was reading when Ali called” puts the reading in progress. The call is the shorter event.'
  },
  {
    time: 'Past', form: 'Perfect', verb: 'had played', ending: 'before lunch.',
    use: 'Look back from a point in the past to something that happened even earlier.',
    examples: ['The bus had left by the time I arrived.', 'She knew the ending because she had read the book.'],
    patterns: ['subject + had + past participle', 'subject + had not + past participle', 'Had + subject + past participle?'],
    keywords: ['already', 'before', 'by the time', 'never … before'],
    note: 'The past participle is the third verb form, as in take → took → taken. Had stays the same for every subject.',
    compare: 'Past Simple', difference: '“When I arrived, he left” suggests he left then. “When I arrived, he had left” means he was already gone.'
  },
  {
    time: 'Past', form: 'Perfect Continuous', verb: 'had been playing', ending: 'for an hour by noon.',
    use: 'Emphasise how long an activity continued up to a past moment or explain a past result.',
    examples: ['We had been waiting for an hour when the train came.', 'His shoes were muddy because he had been gardening.'],
    patterns: ['subject + had been + verb-ing', 'subject + had not been + verb-ing', 'Had + subject + been + verb-ing?'],
    keywords: ['for', 'since', 'all morning', 'how long'],
    note: 'For gives a length of time. Since gives the starting point. The activity may have stopped just before the past moment.',
    compare: 'Past Perfect', difference: '“She had painted two walls” counts finished walls. “She had been painting for two hours” tells us how long she worked.'
  },
  {
    time: 'Present', form: 'Simple', verb: 'plays', ending: 'every day.',
    use: 'Talk about habits, facts, states and fixed timetables.',
    examples: ['He usually cycles to school.', 'The train leaves at six tomorrow.'],
    patterns: ['subject + base verb (-s for he/she/it)', 'subject + do/does not + base verb', 'Do/Does + subject + base verb?'],
    keywords: ['usually', 'often', 'every day', 'sometimes', 'never'],
    note: 'Use does with he, she and it. The main verb then loses its -s. For be, use am, is or are without do or does.',
    compare: 'Present Continuous', difference: '“I walk to school” describes my routine. “I am walking to school” tells you what I am doing now.'
  },
  {
    time: 'Present', form: 'Continuous', verb: 'is playing', ending: 'right now.',
    use: 'Describe something happening now, a temporary situation or a future arrangement.',
    examples: ['We are staying with friends this week.', 'I am meeting Sam at the station tomorrow.'],
    patterns: ['subject + am/is/are + verb-ing', 'subject + am/is/are not + verb-ing', 'Am/Is/Are + subject + verb-ing?'],
    keywords: ['now', 'at the moment', 'currently', 'this week'],
    note: 'Use I am, he/she/it is and you/we/they are. State verbs such as know and believe usually take a simple form.',
    compare: 'Present Simple', difference: '“She lives in London” describes her home. “She is living in London this summer” suggests a temporary stay.'
  },
  {
    time: 'Present', form: 'Perfect', verb: 'has played', ending: 'twice today.',
    use: 'Connect the past to now through an experience, a present result or a state that continues.',
    examples: ['Have you ever ridden a horse?', 'We have known each other since 2020.'],
    patterns: ['subject + have/has + past participle', 'subject + have/has not + past participle', 'Have/Has + subject + past participle?'],
    keywords: ['ever', 'yet', 'already', 'just', 'so far', 'since'],
    note: 'Use has with he, she and it. For regular verbs the past participle ends in -ed. Check irregular forms such as write → written.',
    compare: 'Past Simple', difference: '“I have visited Rome twice” counts visits up to now. “I visited Rome in May” gives a finished past time.'
  },
  {
    time: 'Present', form: 'Perfect Continuous', verb: 'has been playing', ending: 'since noon.',
    use: 'Focus on an activity that began earlier and is still happening or has just stopped with a visible result.',
    examples: ['I have been studying for three hours.', 'The ground is wet because it has been raining.'],
    patterns: ['subject + have/has been + verb-ing', 'subject + have/has not been + verb-ing', 'Have/Has + subject + been + verb-ing?'],
    keywords: ['for', 'since', 'all day', 'lately', 'how long'],
    note: 'Use for with a duration (for two weeks) and since with a starting point (since Monday). Use the present perfect simple for states such as knowing someone.',
    compare: 'Present Perfect', difference: '“I have read three chapters” counts the result. “I have been reading for an hour” highlights the activity.'
  },
  {
    time: 'Future', form: 'Simple', verb: 'will play', ending: 'tomorrow.',
    use: 'Make a prediction, offer help, promise something or decide what to do as you speak.',
    examples: ['I think our team will win.', 'That bag looks heavy. I will carry it for you.'],
    patterns: ['subject + will + base verb', 'subject + will not + base verb', 'Will + subject + base verb?'],
    keywords: ['tomorrow', 'next week', 'probably', 'I think'],
    note: 'Will not often becomes won’t. For a plan you already made or a prediction based on visible evidence, you can use be going to + base verb.',
    compare: 'Present Continuous', difference: '“I will call Mia” can be a decision made now. “I am meeting Mia at six” describes an arrangement.'
  },
  {
    time: 'Future', form: 'Continuous', verb: 'will be playing', ending: 'at noon tomorrow.',
    use: 'Picture an activity in progress at a particular future time.',
    examples: ['This time tomorrow we will be flying to Paris.', 'At eight I will be eating dinner.'],
    patterns: ['subject + will be + verb-ing', 'subject + will not be + verb-ing', 'Will + subject + be + verb-ing?'],
    keywords: ['this time tomorrow', 'at noon tomorrow', 'when you arrive'],
    note: 'In a future time clause after when, use the present simple. Say “I will be waiting when you arrive.”',
    compare: 'Future Simple', difference: '“I will start work at nine” gives the starting time. “I will be working at nine” places us inside the activity.'
  },
  {
    time: 'Future', form: 'Perfect', verb: 'will have played', ending: 'twice by Friday.',
    use: 'Look ahead to a deadline and say what will be complete by then.',
    examples: ['By June we will have finished the course.', 'The film will have started by the time we get there.'],
    patterns: ['subject + will have + past participle', 'subject + will not have + past participle', 'Will + subject + have + past participle?'],
    keywords: ['by then', 'by Friday', 'by the time', 'before'],
    note: 'Use have after will for every subject, even he, she and it. The past participle is the third form, as in eat → ate → eaten.',
    compare: 'Future Continuous', difference: '“At six I will be cooking” means dinner is in progress. “By six I will have cooked dinner” means it will be ready.'
  },
  {
    time: 'Future', form: 'Perfect Continuous', verb: 'will have been playing', ending: 'for an hour by noon.',
    use: 'Look ahead and measure how long an activity will have continued at a future point.',
    examples: ['By July I will have been working here for a year.', 'When we reach the lake, we will have been hiking for five hours.'],
    patterns: ['subject + will have been + verb-ing', 'subject + will not have been + verb-ing', 'Will + subject + have been + verb-ing?'],
    keywords: ['by then', 'for', 'by the time', 'by next year'],
    note: 'Include a future reference point and a duration when the context does not already supply them.',
    compare: 'Future Perfect', difference: '“By noon we will have walked ten kilometres” measures distance. “By noon we will have been walking for two hours” measures time.'
  }
]
