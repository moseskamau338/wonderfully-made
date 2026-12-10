<script setup>
// Form from Dust: tap the body's elements from most to least abundant (by weight).
import { ref, computed } from 'vue'
const emit = defineEmits(['end'])

const ELEMENTS = [
  { s: 'O', name: 'Oxygen', pct: 65, color: '#ff6b6b', where: 'Mostly in water' },
  { s: 'C', name: 'Carbon', pct: 18.5, color: '#94a3b8', where: 'Backbone of every organic molecule' },
  { s: 'H', name: 'Hydrogen', pct: 9.5, color: '#e2e8f0', where: 'In water and all organic molecules' },
  { s: 'N', name: 'Nitrogen', pct: 3.2, color: '#60a5fa', where: 'In proteins and DNA' },
  { s: 'Ca', name: 'Calcium', pct: 1.5, color: '#fde68a', where: 'Bones, teeth, muscle signals' },
  { s: 'P', name: 'Phosphorus', pct: 1.0, color: '#fb923c', where: 'Bones, DNA backbone, ATP' },
  { s: '•', name: 'All the rest', pct: 1.3, color: '#a78bfa', where: 'K, S, Na, Cl, Mg + traces of Fe, Zn, I…' },
]
const order = ELEMENTS.slice(0, 6) // ranked; "rest" is added at the end automatically
const tiles = ref([...order].sort(() => Math.random() - 0.5))
const placed = ref([])
const mistakes = ref(0)
const wrong = ref(null)
const last = ref(null)
const started = Date.now()
const done = computed(() => placed.value.length === order.length)
const score = ref(0)

function tap(el) {
  if (done.value || placed.value.includes(el)) return
  const expected = order[placed.value.length]
  if (el.s === expected.s) {
    placed.value.push(el); last.value = el
    if (done.value) {
      placed.value.push(ELEMENTS[6])
      const secs = (Date.now() - started) / 1000
      score.value = Math.max(10, Math.round(100 - mistakes.value * 12 + Math.max(0, 30 - secs)))
      emit('end', score.value)
    }
  } else {
    mistakes.value++; wrong.value = el.s
    setTimeout(() => (wrong.value = null), 400)
  }
}
function again() { tiles.value = [...order].sort(() => Math.random() - 0.5); placed.value = []; mistakes.value = 0; last.value = null; score.value = 0 }
</script>

<template>
  <div class="forge">
    <div class="left">
      <p class="muted">Tap the elements from <b>most</b> to <b>least</b> abundant by weight. Watch the body fill up.</p>
      <div class="tiles">
        <button v-for="el in tiles" :key="el.s" class="tile" :style="{ '--c': el.color }"
          :class="{ used: placed.includes(el), shake: wrong === el.s }" @click="tap(el)">
          <b>{{ el.s }}</b><small>{{ el.name }}</small>
        </button>
      </div>
      <p v-if="last && !done" class="fact pop" :key="last.s"><b>{{ last.name }}: {{ last.pct }}%</b> · {{ last.where }}</p>
      <div v-if="done" class="result pop">
        <h3>Formed from the dust! Score {{ score }}</h3>
        <p class="muted">{{ mistakes }} mistake{{ mistakes === 1 ? '' : 's' }}. Oxygen, carbon, hydrogen and nitrogen together make about 96% of you.</p>
        <button class="btn" @click="again">Play again</button>
      </div>
      <p class="muted small">Mistakes: {{ mistakes }}</p>
    </div>
    <div class="body">
      <svg viewBox="0 0 120 260" class="sil">
        <defs>
          <clipPath id="bodyclip">
            <circle cx="60" cy="28" r="20" />
            <rect x="34" y="52" width="52" height="96" rx="18" />
            <rect x="14" y="56" width="16" height="84" rx="8" /><rect x="90" y="56" width="16" height="84" rx="8" />
            <rect x="36" y="140" width="20" height="112" rx="9" /><rect x="64" y="140" width="20" height="112" rx="9" />
          </clipPath>
        </defs>
        <g clip-path="url(#bodyclip)">
          <rect x="0" y="0" width="120" height="260" fill="rgba(255,255,255,.05)" />
          <template v-for="(el, i) in placed" :key="el.s">
            <rect x="0" :width="120" :y="260 - placed.slice(0, i + 1).reduce((s, e) => s + e.pct, 0) * 2.6"
              :height="el.pct * 2.6" :fill="el.color" opacity=".85" class="layer" />
          </template>
        </g>
        <g fill="none" stroke="rgba(255,255,255,.3)" stroke-width="1">
          <circle cx="60" cy="28" r="20" /><rect x="34" y="52" width="52" height="96" rx="18" />
          <rect x="14" y="56" width="16" height="84" rx="8" /><rect x="90" y="56" width="16" height="84" rx="8" />
          <rect x="36" y="140" width="20" height="112" rx="9" /><rect x="64" y="140" width="20" height="112" rx="9" />
        </g>
      </svg>
      <div class="legend">
        <span v-for="el in placed" :key="el.s"><i :style="{ background: el.color }"></i>{{ el.s }} {{ el.pct }}%</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.forge { display: grid; grid-template-columns: 1.3fr 1fr; gap: 24px; align-items: start; }
.tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.tile { aspect-ratio: 1; border-radius: 16px; border: 2px solid var(--c); background: radial-gradient(circle at 30% 25%, rgba(255,255,255,.15), rgba(0,0,0,.2)); color: var(--text); display: flex; flex-direction: column; align-items: center; justify-content: center; transition: transform .15s, opacity .3s; }
.tile b { font-size: 2.2rem; color: var(--c); font-family: Fraunces, serif; }
.tile:hover { transform: scale(1.04); }
.tile.used { opacity: .15; pointer-events: none; }
.fact { background: rgba(255,255,255,.05); padding: 10px 14px; border-radius: 12px; }
.result { margin-top: 14px; }
.small { font-size: .85rem; }
.body { display: flex; flex-direction: column; align-items: center; }
.sil { width: 100%; max-width: 220px; }
.layer { transition: all .6s; }
.legend { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; font-size: .8rem; }
.legend i { display: inline-block; width: 10px; height: 10px; border-radius: 3px; margin-right: 4px; }
@media (max-width: 700px) { .forge { grid-template-columns: 1fr; } }
</style>
