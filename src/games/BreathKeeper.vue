<script setup>
// Breath Keeper: hold to breathe in, release to breathe out.
// Keep blood CO2 (35–45 mmHg) and oxygen saturation (≥94%) healthy as demand changes.
// A teaching model, not a medical simulator: CO2 tracks how well breathing matches the body's demand.
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'
const emit = defineEmits(['end'])

const PHASES = [
  { name: 'Resting', need: 6, alt: 0, secs: 20, tip: 'Calm breathing: about one breath every 4–5 seconds.' },
  { name: 'Brisk walk', need: 14, alt: 0, secs: 20, tip: 'Muscles make more CO₂: breathe deeper and a bit faster.' },
  { name: 'Mountain climb', need: 20, alt: 0.12, secs: 20, tip: 'Thin air at altitude: less oxygen per breath. You must breathe more.' },
  { name: 'Quiet prayer', need: 5, alt: 0, secs: 20, tip: 'Slow down. Breathing too fast now would blow off too much CO₂.' },
]
const running = ref(false), over = ref(false)
const s = reactive({ t: 0, co2: 40, sat: 98, lung: 0, inhaling: false, inStart: 0, healthy: 0 })
const breaths = [] // { t, vol }
let raf, last
const phaseIdx = computed(() => { let acc = 0; for (let i = 0; i < PHASES.length; i++) { acc += PHASES[i].secs; if (s.t < acc) return i } return PHASES.length - 1 })
const phase = computed(() => PHASES[phaseIdx.value])
const total = PHASES.reduce((a, p) => a + p.secs, 0)
const vent = ref(0)
const status = computed(() => s.co2 < 33 ? 'dizzy' : s.co2 > 48 || s.sat < 92 ? 'air hunger' : 'healthy')
const score = computed(() => Math.round(s.healthy * 2))

function down() { if (!running.value || s.inhaling) return; s.inhaling = true; s.inStart = s.t }
function up() {
  if (!s.inhaling) return
  s.inhaling = false
  const held = Math.min(s.t - s.inStart, 3)
  breaths.push({ t: s.t, vol: Math.max(0.15, held * 0.45) }) // ~1.1 s inhale ≈ 0.5 L
}
function key(e) { if (e.code === 'Space') { e.preventDefault(); e.type === 'keydown' ? down() : up() } }

function start() {
  Object.assign(s, { t: 0, co2: 40, sat: 98, lung: 0, inhaling: false, healthy: 0 }); breaths.length = 0
  running.value = true; over.value = false; last = performance.now(); loop()
}
function loop() {
  const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now
  s.t += dt
  if (s.inhaling) s.lung = Math.min(1, s.lung + dt * 0.9); else s.lung = Math.max(0, s.lung - dt * 0.7)
  // minute ventilation from breaths in the last 15 s
  while (breaths.length && breaths[0].t < s.t - 15) breaths.shift()
  vent.value = breaths.reduce((a, b) => a + b.vol, 0) * 4
  const ratio = vent.value / phase.value.need
  const co2Target = Math.min(70, Math.max(18, 40 / Math.max(ratio, 0.4)))
  s.co2 += (co2Target - s.co2) * dt * 0.35
  const satTarget = Math.min(99, 98 - phase.value.alt * 100 * Math.max(0, 1.3 - ratio) - Math.max(0, (1 - ratio)) * 18)
  s.sat += (satTarget - s.sat) * dt * 0.4
  if (status.value === 'healthy') s.healthy += dt
  if (s.t >= total) { running.value = false; over.value = true; emit('end', score.value); return }
  raf = requestAnimationFrame(loop)
}
onMounted(() => { addEventListener('keydown', key); addEventListener('keyup', key) })
onBeforeUnmount(() => { cancelAnimationFrame(raf); removeEventListener('keydown', key); removeEventListener('keyup', key) })
</script>

