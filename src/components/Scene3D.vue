<script setup>
// One viewer for everything 3D: loads a fal.ai-generated GLB model when given `model`,
// otherwise builds a procedural scene. Drag to rotate, scroll/pinch to zoom.
import { onMounted, onBeforeUnmount, ref } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { builders, blobScene } from '../three/scenes'

const props = defineProps({
  model: String,          // name of public/models/<model>.glb
  scene: String,          // procedural scene key
  color: { type: String, default: '#e2574c' },
  pulse: { type: Boolean, default: false }, // heartbeat animation
  height: { type: String, default: '420px' },
  autoRotate: { type: Boolean, default: true },
})
const el = ref(null)
const status = ref('loading')
let renderer, raf, ro, controls

onMounted(() => {
  const w = el.value.clientWidth, h = el.value.clientHeight
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  } catch (e) {
    status.value = 'nogl'
    return
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.setSize(w, h)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.85
  renderer.outputColorSpace = THREE.SRGBColorSpace
  el.value.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  const camera = new THREE.PerspectiveCamera(40, w / h, 0.01, 100)
  camera.position.set(0, 0.6, 7)
  scene.add(new THREE.HemisphereLight('#c7d2ff', '#2a1a10', 0.7))
  const key = new THREE.DirectionalLight('#fff1dc', 1.6); key.position.set(3, 4, 5); scene.add(key)
  const rim = new THREE.DirectionalLight(props.color, 2.5); rim.position.set(-4, 2, -4); scene.add(rim)

  controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.autoRotate = props.autoRotate
  controls.autoRotateSpeed = 1.2
  controls.minDistance = 2.5; controls.maxDistance = 14

  let updater = null
  let root = new THREE.Group(); root.userData.base = 1; scene.add(root)

  const useProcedural = (key) => {
    const b = builders[key] ? builders[key]() : blobScene(props.color)
    root.add(b.object); updater = b.update; status.value = 'ready'
  }

  if (props.model) {
    new GLTFLoader().load(
      `./models/${props.model}.glb`,
      (gltf) => {
        const obj = gltf.scene
        const box = new THREE.Box3().setFromObject(obj)
        const size = box.getSize(new THREE.Vector3()).length()
        const center = box.getCenter(new THREE.Vector3())
        obj.position.sub(center)
        const s = 4 / size
        root.scale.setScalar(s); root.userData.base = s
        root.add(obj)
        status.value = 'ready'
      },
      undefined,
      () => useProcedural(props.scene),
    )
  } else useProcedural(props.scene)

  const clock = new THREE.Clock()
  const loop = () => {
    const t = clock.getElapsedTime()
    if (updater) updater(t)
    if (props.pulse) {
      // lub-dub at ~66 bpm
      const ph = (t * 1.1) % 1
      const beat = Math.exp(-((ph - 0.05) ** 2) / 0.002) * 0.05 + Math.exp(-((ph - 0.25) ** 2) / 0.002) * 0.03
      root.scale.setScalar(root.userData.base * (1 + beat))
    }
    controls.update()
    renderer.render(scene, camera)
    raf = requestAnimationFrame(loop)
  }
  loop()

  ro = new ResizeObserver(() => {
    const W = el.value.clientWidth, H = el.value.clientHeight
    renderer.setSize(W, H); camera.aspect = W / H; camera.updateProjectionMatrix()
  })
  ro.observe(el.value)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf); ro?.disconnect(); controls?.dispose()
  renderer?.dispose(); renderer?.forceContextLoss()
})
</script>

<template>
  <div class="scene" :style="{ height }">
    <div ref="el" class="canvas"></div>
    <div v-if="status === 'nogl'" class="loading">3D is not available on this device, but everything else works.</div>
    <div v-else-if="status === 'loading'" class="loading"><span class="spin"></span> Loading 3D model…</div>
    <div class="hint">🖐️ Drag to turn · scroll to zoom</div>
  </div>
</template>

<style scoped>
.scene { position: relative; width: 100%; border-radius: var(--radius); overflow: hidden;
  background: radial-gradient(circle at 50% 40%, rgba(255,255,255,.06), transparent 70%); }
.canvas { position: absolute; inset: 0; }
.loading { position: absolute; inset: 0; display: grid; place-items: center; color: var(--muted); font-size: .9rem; }
.spin { display: inline-block; width: 18px; height: 18px; border: 2px solid var(--muted); border-top-color: transparent; border-radius: 50%; animation: s 1s linear infinite; margin-right: 8px; vertical-align: middle; }
@keyframes s { to { transform: rotate(360deg) } }
.hint { position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%); font-size: .75rem; color: var(--muted); background: rgba(0,0,0,.35); padding: .3em .8em; border-radius: 99px; pointer-events: none; }
</style>
