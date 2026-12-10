<template>
  <div class="container page">
    <router-link to="/journey" class="back">← Back</router-link>
    <h1>Why it is designed this way</h1>

    <section class="panel pad">
      <span class="chip">📜 From Adventist education</span>
      <h2>E. A. Sutherland: physiology at the centre</h2>
      <p>
        In <i>Living Fountains or Broken Cisterns</i> (1900), E. A. Sutherland argued that in a Christian school the study of the body should not be
        one subject among many, but the hub of the whole curriculum. He wrote that "physiology takes its place as the center of all science-study",
        and that once life is grasped as the central truth, physiology "becomes not the study of dead forms, mere facts, but a soul-study."
      </p>
      <p>This app is built on the principles from that chapter:</p>
      <ul>
        <li><b>Start from life and its Giver.</b> Every module opens with a Creation lens and a verse before any facts.</li>
        <li><b>Correlate the sciences around the body.</b> Chemistry, physics and biology are not separate courses here; atoms, energy and code are all taught as parts of one living person. Sutherland pictured the other sciences as spokes radiating from physiology.</li>
        <li><b>Learning is living.</b> "True education is life, and he who learns much must live much." Each module ends with a practical health law to try, in the spirit of the Adventist health message.</li>
        <li><b>No rivalry.</b> Sutherland criticised schools that drove students by making them try to outstrip one another. So there are no leaderboards: you are measured only against mastery and your own past self.</li>
      </ul>
      <p class="muted small">
        About the story you remembered, of a teacher who used the Bible to teach anatomy and physiology and whose students excelled: I searched the full text of
        <i>Living Fountains</i> and could not find that anecdote there. I could only check part of <i>Studies in Christian Education</i>, so it may be in the
        rest of that book or in another writer. If you find the page, it can be added here.
      </p>
      <p class="muted small">Source: E. A. Sutherland, <i>Living Fountains or Broken Cisterns: An Educational Problem for Protestants</i> (1900), chapter on the sciences in the Christian school, sidenotes "Physiology the central science" and "The basis of every educational effort". Public domain, Project Gutenberg #61640.</p>
    </section>

    <section class="panel pad">
      <span class="chip">🧠 Learning science, used kindly</span>
      <h2>How the app helps you remember</h2>
      <div class="grid two">
        <div><h3>Retrieval practice</h3><p class="muted">After each lesson you answer a question from memory before moving on. Recalling builds memory far more than rereading (Roediger &amp; Karpicke, 2006).</p></div>
        <div><h3>Spaced repetition</h3><p class="muted">Questions come back after 1, 2, 4, 8, 16 and 35 days, right before you would forget them (Cepeda et al., 2006).</p></div>
        <div><h3>Interleaving</h3><p class="muted">Daily review mixes questions from every module, which strengthens long-term learning (Rohrer &amp; Taylor, 2007).</p></div>
        <div><h3>Dual coding</h3><p class="muted">Words always come with a 3D model, image or game, so the idea is stored two ways (Mayer, multimedia learning).</p></div>
        <div><h3>Mastery learning</h3><p class="muted">Each module is mastered at 80% before the next opens, so nothing is built on sand (Bloom, 1968).</p></div>
        <div><h3>Layered depth</h3><p class="muted">Every lesson has Simple, Deeper and Advanced layers: anyone can start, and no one hits a ceiling.</p></div>
        <div><h3>Elaboration</h3><p class="muted">Analogies and reflection prompts ask you to connect new ideas to what you already know (Dunlosky et al., 2013).</p></div>
        <div><h3>Healthy motivation</h3><p class="muted">XP, levels and badges reward effort and growth, not comparison. Mistakes are treated as part of learning. Your streak never breaks on the Sabbath.</p></div>
      </div>
    </section>

    <section class="panel pad">
      <span class="chip">✨ Credits</span>
      <p class="muted">3D organ models (heart, lungs, brain, cell) generated with Tripo H3.5 and cover art generated with Nano Banana 3, both on fal.ai. Molecules, DNA, mitochondria and neurons are drawn live with Three.js. Scripture quotations are from the King James Version.</p>
      <p class="muted small">This is a learning tool, not medical advice. AI-generated models are illustrative and may simplify real anatomy.</p>
    </section>
  </div>
</template>

<style scoped>
.page { padding-top: 30px; display: flex; flex-direction: column; gap: 22px; max-width: 900px; }
.back { color: var(--muted); text-decoration: none; }
.pad { padding: 26px; }
.two { grid-template-columns: 1fr 1fr; }
.two h3 { margin-bottom: 0; }
.small { font-size: .85rem; }
li { margin-bottom: 8px; line-height: 1.55; }
@media (max-width: 700px) { .two { grid-template-columns: 1fr; } }
</style>