<template>
  <div class="bk">
    <div class="stage">
      <div class="lungs" :style="{ transform: `scale(${0.75 + s.lung * 0.35})` }">🫁</div>
      <div class="dia" :style="{ transform: `translateY(${s.lung * 18}px)` }">diaphragm</div>
      <button class="hold" :class="{ on: s.inhaling }" @pointerdown.prevent="down" @pointerup="up" @pointerleave="up" :disabled="!running">
        {{ s.inhaling ? 'Breathing in…' : 'Hold to breathe in' }}
      </button>
      <small class="muted">or hold the space bar</small>
    </div>
    <div class="panel side">
      <template v-if="running || over">
        <span class="chip">{{ phase.name }} · {{ Math.max(0, Math.ceil(total - s.t)) }}s left</span>
        <p class="muted">{{ phase.tip }}</p>
        <div class="meter"><span>Blood CO₂</span><b>{{ s.co2.toFixed(0) }} mmHg</b>
          <div class="track"><div class="zone" style="left: 35%; width: 10%"></div><i :style="{ left: Math.min(98, s.co2) + '%' }"></i></div></div>
        <div class="meter"><span>Oxygen saturation</span><b>{{ s.sat.toFixed(0) }}%</b>
          <div class="track"><div class="zone" style="left: 94%; width: 6%"></div><i :style="{ left: Math.max(0, (s.sat - 70) / 30 * 100) + '%' }"></i></div></div>
        <div class="meter"><span>Breathing</span><b>{{ vent.toFixed(1) }} L/min</b><small class="muted"> (body needs ≈ {{ phase.need }})</small></div>
        <div class="state" :class="status.replace(' ', '')">{{ status === 'healthy' ? '✅ Balanced' : status === 'dizzy' ? '😵 Too fast! CO₂ too low, you feel dizzy' : '😮‍💨 Not enough air!' }}</div>
        <p>Time balanced: <b>{{ s.healthy.toFixed(0) }}s</b></p>
      </template>
      <div v-if="!running">
        <p v-if="!over" class="muted">Hold the button to breathe in, let go to breathe out. Four stages, 80 seconds. Watch the meters.</p>
        <div v-else class="pop"><h3>Score {{ score }}</h3><p class="muted">Notice: your drive to breathe follows CO₂ more than oxygen, and breathing too fast is as unbalanced as breathing too little.</p></div>
        <button class="btn primary" @click="start">{{ over ? 'Play again' : 'Start' }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bk { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.stage { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 20px; background: radial-gradient(circle, rgba(124,196,245,.12), transparent 70%); border-radius: 16px; user-select: none; }
.lungs { font-size: 7rem; transition: transform .1s; }
.dia { width: 70%; text-align: center; border-top: 4px solid #e2a0a0; border-radius: 50% 50% 0 0; color: var(--muted); font-size: .75rem; padding-top: 4px; }
.hold { width: 200px; height: 80px; border-radius: 40px; border: 2px solid #7cc4f5; background: rgba(124,196,245,.12); color: var(--text); font-weight: 700; font-size: 1rem; touch-action: none; }
.hold.on { background: #7cc4f5; color: #061226; }
.side { padding: 20px; display: flex; flex-direction: column; gap: 10px; }
.meter span { color: var(--muted); font-size: .85rem; margin-right: 8px; }
.track { position: relative; height: 10px; border-radius: 6px; background: rgba(255,255,255,.08); margin-top: 6px; }
.zone { position: absolute; top: 0; bottom: 0; background: rgba(74,222,128,.35); border-radius: 6px; }
.track i { position: absolute; top: -3px; width: 4px; height: 16px; background: var(--gold); border-radius: 2px; transition: left .2s; }
.state { padding: 10px; border-radius: 10px; font-weight: 700; }
.state.healthy { background: rgba(74,222,128,.12); }
.state.dizzy, .state.airhunger { background: rgba(248,113,113,.15); }
@media (max-width: 760px) { .bk { grid-template-columns: 1fr; } }
</style>
