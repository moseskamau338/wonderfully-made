<script setup>
// Inventor's Workshop: Dr. Stephen Smith's "function first, structure second", as a game.
import { ref, computed } from 'vue'
const emit = defineEmits(['end'])

const CHALLENGES = [
  { need: 'The material for the whole framework must be hard enough not to bend, yet tough enough not to shatter when you fall.',
    options: ['Pure mineral, like chalk or stone', 'Pure protein fibre, like rope', 'Mineral reinforced with protein fibres'], answer: 2,
    body: 'Bone is about two-thirds calcium phosphate mineral and one-third collagen fibre: hard and tough, like reinforced concrete.' },
  { need: 'The long levers of the arms and legs must resist bending, but be light enough to swing quickly.',
    options: ['A solid rod', 'A hollow tube', 'A flat plank'], answer: 1,
    body: 'Long bones are hollow tubes. For the same material, a tube resists bending better than a solid rod, and the hollow holds marrow.' },
  { need: 'The ends of the thigh bone carry your whole weight. Make them strong without making them heavy.',
    options: ['Solid bone all the way through', 'A light web of struts lined up with the forces, like arches', 'A random sponge'], answer: 1,
    body: 'Spongy bone forms arch-like struts along the lines of stress: Smith\'s "Gothic arch" principle.' },
  { need: 'The elbow should bend and straighten in one plane only, strongly and stably.',
    options: ['Ball-and-socket', 'Hinge', 'Pivot'], answer: 1, body: 'The elbow is a hinge joint.' },
  { need: 'The arm must be able to reach, throw and circle in almost any direction.',
    options: ['Hinge', 'Ball-and-socket with a shallow socket', 'Fixed joint'], answer: 1,
    body: 'The shoulder is a ball-and-socket joint with a shallow socket: maximum range, at some cost to stability.' },
  { need: 'The hip must also swing in many directions, but carry the weight of the whole upper body.',
    options: ['Ball-and-socket with a deep socket', 'Hinge', 'A shallow socket like the shoulder'], answer: 0,
    body: 'The hip\'s socket is deep, trading a little range for great stability.' },
  { need: 'The head must turn left and right to look around ("no").',
    options: ['A pivot, one ring of bone turning around a peg', 'A hinge', 'A gliding joint'], answer: 0,
    body: 'The first vertebra (atlas) pivots around a peg on the second (axis).' },
  { need: 'The brain is soft and precious. Protect it completely, but let it grow during childhood.',
    options: ['One solid box from birth', 'Curved plates that join along seams after birth', 'A cage of thin bars'], answer: 1,
    body: 'The skull is made of curved plates. In babies they are separated by soft spots, then lock together along wavy sutures.' },
  { need: 'Protect the heart and lungs, but the lungs must expand with every breath.',
    options: ['A rigid solid shell', 'A cage of curved bars joined by flexible cartilage', 'No protection at all'], answer: 1,
    body: 'Twelve pairs of ribs, joined to the breastbone by cartilage, protect and still let the chest widen.' },
  { need: 'A column must carry the body upright, bend in every direction and soften the jolt of each step.',
    options: ['One straight rigid rod', 'A stack of blocks with cushions between, set in an S-curve', 'A single flexible rope'], answer: 1,
    body: 'The spine: 33 vertebrae, cushioning discs and a spring-like S-curve, with a protected channel for the spinal cord.' },
  { need: 'A short muscle pull must move the hand quickly through a big arc (for throwing, eating, writing).',
    options: ['Attach the muscle far from the joint, near the hand', 'Attach the muscle just past the joint (a third-class lever)', 'No lever is needed'], answer: 1,
    body: 'The biceps attaches just below the elbow: a third-class lever. It needs more force, but a small contraction gives a large, fast movement.' },
  { need: 'The framework itself must repair cracks and strengthen where it is used most, for 80 years or more.',
    options: ['Build it once and never change it', 'Make it living tissue that is constantly rebuilt', 'Replace it every year'], answer: 1,
    body: 'Bone is alive: cells remove and rebuild it continually, about a tenth of the skeleton each year, reinforcing where loads are greatest.' },
]
const deck = ref([...CHALLENGES].sort(() => Math.random() - 0.5).slice(0, 8))
const i = ref(0), picked = ref(null), score = ref(0), over = ref(false)
const c = computed(() => deck.value[i.value])

function choose(k) {
  if (picked.value !== null) return
  picked.value = k
  if (k === c.value.answer) score.value += 15
}
function next() {
  picked.value = null
  if (i.value < deck.value.length - 1) i.value++
  else { over.value = true; emit('end', score.value) }
}
function again() { deck.value = [...CHALLENGES].sort(() => Math.random() - 0.5).slice(0, 8); i.value = 0; score.value = 0; over.value = false }
</script>

<template>
  <div class="ws">
    <template v-if="!over">
      <div class="hud"><span class="chip">Blueprint {{ i + 1 }} / {{ deck.length }}</span><span class="chip">Score {{ score }}</span></div>
      <div class="bp">
        <small class="lbl">📐 FUNCTION REQUIRED</small>
        <p class="need">{{ c.need }}</p>
        <small class="lbl">🛠️ YOUR DESIGN</small>
        <div class="opts">
          <button v-for="(o, k) in c.options" :key="k" class="opt"
            :class="{ right: picked !== null && k === c.answer, wrong: picked === k && k !== c.answer }" @click="choose(k)">{{ o }}</button>
        </div>
        <transition name="fade">
          <div v-if="picked !== null" class="reveal">
            <b>{{ picked === c.answer ? 'You thought the Creator\'s thought! ' : 'Here is how the body does it: ' }}</b>{{ c.body }}
            <div><button class="btn primary small" @click="next">Next blueprint →</button></div>
          </div>
        </transition>
      </div>
    </template>
    <div v-else class="pop">
      <h3>Framework complete! Score {{ score }}</h3>
      <p class="muted">"From the very beginning of your studies you would be led to think the thought of the Creator." (Dr. Stephen Smith, 1902)</p>
      <button class="btn" @click="again">Play again</button>
    </div>
  </div>
</template>

<style scoped>
.hud { display: flex; gap: 8px; margin-bottom: 12px; }
.bp { padding: 22px; border-radius: 16px; background-color: #0d2a4a;
  background-image: linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px);
  background-size: 22px 22px; border: 1px solid rgba(140,190,255,.35); }
.lbl { color: #9cc7ff; letter-spacing: .12em; font-weight: 700; }
.need { font-size: 1.15rem; font-family: Fraunces, serif; margin: 6px 0 18px; }
.opts { display: grid; gap: 10px; margin-top: 8px; }
.opt { text-align: left; padding: .9em 1.1em; border-radius: 12px; border: 1px dashed rgba(156,199,255,.5); background: rgba(255,255,255,.04); color: var(--text); }
.opt:hover { background: rgba(255,255,255,.1); }
.opt.right { border: 1px solid var(--good); background: rgba(74,222,128,.15); }
.opt.wrong { border: 1px solid var(--bad); background: rgba(248,113,113,.12); }
.reveal { margin-top: 16px; padding: 14px; border-radius: 12px; background: rgba(0,0,0,.3); line-height: 1.6; }
.reveal .btn { margin-top: 10px; }
</style>
