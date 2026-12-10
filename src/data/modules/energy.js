export default {
  id: 'energy',
  title: 'Energy for Life',
  subtitle: 'From sunlight to ATP',
  icon: '⚡',
  color: '#f5c542',
  cover: 'covers/energy.webp',
  scene: 'atp',
  verse: {
    text: 'Behold, I have given you every herb bearing seed, which is upon the face of all the earth, and every tree, in the which is the fruit of a tree yielding seed; to you it shall be for meat.',
    ref: 'Genesis 1:29',
  },
  wonder:
    'On Day 3 God made plants; on Day 4 He set the sun to rule the day; on Day 6 He gave plants to people as food. Biochemistry shows how fitting that order is: plants capture sunlight and store it in sugar, and your cells release that stored sunlight to power every heartbeat and thought. The <b>Creation order is an energy chain</b>.',
  design: {
    need: 'Every cell needs a steady supply of usable energy, but food arrives only a few times a day, and burning it all at once would cook the cell.',
    prompt: 'How would you release energy from food safely and store it in a form every part can use?',
    reveal: 'Food energy, first captured from sunlight by plants, is released in <b>many small controlled steps</b> and saved as small <b>ATP coins</b>. The biggest payoff comes from a <b>turbine</b> (ATP synthase) driven by oxygen at the end of the line.',
  },
  lessons: [
    {
      id: 'sun',
      title: 'Stored sunlight',
      simple:
        'Plants use sunlight, water and carbon dioxide to make <b>sugar</b> and give off <b>oxygen</b>. This is <b>photosynthesis</b>. When you eat plants, your cells use oxygen to release that stored energy, and you breathe out carbon dioxide and water.',
      deeper:
        'Plants: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂.<br>Your cells: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy.<br>The two equations are mirror images: plants and people are part of one balanced cycle.',
      advanced:
        'Your cells do not "burn" glucose in one flash like a fire. They release its energy in dozens of small, controlled steps so it can be captured, rather than lost as heat.',
      analogy: 'Plants charge the battery with sunlight; your cells discharge it.',
      check: { id: 'energy-c1', q: 'Photosynthesis produces…', options: ['Sugar and oxygen', 'Carbon dioxide only', 'ATP only', 'Protein'], answer: 0, explain: 'Plants make glucose and release oxygen.' },
    },
    {
      id: 'atp',
      title: 'ATP: the energy coin',
      simple:
        'Cells cannot use sugar directly. They turn its energy into small "coins" called <b>ATP</b> (adenosine triphosphate). Snapping off one phosphate (ATP → ADP) releases energy to power muscles, pumps and building work.',
      deeper:
        'You have only a few grams of ATP at any moment, so it must be recycled constantly. Over a day you make and use roughly your <b>own body weight</b> in ATP.',
      advanced:
        'ATP carries energy because its three negatively charged phosphate groups repel each other. Removing one relieves that strain, and the released energy is coupled to other reactions.',
      analogy: 'Sugar is a large banknote; ATP is the coins the cell actually spends.',
      check: { id: 'energy-c2', q: 'How much ATP do you recycle in a day, roughly?', options: ['A teaspoon', 'About your body weight', 'Exactly 1 gram', 'None'], answer: 1, explain: 'Roughly your body weight, recycled from a small pool.' },
    },
    {
      id: 'enzymes',
      title: 'Enzymes: tiny helpers',
      simple:
        '<b>Enzymes</b> are proteins that speed up chemical reactions without being used up. Without them, digestion and energy release would be far too slow for life.',
      deeper:
        'Each enzyme has an <b>active site</b> shaped to fit its target molecule (the substrate), like a key in a lock. Amylase in your saliva starts breaking starch into sugar while you chew.',
      advanced:
        'Enzymes can make reactions millions of times faster. They work best at body temperature and a specific pH; a high fever or a pH change can bend their shape and slow them down.',
      analogy: 'A matchmaker that brings two molecules together in just the right position.',
      check: { id: 'energy-c3', q: 'Enzymes are mostly made of…', options: ['Fat', 'Protein', 'Sugar', 'Salt'], answer: 1, explain: 'Most enzymes are proteins.' },
    },
    {
      id: 'glycolysis',
      title: 'Step 1: Glycolysis',
      simple:
        'In the cell\'s fluid (cytoplasm), one glucose is split into <b>two pyruvate</b> molecules. This gives a small profit: <b>2 ATP</b>. It does not need oxygen.',
      deeper:
        'Glycolysis is 10 enzyme steps. Besides 2 ATP, it loads 2 <b>NADH</b>, electron "shuttle buses" that carry energy to the mitochondria.',
      advanced:
        'Without enough oxygen (like during a sprint), pyruvate is turned into <b>lactate</b> to keep glycolysis running. You get only 2 ATP per glucose this way, so it cannot last long.',
      analogy: 'Breaking a big note into change: quick, but you get only a little.',
      check: { id: 'energy-c4', q: 'Glycolysis gives a net of how many ATP per glucose?', options: ['2', '10', '32', '100'], answer: 0, explain: 'Net 2 ATP, plus 2 NADH.' },
    },
    {
      id: 'krebs',
      title: 'Step 2: The Krebs cycle',
      simple:
        'Pyruvate enters the <b>mitochondria</b> and is taken apart in a circle of reactions, the <b>Krebs (citric acid) cycle</b>. The carbon atoms leave as <b>carbon dioxide</b>, the CO₂ you breathe out.',
      deeper:
        'Per glucose, this stage (with the step before it) loads 8 NADH and 2 FADH₂ with energy-rich electrons and makes 2 ATP directly.',
      advanced:
        'The cycle starts when acetyl-CoA (2 carbons) joins oxaloacetate (4 carbons) to form citrate (6 carbons). Two carbons are released as CO₂, and oxaloacetate is regenerated, so the wheel keeps turning.',
      analogy: 'A turning water wheel that loads energy onto shuttle buses each turn.',
      check: { id: 'energy-c5', q: 'The CO₂ you breathe out is mostly made in…', options: ['Your lungs', 'The Krebs cycle in mitochondria', 'Your stomach', 'Your bones'], answer: 1, explain: 'Carbon from food leaves as CO₂ in the link step and Krebs cycle.' },
    },
    {
      id: 'etc',
      title: 'Step 3: The turbine',
      simple:
        'The shuttle buses (NADH and FADH₂) drop their electrons at a chain of proteins in the mitochondria\'s inner membrane. The chain uses that energy to pump hydrogen ions, which then flow back through <b>ATP synthase</b>, a real rotating <b>turbine</b> that makes most of your ATP.',
      deeper:
        'At the end of the chain, electrons join <b>oxygen</b> and hydrogen to form <b>water</b>. That is why you need to breathe: oxygen is the final catcher of electrons. Total yield: about <b>30–32 ATP</b> per glucose.',
      advanced:
        'ATP synthase spins at over 100 revolutions per second and makes about 3 ATP per turn. It is a true rotary motor made of protein, one of the smallest machines known.',
      analogy: 'A hydroelectric dam: pumped water (H⁺) flows back through a turbine that generates power.',
      check: { id: 'energy-c6', q: 'What is the final electron catcher at the end of the chain?', options: ['Glucose', 'Oxygen', 'Carbon dioxide', 'Nitrogen'], answer: 1, explain: 'Oxygen accepts the electrons and becomes water.' },
    },
  ],
  quiz: [
    { id: 'energy-q1', q: 'Where does glycolysis happen?', options: ['Mitochondria', 'Cytoplasm', 'Nucleus', 'Lungs'], answer: 1, explain: 'In the cytoplasm, outside the mitochondria.' },
    { id: 'energy-q2', q: 'About how many ATP can one glucose yield with oxygen?', options: ['2', '8', '30–32', '200'], answer: 2, explain: 'About 30–32 ATP with oxygen, versus 2 without.' },
    { id: 'energy-q3', q: 'Which stage makes most of the ATP?', options: ['Glycolysis', 'Krebs cycle', 'Electron transport + ATP synthase', 'Digestion'], answer: 2, explain: 'The electron transport chain powers ATP synthase.' },
    { id: 'energy-q4', q: 'During a hard sprint without enough oxygen, muscles make…', options: ['Lactate', 'Alcohol', 'Starch', 'Protein'], answer: 0, explain: 'Human muscle converts pyruvate to lactate.' },
    { id: 'energy-q5', q: 'ATP stands for…', options: ['Adenosine triphosphate', 'Amino tri-protein', 'Acid transfer pump', 'Active thermal power'], answer: 0, explain: 'Adenosine triphosphate: adenosine plus three phosphates.' },
    { id: 'energy-q6', q: 'Amylase in saliva breaks down…', options: ['Fat', 'Starch', 'Protein', 'DNA'], answer: 1, explain: 'Amylase digests starch into sugars.' },
    { id: 'energy-q7', q: 'NADH acts like…', options: ['A shuttle bus carrying electrons', 'A wall', 'A hormone', 'A gene'], answer: 0, explain: 'NADH carries high-energy electrons to the electron transport chain.' },
    { id: 'energy-q8', q: 'The overall equation for cellular respiration is roughly the reverse of…', options: ['Digestion', 'Photosynthesis', 'Transcription', 'Breathing'], answer: 1, explain: 'Respiration and photosynthesis are mirror-image equations.' },
  ],
  liveIt: {
    law: 'Exercise',
    tips: [
      'Regular aerobic exercise (brisk walking, cycling, garden work) tells muscles to build more mitochondria.',
      'Outdoor useful work, which Adventist education has long valued, combines exercise, sunlight and fresh air.',
      'Whole foods release energy steadily; refined sugar gives a quick spike and a crash.',
    ],
  },
  reflect: 'Trace the energy in your last meal back to the sun. How many steps can you name?',
  game: 'ATPFactory',
  gameTitle: 'ATP Factory',
  gameBlurb: 'Run a glucose through the cell\'s energy line and power the body.',
}
