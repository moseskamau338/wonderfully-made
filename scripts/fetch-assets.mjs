// Downloads any fal.ai-generated asset listed in fal-assets.json that is not yet in the repo.
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

const list = JSON.parse(readFileSync(new URL('./fal-assets.json', import.meta.url)))
let fetched = 0
for (const [path, url] of Object.entries(list)) {
  if (path.startsWith('_') || existsSync(path)) continue
  const res = await fetch(url)
  if (!res.ok) { console.warn(`! ${path}: HTTP ${res.status}`); continue }
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, Buffer.from(await res.arrayBuffer()))
  console.log(`✓ ${path}`)
  fetched++
}
console.log(`${fetched} asset(s) fetched`)
