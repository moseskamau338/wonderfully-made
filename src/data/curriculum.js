import dust from './modules/dust.js'
import cell from './modules/cell.js'
import dna from './modules/dna.js'
import energy from './modules/energy.js'
import heart from './modules/heart.js'
import lungs from './modules/lungs.js'
import nerves from './modules/nerves.js'

// The journey order. To add a body system: create a module file and add it here.
export const modules = [dust, cell, dna, energy, heart, lungs, nerves]

export const comingSoon = [
  { title: 'Bones & Muscles', icon: '🦴', verse: 'Ezekiel 37:6' },
  { title: 'The Digestive Garden', icon: '🍎', verse: 'Genesis 1:29' },
  { title: 'Kidneys & Cleansing', icon: '💧', verse: 'Psalm 51:7' },
  { title: 'The Defenders (Immunity)', icon: '🛡️', verse: 'Psalm 91:4' },
  { title: 'Hormones: Body Messages', icon: '🕊️', verse: 'Ecclesiastes 3:1' },
  { title: 'Senses: Eye, Ear & Skin', icon: '👁️', verse: 'Proverbs 20:12' },
  { title: 'Growth & New Life', icon: '👶', verse: 'Psalm 139:13' },
]

export const byId = Object.fromEntries(modules.map((m) => [m.id, m]))

// Every retrieval question in the course (lesson checks + quizzes), for spaced review.
export const allQuestions = {}
for (const m of modules) {
  for (const l of m.lessons) allQuestions[l.check.id] = { ...l.check, module: m.id }
  for (const q of m.quiz) allQuestions[q.id] = { ...q, module: m.id }
}
