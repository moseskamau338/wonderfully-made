<script setup>
// ATP Factory: run glucose through the right stages for each situation.
// Yields per glucose (textbook, theoretical): glycolysis net 2 ATP + 2 NADH; link 2 NADH + 2 CO2;
// Krebs 2 ATP + 6 NADH + 2 FADH2 + 4 CO2; ETC ≈ 2.5 ATP/NADH + 1.5 ATP/FADH2 → 28; total ≈ 32.
import { ref, reactive, computed } from 'vue'
const emit = defineEmits(['end'])

const STAGES = {
  gly: { name: 'Glycolysis', where: 'Cytoplasm', icon: '✂️' },
  link: { name: 'Link reaction', where: 'Into mitochondrion', icon: '🔗' },
  krebs: { name: 'Krebs cycle', where: 'Mitochondrial matrix', icon: '🔄' },
  etc: { name: 'Electron transport + ATP synthase', where: 'Inner membrane', icon: '⚙️' },
  lac: { name: 'Lactate fermentation', where: 'Cytoplasm', icon: '🥵' },
}
const ROUNDS = [
  { title: 'Marathon runner', o2: true, story: 'Steady running with plenty of oxygen. Get the most ATP from one glucose.', path: ['gly', 'link', 'krebs', 'etc'] },
  { title: '100 m sprint', o2: false, story: 'An all-out sprint: muscles need ATP faster than oxygen can arrive. Keep glycolysis going without oxygen.', path: ['gly', 'lac'] },
  { title: 'Gardening on a fresh morning', o2: true, story: 'Steady, useful work in the open air. Before you start, predict the ATP yield.', path: ['gly', 'link', 'krebs', 'etc'], predict: true },
]
const r = ref(0)
const round = computed(() => ROUNDS[r.value])
const done = ref([]) // stages completed this round
const c = reactive({ glucose: 1, pyruvate: 0, lactate: 0, atp: 0, nadh: 0, fadh2: 0, co2: 0, h2o: 0 })
const msg = ref(''), mistakes = ref(0), score = ref(0), predicted = ref(null), finished = ref(false), roundDone = ref(false)

function reset() { Object.assign(c, { glucose: 1, pyruvate: 0, lactate: 0, atp: 0, nadh: 0, fadh2: 0, co2: 0, h2o: 0 }); done.value = []; msg.value = ''; predicted.value = null; roundDone.value = false }

function run(k) {
  if (roundDone.value || (round.value.predict && predicted.value === null)) return
  const expected = round.value.path[done.value.length]
  if (k !== expected) {
    mistakes.value++
    msg.value = k === 'lac' && round.value.o2 ? 'With oxygen available, pyruvate goes into the mitochondria instead of becoming lactate.'
      : (k === 'link' || k === 'krebs' || k === 'etc') && !round.value.o2 ? 'Not enough oxygen! The electron chain backs up, so the mitochondria cannot keep up.'
      : 'That stage cannot run yet. What has to happen first?'
    return
  }
  done.value.push(k)
  if (k === 'gly') { c.glucose = 0; c.pyruvate = 2; c.atp += 2; c.nadh += 2; msg.value = 'Glucose split into 2 pyruvate: +2 ATP, +2 NADH.' }
  if (k === 'link') { c.pyruvate = 0; c.nadh += 2; c.co2 += 2; msg.value = 'Pyruvate enters the mitochondrion as acetyl-CoA: +2 NADH, 2 CO₂ released.' }
  if (k === 'krebs') { c.atp += 2; c.nadh += 6; c.fadh2 += 2; c.co2 += 4; msg.value = 'Two turns of the cycle: +2 ATP, +6 NADH, +2 FADH₂, 4 more CO₂ to breathe out.' }
  if (k === 'etc') { c.atp += c.nadh * 2.5 + c.fadh2 * 1.5; c.nadh = 0; c.fadh2 = 0; c.h2o += 6; msg.value = 'Electrons flow to oxygen, the turbine spins: +28 ATP! Oxygen becomes water.' }
  if (k === 'lac') { c.pyruvate = 0; c.lactate = 2; c.nadh = 0; msg.value = 'Pyruvate → lactate recycles NADH so glycolysis can keep going. Only 2 ATP, but fast.' }
  if (done.value.length === round.value.path.length) finishRound()
}
function finishRound() {
  roundDone.value = true
  let pts = 40 - mistakes.value * 8
  if (round.value.predict && predicted.value === 32) pts += 20
  score.value += Math.max(5, pts)
  mistakes.value = 0
}
function next() {
  if (r.value < ROUNDS.length - 1) { r.value++; reset() }
  else { finished.value = true; emit('end', score.value) }
}
function restart() { r.value = 0; score.value = 0; finished.value = false; reset() }
</script>

