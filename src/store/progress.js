// All learner progress lives in the browser (localStorage). No server, no account.
import { reactive, watch, computed } from 'vue'

const KEY = 'wonderfully-made:v1'
// Leitner spacing (days) for boxes 0..6. Box 0 = "see again today".
export const INTERVALS = [0, 1, 2, 4, 8, 16, 35]

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) { /* ignore corrupt storage */ }
  return { profiles: {}, current: null, settings: { sound: true } }
}

export const state = reactive(load())
export const toasts = reactive([])

watch(state, (s) => {
  try { localStorage.setItem(KEY, JSON.stringify(s)) } catch (e) { /* storage full */ }
}, { deep: true })

export const me = computed(() => (state.current ? state.profiles[state.current] : null))

const dayKey = (d = new Date()) => d.toISOString().slice(0, 10)
const isSabbath = (d) => d.getDay() === 6 // Saturday

export function createProfile(name, avatar) {
  const id = 'p' + Date.now().toString(36)
  state.profiles[id] = {
    id, name: name.trim() || 'Learner', avatar: avatar || '🌱',
    createdAt: Date.now(), xp: 0,
    lessons: {},      // "module/lesson": timestamp
    quizzes: {},      // module: { best, attempts, mastered }
    games: {},        // module: best score
    cards: {},        // questionId: { box, due, right, wrong }
    badges: {},       // badgeId: timestamp
    streak: { count: 0, last: null, best: 0 },
    depth: 'simple',  // simple | deeper | advanced
    reflections: {},  // module: text
    designs: {},      // module: learner's own design idea
    log: [],          // recent activity
  }
  state.current = id
  return id
}

export function selectProfile(id) { state.current = id }
export function signOut() { state.current = null }
export function deleteProfile(id) {
  delete state.profiles[id]
  if (state.current === id) state.current = null
}

export function toast(text, kind = 'info', icon = '✨') {
  const id = Math.random()
  toasts.push({ id, text, kind, icon })
  setTimeout(() => {
    const i = toasts.findIndex((t) => t.id === id)
    if (i >= 0) toasts.splice(i, 1)
  }, 3600)
}

// ---------- XP & levels ----------
export const LEVELS = [
  'Curious Seeker', 'Dust Explorer', 'Cell Watcher', 'Code Reader', 'Energy Tracker',
  'River Guide', 'Breath Keeper', 'Signal Runner', 'Temple Keeper', 'Wonder Scholar', 'Master of Wonder',
]
export const levelOf = (xp) => Math.floor(Math.sqrt(xp / 60)) + 1
export const xpForLevel = (lvl) => 60 * (lvl - 1) ** 2
export const levelName = (lvl) => LEVELS[Math.min(lvl - 1, LEVELS.length - 1)]

export function addXP(n, why) {
  const p = me.value
  if (!p) return
  const before = levelOf(p.xp)
  p.xp += n
  touchStreak()
  p.log.unshift({ t: Date.now(), xp: n, why })
  p.log.length = Math.min(p.log.length, 40)
  const after = levelOf(p.xp)
  if (after > before) toast(`Level ${after}: ${levelName(after)}!`, 'level', '🌟')
}

// ---------- Gentle streak: Sabbath never breaks it ----------
function touchStreak() {
  const p = me.value
  const today = dayKey()
  if (p.streak.last === today) return
  if (!p.streak.last) { p.streak.count = 1 }
  else {
    // walk back from yesterday, skipping Sabbaths, to see if the chain is intact
    const d = new Date(); d.setDate(d.getDate() - 1)
    while (isSabbath(d) && dayKey(d) !== p.streak.last) d.setDate(d.getDate() - 1)
    p.streak.count = dayKey(d) === p.streak.last ? p.streak.count + 1 : 1
  }
  p.streak.last = today
  p.streak.best = Math.max(p.streak.best, p.streak.count)
  if (p.streak.count >= 7) award('streak-7', '7-day streak', '🔥')
}
export const todayIsSabbath = () => isSabbath(new Date())

// ---------- Lessons ----------
export function completeLesson(moduleId, lessonId) {
  const p = me.value
  const k = `${moduleId}/${lessonId}`
  if (p.lessons[k]) return false
  p.lessons[k] = Date.now()
  addXP(10, 'Lesson read')
  return true
}
export const lessonDone = (moduleId, lessonId) => !!me.value?.lessons[`${moduleId}/${lessonId}`]

// ---------- Spaced retrieval (Leitner) ----------
export function recordAnswer(qid, correct) {
  const p = me.value
  const c = p.cards[qid] || { box: 0, due: 0, right: 0, wrong: 0 }
  if (correct) { c.box = Math.min(c.box + 1, INTERVALS.length - 1); c.right++ }
  else { c.box = 0; c.wrong++ }
  const due = new Date(); due.setHours(0, 0, 0, 0); due.setDate(due.getDate() + INTERVALS[c.box])
  c.due = due.getTime()
  p.cards[qid] = c
}
export function dueCards() {
  const p = me.value
  if (!p) return []
  const now = Date.now()
  return Object.entries(p.cards).filter(([, c]) => c.due <= now).map(([id]) => id)
}
export function cardStrength(qid) {
  const c = me.value?.cards[qid]
  return c ? c.box / (INTERVALS.length - 1) : 0
}

// ---------- Quizzes, games ----------
export const MASTERY = 0.8
export function quizResult(moduleId, score, total) {
  const p = me.value
  const q = p.quizzes[moduleId] || { best: 0, attempts: 0, mastered: false }
  const pct = total ? score / total : 0
  q.attempts++
  q.best = Math.max(q.best, pct)
  const newlyMastered = !q.mastered && pct >= MASTERY
  if (newlyMastered) q.mastered = true
  p.quizzes[moduleId] = q
  addXP(score * 5 + (newlyMastered ? 50 : 0), 'Quiz')
  return newlyMastered
}
export function gameResult(moduleId, score) {
  const p = me.value
  const prev = p.games[moduleId] || 0
  if (score > prev) p.games[moduleId] = score
  addXP(15, 'Game played')
  return score > prev
}

// ---------- Badges ----------
export function award(id, label, icon = '🏅') {
  const p = me.value
  if (!p || p.badges[id]) return
  p.badges[id] = Date.now()
  toast(`Badge earned: ${label}`, 'badge', icon)
  addXP(25, 'Badge')
}

// ---------- Backup ----------
export function exportProgress() {
  const blob = new Blob([JSON.stringify(me.value, null, 2)], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `wonderfully-made-${me.value.name}.json`
  a.click()
}
export function importProgress(json) {
  const p = JSON.parse(json)
  if (!p || !p.id || !p.name) throw new Error('Not a progress file')
  state.profiles[p.id] = p
  state.current = p.id
}
