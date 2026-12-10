<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { modules } from '../data/curriculum'
import { me, levelOf, levelName, signOut, deleteProfile, exportProgress, importProgress, toast } from '../store/progress'

const router = useRouter()
const p = me
const lvl = computed(() => levelOf(p.value.xp))
const file = ref(null)

const BADGES = [
  ['first-lesson', '📖', 'First Lesson'], ['first-quiz', '📝', 'First Quiz'], ['recall-50', '🧠', '50 Recalls'],
  ['long-memory', '🗝️', 'Long-term Memory'], ['inventor', '🛠️', 'Think like the Inventor'], ['all-games', '🕹️', 'Every Game'], ['streak-7', '🔥', '7-day Streak'],
  ...modules.map((m) => [`master-${m.id}`, m.icon, `Mastered ${m.title}`]),
]
const earned = (id) => !!p.value.badges[id]
const mastery = (m) => Math.round((p.value.quizzes[m.id]?.best || 0) * 100)

function leave() { signOut(); router.push('/') }
function remove() {
  if (confirmText.value !== p.value.name) return toast('Type the learner name exactly to delete.', 'info', '⚠️')
  deleteProfile(p.value.id); router.push('/')
}
const confirmText = ref('')
async function onImport(e) {
  try { importProgress(await e.target.files[0].text()); toast('Progress restored', 'info', '✅') }
  catch { toast('That file could not be read', 'info', '⚠️') }
}
</script>

<template>
  <div class="container page">
    <section class="panel pad who">
      <div class="av">{{ p.avatar }}</div>
      <div>
        <h1>{{ p.name }}</h1>
        <p class="muted">Level {{ lvl }} · {{ levelName(lvl) }} · {{ p.xp }} XP · 🔥 {{ p.streak.count }}-day streak (best {{ p.streak.best }})</p>
      </div>
    </section>

    <h2>Mastery</h2>
    <div class="grid mast">
      <div v-for="m in modules" :key="m.id" class="panel mrow" :style="{ '--c': m.color }">
        <span class="ic">{{ m.icon }}</span>
        <div class="grow"><b>{{ m.title }}</b><div class="bar"><i :style="{ width: mastery(m) + '%', background: m.color }"></i></div></div>
        <span>{{ p.quizzes[m.id]?.mastered ? '⭐' : mastery(m) + '%' }}</span>
      </div>
    </div>

    <h2>Badges</h2>
    <div class="badges">
      <div v-for="[id, icon, label] in BADGES" :key="id" class="badge panel" :class="{ on: earned(id) }">
        <span class="bi">{{ icon }}</span><small>{{ label }}</small>
      </div>
    </div>

    <h2>Your data</h2>
    <div class="panel pad data">
      <p class="muted">Progress is stored only in this browser. Download a backup to move it to another device.</p>
      <div class="row">
        <button class="btn" @click="exportProgress">⬇ Download backup</button>
        <button class="btn" @click="file.click()">⬆ Restore backup</button>
        <input ref="file" type="file" accept="application/json" hidden @change="onImport" />
        <button class="btn" @click="leave">Switch learner</button>
      </div>
      <details>
        <summary class="muted">Delete this learner</summary>
        <p class="muted">Type <b>{{ p.name }}</b> to confirm. This cannot be undone.</p>
        <div class="row"><input v-model="confirmText" /><button class="btn" @click="remove">Delete</button></div>
      </details>
    </div>
  </div>
</template>

<style scoped>
.page { padding-top: 34px; }
.pad { padding: 24px; }
.who { display: flex; gap: 20px; align-items: center; margin-bottom: 30px; }
.who h1 { margin: 0; }
.av { font-size: 4rem; }
h2 { margin-top: 30px; }
.mast { grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }
.mrow { display: flex; align-items: center; gap: 12px; padding: 14px 16px; }
.grow { flex: 1; }
.grow .bar { margin-top: 6px; }
.ic { font-size: 1.6rem; }
.badges { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 12px; }
.badge { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 16px 8px; text-align: center; filter: grayscale(1); opacity: .35; }
.badge.on { filter: none; opacity: 1; border-color: rgba(255,210,122,.45); }
.bi { font-size: 2rem; }
.row { display: flex; gap: 10px; flex-wrap: wrap; }
details { margin-top: 18px; }
</style>
