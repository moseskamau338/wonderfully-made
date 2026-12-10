// Procedural Three.js scenes. Each builder returns { object, update(t) }.
import * as THREE from 'three'

const std = (color, extra = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.35, metalness: 0.05, clearcoat: 0.6, clearcoatRoughness: 0.3, ...extra })

// ---------- Water molecules + element "dust" swirl ----------
export function moleculeScene() {
  const g = new THREE.Group()
  const O = std('#ff5a5a'), H = std('#f4f6ff'), bond = std('#c9d1ff', { roughness: 0.6 })
  const makeWater = () => {
    const w = new THREE.Group()
    const o = new THREE.Mesh(new THREE.SphereGeometry(0.5, 48, 32), O)
    w.add(o)
    const ang = THREE.MathUtils.degToRad(104.5) / 2
    for (const s of [-1, 1]) {
      const dir = new THREE.Vector3(Math.sin(ang) * s, -Math.cos(ang), 0)
      const h = new THREE.Mesh(new THREE.SphereGeometry(0.3, 32, 24), H)
      h.position.copy(dir.clone().multiplyScalar(0.95))
      w.add(h)
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.95, 16), bond)
      b.position.copy(dir.clone().multiplyScalar(0.47))
      b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)
      w.add(b)
    }
    return w
  }
  const main = makeWater(); main.scale.setScalar(1.6); g.add(main)
  const small = []
  for (let i = 0; i < 14; i++) {
    const w = makeWater(); w.scale.setScalar(0.45)
    w.userData = { r: 2.4 + Math.random() * 1.6, a: Math.random() * Math.PI * 2, y: (Math.random() - 0.5) * 3, s: 0.2 + Math.random() * 0.3 }
    g.add(w); small.push(w)
  }
  // dust particles
  const n = 600, pos = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) { pos[i * 3] = (Math.random() - 0.5) * 12; pos[i * 3 + 1] = (Math.random() - 0.5) * 8; pos[i * 3 + 2] = (Math.random() - 0.5) * 8 }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  const dust = new THREE.Points(pg, new THREE.PointsMaterial({ color: '#e0b080', size: 0.04, transparent: true, opacity: 0.7 }))
  g.add(dust)
  return {
    object: g,
    update(t) {
      main.rotation.y = t * 0.4; main.rotation.x = Math.sin(t * 0.3) * 0.3
      for (const w of small) {
        const u = w.userData
        w.position.set(Math.cos(u.a + t * u.s) * u.r, u.y + Math.sin(t + u.a) * 0.2, Math.sin(u.a + t * u.s) * u.r)
        w.rotation.set(t * u.s * 2, t * u.s, 0)
      }
      dust.rotation.y = t * 0.03
    },
  }
}

// ---------- DNA double helix ----------
export function dnaScene() {
  const g = new THREE.Group()
  const colors = { A: '#4ade80', T: '#f87171', G: '#facc15', C: '#60a5fa' }
  const pairs = ['AT', 'GC', 'TA', 'CG']
  const back = std('#c4b5fd', { emissive: '#3b2a7a', emissiveIntensity: 0.4 })
  const steps = 40, rise = 0.34, radius = 1.2
  for (let i = 0; i < steps; i++) {
    const a = i * (Math.PI * 2 / 10.5) // ~10.5 base pairs per turn
    const y = (i - steps / 2) * rise
    const p1 = new THREE.Vector3(Math.cos(a) * radius, y, Math.sin(a) * radius)
    const p2 = new THREE.Vector3(Math.cos(a + Math.PI * 0.8) * radius, y, Math.sin(a + Math.PI * 0.8) * radius)
    for (const p of [p1, p2]) {
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 14), back); s.position.copy(p); g.add(s)
    }
    const pair = pairs[(i * 7 + (i >> 2)) % 4]
    const mid = p1.clone().lerp(p2, 0.5)
    for (const [k, from] of [[pair[0], p1], [pair[1], p2]]) {
      const dir = mid.clone().sub(from), len = dir.length()
      const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, len, 10), std(colors[k], { emissive: colors[k], emissiveIntensity: 0.25 }))
      rung.position.copy(from.clone().add(dir.clone().multiplyScalar(0.5)))
      rung.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize())
      g.add(rung)
    }
  }
  g.rotation.z = 0.35
  g.scale.setScalar(0.42)
  return { object: g, update(t) { g.rotation.y = t * 0.35 } }
}

