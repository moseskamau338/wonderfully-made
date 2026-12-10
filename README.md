# Fearfully & Wonderfully Made

A gamified, 3D way to learn **anatomy, physiology and biochemistry**, from the atoms you are made of to the heart, lungs and brain. Built for anyone, with no background needed, yet reaching the advanced material in plain words. Framed from a literal six-day Creation perspective, with the science kept accurate.

**Live site:** https://moseskamau338.github.io/wonderfully-made/

## What is inside

| Step | Module | Game |
|---|---|---|
| 1 | 🌍 Dust & Breath: the chemistry of life | Form from Dust |
| 2 | 🦠 The Living Cell | Cell City |
| 3 | 🧬 The Book of Life: DNA and proteins | Code Breaker |
| 4 | ⚡ Energy for Life: from sunlight to ATP | ATP Factory |
| 5 | 🦴 The Framework: bones, joints and levers | Inventor's Workshop |
| 6 | 🧠 The Messenger Network: brain and nerves | Reflex Lab |
| 7 | ❤️ The River of Life: heart and blood | Blood Path |
| 8 | 🫁 The Breath of Life: lungs | Breath Keeper |

The journey follows Dr. Stephen Smith's "Terms of Creation" order for studying anatomy (1902, reprinted in A. T. Jones, *The Place of the Bible in Education*, 1903, ch. XVI): materials, then framework, the apparatus that moves it, motor power, the systems that maintain life, and reproduction. Every module opens with a **Design challenge** (function first, structure second).

Each module has: a Creation lens and verse, 6 lessons with **Simple / Deeper / Advanced** layers and an analogy, a recall question after each lesson, a mastery quiz (80% to master), a hands-on game, a practical health law ("Live it") and a reflection prompt.

Learning design: retrieval practice, spaced repetition (Leitner boxes at 1, 2, 4, 8, 16, 35 days), interleaved daily review, mastery-based unlocking, dual coding with 3D, layered depth, XP, levels and badges without leaderboards, and a streak that never breaks on the Sabbath. See the in-app "Why this way" page for sources, including E. A. Sutherland's *Living Fountains or Broken Cisterns* (1900).

Progress is saved in the browser (`localStorage`), with multiple learners per device and backup/restore to a JSON file.

## Tech

- Vue 3 + Vite + Vue Router (hash mode, relative base, so it runs on GitHub Pages under any repo name)
- Three.js for all 3D: GLB organ models plus procedural scenes (molecules, DNA, mitochondria, neuron)
- fal.ai: 3D models from Tripo H3.5, cover art from Nano Banana 3. URLs are in `scripts/fal-assets.json`; the deploy workflow downloads any missing file and commits it.

## Run locally

```bash
npm install
node scripts/fetch-assets.mjs   # optional: download the fal.ai models and images
npm run dev
```

## Add a body system

1. Copy a file in `src/data/modules/` (for example `heart.js`) and write its lessons, quiz, health tips and reflection.
2. Add a game component in `src/games/` and set `game: 'YourGame'` in the module.
3. Put the module in the right stage in `src/data/curriculum.js`, replacing its `soon(...)` placeholder.
4. Optional: generate a GLB with fal.ai, add it to `scripts/fal-assets.json`, and set `model: 'name'`.

## Deploy

Pushing to `main` builds and deploys via `.github/workflows/deploy.yml`. In the repo, **Settings → Pages → Source** must be **GitHub Actions**.

*A learning tool, not medical advice.*
