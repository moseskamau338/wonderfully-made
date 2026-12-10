<script setup>
// Code Breaker: transcribe a DNA template strand into mRNA, then translate the codons.
import { ref, computed } from 'vue'
const emit = defineEmits(['end'])

// Standard genetic code (mRNA codon → amino acid)
const AA = {
  Phe: ['UUU', 'UUC'], Leu: ['UUA', 'UUG', 'CUU', 'CUC', 'CUA', 'CUG'], Ile: ['AUU', 'AUC', 'AUA'], Met: ['AUG'],
  Val: ['GUU', 'GUC', 'GUA', 'GUG'], Ser: ['UCU', 'UCC', 'UCA', 'UCG', 'AGU', 'AGC'], Pro: ['CCU', 'CCC', 'CCA', 'CCG'],
  Thr: ['ACU', 'ACC', 'ACA', 'ACG'], Ala: ['GCU', 'GCC', 'GCA', 'GCG'], Tyr: ['UAU', 'UAC'], His: ['CAU', 'CAC'],
  Gln: ['CAA', 'CAG'], Asn: ['AAU', 'AAC'], Lys: ['AAA', 'AAG'], Asp: ['GAU', 'GAC'], Glu: ['GAA', 'GAG'],
  Cys: ['UGU', 'UGC'], Trp: ['UGG'], Arg: ['CGU', 'CGC', 'CGA', 'CGG', 'AGA', 'AGG'], Gly: ['GGU', 'GGC', 'GGA', 'GGG'],
  STOP: ['UAA', 'UAG', 'UGA'],
}
const NAMES = { Phe: 'Phenylalanine', Leu: 'Leucine', Ile: 'Isoleucine', Met: 'Methionine (START)', Val: 'Valine', Ser: 'Serine', Pro: 'Proline', Thr: 'Threonine', Ala: 'Alanine', Tyr: 'Tyrosine', His: 'Histidine', Gln: 'Glutamine', Asn: 'Asparagine', Lys: 'Lysine', Asp: 'Aspartic acid', Glu: 'Glutamic acid', Cys: 'Cysteine', Trp: 'Tryptophan', Arg: 'Arginine', Gly: 'Glycine', STOP: 'STOP' }
const CODON = Object.fromEntries(Object.entries(AA).flatMap(([a, cs]) => cs.map((c) => [c, a])))
const RNA_FOR_TEMPLATE = { A: 'U', T: 'A', G: 'C', C: 'G' }
const TEMPLATE_FOR_RNA = { U: 'A', A: 'T', C: 'G', G: 'C' }
const pick = (a) => a[Math.floor(Math.random() * a.length)]
const aminoKeys = Object.keys(AA).filter((k) => k !== 'STOP' && k !== 'Met')

function makePuzzle(len) {
  const aas = ['Met', ...Array.from({ length: len - 2 }, () => pick(aminoKeys)), 'STOP']
  const mrna = aas.map((a) => pick(AA[a])).join('')
  const template = [...mrna].map((b) => TEMPLATE_FOR_RNA[b]).join('')
  return { aas, mrna, template }
}

const round = ref(1)
const puzzle = ref(makePuzzle(4))
const phase = ref('transcribe') // transcribe | translate | done
const typed = ref('')
const aaPicked = ref([])
const mistakes = ref(0), total = ref(0), flash = ref(null)

const codons = computed(() => puzzle.value.mrna.match(/.{3}/g))
const curCodon = computed(() => aaPicked.value.length)
const choices = computed(() => {
  const right = puzzle.value.aas[curCodon.value]
  const set = new Set([right]); while (set.size < 4) set.add(pick([...aminoKeys, 'Met', 'STOP']))
  return [...set].sort(() => Math.random() - 0.5)
})

function base(b) {
  const need = RNA_FOR_TEMPLATE[puzzle.value.template[typed.value.length]]
  if (b === need) {
    typed.value += b
    if (typed.value.length === puzzle.value.template.length) setTimeout(() => (phase.value = 'translate'), 400)
  } else { mistakes.value++; flash.value = 'bad'; setTimeout(() => (flash.value = null), 300) }
}
function chooseAA(a) {
  if (a === puzzle.value.aas[curCodon.value]) {
    aaPicked.value.push(a)
    if (aaPicked.value.length === codons.value.length) {
      total.value += 50 - Math.min(40, mistakes.value * 5)
      if (round.value < 3) setTimeout(nextRound, 900)
      else { phase.value = 'done'; emit('end', total.value) }
    }
  } else { mistakes.value++; flash.value = 'bad'; setTimeout(() => (flash.value = null), 300) }
}
function nextRound() {
  round.value++; puzzle.value = makePuzzle(3 + round.value); typed.value = ''; aaPicked.value = []; mistakes.value = 0; phase.value = 'transcribe'
}
function restart() { round.value = 0; total.value = 0; nextRound() }
const showTable = ref(false)
</script>

