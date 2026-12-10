<script setup>
import { ref, computed, defineAsyncComponent, watch } from 'vue'
import { byId, modules } from '../data/curriculum'
import Scene3D from '../components/Scene3D.vue'
import QuestionCard from '../components/QuestionCard.vue'
import Quiz from '../components/Quiz.vue'
import { me, completeLesson, lessonDone, award, addXP, gameResult, toast } from '../store/progress'

const props = defineProps({ id: String })
const m = computed(() => byId[props.id])
const tab = ref('learn')
const step = ref(-1) // -1 = intro (Creation lens)
const checking = ref(false)
const depth = computed({ get: () => me.value.depth, set: (v) => (me.value.depth = v) })
const lesson = computed(() => m.value.lessons[step.value])
const idx = computed(() => modules.findIndex((x) => x.id === props.id))
const nextMod = computed(() => modules[idx.value + 1])

// Each module's game lives in src/games/<Name>.vue
const games = import.meta.glob('../games/*.vue')
const Game = computed(() => defineAsyncComponent(games[`../games/${m.value.game}.vue`]))

watch(() => props.id, () => { tab.value = 'learn'; step.value = -1 })

function startCheck() { checking.value = true }
function afterCheck() {
  checking.value = false
  if (completeLesson(m.value.id, lesson.value.id)) award('first-lesson', 'First Lesson', '📖')
  if (m.value.lessons.every((l) => lessonDone(m.value.id, l.id))) award(`read-${m.value.id}`, `Read all of ${m.value.title}`, '📚')
  if (step.value < m.value.lessons.length - 1) step.value++
  else { tab.value = 'quiz'; toast('Lessons done! Now show what you remember.', 'info', '📝') }
}
function onGameEnd(score) {
  const best = gameResult(m.value.id, score)
  if (best) toast(`New best: ${score}`, 'info', '🏆')
  award(`game-${m.value.id}`, `Played ${m.value.gameTitle}`, '🎮')
  if (modules.every((x) => me.value.games[x.id])) award('all-games', 'Player of every game', '🕹️')
}
const revealed = ref(false)
watch(() => props.id, () => (revealed.value = false))
const idea = computed({
  get: () => me.value.designs?.[m.value.id] || '',
  set: (v) => ((me.value.designs ||= {})[m.value.id] = v),
})
function reveal() {
  revealed.value = true
  if (idea.value.trim().length > 10) { award('inventor', 'Think like the Inventor', '🛠️'); addXP(5, 'Design idea') }
}
const reflection = computed({
  get: () => me.value.reflections[m.value.id] || '',
  set: (v) => (me.value.reflections[m.value.id] = v),
})
function saveReflection() {
  if (reflection.value.trim().length < 20) return toast('Write a little more: a full thought or two.', 'info', '✍️')
  award(`reflect-${m.value.id}`, 'Thoughtful reflection', '✍️')
  addXP(5, 'Reflection')
}
</script>

