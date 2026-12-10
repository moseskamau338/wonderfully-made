<script setup>
// Spaced, interleaved retrieval practice across every module.
import { ref, computed } from 'vue'
import { allQuestions, byId } from '../data/curriculum'
import QuestionCard from '../components/QuestionCard.vue'
import { me, dueCards, addXP, award, INTERVALS } from '../store/progress'

const shuffle = (a) => a.sort(() => Math.random() - 0.5)
const mode = ref('due')
const queue = ref(shuffle(dueCards().filter((id) => allQuestions[id])))
const i = ref(0), right = ref(0), done = ref(false)
const q = computed(() => allQuestions[queue.value[i.value]])
const seen = computed(() => Object.keys(me.value.cards).filter((id) => allQuestions[id]))

function practiceMix() {
  // interleave: up to 10 questions drawn from every module you have touched
  queue.value = shuffle([...seen.value]).slice(0, 10)
  mode.value = 'mix'; i.value = 0; right.value = 0; done.value = false
}
function next() {
  if (i.value < queue.value.length - 1) i.value++
  else {
    done.value = true
    addXP(right.value * 4 + 5, 'Review')
    const total = Object.values(me.value.cards).reduce((s, c) => s + c.right, 0)
    if (total >= 50) award('recall-50', '50 correct recalls', '🧠')
    if (Object.values(me.value.cards).some((c) => c.box >= 4)) award('long-memory', 'Long-term memory', '🗝️')
  }
}
const boxes = computed(() => {
  const b = Array(INTERVALS.length).fill(0)
  for (const [id, c] of Object.entries(me.value.cards)) if (allQuestions[id]) b[c.box]++
  return b
})
</script>

<template>
  <div class="container page">
    <h1>Daily review</h1>
    <p class="muted lead">Questions return just as you are about to forget them: tomorrow, then in 2 days, 4, 8, 16, 35. Each correct recall pushes a card further out. Mixing topics (interleaving) makes the learning stick.</p>

    <div class="boxes panel">
      <div v-for="(n, b) in boxes" :key="b" class="box">
        <div class="stack" :style="{ height: 8 + n * 6 + 'px' }"></div>
        <b>{{ n }}</b><small class="muted">{{ b === 0 ? 'learning' : INTERVALS[b] + 'd' }}</small>
      </div>
    </div>

    <div class="panel pad" v-if="q && !done">
      <div class="top"><span class="chip">{{ byId[q.module].icon }} {{ byId[q.module].title }}</span><span class="chip">{{ i + 1 }} / {{ queue.length }}</span></div>
      <QuestionCard :key="q.id + i" :question="q" @answered="(ok) => ok && right++" @next="next" style="margin-top: 14px" />
    </div>
    <div class="panel pad center" v-else-if="done">
      <div class="big">🌿</div>
      <h2>{{ right }} / {{ queue.length }} remembered</h2>
      <p class="muted">Well done. Rest is part of learning too: your brain consolidates memories while you sleep.</p>
      <button v-if="seen.length" class="btn" @click="practiceMix">Practise a mixed set</button>
    </div>
    <div class="panel pad center" v-else>
      <div class="big">✅</div>
      <h2>Nothing due right now</h2>
      <p class="muted" v-if="seen.length">You are all caught up. You can still practise a mixed set from everything you have studied.</p>
      <p class="muted" v-else>Start a module first. The questions you answer there will come back here.</p>
      <button v-if="seen.length" class="btn primary" @click="practiceMix">Practise a mixed set</button>
      <router-link v-else to="/journey" class="btn primary">Go to the journey</router-link>
    </div>
  </div>
</template>

<style scoped>
.page { padding-top: 34px; max-width: 800px; }
.lead { margin-top: -6px; }
.boxes { display: flex; justify-content: space-around; align-items: flex-end; padding: 18px; margin: 20px 0; }
.box { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.stack { width: 34px; border-radius: 6px; background: linear-gradient(0deg, #7c9cff, #ffd27a); max-height: 120px; }
.pad { padding: 26px; }
.top { display: flex; justify-content: space-between; }
.center { text-align: center; }
.big { font-size: 3.5rem; }
</style>