// ---------- Mitochondrion with spinning ATP synthase turbines ----------
export function atpScene() {
  const g = new THREE.Group()
  const outer = new THREE.Mesh(new THREE.CapsuleGeometry(1.4, 2.6, 16, 48), std('#f59e0b', { transparent: true, opacity: 0.28, transmission: 0.3, side: THREE.DoubleSide }))
  outer.rotation.z = Math.PI / 2; g.add(outer)
  const crista = std('#fbbf24', { emissive: '#7a3d00', emissiveIntensity: 0.4 })
  for (let i = -4; i <= 4; i++) {
    const c = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.08, 12, 40, Math.PI * 1.4), crista)
    c.position.x = i * 0.42; c.rotation.y = Math.PI / 2; c.rotation.z = i % 2 ? 0.5 : -0.5 + Math.PI
    g.add(c)
  }
  const turbines = []
  const tm = std('#fde68a', { emissive: '#ffb020', emissiveIntensity: 0.7 })
  for (let i = 0; i < 7; i++) {
    const t = new THREE.Group()
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 6), tm)
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.3, 8), tm)
    stalk.position.y = -0.2; t.add(head, stalk)
    t.position.set(-1.8 + i * 0.6, 0.9 * (i % 2 ? 1 : -1), 0.6); g.add(t); turbines.push(t)
  }
  // ATP "coins" floating out
  const coins = []
  for (let i = 0; i < 24; i++) {
    const c = new THREE.Mesh(new THREE.IcosahedronGeometry(0.08, 1), std('#fff3c4', { emissive: '#ffd27a', emissiveIntensity: 1 }))
    c.userData = { a: Math.random() * 6.28, r: 1.8 + Math.random(), s: 0.3 + Math.random() * 0.4, y: (Math.random() - .5) * 2 }
    g.add(c); coins.push(c)
  }
  return {
    object: g,
    update(t) {
      g.rotation.y = Math.sin(t * 0.2) * 0.6
      turbines.forEach((x, i) => (x.rotation.y = t * 6 + i))
      coins.forEach((c) => { const u = c.userData; c.position.set(Math.cos(u.a + t * u.s) * u.r * 1.3, u.y + Math.sin(t * u.s * 2) * .3, Math.sin(u.a + t * u.s) * u.r) })
    },
  }
}

// ---------- Neuron with travelling impulse ----------
export function neuronScene() {
  const g = new THREE.Group()
  const m = std('#f9a8d4', { emissive: '#7a1f55', emissiveIntensity: 0.35 })
  const soma = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 4), m); soma.position.x = -3; g.add(soma)
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2
    const pts = [new THREE.Vector3(-3, 0, 0)]
    for (let k = 1; k <= 3; k++) pts.push(new THREE.Vector3(-3 - Math.cos(a) * k * 0.6 + (Math.random() - .5) * .3, Math.sin(a) * k * 0.6, (Math.random() - .5) * .6 * k))
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.06, 8), m))
  }
  const axonCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(-2.5, 0, 0), new THREE.Vector3(0, 0.3, 0), new THREE.Vector3(2.5, -0.2, 0), new THREE.Vector3(3.5, 0, 0)])
  g.add(new THREE.Mesh(new THREE.TubeGeometry(axonCurve, 60, 0.07, 10), m))
  const myelin = std('#fff7ed', { roughness: 0.5 })
  for (let i = 1; i < 9; i++) {
    const p = axonCurve.getPoint(i / 10), tg = axonCurve.getTangent(i / 10)
    const s = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.38, 6, 16), myelin)
    s.position.copy(p); s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tg); g.add(s)
  }
  const spark = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), new THREE.MeshBasicMaterial({ color: '#fde047' }))
  const light = new THREE.PointLight('#fde047', 6, 3); spark.add(light); g.add(spark)
  return { object: g, update(t) { const u = (t * 0.5) % 1; spark.position.copy(axonCurve.getPoint(u)); g.rotation.y = Math.sin(t * 0.25) * 0.5 } }
}

// ---------- Generic organic fallback (used if a fal.ai model fails to load) ----------
export function blobScene(color = '#e2574c') {
  const geo = new THREE.IcosahedronGeometry(1.5, 6)
  const base = geo.attributes.position.array.slice()
  const mesh = new THREE.Mesh(geo, std(color, { roughness: 0.4 }))
  return {
    object: mesh,
    update(t) {
      const p = geo.attributes.position
      for (let i = 0; i < p.count; i++) {
        const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2]
        const k = 1 + 0.08 * Math.sin(x * 3 + t * 2) * Math.cos(y * 3 + t * 1.5) + 0.05 * Math.sin(z * 4 + t)
        p.setXYZ(i, x * k, y * k, z * k)
      }
      p.needsUpdate = true; geo.computeVertexNormals(); mesh.rotation.y = t * 0.3
    },
  }
}

export const builders = { molecule: moleculeScene, dna: dnaScene, atp: atpScene, neuron: neuronScene }