<template>
  <div class="fac">
    <div v-if="!finished">
      <div class="scen panel">
        <span class="chip">Round {{ r + 1 }} / {{ ROUNDS.length }}</span>
        <span class="chip" :class="round.o2 ? 'o2' : 'no2'">{{ round.o2 ? '🫁 Oxygen: plenty' : '🫁 Oxygen: low' }}</span>
        <h3>{{ round.title }}</h3>
        <p class="muted">{{ round.story }}</p>
        <div v-if="round.predict && predicted === null" class="pred">
          <b>Prediction:</b> about how many ATP will one glucose give?
          <button v-for="n in [2, 8, 32, 100]" :key="n" class="btn small" @click="predicted = n">{{ n === 32 ? '~32' : n }}</button>
        </div>
        <p v-else-if="round.predict" class="muted">You predicted {{ predicted }}.</p>
      </div>

      <div class="counters">
        <div v-for="(v, k) in { Glucose: c.glucose, Pyruvate: c.pyruvate, Lactate: c.lactate, NADH: c.nadh, 'FADH₂': c.fadh2, 'CO₂': c.co2, 'H₂O': c.h2o }" :key="k" class="ct"><small>{{ k }}</small><b>{{ v }}</b></div>
        <div class="ct atp"><small>ATP</small><b>{{ c.atp }}</b></div>
      </div>

      <div class="stages">
        <button v-for="(s, k) in STAGES" :key="k" class="stage" :class="{ done: done.includes(k) }" @click="run(k)">
          <span class="si">{{ s.icon }}</span><b>{{ s.name }}</b><small class="muted">{{ s.where }}</small>
        </button>
      </div>
      <p class="msg" v-if="msg">{{ msg }}</p>
      <div v-if="roundDone" class="pop endr">
        <b>Round complete: {{ c.atp }} ATP from one glucose.</b>
        <span v-if="round.predict"> {{ predicted === 32 ? 'Your prediction was right! +20' : 'The real answer is about 30–32.' }}</span>
        <button class="btn primary small" @click="next">{{ r < ROUNDS.length - 1 ? 'Next round →' : 'Finish' }}</button>
      </div>
    </div>
    <div v-else class="pop res">
      <h3>Factory shift complete! Score {{ score }}</h3>
      <p class="muted">With oxygen, one glucose gives about 16 times more ATP than without it. That is why steady breathing matters so much for endurance.</p>
      <button class="btn" @click="restart">Play again</button>
    </div>
  </div>
</template>

<style scoped>
.scen { padding: 16px 18px; margin-bottom: 14px; }
.scen h3 { margin-top: 10px; }
.o2 { color: #7cc4f5; } .no2 { color: var(--bad); }
.pred { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.counters { display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px; margin-bottom: 14px; }
.ct { background: rgba(255,255,255,.05); border-radius: 12px; padding: 8px; text-align: center; display: flex; flex-direction: column; }
.ct b { font-size: 1.4rem; }
.ct.atp { background: rgba(255,210,122,.15); border: 1px solid rgba(255,210,122,.4); }
.ct.atp b { color: var(--gold); }
.stages { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; }
.stage { padding: 14px 10px; border-radius: 14px; border: 1px solid var(--line); background: rgba(255,255,255,.05); color: var(--text); display: flex; flex-direction: column; gap: 4px; align-items: center; text-align: center; }
.stage:hover { background: rgba(255,255,255,.1); }
.stage.done { border-color: var(--gold); background: rgba(255,210,122,.1); }
.si { font-size: 1.8rem; }
.msg { margin-top: 14px; padding: 12px 14px; background: rgba(255,255,255,.05); border-radius: 12px; }
.endr { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-top: 10px; }
@media (max-width: 760px) { .counters { grid-template-columns: repeat(4, 1fr); } .stages { grid-template-columns: repeat(2, 1fr); } }
</style>