<template>
  <div class="cb" :class="{ flash: flash }">
    <div class="hud"><span class="chip">Gene {{ round }} / 3</span><span class="chip">Score {{ total }}</span><span class="chip">❌ {{ mistakes }}</span></div>

    <template v-if="phase !== 'done'">
      <div class="strand">
        <div class="lbl">DNA template 3′→5′</div>
        <div class="bases"><span v-for="(b, i) in puzzle.template" :key="'t' + i" class="b dna" :class="'n' + b" :style="{ marginRight: i % 3 === 2 ? '10px' : '0' }">{{ b }}</span></div>
        <div class="lbl">mRNA 5′→3′</div>
        <div class="bases">
          <span v-for="(b, i) in puzzle.template" :key="'m' + i" class="b rna" :class="[typed[i] ? 'n' + typed[i] : 'empty', { cur: i === typed.length && phase === 'transcribe' }]" :style="{ marginRight: i % 3 === 2 ? '10px' : '0' }">{{ typed[i] || '' }}</span>
        </div>
      </div>

      <div v-if="phase === 'transcribe'" class="pad">
        <p class="muted">Step 1, <b>transcription</b>: build the mRNA. Remember: A→U, T→A, G→C, C→G.</p>
        <div class="keys"><button v-for="b in ['A', 'U', 'G', 'C']" :key="b" class="key" :class="'n' + b" @click="base(b)">{{ b }}</button></div>
      </div>

      <div v-else class="pad">
        <p class="muted">Step 2, <b>translation</b>: what does codon <b class="codon">{{ codons[curCodon] }}</b> code for? <button class="btn small" @click="showTable = !showTable">{{ showTable ? 'Hide' : 'Show' }} codon table</button></p>
        <div class="protein">
          <span v-for="(a, i) in aaPicked" :key="i" class="aa pop" :class="{ stop: a === 'STOP' }">{{ a }}</span>
        </div>
        <div class="keys"><button v-for="a in choices" :key="a + curCodon" class="btn" @click="chooseAA(a)">{{ NAMES[a] }}</button></div>
        <div v-if="showTable" class="table">
          <span v-for="(cs, a) in AA" :key="a"><b>{{ a }}</b> {{ cs.join(' ') }}</span>
        </div>
      </div>
    </template>
    <div v-else class="pop res">
      <h3>Three genes decoded! Score {{ total }}</h3>
      <p class="muted">You just did what every ribosome in your body does thousands of times a second, without ever making a mistake in the order of the steps.</p>
      <button class="btn" @click="restart">Play again</button>
    </div>
  </div>
</template>

<style scoped>
.hud { display: flex; gap: 8px; margin-bottom: 14px; }
.strand { background: rgba(0,0,0,.25); padding: 16px; border-radius: 14px; overflow-x: auto; }
.lbl { font-size: .75rem; color: var(--muted); margin: 6px 0; }
.bases { display: flex; gap: 3px; }
.b { width: 30px; height: 36px; display: grid; place-items: center; border-radius: 6px; font-weight: 800; font-family: monospace; font-size: 1.1rem; flex-shrink: 0; }
.nA { background: #16a34a; } .nT { background: #dc2626; } .nU { background: #ea580c; } .nG { background: #ca8a04; } .nC { background: #2563eb; }
.empty { border: 1px dashed var(--line); }
.cur { border: 2px solid var(--gold); animation: pop .8s infinite alternate; }
.pad { margin-top: 16px; }
.keys { display: flex; gap: 10px; flex-wrap: wrap; }
.key { width: 64px; height: 64px; border-radius: 14px; border: 0; color: #fff; font-size: 1.6rem; font-weight: 800; }
.codon { color: var(--gold); font-family: monospace; font-size: 1.2rem; }
.protein { display: flex; gap: 6px; min-height: 40px; margin-bottom: 10px; flex-wrap: wrap; }
.aa { background: #7c3aed; padding: .4em .8em; border-radius: 99px; font-weight: 700; }
.aa.stop { background: #475569; }
.table { margin-top: 14px; display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 4px 14px; font-family: monospace; font-size: .8rem; color: var(--muted); }
.table b { color: var(--text); display: inline-block; width: 40px; }
.flash { animation: shake .3s; }
</style>