<template>
  <div v-if="m" class="mod" :style="{ '--c': m.color }">
    <header class="banner" :style="{ backgroundImage: `url(./${m.cover})` }">
      <div class="container bin">
        <router-link to="/journey" class="back">← Journey</router-link>
        <h1>{{ m.icon }} {{ m.title }}</h1>
        <p class="sub">{{ m.subtitle }}</p>
        <nav class="tabs">
          <button :class="{ on: tab === 'learn' }" @click="tab = 'learn'">📖 Learn</button>
          <button :class="{ on: tab === 'play' }" @click="tab = 'play'">🎮 {{ m.gameTitle }}</button>
          <button :class="{ on: tab === 'quiz' }" @click="tab = 'quiz'">📝 Quiz</button>
          <button :class="{ on: tab === 'live' }" @click="tab = 'live'">🌿 Live it</button>
        </nav>
      </div>
    </header>

    <div class="container content">
      <!-- LEARN -->
      <div v-if="tab === 'learn'" class="learn">
        <div class="viewer panel">
          <Scene3D :model="m.model" :scene="m.scene" :color="m.color" :pulse="m.id === 'heart'" height="100%" />
        </div>
        <div class="reader">
          <div class="dots">
            <button :class="{ on: step === -1 }" title="Creation lens" @click="step = -1; checking = false">✦</button>
            <button v-for="(l, i) in m.lessons" :key="l.id" :class="{ on: step === i, done: lessonDone(m.id, l.id) }" :title="l.title" @click="step = i; checking = false">{{ i + 1 }}</button>
          </div>

          <transition name="fade" mode="out-in">
            <article v-if="step === -1" key="intro" class="panel card">
              <span class="chip">✦ Creation lens</span>
              <p class="verse">"{{ m.verse.text }}"<cite>{{ m.verse.ref }}</cite></p>
              <p v-html="m.wonder"></p>
              <div v-if="m.design" class="design">
                <span class="chip">🛠️ Design challenge: think like the Inventor</span>
                <p><b>The need:</b> {{ m.design.need }}</p>
                <p class="muted">{{ m.design.prompt }}</p>
                <textarea v-if="!revealed" v-model="idea" placeholder="Sketch your idea in a sentence or two. A guess is fine: trying first makes the answer stick."></textarea>
                <button v-if="!revealed" class="btn" @click="reveal">Reveal the Creator's design</button>
                <transition name="fade"><p v-if="revealed" class="revealed" v-html="m.design.reveal"></p></transition>
              </div>
              <button class="btn primary" @click="step = 0">Begin lesson 1 →</button>
            </article>

            <article v-else-if="!checking" :key="'l' + step" class="panel card">
              <div class="lhead">
                <small class="muted">Lesson {{ step + 1 }} of {{ m.lessons.length }}</small>
                <div class="depth" role="group" aria-label="Depth">
                  <button :class="{ on: depth === 'simple' }" @click="depth = 'simple'">Simple</button>
                  <button :class="{ on: depth === 'deeper' }" @click="depth = 'deeper'">Deeper</button>
                  <button :class="{ on: depth === 'advanced' }" @click="depth = 'advanced'">Advanced</button>
                </div>
              </div>
              <h2>{{ lesson.title }}</h2>
              <p v-html="lesson.simple"></p>
              <transition name="fade"><div v-if="depth !== 'simple'" class="layer deeper"><b>Going deeper</b><p v-html="lesson.deeper"></p></div></transition>
              <transition name="fade"><div v-if="depth === 'advanced'" class="layer adv"><b>Advanced, made simple</b><p v-html="lesson.advanced"></p></div></transition>
              <div class="analogy">💡 <i>{{ lesson.analogy }}</i></div>
              <div class="row">
                <button class="btn" :disabled="step === 0" @click="step--">←</button>
                <button class="btn primary" @click="startCheck">{{ lessonDone(m.id, lesson.id) ? 'Check yourself again' : 'Check yourself →' }}</button>
              </div>
              <p v-if="depth === 'simple'" class="muted tiny">Ready for more? Switch to <b>Deeper</b> or <b>Advanced</b> above.</p>
            </article>

            <article v-else :key="'c' + step" class="panel card">
              <span class="chip">🧠 Recall: no peeking!</span>
              <QuestionCard :question="lesson.check" @next="afterCheck" style="margin-top: 14px" />
            </article>
          </transition>
        </div>
      </div>

      <!-- PLAY -->
      <div v-else-if="tab === 'play'" class="panel pad">
        <h2>{{ m.gameTitle }}</h2>
        <p class="muted">{{ m.gameBlurb }} <span v-if="me.games[m.id]">Your best: <b class="gold">{{ me.games[m.id] }}</b></span></p>
        <component :is="Game" :module="m" @end="onGameEnd" />
      </div>

      <!-- QUIZ -->
      <div v-else-if="tab === 'quiz'" class="panel pad narrow">
        <h2>Mastery quiz</h2>
        <p class="muted">Score 80% or more to master this module. Questions you miss will return in your daily review.</p>
        <Quiz :module="m" />
        <div v-if="nextMod && me.quizzes[m.id]?.mastered" class="nextup">
          <router-link :to="'/m/' + nextMod.id" class="btn primary">Next: {{ nextMod.icon }} {{ nextMod.title }} →</router-link>
        </div>
      </div>

      <!-- LIVE IT -->
      <div v-else class="grid live">
        <div class="panel pad">
          <span class="chip">🌿 Health law: {{ m.liveIt.law }}</span>
          <h2>Live it</h2>
          <p class="muted">Knowledge of the body is meant to be lived. Try one of these this week:</p>
          <ul class="tips"><li v-for="t in m.liveIt.tips" :key="t">{{ t }}</li></ul>
        </div>
        <div class="panel pad">
          <span class="chip">✍️ Reflect</span>
          <h3 style="margin-top: 10px">{{ m.reflect }}</h3>
          <textarea v-model="reflection" placeholder="Write your thoughts. Explaining an idea in your own words is one of the strongest ways to learn it."></textarea>
          <button class="btn primary" style="margin-top: 10px" @click="saveReflection">Save reflection</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.banner { position: relative; background-size: cover; background-position: center; }
