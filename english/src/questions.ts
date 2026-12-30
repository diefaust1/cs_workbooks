import type { Tense } from './tenses'

type Name = `${Tense['time']} ${Tense['form']}`
type Question = [sentence: string, cue: string, solution: string, ...alternatives: string[]]

export const questions: Record<Name, [Question, Question, Question, Question, Question]> = {
  'Past Simple': [
    ['We _ the museum last Saturday.', 'visit', 'visited'],
    ['Mia _ her keys on the bus yesterday.', 'lose', 'lost'],
    ['I _ the alarm this morning.', 'not hear', 'did not hear', "didn’t hear"],
    ['The children _ hungry after the hike.', 'be', 'were'],
    ['Dad _ a loaf of bread on his way home.', 'buy', 'bought'],
  ],
  'Past Continuous': [
    ['I _ dinner when the phone rang.', 'cook', 'was cooking'],
    ['At six yesterday, the twins _ in the pool.', 'swim', 'were swimming'],
    ['We _ when the teacher gave the instructions.', 'not listen', 'were not listening', 'weren’t listening'],
    ['A fox crossed the road while Sara _ home.', 'drive', 'was driving'],
    ['At midnight, you _ a film.', 'watch', 'were watching'],
  ],
  'Past Perfect': [
    ['The train _ by the time we reached the platform.', 'leave', 'had left'],
    ['I knew the story because I _ the book before.', 'read', 'had read'],
    ['Max was hungry because he _ breakfast.', 'not eat', 'had not eaten', 'hadn’t eaten'],
    ['By sunset, we _ the tent.', 'put up', 'had put up'],
    ['She showed us the picture she _ that morning.', 'draw', 'had drawn'],
  ],
  'Past Perfect Continuous': [
    ['We _ for an hour when the doors opened.', 'wait', 'had been waiting'],
    ['Her hands were blue because she _ the fence.', 'paint', 'had been painting'],
    ['He was tired because he _ well for weeks.', 'not sleep', 'had not been sleeping', 'hadn’t been sleeping'],
    ['The sun came out after it _ all morning.', 'rain', 'had been raining'],
    ['By the time we stopped, I _ for five hours.', 'drive', 'had been driving'],
  ],
  'Present Simple': [
    ['My brother _ to school every morning.', 'walk', 'walks'],
    ['We _ chess on Fridays.', 'play', 'play'],
    ['Lea _ coffee.', 'not like', 'does not like', 'doesn’t like'],
    ['The library _ at nine on weekdays.', 'open', 'opens'],
    ['My parents _ both teachers.', 'be', 'are'],
  ],
  'Present Continuous': [
    ['Look! The dog _ a butterfly.', 'chase', 'is chasing'],
    ['I _ a letter right now.', 'write', 'am writing'],
    ['They _ the computer at the moment.', 'not use', 'are not using', 'aren’t using'],
    ['We _ our cousins tomorrow afternoon.', 'meet', 'are meeting'],
    ['Listen! Someone _ at the door.', 'knock', 'is knocking'],
  ],
  'Present Perfect': [
    ['I _ this film twice so far.', 'see', 'have seen'],
    ['Sam _ his arm, so he cannot play today.', 'break', 'has broken'],
    ['We _ the project yet.', 'not finish', 'have not finished', 'haven’t finished'],
    ['They _ each other since childhood.', 'know', 'have known'],
    ['Our team _ three matches this season so far.', 'win', 'has won', 'have won'],
  ],
  'Present Perfect Continuous': [
    ['I _ for the exam since Monday.', 'study', 'have been studying'],
    ['Her shoes are muddy because she _ in the woods.', 'run', 'has been running'],
    ['We _ much lately.', 'not travel', 'have not been travelling', 'haven’t been travelling', 'have not been traveling', 'haven’t been traveling'],
    ['It _ since early this morning.', 'snow', 'has been snowing'],
    ['The children _ outside for two hours now.', 'play', 'have been playing'],
  ],
  'Future Simple': [
    ['I think it _ tomorrow.', 'rain', 'will rain'],
    ['That box looks heavy. I _ you.', 'help', 'will help'],
    ['I promise I _ your secret.', 'not tell', 'will not tell', 'won’t tell'],
    ['One day people _ on Mars.', 'live', 'will live'],
    ['The phone is ringing. I _ it!', 'answer', 'will answer'],
  ],
  'Future Continuous': [
    ['This time tomorrow, we _ over Spain.', 'fly', 'will be flying'],
    ['At ten tonight, I _ for my test.', 'revise', 'will be revising'],
    ['She _ during the holidays.', 'not work', 'will not be working', 'won’t be working'],
    ['When you arrive, Dad _ outside the station.', 'wait', 'will be waiting'],
    ['At noon tomorrow, the players _ on the field.', 'train', 'will be training'],
  ],
  'Future Perfect': [
    ['By Friday, I _ the report.', 'finish', 'will have finished'],
    ['The bus _ by the time we reach the stop.', 'leave', 'will have left'],
    ['We _ enough money by June.', 'not save', 'will not have saved', 'won’t have saved'],
    ['By next summer, she _ ten countries.', 'visit', 'will have visited'],
    ['By midnight, they _ all the invitations.', 'send', 'will have sent'],
  ],
  'Future Perfect Continuous': [
    ['By noon, I _ for three hours.', 'study', 'will have been studying'],
    ['By July, she _ here for ten years.', 'teach', 'will have been teaching'],
    ['By the time we land, we _ for twelve hours.', 'fly', 'will have been flying'],
    ['By six, the band _ for five hours.', 'rehearse', 'will have been rehearsing'],
    ['When the race ends, he _ for more than four hours.', 'run', 'will have been running'],
  ],
}

