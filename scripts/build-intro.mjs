// Builds public/video/intro.mp4 from the fal.ai clips, narration and music listed in intro.json.
// Clips are cross-faded, each narration line starts as its scene appears, the music sits under
// the voice (ducked), and each section's name fades in at the bottom left.
// Usage: node scripts/build-intro.mjs [out]   (needs ffmpeg; skips if the output already exists)
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { tmpdir } from 'node:os'

const out = process.argv[2] || 'public/video/intro.mp4'
if (existsSync(out)) { console.log(`${out} exists, skipping`); process.exit(0) }
const cfg = JSON.parse(readFileSync(new URL('./intro.json', import.meta.url)))
const work = join(tmpdir(), 'intro-src'); mkdirSync(work, { recursive: true })

async function get(src, name) {
  if (!/^https?:/.test(src)) return src
  const file = join(work, name)
  if (existsSync(file)) return file
  const res = await fetch(src)
  if (!res.ok) throw new Error(`${src}: HTTP ${res.status}`)
  writeFileSync(file, Buffer.from(await res.arrayBuffer()))
  return file
}
const probe = f => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString())

const X = 0.5            // cross-fade length (s)
const scenes = []
for (const [i, s] of cfg.scenes.entries()) {
  const video = await get(s.video, `v${i}.mp4`)
  const voice = await get(s.voice, `n${i}.mp3`)
  scenes.push({ ...s, video, voice, dur: probe(video) })
}
const music = await get(cfg.music, 'music.mp3')

// scene start times on the final timeline
let t = 0
for (const s of scenes) { s.start = t; t += s.dur - X }
const total = t + X

const font = ['/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'].find(existsSync)
const esc = s => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/:/g, '\\:').replace(/&/g, '\\&')

const inputs = [], f = []
scenes.forEach(s => inputs.push('-i', s.video))
scenes.forEach(s => inputs.push('-i', s.voice))
inputs.push('-i', music)
const n = scenes.length

// video: normalise, chain cross-fades
scenes.forEach((s, i) => f.push(`[${i}:v]scale=1280:720,fps=24,format=yuv420p,setpts=PTS-STARTPTS[v${i}]`))
let prev = 'v0'
for (let i = 1; i < n; i++) {
  f.push(`[${prev}][v${i}]xfade=transition=fade:duration=${X}:offset=${(scenes[i].start).toFixed(3)}[x${i}]`)
  prev = `x${i}`
}
// captions + fade from/to black
let vchain = `[${prev}]`
const draws = []
if (font) scenes.forEach((s, i) => {
  if (!s.caption) return
  const a = (s.start + 0.6).toFixed(2), b = (s.start + s.dur - X - 0.1).toFixed(2)
  const alpha = `if(lt(t,${a}+0.5),(t-${a})/0.5,if(gt(t,${b}-0.5),(${b}-t)/0.5,1))`
  const step = i > 0 && i < n - 1 ? `${i}  ·  ` : ''
  draws.push(`drawtext=fontfile=${font}:text='${esc(step + s.caption)}':fontsize=40:fontcolor=white:shadowcolor=black@0.7:shadowx=2:shadowy=2:x=56:y=h-96:enable='between(t,${a},${b})':alpha='${alpha}'`)
})
draws.push(`fade=t=in:st=0:d=0.8`, `fade=t=out:st=${(total - 1.2).toFixed(2)}:d=1.2`)
f.push(`${vchain}${draws.join(',')}[vout]`)

// narration: each line delayed to its scene start (+0.35 s), mixed into one voice track
scenes.forEach((s, i) => {
  const d = Math.round((s.start + (i === 0 ? 0.8 : 0.35)) * 1000)
  f.push(`[${n + i}:a]aresample=44100,aformat=channel_layouts=stereo,adelay=${d}|${d}[n${i}]`)
})
f.push(`${scenes.map((_, i) => `[n${i}]`).join('')}amix=inputs=${n}:normalize=0,apad[voice]`)
f.push(`[voice]asplit=2[voiceA][voiceB]`)
// music: under the voice, ducked while someone speaks, faded out at the end
f.push(`[${2 * n}:a]aresample=44100,aformat=channel_layouts=stereo,volume=0.35,afade=t=in:st=0:d=1.5,afade=t=out:st=${(total - 2.5).toFixed(2)}:d=2.5[mus]`)
f.push(`[mus][voiceA]sidechaincompress=threshold=0.03:ratio=6:attack=50:release=600[duck]`)
f.push(`[duck][voiceB]amix=inputs=2:normalize=0,atrim=0:${total.toFixed(3)},loudnorm=I=-16:TP=-1.5[aout]`)

mkdirSync(dirname(out), { recursive: true })
execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...inputs,
  '-filter_complex', f.join(';'), '-map', '[vout]', '-map', '[aout]',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
  '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', '-t', total.toFixed(3), out], { stdio: 'inherit' })
console.log(`✓ ${out} (${total.toFixed(1)} s)`)
