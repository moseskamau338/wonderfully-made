<script setup>
// Blood Path: guide a red blood cell through the heart in the correct order.
import { ref, computed, onBeforeUnmount } from 'vue'
const emit = defineEmits(['end'])

// Schematic, front view: the body's RIGHT side is on YOUR left, as on an anatomy chart.
const NODES = [
  { id: 'vc', label: 'Venae cavae', x: 32, y: 95, fact: 'Low-oxygen blood returns from the body through the superior and inferior venae cavae.' },
  { id: 'ra', label: 'Right atrium', x: 95, y: 125, fact: 'The right atrium receives blood from the body.' },
  { id: 'tri', label: 'Tricuspid valve', x: 95, y: 185, fact: 'The tricuspid valve opens into the right ventricle and stops backflow.' },
  { id: 'rv', label: 'Right ventricle', x: 135, y: 245, fact: 'The right ventricle pumps blood toward the lungs.' },
  { id: 'pv', label: 'Pulmonary valve', x: 165, y: 165, fact: 'The pulmonary valve guards the exit to the lungs.' },
  { id: 'pa', label: 'Pulmonary artery', x: 150, y: 80, fact: 'The pulmonary artery: the one artery carrying low-oxygen blood.' },
  { id: 'lungs', label: 'Lungs', x: 200, y: 25, fact: 'In the alveoli, CO₂ leaves and oxygen loads onto hemoglobin. The cell turns bright red!' },
  { id: 'pvn', label: 'Pulmonary veins', x: 345, y: 70, fact: 'Pulmonary veins bring oxygen-rich blood back to the heart.' },
  { id: 'la', label: 'Left atrium', x: 305, y: 125, fact: 'The left atrium receives fresh blood from the lungs.' },
  { id: 'mit', label: 'Mitral valve', x: 300, y: 185, fact: 'The mitral valve opens into the strongest chamber.' },
  { id: 'lv', label: 'Left ventricle', x: 260, y: 250, fact: 'The thick-walled left ventricle pumps to the entire body.' },
  { id: 'av', label: 'Aortic valve', x: 235, y: 165, fact: 'The aortic valve opens as the left ventricle squeezes.' },
  { id: 'ao', label: 'Aorta', x: 255, y: 105, fact: 'The aorta, the body\'s largest artery. Coronary arteries branch off first to feed the heart itself.' },
  { id: 'body', label: 'Body', x: 200, y: 330, fact: 'Capillaries deliver oxygen to cells. The cell turns dark red again and heads home. One lap takes about a minute.' },
]
const ORDER = NODES.map((n) => n.id)
const shuffled = ref([...NODES])
const pos = ref(-1), mistakes = ref(0), bad = ref(null), fact = ref('Start: where does blood coming back from the body enter? Tap the first stop.')
const laps = ref(0)
let t0 = Date.now()
const secs = ref(0)
const timer = setInterval(() => { if (laps.value < 2) secs.value = Math.floor((Date.now() - t0) / 1000) }, 250)
onBeforeUnmount(() => clearInterval(timer))
const oxygenated = computed(() => pos.value >= ORDER.indexOf('lungs') && pos.value < ORDER.indexOf('body'))
const cur = computed(() => NODES[pos.value] || { x: 200, y: 330 })
const trail = computed(() => NODES.slice(0, pos.value + 1).map((n) => `${n.x},${n.y}`).join(' '))
const score = ref(0)

function tap(n) {
  if (laps.value >= 2) return
  const expected = ORDER[(pos.value + 1) % ORDER.length]
  if (n.id !== expected) { mistakes.value++; bad.value = n.id; setTimeout(() => (bad.value = null), 400); return }
  pos.value++
  fact.value = n.fact
  if (n.id === 'body') {
    laps.value++
    if (laps.value === 2) { score.value = Math.max(10, 200 - mistakes.value * 10 - secs.value); emit('end', score.value) }
    else { fact.value += ' Now do a second lap from memory, faster!'; setTimeout(() => (pos.value = -1), 600) }
  }
}
function again() { pos.value = -1; mistakes.value = 0; laps.value = 0; t0 = Date.now(); secs.value = 0; fact.value = 'Tap the first stop.' }
</script>

<template>
  <div>
    <div class="hud"><span class="chip">Lap {{ Math.min(laps + 1, 2) }} / 2</span><span class="chip">⏱ {{ secs }}s</span><span class="chip">❌ {{ mistakes }}</span></div>
    <div class="wrap">
      <svg viewBox="0 0 400 360" class="map">
        <path d="M95 105 Q70 160 95 215 Q120 285 200 300 Q280 285 300 215 Q330 160 305 105 Q200 70 95 105Z" class="heart" />
        <line x1="200" y1="95" x2="200" y2="290" class="septum" />
        <text x="110" y="290" class="side">Body's right side</text><text x="230" y="290" class="side">Body's left side</text>
        <polyline :points="trail" class="trail" />
        <g v-for="n in NODES" :key="n.id" class="node" :class="{ done: ORDER.indexOf(n.id) <= pos, bad: bad === n.id }" @click="tap(n)">
          <circle :cx="n.x" :cy="n.y" r="15" />
          <text :x="n.x" :y="n.y + 28" text-anchor="middle">{{ n.label }}</text>
        </g>
        <circle :cx="cur.x" :cy="cur.y" r="9" class="rbc" :class="{ ox: oxygenated }" />
      </svg>
      <div class="side-info">
        <div class="cellcard" :class="{ ox: oxygenated }">🔴 Your red blood cell is <b>{{ oxygenated ? 'oxygen-rich' : 'low in oxygen' }}</b></div>
        <p class="fact">{{ fact }}</p>
        <div v-if="laps >= 2" class="pop"><h3>Circulation complete! Score {{ score }}</h3><button class="btn" @click="again">Play again</button></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hud { display: flex; gap: 8px; margin-bottom: 10px; }
.wrap { display: grid; grid-template-columns: 1.4fr 1fr; gap: 20px; align-items: start; }
.map { width: 100%; background: rgba(0,0,0,.2); border-radius: 16px; }
.heart { fill: rgba(226,87,76,.12); stroke: rgba(226,87,76,.5); stroke-width: 2; }
.septum { stroke: rgba(226,87,76,.4); stroke-width: 3; stroke-dasharray: 4 4; }
.side { fill: var(--muted); font-size: 9px; }
.trail { fill: none; stroke: rgba(255,210,122,.5); stroke-width: 2; stroke-dasharray: 5 4; }
.node { cursor: pointer; }
.node circle { fill: #1c2550; stroke: rgba(255,255,255,.3); stroke-width: 1.5; transition: all .2s; }
.node:hover circle { stroke: var(--gold); }
.node text { fill: var(--text); font-size: 9.5px; font-weight: 600; pointer-events: none; }
.node.done circle { fill: rgba(255,210,122,.25); stroke: var(--gold); }
.node.bad circle { fill: rgba(248,113,113,.5); }
.rbc { fill: #7a1424; stroke: #fff; stroke-width: 1.5; transition: cx .5s, cy .5s, fill .5s; pointer-events: none; }
.rbc.ox { fill: #ff2d3d; }
.cellcard { padding: 12px; border-radius: 12px; background: rgba(122,20,36,.3); }
.cellcard.ox { background: rgba(255,45,61,.25); }
.fact { line-height: 1.6; }
@media (max-width: 760px) { .wrap { grid-template-columns: 1fr; } }
</style>
