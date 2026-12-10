<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { me, toasts, levelOf, dueCards, todayIsSabbath } from './store/progress'

const route = useRoute()
const due = computed(() => (me.value ? dueCards().length : 0))
const lvl = computed(() => (me.value ? levelOf(me.value.xp) : 1))
</script>

<template>
  <header v-if="me && route.path !== '/'" class="top">
    <div class="container row">
      <router-link to="/journey" class="brand serif">Wonderfully&nbsp;Made</router-link>
      <nav>
        <router-link to="/journey">Journey</router-link>
        <router-link to="/review">Review <span v-if="due" class="badge">{{ due }}</span></router-link>
        <router-link to="/about">Why this way</router-link>
      </nav>
      <router-link to="/me" class="me">
        <span class="streak" :title="'Day streak (Sabbath never breaks it)'">🔥 {{ me.streak.count }}</span>
        <span class="lvl">Lv {{ lvl }}</span>
        <span class="avatar">{{ me.avatar }}</span>
      </router-link>
    </div>
  </header>
  <div v-if="me && todayIsSabbath() && route.path !== '/'" class="sabbath">
    🕊️ Happy Sabbath. Your streak is safe today. Rest, wonder, and explore only if it brings you joy.
  </div>

  <main>
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in"><component :is="Component" :key="route.fullPath" /></transition>
    </router-view>
  </main>

  <div class="toasts">
    <transition-group name="fade">
      <div v-for="t in toasts" :key="t.id" class="toast panel pop" :class="t.kind">
        <span class="ti">{{ t.icon }}</span>{{ t.text }}
      </div>
    </transition-group>
  </div>
</template>

<style scoped>
.top { position: sticky; top: 0; z-index: 20; background: rgba(7, 11, 24, .75); backdrop-filter: blur(12px); border-bottom: 1px solid var(--line); }
.row { display: flex; align-items: center; gap: 20px; height: 62px; }
.brand { color: var(--gold); text-decoration: none; font-size: 1.25rem; }
nav { display: flex; gap: 6px; flex: 1; }
nav a { color: var(--muted); text-decoration: none; padding: .45em .8em; border-radius: 999px; font-weight: 500; font-size: .95rem; }
nav a.router-link-active { color: var(--text); background: rgba(255,255,255,.08); }
.badge { background: #e2574c; color: #fff; border-radius: 99px; padding: 0 .45em; font-size: .75rem; margin-left: .2em; }
.me { display: flex; align-items: center; gap: 10px; text-decoration: none; color: var(--text); font-weight: 600; font-size: .9rem; }
.avatar { font-size: 1.5rem; }
.lvl { color: var(--gold); }
.sabbath { text-align: center; padding: .6em 1em; background: linear-gradient(90deg, rgba(255,210,122,.12), rgba(124,156,255,.12)); font-size: .9rem; color: var(--gold); }
main { padding-bottom: 80px; }
.toasts { position: fixed; right: 18px; bottom: 18px; display: flex; flex-direction: column; gap: 10px; z-index: 100; }
.toast { padding: .8em 1.1em; font-weight: 600; display: flex; gap: .6em; align-items: center; box-shadow: 0 10px 40px -10px #000; }
.toast.level, .toast.badge { border-color: rgba(255,210,122,.5); }
.ti { font-size: 1.3rem; }
@media (max-width: 720px) {
  nav a { padding: .4em .5em; font-size: .85rem; }
  .brand { display: none; }
  .streak { display: none; }
}
</style>
