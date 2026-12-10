export default {
  id: 'lungs',
  title: 'The Breath of Life',
  subtitle: 'Lungs and gas exchange',
  icon: '🫁',
  color: '#7cc4f5',
  cover: 'covers/lungs.webp',
  model: 'lungs',
  verse: { text: 'The Spirit of God hath made me, and the breath of the Almighty hath given me life.', ref: 'Job 33:4' },
  wonder:
    'The first thing Scripture says God gave Adam after forming him was <b>breath</b>. You take about 20,000 breaths a day, mostly without thinking. Each one brings oxygen to cells that, as you learned in <i>Energy for Life</i>, need it to catch electrons at the end of the energy chain. Every breath is a fresh gift.',
  design: {
    need: 'Blood must take in oxygen and dump carbon dioxide fast, through a surface thin enough for gases to cross, yet kept safe inside the body away from dust and germs.',
    prompt: 'How would you fit a huge, delicate exchange surface into a chest?',
    reveal: 'A branching tree of tubes ends in <b>hundreds of millions of tiny air sacs</b> with walls thinner than tissue paper, wrapped in capillaries. A dome-shaped muscle below pulls air in, and mucus and beating cilia keep the tubes clean.',
  },
  lessons: [
    {
      id: 'airway',
      title: 'The airway',
      simple:
        'Air flows in through the <b>nose</b>, down the throat (<b>pharynx</b>), past the voice box (<b>larynx</b>), into the windpipe (<b>trachea</b>). The trachea splits into two <b>bronchi</b>, which branch again and again into tiny tubes ending in air sacs.',
      deeper:
        'Your nose warms, moistens and filters air. The airways are lined with sticky <b>mucus</b> and tiny beating hairs (<b>cilia</b>) that sweep dust and germs up and out, a "mucus escalator".',
      advanced:
        'The airways branch about 23 times from trachea to air sacs. Tobacco smoke paralyses cilia, which is why smokers cough: the cleaning escalator has stopped.',
      analogy: 'An upside-down tree: trunk (trachea), branches (bronchi), twigs (bronchioles), leaves (alveoli).',
      check: { id: 'lungs-c1', q: 'The windpipe is called the…', options: ['Oesophagus', 'Trachea', 'Larynx', 'Bronchiole'], answer: 1, explain: 'The trachea carries air to the bronchi.' },
    },
    {
      id: 'diaphragm',
      title: 'How you breathe in',
      simple:
        'Your main breathing muscle is the <b>diaphragm</b>, a dome-shaped sheet under the lungs. When it tightens it flattens and pulls down, making room in your chest. Air rushes in to fill the space.',
      deeper:
        'Bigger space means lower pressure inside the lungs than outside, so air flows in. Breathing out at rest is <b>passive</b>: the diaphragm relaxes and the elastic lungs spring back. At rest you take about 12–20 breaths a minute, about half a litre each.',
      advanced:
        'This follows <b>Boyle\'s law</b>: at a fixed temperature, pressure × volume stays constant, so when chest volume rises, pressure falls. Rib muscles (intercostals) help, especially during exercise.',
      analogy: 'Pulling the plunger of a syringe draws air in.',
      check: { id: 'lungs-c2', q: 'When the diaphragm contracts, it…', options: ['Pushes air out', 'Flattens and pulls down, drawing air in', 'Closes the trachea', 'Pumps blood'], answer: 1, explain: 'It enlarges the chest cavity, lowering pressure, so air flows in.' },
    },
    {
      id: 'alveoli',
      title: 'Hundreds of millions of air sacs',
      simple:
        'At the end of the smallest tubes are tiny balloons called <b>alveoli</b>. You have about <b>300–500 million</b> of them. Spread flat, their surface would cover roughly <b>half a tennis court</b>.',
      deeper:
        'Each alveolus is wrapped in a net of capillaries. The wall between air and blood is about <b>half a thousandth of a millimetre</b> thick, far thinner than tissue paper.',
      advanced:
        'Alveoli are coated with <b>surfactant</b>, a soapy substance that lowers surface tension so they do not collapse. Babies born very early may lack it, which is why premature infants can struggle to breathe.',
      analogy: 'A huge surface folded to fit inside your chest, like a towel crumpled into a cup.',
      check: { id: 'lungs-c3', q: 'About how big is the total surface of your alveoli?', options: ['A postage stamp', 'A dinner plate', 'Half a tennis court', 'A football field'], answer: 2, explain: 'Roughly 50–75 square metres.' },
    },
    {
      id: 'exchange',
      title: 'Gas exchange',
      simple:
        'Oxygen moves from the air sacs into the blood, and carbon dioxide moves from the blood into the air sacs to be breathed out. Each gas simply moves from where there is <b>more</b> of it to where there is <b>less</b>. This is <b>diffusion</b>.',
      deeper:
        'Scientists measure each gas as a <b>partial pressure</b>. In the alveoli, oxygen is about 100 mmHg; in blood arriving at the lungs, about 40. So oxygen flows into the blood. Carbon dioxide is about 46 in that blood and 40 in the alveoli, so it flows out.',
      advanced:
        'At high altitude, the air has less oxygen pressure, so the "downhill" push into the blood is smaller. That is why climbers get breathless and why the body slowly makes more red cells at altitude.',
      analogy: 'Like people leaving a crowded room for an empty one: no pump needed, just the difference.',
      check: { id: 'lungs-c4', q: 'Oxygen moves from alveoli into blood mainly by…', options: ['Active pumping', 'Diffusion from high to low', 'Being carried by cilia', 'Muscle squeezing'], answer: 1, explain: 'Diffusion down a partial-pressure gradient.' },
    },
    {
      id: 'transport',
      title: 'Carrying the gases',
      simple:
        'Almost all oxygen in blood (about 98%) rides on <b>hemoglobin</b> in red blood cells. Carbon dioxide is carried back mostly dissolved in the plasma as <b>bicarbonate</b>.',
      deeper:
        'Hemoglobin grabs oxygen where it is plentiful (lungs) and releases it where it is scarce (working muscles). Muscles that are warm, acidic and full of CO₂ get even more oxygen released, exactly where it is needed.',
      advanced:
        '<b>Carbon monoxide</b> binds hemoglobin over 200 times more tightly than oxygen does, blocking oxygen transport. That is why CO from fires, engines or smoking is so dangerous.',
      analogy: 'Hemoglobin is a delivery truck that loads up at the depot and unloads most where the demand is highest.',
      check: { id: 'lungs-c5', q: 'Most carbon dioxide is carried in blood as…', options: ['Bound to hemoglobin', 'Bicarbonate', 'Gas bubbles', 'Glucose'], answer: 1, explain: 'About 70% travels as bicarbonate.' },
    },
    {
      id: 'control',
      title: 'Who decides when you breathe?',
      simple:
        'A control centre in your <b>brainstem</b> sets your breathing rhythm automatically, even while you sleep. You can take over for a while, but not forever.',
      deeper:
        'Surprisingly, the main signal to breathe is <b>rising carbon dioxide</b>, not falling oxygen. CO₂ makes the blood more acidic, and sensors detect this and speed up breathing.',
      advanced:
        'Breathing too fast (hyperventilation) blows off too much CO₂, raising blood pH. This narrows brain blood vessels and causes dizziness and tingling. Slow, deep breathing, as when calm or praying quietly, keeps the balance.',
      analogy: 'An automatic thermostat you can override for a short time.',
      check: { id: 'lungs-c6', q: 'The strongest normal trigger to breathe is…', options: ['Low oxygen', 'High carbon dioxide', 'Low sugar', 'Bright light'], answer: 1, explain: 'Rising CO₂ (and the acidity it causes) drives breathing.' },
    },
  ],
  quiz: [
    { id: 'lungs-q1', q: 'Gas exchange happens in the…', options: ['Trachea', 'Bronchi', 'Alveoli', 'Larynx'], answer: 2, explain: 'Alveoli, wrapped in capillaries.' },
    { id: 'lungs-q2', q: 'Breathing OUT at rest is mainly…', options: ['Passive recoil', 'Forced by the stomach', 'Done by the heart', 'Active pumping'], answer: 0, explain: 'The diaphragm relaxes and the lungs recoil.' },
    { id: 'lungs-q3', q: 'What keeps alveoli from collapsing?', options: ['Cilia', 'Surfactant', 'Mucus', 'Cartilage'], answer: 1, explain: 'Surfactant lowers surface tension.' },
    { id: 'lungs-q4', q: 'Why is carbon monoxide deadly?', options: ['It is acidic', 'It binds hemoglobin far more tightly than oxygen', 'It blocks the trachea', 'It stops the diaphragm'], answer: 1, explain: 'It takes oxygen\'s seat on hemoglobin.' },
    { id: 'lungs-q5', q: 'Where is the breathing control centre?', options: ['Heart', 'Brainstem', 'Lungs', 'Liver'], answer: 1, explain: 'In the medulla and pons of the brainstem.' },
    { id: 'lungs-q6', q: 'Tobacco smoke harms the airway cleaning system by…', options: ['Paralysing cilia', 'Making more alveoli', 'Strengthening the diaphragm', 'Cooling air'], answer: 0, explain: 'Paralysed cilia leave mucus and toxins behind.' },
    { id: 'lungs-q7', q: 'About what percentage of blood oxygen is carried by hemoglobin?', options: ['10%', '50%', '98%', '100% dissolved in plasma'], answer: 2, explain: 'About 98% is bound to hemoglobin.' },
    { id: 'lungs-q8', q: 'Why do climbers get breathless high up?', options: ['Air is heavier', 'Lower oxygen pressure means a weaker push into blood', 'Their lungs shrink', 'It is colder'], answer: 1, explain: 'Less oxygen pressure = smaller diffusion gradient.' },
  ],
  liveIt: {
    law: 'Air & Sunlight',
    tips: [
      'Open windows and sleep in a well-ventilated room.',
      'Take a few slow, deep breaths outdoors each morning: full use of the diaphragm.',
      'Good posture gives the lungs room; slumping compresses them.',
    ],
  },
  reflect: 'You breathed about 20,000 times today without thinking. What would change if you treated each breath as a gift?',
  game: 'BreathKeeper',
  gameTitle: 'Breath Keeper',
  gameBlurb: 'Breathe at the right pace to keep oxygen and CO₂ balanced, from rest to a mountain climb.',
}
