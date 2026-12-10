<script setup>
// Reflex Lab: measure real reaction time and see where the time goes.
import { ref, computed, onBeforeUnmount } from 'vue'
import Scene3D from '../components/Scene3D.vue'
const emit = defineEmits(['end'])

const TRIALS = 5
const state = ref('idle') // idle | wait | go | early | result | done
const times = ref([])
let timer, goAt
const avg = computed(() => (times.value.length ? Math.round(times.value.reduce((a, b) => a + b, 0) / times.value.length) : 0))
const score = computed(() => Math.max(10, Math.round(600 - avg.value)))

function begin() {
  state.value = 'wait'
  timer = setTimeout(() => { state.value = 'go'; goAt = performance.now() }, 1200 + Math.random() * 2500)
}
function tap() {
  if (state.value === 'idle' || state.value === 'result' || state.value === 'early') return begin()
  if (state.value === 'wait') { clearTimeout(timer); state.value = 'early'; return }
  if (state.value === 'go') {
    times.value.push(Math.round(performance.now() - goAt))
    if (times.value.length >= TRIALS) { state.value = 'done'; emit('end', score.value) }
    else state.value = 'result'
  }
}
function again() { times.value = []; state.value = 'idle' }
onBeforeUnmount(() => clearTimeout(timer))
// ~1.6 m eye→brain→spinal cord→hand at ~60 m/s in fast motor fibres
const travelMs = Math.round((1.6 / 60) * 1000)
</script>

<template>
  <div class="rl">
    <div>
      <button class="pad" :class="state" @pointerdown.prevent="tap" :disabled="state === 'done'">
        <template v-if="state === 'idle'">Tap to start<br /><small>When the panel turns green, tap as fast as you can.</small></template>
        <template v-else-if="state === 'wait'">Wait for green…</template>
        <template v-else-if="state === 'go'">TAP!</template>
        <template v-else-if="state === 'early'">Too soon! 😅<br /><small>Tap to try again</small></template>
        <template v-else-if="state === 'result'">{{ times[times.length - 1] }} ms<br /><small>Tap for trial {{ times.length + 1 }} of {{ TRIALS }}</small></template>
        <template v-else>Average {{ avg }} ms</template>
      </button>
      <div class="times"><span v-for="(t, i) in times" :key="i" class="chip">{{ t }} ms</span></div>
    </div>
    <div class="panel info">
      <Scene3D scene="neuron" color="#f08bd0" height="200px" :auto-rotate="false" />
      <template v-if="state === 'done'">
        <h3>Your average: {{ avg }} ms (score {{ score }})</h3>
        <p>Typical reaction to a visual signal is around 200–300 ms. But the nerve <b>travel</b> itself (eye → brain → spinal cord → finger, about 1.6 m at up to ~60 m/s in fast motor fibres) takes only about <b>{{ travelMs }} ms</b>.</p>
        <p class="muted">So most of your reaction time is spent <b>deciding</b>: light is turned into signals in the retina, passed across many synapses, recognised, and a choice to move is made. A spinal reflex skips the brain, which is why it is so much faster.</p>
        <button class="btn" @click="again">Test again</button>
      </template>
      <p v-else class="muted">This uses your real reaction time. Sleep, focus and practice all change it; alcohol and fatigue slow it.</p>
    </div>
  </div>
</template>

<style scoped>
.rl { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.pad { width: 100%; height: 300px; border-radius: 20px; border: 0; font-size: 2rem; font-weight: 800; color: #fff; background: #334155; transition: background .1s; user-select: none; touch-action: none; }
.pad small { font-size: .9rem; font-weight: 500; opacity: .8; }
.pad.wait { background: #b91c1c; }
.pad.go { background: #16a34a; }
.pad.early { background: #92400e; }
.pad.done { background: #4338ca; }
.times { display: flex; gap: 6px; margin-top: 10px; flex-wrap: wrap; }
.info { padding: 16px; }
@media (max-width: 760px) { .rl { grid-template-columns: 1fr; } }
</style>
