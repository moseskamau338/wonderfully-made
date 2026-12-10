<script setup>
import { computed } from 'vue'
import { modules, stages } from '../data/curriculum'
import IntroVideo from '../components/IntroVideo.vue'
import { me, levelOf, xpForLevel, levelName, dueCards, todayIsSabbath } from '../store/progress'

const p = me
const lvl = computed(() => levelOf(p.value.xp))
const toNext = computed(() => {
  const a = xpForLevel(lvl.value), b = xpForLevel(lvl.value + 1)
  return Math.round(((p.value.xp - a) / (b - a)) * 100)
})
const due = computed(() => dueCards().length)

function stats(m) {
  const read = m.lessons.filter((l) => p.value.lessons[`${m.id}/${l.id}`]).length
  const q = p.value.quizzes[m.id]
  return { read, total: m.lessons.length, mastered: !!q?.mastered, best: q ? Math.round(q.best * 100) : 0, played: !!p.value.games[m.id] }
}
function progress(m) {
  const s = stats(m)
  return Math.round(((s.read / s.total) * 0.5 + (s.mastered ? 0.35 : (s.best / 100) * 0.3) + (s.played ? 0.15 : 0)) * 100)
}
// Mastery-based unlocking: the next module opens once the previous one is read through or its quiz is mastered.
function unlocked(idx) {
  if (typeof idx !== 'number') idx = modules.indexOf(idx)
  if (idx === 0) return true
  const s = stats(modules[idx - 1])
  return s.mastered || s.read === s.total
}
const greeting = computed(() => {
  const h = new Date().getHours()
  return todayIsSabbath() ? 'Happy Sabbath' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
})
const nextModule = computed(() => modules.find((m, i) => unlocked(i) && progress(m) < 100) || modules[0])
</script>

<template>
  <div class="container page">
    <section class="head">
      <div>
        <h1 class="hi">{{ greeting }}, {{ p.name }} {{ p.avatar }}</h1>
        <p class="muted">Level {{ lvl }} · <b class="gold">{{ levelName(lvl) }}</b></p>
        <div class="bar lvlbar"><i :style="{ width: toNext + '%' }"></i></div>
        <small class="muted">{{ p.xp }} XP · {{ xpForLevel(lvl + 1) - p.xp }} to level {{ lvl + 1 }}</small>
      </div>
      <div class="actions">
        <router-link v-if="due" to="/review" class="btn primary">🧠 Review {{ due }} card{{ due > 1 ? 's' : '' }}</router-link>
        <router-link :to="'/m/' + nextModule.id" class="btn" :class="{ primary: !due }">▶ Continue: {{ nextModule.title }}</router-link>
        <IntroVideo label="🎬 Intro" :auto-open="!me.seenIntro" @opened="me.seenIntro = true" />
      </div>
    </section>

    <h2 class="serif">Your journey through the body</h2>
    <p class="muted intro">The path follows Dr. Stephen Smith's "Terms of Creation": first the materials, then the body built the way an inventor would build it, from framework to motor power to the systems that keep it alive. <router-link to="/about">Why?</router-link></p>

    <div class="path">
      <template v-for="st in stages" :key="st.title">
        <div class="stage-h"><h3 class="serif">{{ st.title }}</h3><small class="muted">{{ st.note }}</small></div>
        <template v-for="(m, j) in st.items" :key="m.id || m.title">
          <div v-if="!m.soon" class="stop" :class="{ locked: !unlocked(m), right: modules.indexOf(m) % 2 }">
            <div class="node" :style="{ '--c': m.color }">
              <svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19" class="track" /><circle cx="22" cy="22" r="19" class="fill" :style="{ strokeDasharray: (progress(m) / 100) * 119.4 + ' 200' }" /></svg>
              <span>{{ m.icon }}</span>
            </div>
            <router-link :to="'/m/' + m.id" class="mcard panel" :style="{ '--c': m.color }">
              <div class="cover" :style="{ backgroundImage: `url(./${m.cover})` }"></div>
              <div class="body">
                <small class="step">Step {{ modules.indexOf(m) + 1 }}</small>
                <h3>{{ m.title }}</h3>
                <p class="muted sub">{{ m.subtitle }}</p>
                <div class="chips">
                  <span class="chip">📖 {{ stats(m).read }}/{{ stats(m).total }}</span>
                  <span class="chip" :class="{ ok: stats(m).mastered }">{{ stats(m).mastered ? '⭐ Mastered' : `📝 ${stats(m).best}%` }}</span>
                  <span class="chip" :class="{ ok: stats(m).played }">🎮 {{ stats(m).played ? 'Played' : m.gameTitle }}</span>
                </div>
                <p v-if="!unlocked(m)" class="lockmsg">🔒 Finish "{{ modules[modules.indexOf(m) - 1].title }}" to unlock (you can still peek)</p>
              </div>
            </router-link>
          </div>
          <div v-else class="stop soon" :class="{ right: j % 2 }">
            <div class="node"><span>{{ m.icon }}</span></div>
            <div class="mcard panel ghost"><div class="body"><small class="step">Coming soon</small><h3>{{ m.title }}</h3><p class="muted sub">{{ m.verse }}</p></div></div>
          </div>
        </template>
      </template>
    </div>
  </div>
