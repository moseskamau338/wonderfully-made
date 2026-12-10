<script setup>
// Cell City: match each organelle with its job in the city.
import { ref, computed, onBeforeUnmount } from 'vue'
const emit = defineEmits(['end'])

const PAIRS = [
  { id: 'nucleus', org: '🟣 Nucleus', role: '🏛️ City hall & library of master plans', fact: 'Stores the DNA.' },
  { id: 'ribo', org: '🔹 Ribosome', role: '🛠️ Workbench that assembles products', fact: 'Builds proteins from mRNA instructions.' },
  { id: 'er', org: '〰️ Rough ER', role: '🏭 Assembly line', fact: 'Folds and ships new proteins.' },
  { id: 'golgi', org: '📦 Golgi apparatus', role: '📮 Post office', fact: 'Packages and labels proteins.' },
  { id: 'mito', org: '🔋 Mitochondrion', role: '⚡ Power station', fact: 'Makes ATP using oxygen.' },
  { id: 'lyso', org: '♻️ Lysosome', role: '🗑️ Recycling centre', fact: 'Digests worn-out parts.' },
  { id: 'mem', org: '🧱 Cell membrane', role: '🚧 City wall with guarded gates', fact: 'Controls what enters and leaves.' },
  { id: 'cyto', org: '🕸️ Cytoskeleton', role: '🛤️ Roads & scaffolding', fact: 'Gives shape; motor proteins walk along it.' },
]
const left = ref([...PAIRS].sort(() => Math.random() - 0.5))
const right = ref([...PAIRS].sort(() => Math.random() - 0.5))
const sel = ref(null), matched = ref([]), bad = ref(null), mistakes = ref(0), msg = ref('')
let t0 = Date.now()
const secs = ref(0)
const timer = setInterval(() => { if (!done.value) secs.value = Math.floor((Date.now() - t0) / 1000) }, 250)
onBeforeUnmount(() => clearInterval(timer))
const done = computed(() => matched.value.length === PAIRS.length)
const score = computed(() => Math.max(10, 150 - mistakes.value * 10 - secs.value))

function pickLeft(p) { if (!matched.value.includes(p.id)) sel.value = p.id }
function pickRight(p) {
  if (!sel.value || matched.value.includes(p.id)) return
  if (p.id === sel.value) {
    matched.value.push(p.id); msg.value = `✓ ${p.org.slice(2)}: ${p.fact}`; sel.value = null
    if (done.value) emit('end', score.value)
  } else { mistakes.value++; bad.value = p.id; setTimeout(() => (bad.value = null), 400) }
}
function again() {
  left.value = [...PAIRS].sort(() => Math.random() - 0.5); right.value = [...PAIRS].sort(() => Math.random() - 0.5)
  matched.value = []; mistakes.value = 0; msg.value = ''; sel.value = null; t0 = Date.now(); secs.value = 0
}
</script>

<template>
  <div>
    <div class="hud"><span class="chip">⏱ {{ secs }}s</span><span class="chip">❌ {{ mistakes }}</span><span class="chip">✅ {{ matched.length }}/{{ PAIRS.length }}</span></div>
    <p class="muted">Tap an organelle, then tap its job in the city.</p>
    <div class="cols">
      <div class="col">
        <button v-for="p in left" :key="p.id" class="it" :class="{ sel: sel === p.id, ok: matched.includes(p.id) }" @click="pickLeft(p)">{{ p.org }}</button>
      </div>
      <div class="col">
        <button v-for="p in right" :key="p.id" class="it" :class="{ ok: matched.includes(p.id), shake: bad === p.id }" @click="pickRight(p)">{{ p.role }}</button>
      </div>
    </div>
    <p v-if="msg" class="fact">{{ msg }}</p>
    <div v-if="done" class="pop res"><h3>The city runs! Score {{ score }}</h3><button class="btn" @click="again">Play again</button></div>
  </div>
</template>

<style scoped>
.hud { display: flex; gap: 8px; }
.cols { display: grid; grid-template-columns: 1fr 1.3fr; gap: 16px; }
.col { display: flex; flex-direction: column; gap: 8px; }
.it { text-align: left; padding: .8em 1em; border-radius: 12px; border: 1px solid var(--line); background: rgba(255,255,255,.05); color: var(--text); transition: all .2s; }
.it:hover { background: rgba(255,255,255,.1); }
.it.sel { border-color: var(--gold); background: rgba(255,210,122,.12); }
.it.ok { border-color: var(--good); background: rgba(74,222,128,.1); opacity: .6; }
.fact { margin-top: 14px; color: #cfe; }
.res { margin-top: 10px; }
@media (max-width: 640px) { .cols { grid-template-columns: 1fr 1fr; font-size: .85rem; } }
</style>
