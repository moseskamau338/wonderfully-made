<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { state, createProfile, selectProfile, levelOf } from '../store/progress'
import IntroVideo from '../components/IntroVideo.vue'

const router = useRouter()
const name = ref('')
const avatars = ['🌱', '🕊️', '🦁', '🦅', '🌿', '⭐', '🌻', '🐑', '🔥', '💧', '🦉', '🐟']
const avatar = ref(avatars[0])
const profiles = computed(() => Object.values(state.profiles))

function start() {
  if (!name.value.trim()) return
  createProfile(name.value, avatar.value)
  router.push('/journey')
}
function pick(id) { selectProfile(id); router.push('/journey') }
</script>

<template>
  <section class="hero">
    <div class="bg" :style="{ backgroundImage: 'url(./covers/hero.webp)' }"></div>
    <div class="container inner">
      <div class="copy">
        <span class="chip">Anatomy · Physiology · Biochemistry</span>
        <h1>Fearfully &amp;<br /><span class="gold">Wonderfully Made</span></h1>
        <p class="verse">"I will praise thee; for I am fearfully and wonderfully made: marvellous are thy works."<cite>Psalm 139:14</cite></p>
        <p class="lead">Explore the human body in 3D, from the atoms you are made of to the heart, lungs and brain. Play, recall, and master it step by step. No background needed.</p>
        <IntroVideo />
      </div>

      <div class="card panel">
        <template v-if="profiles.length">
          <h3>Welcome back</h3>
          <div class="profiles">
            <button v-for="p in profiles" :key="p.id" class="prof" @click="pick(p.id)">
              <span class="av">{{ p.avatar }}</span>
              <span><b>{{ p.name }}</b><br /><small class="muted">Level {{ levelOf(p.xp) }} · {{ p.xp }} XP</small></span>
            </button>
          </div>
          <div class="or">or start a new learner</div>
        </template>
        <h3 v-else>Begin your journey</h3>
        <input v-model="name" placeholder="Your name" maxlength="24" @keyup.enter="start" />
        <div class="avatars">
          <button v-for="a in avatars" :key="a" :class="{ on: a === avatar }" @click="avatar = a">{{ a }}</button>
        </div>
        <button class="btn primary wide" :disabled="!name.trim()" @click="start">Start learning →</button>
        <p class="muted tiny">Progress is saved in this browser only. Several people can each have their own learner on the same device.</p>
      </div>
    </div>
  </section>

  <section class="container how">
    <div class="grid three">
      <div class="panel step"><div class="ic">🔭</div><h3>See it</h3><p class="muted">Realistic 3D organs and cells you can turn and zoom, with each idea in plain words first, then deeper.</p></div>
      <div class="panel step"><div class="ic">🎮</div><h3>Play it</h3><p class="muted">Every module has a hands-on game: guide blood through the heart, decode DNA, run the cell's power plant.</p></div>
      <div class="panel step"><div class="ic">🧠</div><h3>Keep it</h3><p class="muted">Short recall questions come back at growing intervals, so what you learn stays learned.</p></div>
    </div>
    <p class="center"><router-link to="/about">Why it is designed this way →</router-link></p>
  </section>
</template>

<style scoped>
.hero { position: relative; min-height: 92vh; display: flex; align-items: center; overflow: hidden; }
.bg { position: absolute; inset: 0; background-size: cover; background-position: center; opacity: .55; filter: saturate(1.1); }
.hero::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(7,11,24,.95) 20%, rgba(7,11,24,.4) 70%, rgba(7,11,24,.7)), linear-gradient(0deg, var(--bg), transparent 40%); }
.inner { position: relative; z-index: 1; display: grid; grid-template-columns: 1.2fr .9fr; gap: 40px; align-items: center; padding-top: 40px; padding-bottom: 40px; }
.gold { color: var(--gold); }
.lead { font-size: 1.1rem; color: #cfd6f2; max-width: 540px; }
.card { padding: 26px; display: flex; flex-direction: column; gap: 14px; }
.profiles { display: grid; gap: 8px; }
.prof { display: flex; gap: 12px; align-items: center; text-align: left; padding: 10px 14px; border-radius: 14px; border: 1px solid var(--line); background: rgba(255,255,255,.05); color: var(--text); }
.prof:hover { background: rgba(255,255,255,.1); }
.av { font-size: 1.8rem; }
.or { text-align: center; color: var(--muted); font-size: .85rem; }
.avatars { display: flex; flex-wrap: wrap; gap: 6px; }
.avatars button { font-size: 1.4rem; width: 44px; height: 44px; border-radius: 12px; border: 1px solid var(--line); background: rgba(255,255,255,.04); }
.avatars button.on { border-color: var(--gold); background: rgba(255,210,122,.15); }
.wide { width: 100%; }
.tiny { font-size: .78rem; margin: 0; }
.how { margin-top: 30px; }
.three { grid-template-columns: repeat(3, 1fr); }
.step { padding: 22px; }
.ic { font-size: 2rem; }
.center { text-align: center; margin-top: 24px; }
@media (max-width: 860px) { .inner, .three { grid-template-columns: 1fr; } }
</style>
