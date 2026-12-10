export default {
  id: 'dust',
  title: 'Dust & Breath',
  subtitle: 'The chemistry of life',
  icon: '🌍',
  color: '#d9a066',
  cover: 'covers/dust.webp',
  scene: 'molecule',
  verse: {
    text: 'And the LORD God formed man of the dust of the ground, and breathed into his nostrils the breath of life; and man became a living soul.',
    ref: 'Genesis 2:7',
  },
  wonder:
    'Genesis describes two steps: the body is <b>formed from the ground</b>, then <b>given breath</b>. Chemistry agrees on the first part in a striking way. The elements in your body are the same elements found in the earth. What makes you alive is not new material, but that ordinary material <b>arranged with purpose</b> and kept running by a constant flow of energy.',
  design: {
    need: 'You must build a living body out of nothing but ordinary earth. It has to hold water, carry electric signals and store energy, and it must never stop working.',
    prompt: 'Which raw materials would you choose? Light ones or heavy ones? Few or many kinds?',
    reveal: 'The Designer chose mostly <b>light, common elements</b> (O, C, H, N) that bond in endless ways, filled the body with <b>water</b> to carry and cool everything, and added a pinch of minerals (Ca, P, Na, K) for bones and signals. Simple materials, extraordinary arrangement.',
  },
  lessons: [
    {
      id: 'elements',
      title: 'Made from the ground',
      simple:
        'Just four elements make up about <b>96%</b> of your body weight: <b>oxygen</b>, <b>carbon</b>, <b>hydrogen</b> and <b>nitrogen</b>. Add <b>calcium</b> and <b>phosphorus</b> (mostly in your bones) and you are at about 99%. The rest is a pinch of potassium, sulfur, sodium, chlorine, magnesium and tiny traces of iron, zinc, iodine and others.',
      deeper:
        'By weight, oxygen is about 65% of you, carbon about 18%, hydrogen about 10%, and nitrogen about 3%. Oxygen wins because you are mostly water, and most of water\'s weight is its oxygen atom.',
      advanced:
        'Count <i>atoms</i> instead of weight and the winner changes: about 6 out of every 10 atoms in you are <b>hydrogen</b>. Hydrogen is the lightest atom, so it is many in number but small in weight.',
      analogy: 'Like a house built from bricks, wood and nails that came from the earth, the materials are ordinary. The plan is what makes it a home.',
      check: {
        id: 'dust-c1',
        q: 'Which element makes up the largest share of your body weight?',
        options: ['Carbon', 'Oxygen', 'Hydrogen', 'Calcium'],
        answer: 1,
        explain: 'Oxygen is about 65% of body weight, mainly because you are mostly water (H₂O).',
      },
    },
    {
      id: 'water',
      title: 'Water, the first ingredient',
      simple:
        'An adult body is roughly <b>50–60% water</b>. Water carries food to cells, carries waste away, cushions joints and the brain, and keeps your temperature steady.',
      deeper:
        'A water molecule (H₂O) is bent, with oxygen pulling electrons toward itself. That makes one end slightly negative and the other slightly positive. Because of this, water molecules stick to each other (<b>hydrogen bonds</b>) and dissolve salts and sugars easily. That is why water is called the "universal solvent".',
      advanced:
        'Water has a high <b>heat capacity</b>: it takes a lot of energy to warm it up. A body made mostly of water changes temperature slowly, which protects the enzymes inside you that only work well near 37 °C.',
      analogy: 'Water is the body\'s river system: it delivers, collects and cools.',
      check: {
        id: 'dust-c2',
        q: 'Why does water dissolve so many substances?',
        options: ['It is very heavy', 'It has slightly charged ends (it is polar)', 'It contains carbon', 'It is always warm'],
        answer: 1,
        explain: 'Water is polar: one end is slightly negative and the other slightly positive, so it pulls charged and polar substances apart.',
      },
    },
    {
      id: 'atoms',
      title: 'Atoms and bonds',
      simple:
        'Everything is made of <b>atoms</b>. Each atom has a tiny centre (<b>nucleus</b>) with protons and neutrons, surrounded by <b>electrons</b>. Atoms join together by sharing or swapping electrons. Joined atoms make <b>molecules</b>.',
      deeper:
        'When atoms <b>share</b> electrons it is a <b>covalent bond</b> (like the bonds in water or sugar). When one atom <b>gives</b> an electron to another, both become charged <b>ions</b> that attract each other: an <b>ionic bond</b>, like table salt (Na⁺ Cl⁻).',
      advanced:
        'Ions such as sodium (Na⁺), potassium (K⁺) and calcium (Ca²⁺) are how your nerves fire and your muscles contract. Your heartbeat is, at bottom, ions rushing through tiny gates in cell membranes.',
      analogy: 'Covalent bonds are friends sharing a bicycle. Ionic bonds are one friend giving the bicycle away and the two staying close because of it.',
      check: {
        id: 'dust-c3',
        q: 'A bond where atoms SHARE electrons is called…',
        options: ['Ionic', 'Covalent', 'Magnetic', 'Hydrogen'],
        answer: 1,
        explain: 'Covalent bonds share electrons. Ionic bonds come from one atom giving an electron to another.',
      },
    },
    {
      id: 'four',
      title: 'The four families of life\'s molecules',
      simple:
        'Almost everything in a living body belongs to four families: <b>carbohydrates</b> (sugars and starches, for energy), <b>lipids</b> (fats and oils, for stored energy and cell walls), <b>proteins</b> (the workers and builders), and <b>nucleic acids</b> (DNA and RNA, the instructions).',
      deeper:
        'All four are built on <b>carbon</b>. Carbon can form four bonds at once, so it makes long chains and rings, the backbones of life\'s molecules. Glucose, the main fuel of your cells, is C₆H₁₂O₆: six carbons, twelve hydrogens, six oxygens.',
      advanced:
        'Proteins are chains of <b>20 kinds of amino acids</b>. The order of amino acids decides how the chain folds, and the fold decides what the protein does. DNA is a chain of four kinds of <b>nucleotides</b>, and its order is a written code (you will meet it in <i>The Book of Life</i>).',
      analogy: 'Carbs are fuel, lipids are walls and savings, proteins are workers, nucleic acids are the blueprints.',
      check: {
        id: 'dust-c4',
        q: 'Which family of molecules does most of the WORK in a cell (building, carrying, speeding up reactions)?',
        options: ['Carbohydrates', 'Lipids', 'Proteins', 'Water'],
        answer: 2,
        explain: 'Proteins are the workers: enzymes, transporters, motors, signals and structural parts.',
      },
    },
    {
      id: 'ph',
      title: 'Balance: acids, bases and pH',
      simple:
        '<b>pH</b> measures how acidic something is (0 very acidic, 7 neutral, 14 very basic). Your blood is kept in a very narrow range: <b>7.35 to 7.45</b>. Even small changes outside this range make you seriously ill.',
      deeper:
        'Your body uses <b>buffers</b>, chemicals that soak up extra acid or base, to hold pH steady. The main buffer in blood is <b>bicarbonate</b>. Your lungs and kidneys work together to adjust it every minute.',
      advanced:
        'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Breathe out more CO₂ and the reaction shifts left, so acid falls and pH rises. This is why your breathing rate quietly changes to keep your blood\'s pH in balance.',
      analogy: 'A buffer is like a thermostat for acidity.',
      check: {
        id: 'dust-c5',
        q: 'Normal blood pH is…',
        options: ['About 2', 'Exactly 7.0', '7.35 to 7.45', 'About 10'],
        answer: 2,
        explain: 'Blood is kept slightly basic, between 7.35 and 7.45.',
      },
    },
    {
      id: 'breath',
      title: 'The breath of life',
      simple:
        'A body with all the right chemicals is still not alive on its own. Life needs <b>organisation</b> (the right parts in the right places) and a <b>constant supply of energy</b>. When breath stops, the energy flow stops, and the order of the body soon breaks down.',
      deeper:
        'Your cells are constantly taking molecules apart and rebuilding them. Old proteins are recycled, blood cells are replaced, skin is renewed. You stay "you" while much of your material is exchanged over time.',
      advanced:
        'Scientists describe living things as systems that keep their internal order by using energy from outside (food and oxygen). Stop the oxygen and, within minutes, brain cells start to fail. Breath really is the line between life and death.',
      analogy: 'A candle flame keeps its shape while the wax and air flowing through it are always changing.',
      check: {
        id: 'dust-c6',
        q: 'Besides the right chemicals, what else does a living body need every moment?',
        options: ['Nothing else', 'A constant supply of energy and organisation', 'More iron', 'Only water'],
        answer: 1,
        explain: 'Life needs organisation kept up by a continuous flow of energy, which your breath and food provide.',
      },
    },
  ],
  quiz: [
    { id: 'dust-q1', q: 'About what share of your body weight is oxygen, carbon, hydrogen and nitrogen together?', options: ['About 50%', 'About 75%', 'About 96%', '100%'], answer: 2, explain: 'These four make about 96%; calcium and phosphorus bring it to about 99%.' },
    { id: 'dust-q2', q: 'Counting individual ATOMS (not weight), which element is most common in your body?', options: ['Oxygen', 'Carbon', 'Hydrogen', 'Nitrogen'], answer: 2, explain: 'Hydrogen: it is the lightest atom, so there are many of them.' },
    { id: 'dust-q3', q: 'Most of your calcium and phosphorus is found in…', options: ['Blood', 'Bones and teeth', 'The brain', 'Fat'], answer: 1, explain: 'Bone mineral is mainly calcium phosphate.' },
    { id: 'dust-q4', q: 'Glucose has the formula…', options: ['H₂O', 'CO₂', 'C₆H₁₂O₆', 'NaCl'], answer: 2, explain: 'Glucose: 6 carbon, 12 hydrogen, 6 oxygen atoms.' },
    { id: 'dust-q5', q: 'Proteins are chains of how many kinds of amino acids (in the standard code)?', options: ['4', '12', '20', '64'], answer: 2, explain: '20 standard amino acids. (4 is the number of DNA letters; 64 the number of codons.)' },
    { id: 'dust-q6', q: 'Which element\'s ability to make FOUR bonds makes it the backbone of life\'s molecules?', options: ['Carbon', 'Sodium', 'Oxygen', 'Helium'], answer: 0, explain: 'Carbon forms four bonds, building chains and rings.' },
    { id: 'dust-q7', q: 'The main chemical buffer that keeps blood pH steady is…', options: ['Glucose', 'Bicarbonate', 'Salt', 'Cholesterol'], answer: 1, explain: 'The bicarbonate system, managed by lungs and kidneys.' },
    { id: 'dust-q8', q: 'Why does a body made mostly of water keep its temperature steady?', options: ['Water is magnetic', 'Water has a high heat capacity', 'Water is acidic', 'Water has no hydrogen bonds'], answer: 1, explain: 'Water absorbs a lot of heat before its temperature rises.' },
  ],
  liveIt: {
    law: 'Water',
    tips: [
      'Start the day with a glass or two of water before breakfast.',
      'Let thirst and pale-yellow urine be your guide; needs rise with heat and exercise.',
      'Water outside matters too: a warm shower or bath relaxes muscles and helps circulation.',
    ],
  },
  reflect: 'You are made of the same elements as soil, yet you can think, love and worship. What does that suggest to you about what really makes a person?',
  game: 'ElementForge',
  gameTitle: 'Form from Dust',
  gameBlurb: 'Gather the elements of the body in the right amounts, from most to least.',
}