.banner::before { content: ''; position: absolute; inset: 0; background: linear-gradient(0deg, var(--bg) 2%, rgba(7,11,24,.55) 60%, rgba(7,11,24,.75)); }
.bin { position: relative; padding-top: 28px; }
.back { color: var(--muted); text-decoration: none; font-size: .9rem; }
.sub { color: #cfd6f2; margin-top: -6px; }
.tabs { display: flex; gap: 6px; flex-wrap: wrap; padding-bottom: 10px; }
.tabs button { border: 1px solid var(--line); background: rgba(7,11,24,.6); color: var(--muted); padding: .6em 1.1em; border-radius: 12px 12px 0 0; font-weight: 600; }
.tabs button.on { color: var(--text); background: var(--panel-solid); border-bottom-color: var(--c); box-shadow: inset 0 -3px 0 var(--c); }
.content { margin-top: 22px; }
.learn { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; align-items: start; }
.viewer { position: sticky; top: 80px; height: min(72vh, 600px); overflow: hidden; }
.dots { display: flex; gap: 6px; margin-bottom: 12px; flex-wrap: wrap; }
.dots button { width: 34px; height: 34px; border-radius: 50%; border: 1px solid var(--line); background: rgba(255,255,255,.04); color: var(--muted); font-weight: 700; }
.dots button.done { border-color: var(--c); color: var(--c); }
.dots button.on { background: var(--c); color: #111; }
.card { padding: 24px; }
.lhead { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 10px; }
.depth { display: flex; background: rgba(255,255,255,.05); border-radius: 99px; padding: 3px; }
.depth button { border: 0; background: none; color: var(--muted); padding: .35em .8em; border-radius: 99px; font-size: .8rem; font-weight: 600; }
.depth button.on { background: var(--c); color: #111; }
.layer { border-left: 3px solid var(--c); padding: 4px 0 4px 14px; margin: 14px 0; }
.layer p { margin: .3em 0 0; }
.layer.adv { border-left-style: dashed; }
.design { margin: 16px 0; padding: 16px; border-radius: 14px; border: 1px dashed var(--c); background: rgba(255,255,255,.03); }
.design p { margin: .6em 0; }
.design textarea { min-height: 70px; margin-bottom: 10px; }
.revealed { border-left: 3px solid var(--gold); padding-left: 12px; }
.analogy { background: rgba(255,210,122,.08); border: 1px solid rgba(255,210,122,.2); border-radius: 12px; padding: 12px 14px; margin: 16px 0; color: #f6e3b8; }
.row { display: flex; gap: 10px; }
.tiny { font-size: .8rem; }
.pad { padding: 26px; }
.narrow { max-width: 760px; margin: 0 auto; }
.gold { color: var(--gold); }
.nextup { text-align: center; margin-top: 16px; }
.live { grid-template-columns: 1fr 1fr; }
.tips li { margin-bottom: 10px; line-height: 1.55; }
@media (max-width: 900px) {
  .learn, .live { grid-template-columns: 1fr; }
  .viewer { position: relative; top: 0; height: 340px; }
}
</style>