</template>

<style scoped>
.page { padding-top: 34px; }
.head { display: flex; justify-content: space-between; align-items: flex-end; gap: 20px; flex-wrap: wrap; margin-bottom: 40px; }
.hi { font-size: clamp(1.6rem, 4vw, 2.4rem); }
.gold { color: var(--gold); }
.lvlbar { width: 320px; max-width: 80vw; margin: 8px 0 4px; }
.actions { display: flex; gap: 10px; flex-wrap: wrap; }
.intro { max-width: 640px; }
.path { position: relative; margin-top: 30px; display: flex; flex-direction: column; gap: 26px; }
.path::before { content: ''; position: absolute; left: 50%; top: 0; bottom: 0; width: 3px; transform: translateX(-50%); background: linear-gradient(var(--gold), rgba(124,156,255,.4), transparent); border-radius: 3px; }
.stop { position: relative; display: grid; grid-template-columns: 1fr 70px 1fr; align-items: center; }
.stop .mcard { grid-column: 1; grid-row: 1; }
.stop.right .mcard { grid-column: 3; }
.node { grid-column: 2; grid-row: 1; justify-self: center; width: 64px; height: 64px; position: relative; display: grid; place-items: center; font-size: 1.6rem; background: var(--bg2); border-radius: 50%; z-index: 1; }
.node svg { position: absolute; inset: 0; transform: rotate(-90deg); }
.node .track { fill: none; stroke: rgba(255,255,255,.1); stroke-width: 3; }
.node .fill { fill: none; stroke: var(--c, var(--gold)); stroke-width: 3.5; stroke-linecap: round; transition: stroke-dasharray .8s; }
.mcard { display: flex; overflow: hidden; text-decoration: none; color: var(--text); transition: transform .2s, border-color .2s; }
.mcard:hover { transform: translateY(-3px); border-color: var(--c); }
.cover { width: 150px; flex-shrink: 0; background-size: cover; background-position: center; background-color: #10183a; }
.body { padding: 16px 18px; }
.step { color: var(--c, var(--muted)); font-weight: 700; text-transform: uppercase; letter-spacing: .08em; font-size: .7rem; }
.sub { margin: 0 0 10px; font-size: .9rem; }
.chips { display: flex; gap: 6px; flex-wrap: wrap; }
.chip.ok { border-color: rgba(255,210,122,.5); color: var(--gold); }
.locked .mcard { filter: grayscale(.7); opacity: .7; }
.lockmsg { font-size: .8rem; color: var(--muted); margin: 8px 0 0; }
.soon { opacity: .5; }
.stage-h { position: relative; z-index: 1; text-align: center; background: var(--bg); padding: 10px 16px; margin: 14px auto 0; border-radius: 14px; border: 1px solid var(--line); max-width: 460px; }
.stage-h h3 { margin: 0; color: var(--gold); }
.ghost { border-style: dashed; }
@media (max-width: 760px) {
  .path::before { left: 32px; }
  .stop, .stop.right { grid-template-columns: 64px 1fr; gap: 12px; }
  .node { grid-column: 1; }
  .stop .mcard, .stop.right .mcard { grid-column: 2; }
  .cover { width: 90px; }
}
</style>
