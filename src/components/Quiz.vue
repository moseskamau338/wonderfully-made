<script setup>
import { ref, computed } from 'vue'
import QuestionCard from './QuestionCard.vue'
import { quizResult, award, MASTERY } from '../store/progress'

const props = defineProps({ module: Object })
const emit = defineEmits(['done'])
const qs = ref([...props.module.quiz].sort(() => Math.random() - 0.5))
const i = ref(0), score = ref(0), finished = ref(false), mastered = ref(false)
const pct = computed(() => Math.round((score.value / qs.value.length) * 100))

function answered(ok) { if (ok) score.value++ }
function next() {
  if (i.value < qs.value.length - 1) { i.value++; return }
  finished.value = true
  mastered.value = quizResult(props.module.id, score.value, qs.value.length)
  award('first-quiz', 'First Quiz', '📝')
  if (score.value === qs.value.length) award(`perfect-${props.module.id}`, `Perfect: ${props.module.title}`, '💯')
  if (mastered.value) award(`master-${props.module.id}`, `Mastered ${props.module.title}`, props.module.icon)
  emit('done', score.value)
}
function restart() { qs.value = [...props.module.quiz].sort(() => Math.random() - 0.5); i.value = 0; score.value = 0; finished.value = false }
</script>

<template>
  <div class="quiz">
    <template v-if="!finished">
      <div class="top"><span class="chip">Question {{ i + 1 }} / {{ qs.length }}</span><span class="chip">✅ {{ score }}</span></div>
      <div class="bar"><i :style="{ width: (i / qs.length) * 100 + '%' }"></i></div>
      <QuestionCard :key="qs[i].id" :question="qs[i]" @answered="answered" @next="next" style="margin-top:18px" />
    </template>
    <div v-else class="end pop">
      <div class="big">{{ pct >= 80 ? '🌟' : pct >= 50 ? '🌱' : '💪' }}</div>
      <h2>{{ score }} / {{ qs.length }} ({{ pct }}%)</h2>
      <p v-if="mastered" class="gold">Module mastered! The next part of the journey is open.</p>
      <p v-else-if="pct >= MASTERY * 100" class="muted">Mastery kept. Well done.</p>
      <p v-else class="muted">Mastery is {{ MASTERY * 100 }}%. Every attempt strengthens the memory. Review the lessons you missed, then try again.</p>
      <button class="btn" @click="restart">Try again</button>
    </div>
  </div>
</template>

<style scoped>
.top { display: flex; justify-content: space-between; margin-bottom: 10px; }
.end { text-align: center; padding: 30px 10px; }
.big { font-size: 4rem; }
.gold { color: var(--gold); font-weight: 600; }
</style>
