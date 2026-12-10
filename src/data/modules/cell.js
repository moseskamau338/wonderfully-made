export default {
  id: 'cell',
  title: 'The Living Cell',
  subtitle: 'A city in a speck',
  icon: '🦠',
  color: '#5ec8d8',
  cover: 'covers/cell.webp',
  model: 'cell',
  verse: {
    text: 'I will praise thee; for I am fearfully and wonderfully made: marvellous are thy works; and that my soul knoweth right well.',
    ref: 'Psalm 139:14',
  },
  wonder:
    'A single cell is too small to see, yet it holds a library, factories, a postal service, power stations and recycling plants, all working together without a supervisor shouting orders. The more closely scientists look, the more ordered it appears. For the believer, each cell is a small sermon on <b>design</b>: many parts, one purpose.',
  design: {
    need: 'Trillions of tiny living units must each make their own parts, get their own energy, dispose of their own waste and keep the outside out.',
    prompt: 'If each unit were a small city, what departments would it need?',
    reveal: 'Each cell has a <b>wall with gates</b> (membrane), a <b>library of plans</b> (nucleus), <b>workbenches and assembly lines</b> (ribosomes, ER), a <b>post office</b> (Golgi), <b>power stations</b> (mitochondria) and <b>recycling</b> (lysosomes), all connected by roads (cytoskeleton).',
  },
  lessons: [
    {
      id: 'count',
      title: 'Trillions of tiny rooms',
      simple:
        'Your body is built from about <b>30 trillion cells</b> (30,000,000,000,000). There are over <b>200 types</b>: nerve cells, muscle cells, blood cells, bone cells and more. Most are far too small to see; a typical cell is about a tenth the width of a hair or smaller.',
      deeper:
        'Every cell type has the same DNA, but each uses different parts of it. A nerve cell grows long wires; a red blood cell packs itself with oxygen-carrying hemoglobin; a muscle cell fills with protein fibres that pull.',
      advanced:
        'The single fertilised egg you started as divided again and again, and the copies "specialised" by switching genes on and off. This process is called <b>differentiation</b>, and scientists are still uncovering how precisely it is controlled.',
      analogy: 'Like one set of city plans used to build a hospital, a power station and a school, each using different pages.',
      check: { id: 'cell-c1', q: 'Roughly how many cells make up an adult human body?', options: ['30 thousand', '30 million', '30 billion', '30 trillion'], answer: 3, explain: 'About 30 trillion, most of them red blood cells.' },
    },
    {
      id: 'membrane',
      title: 'The border wall: cell membrane',
      simple:
        'Every cell is wrapped in a thin, flexible skin called the <b>membrane</b>. It decides what comes in and what goes out, like a border with gates.',
      deeper:
        'The membrane is a double layer of <b>phospholipids</b>. Each has a water-loving head and two water-fearing tails, so they line up tail-to-tail, forming a sheet that water cannot easily cross. Proteins in the sheet act as <b>channels</b>, <b>pumps</b> and <b>ID tags</b>.',
      advanced:
        'The <b>sodium–potassium pump</b> uses one ATP to push 3 sodium ions out and bring 2 potassium ions in. This builds an electrical charge across the membrane, the "battery" that nerves and muscles use. Much of the energy you use at rest goes to running pumps like this.',
      analogy: 'A border with guarded gates: some things pass freely, others need a pass, and some are pumped through at a cost.',
      check: { id: 'cell-c2', q: 'The sodium–potassium pump moves…', options: ['3 Na⁺ out, 2 K⁺ in', '2 Na⁺ in, 3 K⁺ out', 'Water only', 'Sugar only'], answer: 0, explain: 'Per ATP used: 3 sodium out, 2 potassium in.' },
    },
    {
      id: 'nucleus',
      title: 'City hall: the nucleus',
      simple:
        'The <b>nucleus</b> is the control centre. It holds your <b>DNA</b>, the instruction book for building and running your body.',
      deeper:
        'If you stretched out the DNA from just one cell, it would be about <b>2 metres</b> long, yet it is folded into a nucleus a few thousandths of a millimetre across. It is wound around proteins called <b>histones</b>, like thread on spools.',
      advanced:
        'The nucleus is wrapped in a double membrane with thousands of <b>nuclear pores</b>, complex gates that check everything entering and leaving. Messages (mRNA) leave through these pores to be read in the cytoplasm.',
      analogy: 'The library and city hall, where the master plans are stored and copies are sent out.',
      check: { id: 'cell-c3', q: 'About how long is the DNA in ONE cell if stretched out?', options: ['2 millimetres', '2 centimetres', '2 metres', '2 kilometres'], answer: 2, explain: 'About 2 metres, packed into a nucleus a few micrometres wide.' },
    },
    {
      id: 'factory',
      title: 'The factory line: ribosomes, ER and Golgi',
      simple:
        '<b>Ribosomes</b> are tiny machines that build proteins. Many sit on the <b>rough ER</b>, a folded network of membranes where new proteins are shaped. The <b>Golgi apparatus</b> then packages and labels them for delivery.',
      deeper:
        'Proteins leave the ER in little bubbles called <b>vesicles</b>, travel to the Golgi, get finishing touches (like sugar tags), and are shipped to where they are needed, inside or outside the cell.',
      advanced:
        'Proteins carry built-in "address labels", short sequences in their chain, that tell the cell where to send them: into the membrane, out of the cell, into the nucleus or into mitochondria.',
      analogy: 'Workbench (ribosome) → assembly line (rough ER) → post office (Golgi) → delivery vans (vesicles).',
      check: { id: 'cell-c4', q: 'Which part packages and labels proteins for delivery?', options: ['Nucleus', 'Golgi apparatus', 'Lysosome', 'Membrane'], answer: 1, explain: 'The Golgi is the cell\'s post office.' },
    },
    {
      id: 'power',
      title: 'Power and recycling',
      simple:
        '<b>Mitochondria</b> are power stations. They use oxygen and food to make <b>ATP</b>, the energy every part of the cell runs on. <b>Lysosomes</b> are recycling centres full of enzymes that break down worn-out parts.',
      deeper:
        'Busy cells have many mitochondria: a heart muscle cell has thousands. Regular exercise signals muscles to build <b>more</b> mitochondria.',
      advanced:
        'Mitochondria have their own small loop of DNA (37 genes). You inherit your mitochondria from your <b>mother</b>, because the egg supplies them.',
      analogy: 'Power stations (mitochondria) and the recycling depot (lysosomes).',
      check: { id: 'cell-c5', q: 'From which parent do you inherit your mitochondria?', options: ['Father', 'Mother', 'Both equally', 'Neither'], answer: 1, explain: 'The egg provides the mitochondria, so they come from your mother.' },
    },
    {
      id: 'skeleton',
      title: 'Roads and walking machines',
      simple:
        'Cells have an inner framework, the <b>cytoskeleton</b>, made of protein rods and threads. It gives the cell its shape and acts as a road network.',
      deeper:
        'Along these roads, <b>motor proteins</b> such as <b>kinesin</b> literally walk, step by step, carrying cargo bags (vesicles) across the cell.',
      advanced:
        'Each kinesin step is about 8 nanometres and uses one ATP. Its two "feet" take turns, hand-over-hand. Watching such machines, many people find it hard not to think of engineering.',
      analogy: 'Scaffolding plus a rail network with delivery robots.',
      check: { id: 'cell-c6', q: 'Kinesin is best described as…', options: ['A fat', 'A walking motor protein', 'A type of DNA', 'A sugar'], answer: 1, explain: 'Kinesin walks along microtubules carrying cargo, powered by ATP.' },
    },
  ],
  quiz: [
    { id: 'cell-q1', q: 'Which organelle holds most of your DNA?', options: ['Golgi', 'Nucleus', 'Ribosome', 'Lysosome'], answer: 1, explain: 'The nucleus stores the DNA.' },
    { id: 'cell-q2', q: 'Ribosomes build…', options: ['Fats', 'Proteins', 'DNA', 'Sugars'], answer: 1, explain: 'Ribosomes read mRNA and link amino acids into proteins.' },
    { id: 'cell-q3', q: 'The cell membrane is mainly a double layer of…', options: ['Phospholipids', 'Starch', 'Bone', 'Salt'], answer: 0, explain: 'A phospholipid bilayer with proteins embedded.' },
    { id: 'cell-q4', q: 'Mitochondria mainly make…', options: ['ATP', 'DNA', 'Hair', 'Hormones'], answer: 0, explain: 'They produce most of the cell\'s ATP using oxygen.' },
    { id: 'cell-q5', q: 'Lysosomes are best compared to…', options: ['A library', 'A recycling centre', 'A power station', 'A road'], answer: 1, explain: 'They contain digestive enzymes that break down old parts.' },
    { id: 'cell-q6', q: 'Why does a heart muscle cell contain thousands of mitochondria?', options: ['For colour', 'It needs a huge, constant energy supply', 'To store DNA', 'To make bone'], answer: 1, explain: 'The heart never rests, so it needs constant ATP.' },
    { id: 'cell-q7', q: 'Why does the rough ER look "rough"?', options: ['Salt crystals', 'Ribosomes on its surface', 'Hairs', 'Fat droplets'], answer: 1, explain: 'Ribosomes stud its surface.' },
    { id: 'cell-q8', q: 'All your cell types share the same DNA. What makes them different?', options: ['They have different DNA', 'They switch different genes on and off', 'Random chance', 'Their size only'], answer: 1, explain: 'Differentiation: each type uses different parts of the same instructions.' },
  ],
  liveIt: {
    law: 'Nutrition',
    tips: [
      'Your cells are rebuilt from what you eat: choose whole grains, legumes, nuts, fruits and vegetables, the diet of Genesis 1:29.',
      'Colourful plant foods supply antioxidants that help protect cell membranes and DNA.',
      'Regular meals with no constant snacking give cells time for repair and recycling.',
    ],
  },
  reflect: 'Pick one organelle. How would the whole cell suffer if it stopped working? What does that teach you about the parts of a church, family or team?',
  game: 'CellCity',
  gameTitle: 'Cell City',
  gameBlurb: 'Match every organelle to its job in the city. Beat the clock!',
}
