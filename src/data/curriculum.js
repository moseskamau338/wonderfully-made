import dust from './modules/dust.js'
import cell from './modules/cell.js'
import dna from './modules/dna.js'
import energy from './modules/energy.js'
import bones from './modules/bones.js'
import nerves from './modules/nerves.js'
import heart from './modules/heart.js'
import lungs from './modules/lungs.js'

// The journey follows Dr. Stephen Smith's "Terms of Creation" order (1902):
// the materials first, then framework, the apparatus that moves it, the motor power,
// the systems that maintain life, and finally reproduction.
const soon = (title, icon, verse) => ({ soon: true, title, icon, verse })

export const stages = [
  { title: 'The materials of life', note: 'What the body is made of, and the tiny machines in every cell.', items: [dust, cell, dna, energy] },
  { title: '1 · The framework', note: '"Every inventor creates, first, the frame-work."', items: [bones] },
  { title: '2 · The apparatus that moves it', note: 'Muscles and tendons that work the levers.', items: [soon('Muscles & Movement', '💪', 'Ezekiel 37:6')] },
  { title: '3 · The motor power', note: 'The nerves that give the machine its energy and direction.', items: [nerves] },
  { title: '4 · Keeping it alive', note: 'Supply, cleansing and defence for every cell.', items: [heart, lungs, soon('The Digestive Garden', '🍎', 'Genesis 1:29'), soon('Kidneys & Cleansing', '💧', 'Psalm 51:7'), soon('The Defenders (Immunity)', '🛡️', 'Psalm 91:4'), soon('Hormones: Body Messages', '🕊️', 'Ecclesiastes 3:1'), soon('Senses: Eye, Ear & Skin', '👁️', 'Proverbs 20:12')] },
  { title: '5 · New life', note: 'How the whole design is passed on.', items: [soon('Growth & New Life', '👶', 'Psalm 139:13')] },
]

// Real (playable) modules in journey order. To add a body system: create a module file,
// put it in the right stage above (replacing its "soon" placeholder).
export const modules = stages.flatMap((s) => s.items.filter((m) => !m.soon))

export const byId = Object.fromEntries(modules.map((m) => [m.id, m]))

// Every retrieval question in the course (lesson checks + quizzes), for spaced review.
export const allQuestions = {}
for (const m of modules) {
  for (const l of m.lessons) allQuestions[l.check.id] = { ...l.check, module: m.id }
  for (const q of m.quiz) allQuestions[q.id] = { ...q, module: m.id }
}
