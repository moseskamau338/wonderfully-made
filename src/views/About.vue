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
    </section>

    <section class="panel pad">
      <span class="chip">🛠️ The teacher who taught anatomy "in terms of creation"</span>
      <h2>Dr. Stephen Smith: think the thought of the Creator</h2>
      <p>
        On 13 October 1902, the veteran New York surgeon Dr. Stephen Smith addressed medical students at Syracuse University on "How to Study Anatomy".
        He complained that students memorised the clavicle, then the scapula, then the femur, "abstract facts having no necessary connection with each other",
        like learning a language by memorising its dictionary. After "many years in teaching anatomy" he proposed a different course, one that would
        "thoroughly interest the average student from the first" and help him "firmly to retain in his memory" the details.
      </p>
      <p>His method: study the body as its inventor would build it.</p>
      <ul>
        <li><b>Function first, then structure.</b> "The function to be performed must first be recognized before the structure is devised." Every module here opens with a <b>Design challenge</b>: you meet the need and try to solve it before the body's design is revealed.</li>
        <li><b>Begin with Creation.</b> He started from Genesis: there "was not a man to till the ground", so man was made, "formed of the dust of the ground". Our journey also begins with <i>Dust &amp; Breath</i>.</li>
        <li><b>Build in the inventor's order.</b> "Every inventor creates, first, the frame-work; second, the apparatus which operates it; third, the motor power…; fourth, the mechanism by which the life and the integrity of the organism is to be maintained; fifth, the organs by which the machine, as a whole, is to be reproduced." The journey is arranged in exactly these stages.</li>
        <li><b>Become the inventor.</b> The student "becomes himself a creator" and is "led to think the thought of the Creator". The <i>Inventor's Workshop</i> game puts you in that seat.</li>
      </ul>
      <p class="muted small">
        Source: Alonzo T. Jones, <i>The Place of the Bible in Education</i> (1903), chapter XVI, "The Study of Physical Science: Anatomy", pp. 152 ff., which reprints Smith's address
        (first published in the <i>Medical Record</i>, 3 January 1903). Jones presents it as "a perfect illustration of the principle of the Bible as the text-book in science".
        Thanks to Moses for tracking it down.
      </p>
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
