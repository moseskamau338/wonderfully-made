<script setup>
// One retrieval question with immediate, explanatory feedback.
import { ref, computed } from 'vue'
import { recordAnswer } from '../store/progress'

const props = defineProps({ question: Object, record: { type: Boolean, default: true } })
const emit = defineEmits(['answered', 'next'])

const order = ref(props.question.options.map((_, i) => i).sort(() => Math.random() - 0.5))
const picked = ref(null)
const shaking = ref(false)
const correct = computed(() => picked.value === props.question.answer)

function pick(i) {
  if (picked.value !== null) return
  picked.value = i
  const ok = i === props.question.answer
  if (!ok) { shaking.value = true; setTimeout(() => (shaking.value = false), 350) }
  if (props.record) recordAnswer(props.question.id, ok)
  emit('answered', ok)
}
</script>

<template>
  <div class="qc" :class="{ shake: shaking }">
    <p class="q">{{ question.q }}</p>
    <div class="opts">
      <button v-for="i in order" :key="i" class="opt"
        :class="{ right: picked !== null && i === question.answer, wrong: picked === i && !correct, dim: picked !== null && i !== question.answer && picked !== i }"
        @click="pick(i)">
        {{ question.options[i] }}
      </button>
    </div>
    <transition name="fade">
      <div v-if="picked !== null" class="fb" :class="correct ? 'good' : 'bad'">
        <b>{{ correct ? 'Yes! ' : 'Not quite. ' }}</b>{{ question.explain }}
        <div v-if="!correct" class="muted small">Mistakes are how memory grows. You will see this one again soon.</div>
        <button class="btn small primary nx" @click="emit('next')">Continue →</button>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.q { font-size: 1.15rem; font-weight: 600; margin: 0 0 14px; }
.opts { display: grid; gap: 10px; }
.opt { text-align: left; padding: .85em 1.1em; border-radius: 14px; border: 1px solid var(--line); background: rgba(255,255,255,.05); color: var(--text); transition: all .2s; }
.opt:hover { background: rgba(255,255,255,.1); }
.opt.right { border-color: var(--good); background: rgba(74,222,128,.15); }
.opt.wrong { border-color: var(--bad); background: rgba(248,113,113,.15); }
.opt.dim { opacity: .45; }
.fb { margin-top: 14px; padding: 14px 16px; border-radius: 14px; line-height: 1.55; }
.fb.good { background: rgba(74,222,128,.1); border: 1px solid rgba(74,222,128,.3); }
.fb.bad { background: rgba(248,113,113,.08); border: 1px solid rgba(248,113,113,.3); }
.small { font-size: .85rem; margin-top: 6px; }
.nx { margin-top: 12px; }
</style>
