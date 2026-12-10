<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({ label: { type: String, default: '🎬 Watch the intro' }, autoOpen: Boolean, small: Boolean })
const emit = defineEmits(['opened'])
const open = ref(false)
const vid = ref(null)
const src = './video/intro.mp4'
const poster = './covers/hero.webp'

function show() { open.value = true; emit('opened') }
function close() { open.value = false }
function onKey(e) { if (e.key === 'Escape') close() }

watch(open, v => {
  if (v) setTimeout(() => vid.value?.play?.().catch(() => {}), 50)
  else vid.value?.pause?.()
})
onMounted(() => { window.addEventListener('keydown', onKey); if (props.autoOpen) show() })
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <button class="btn" :class="{ small }" @click="show">{{ label }}</button>
  <Teleport to="body">
    <transition name="fade">
      <div v-if="open" class="intro-modal" @click.self="close" role="dialog" aria-label="Introduction film">
        <div class="frame">
          <video ref="vid" :src="src" :poster="poster" controls playsinline preload="metadata" @ended="close"></video>
          <div class="bar-row">
            <span class="muted">A one-minute tour of the journey ahead</span>
            <button class="btn" @click="close">Let's begin →</button>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.small { padding: 8px 14px; font-size: .9rem; }
.intro-modal { position: fixed; inset: 0; z-index: 100; background: rgba(4,7,16,.88); backdrop-filter: blur(6px); display: grid; place-items: center; padding: 20px; }
.frame { width: min(1100px, 100%); }
video { width: 100%; aspect-ratio: 16/9; border-radius: 16px; background: #000; box-shadow: 0 30px 80px rgba(0,0,0,.6); display: block; }
.bar-row { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 12px; }
.muted { opacity: .7; font-size: .9rem; }
</style>
