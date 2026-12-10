export default {
  id: 'nerves',
  title: 'The Messenger Network',
  subtitle: 'Brain, nerves and signals',
  icon: '🧠',
  color: '#f08bd0',
  cover: 'covers/nerve.webp',
  model: 'brain',
  verse: { text: 'For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.', ref: '2 Timothy 1:7' },
  wonder:
    'The brain is the organ through which you think, choose, remember and worship. Adventist writers long taught that the mind is the place where God speaks to us, and that whatever weakens the brain weakens our ability to choose the right. Modern neuroscience confirms how much the <b>frontal lobe</b>, the seat of judgment and self-control, is shaped by our habits.',
  design: {
    need: 'Every part of the body must report to a command centre and receive instant orders, and some dangers need a response faster than thinking.',
    prompt: 'How would you build a communication network for the body? Would everything go through one centre?',
    reveal: 'Long living wires (<b>neurons</b>), insulated with myelin for speed, carry electrical signals. They pass messages at chemical junctions (synapses), and a <b>spinal shortcut</b> handles reflexes before the brain even knows.',
  },
  lessons: [
    {
      id: 'neurons',
      title: 'Neurons: the messengers',
      simple:
        'Your brain has about <b>86 billion</b> nerve cells called <b>neurons</b>. Each has branches that receive messages (<b>dendrites</b>), a cell body, and a long wire that sends messages (<b>axon</b>).',
      deeper:
        'Many axons are wrapped in a fatty layer called <b>myelin</b>, like insulation on a wire, which makes signals travel faster. Support cells called <b>glia</b> feed, protect and insulate neurons.',
      advanced:
        'A single neuron may connect with thousands of others, giving the brain an estimated <b>100 trillion</b> connections (synapses).',
      analogy: 'A neuron is a phone line: antennae to listen (dendrites), a long cable (axon) and a speaker at the end (synapse).',
      check: { id: 'nerves-c1', q: 'The part of a neuron that SENDS the signal onward is the…', options: ['Dendrite', 'Axon', 'Nucleus', 'Myelin'], answer: 1, explain: 'The axon carries the signal away from the cell body.' },
    },
    {
      id: 'signal',
      title: 'The electric signal',
      simple:
        'A neuron at rest is like a charged battery: inside is about <b>−70 millivolts</b>. When it fires, gates open and <b>sodium</b> rushes in, flipping the charge to positive for a moment. Then <b>potassium</b> flows out to reset it. This wave is called an <b>action potential</b>.',
      deeper:
        'A neuron either fires fully or not at all (<b>all-or-none</b>). A stronger feeling is signalled by firing <b>more often</b>, not by bigger signals.',
      advanced:
        'In myelinated axons the signal jumps between gaps in the myelin (nodes of Ranvier), reaching speeds of up to about <b>120 metres per second</b>, over 400 km/h. Thin unmyelinated fibres carry signals at only about 1 m/s, which is why a dull ache arrives after a sharp pain.',
      analogy: 'A row of dominoes falling: once started, it runs to the end at full strength.',
      check: { id: 'nerves-c2', q: 'Which ion rushes INTO the neuron when it fires?', options: ['Potassium', 'Sodium', 'Calcium', 'Chloride'], answer: 1, explain: 'Sodium (Na⁺) floods in; potassium flows out to reset.' },
    },
    {
      id: 'synapse',
      title: 'The synapse: a chemical handshake',
      simple:
        'Neurons do not quite touch. At the tiny gap, the <b>synapse</b>, the electric signal is turned into chemical messengers called <b>neurotransmitters</b>, which cross the gap and trigger the next cell.',
      deeper:
        'Different messengers do different jobs: <b>acetylcholine</b> tells muscles to contract; <b>dopamine</b> is involved in motivation and reward; <b>serotonin</b> in mood and sleep; <b>GABA</b> calms; <b>glutamate</b> excites.',
      advanced:
        'Many drugs work by hijacking synapses. Addictive substances flood dopamine pathways, and the brain adapts by turning down its own sensitivity, so ordinary joys feel flat. This is the biology behind the wisdom of temperance.',
      analogy: 'A relay race where the baton is a chemical.',
      check: { id: 'nerves-c3', q: 'Which neurotransmitter tells skeletal muscles to contract?', options: ['Dopamine', 'Serotonin', 'Acetylcholine', 'GABA'], answer: 2, explain: 'Acetylcholine at the neuromuscular junction.' },
    },
    {
      id: 'brainmap',
      title: 'A map of the brain',
      simple:
        'The large wrinkled <b>cerebrum</b> does thinking, feeling, speaking and moving. The <b>cerebellum</b> at the back handles balance and coordination. The <b>brainstem</b> runs automatic life support: breathing and heartbeat.',
      deeper:
        'The cerebrum has four lobes on each side: <b>frontal</b> (planning, decisions, self-control, personality), <b>parietal</b> (touch and body sense), <b>temporal</b> (hearing, language, memory) and <b>occipital</b> (vision).',
      advanced:
        'The <b>prefrontal cortex</b> is the last part of the brain to mature, often not until the mid-twenties. It weighs consequences and restrains impulses. Alcohol, lack of sleep and overstimulation all impair it first.',
      analogy: 'A company: the frontal lobe is the board room, the brainstem is the power plant, the cerebellum is the coach.',
      check: { id: 'nerves-c4', q: 'Which lobe is most involved in judgment and self-control?', options: ['Occipital', 'Frontal', 'Temporal', 'Parietal'], answer: 1, explain: 'The frontal lobe, especially the prefrontal cortex.' },
    },
    {
      id: 'reflex',
      title: 'Reflexes: faster than thought',
      simple:
        'Touch something hot and your hand pulls back <b>before</b> you feel pain. That is a <b>reflex</b>: the message goes to the <b>spinal cord</b> and straight back to the muscle, without waiting for the brain.',
      deeper:
        'The pathway is a <b>reflex arc</b>: sensor → sensory neuron → spinal cord → motor neuron → muscle. The brain is told a moment later.',
      advanced:
        'The knee-jerk reflex uses just one synapse between sensory and motor neuron, one of the fastest circuits in the body. Doctors test it to check that nerves and spinal cord are working.',
      analogy: 'A security guard who acts immediately and reports to the manager afterwards.',
      check: { id: 'nerves-c5', q: 'In a withdrawal reflex, the signal is processed first in the…', options: ['Cerebrum', 'Spinal cord', 'Heart', 'Cerebellum'], answer: 1, explain: 'The spinal cord handles reflexes before the brain is aware.' },
    },
    {
      id: 'plasticity',
      title: 'A brain that rewires',
      simple:
        'Every time you practise or recall something, the connections involved get <b>stronger</b>. Your brain physically changes as you learn. This is <b>neuroplasticity</b>.',
      deeper:
        '<b>Sleep</b> is when the brain sorts and strengthens the day\'s memories. Trying to <b>recall</b> an answer (as this app makes you do) builds memory far better than simply rereading.',
      advanced:
        'During deep sleep, fluid flow through the brain increases, helping clear waste. Chronic short sleep is linked with poorer memory, mood and judgment. Habits, good or bad, are literally wired in by repetition.',
      analogy: 'A path across a field becomes clearer the more it is walked.',
      check: { id: 'nerves-c6', q: 'Which study method builds stronger memories?', options: ['Rereading many times', 'Actively recalling the answer', 'Highlighting', 'Studying all night without sleep'], answer: 1, explain: 'Retrieval practice strengthens memory pathways.' },
    },
  ],
  quiz: [
    { id: 'nerves-q1', q: 'About how many neurons are in the human brain?', options: ['86 thousand', '86 million', '86 billion', '86 trillion'], answer: 2, explain: 'About 86 billion.' },
    { id: 'nerves-q2', q: 'A neuron\'s resting charge is about…', options: ['+70 mV', '−70 mV', '0 mV', '−700 mV'], answer: 1, explain: 'About −70 millivolts inside.' },
    { id: 'nerves-q3', q: 'Myelin\'s job is to…', options: ['Make signals faster', 'Store memories', 'Produce dopamine', 'Pump blood'], answer: 0, explain: 'It insulates axons so signals jump and travel faster.' },
    { id: 'nerves-q4', q: 'The cerebellum mainly controls…', options: ['Vision', 'Balance and coordination', 'Breathing', 'Hearing'], answer: 1, explain: 'Balance, posture and smooth movement.' },
    { id: 'nerves-q5', q: 'Which part keeps you breathing while you sleep?', options: ['Frontal lobe', 'Brainstem', 'Occipital lobe', 'Spinal reflex'], answer: 1, explain: 'The brainstem runs automatic functions.' },
    { id: 'nerves-q6', q: 'A stronger stimulus is signalled by…', options: ['Bigger action potentials', 'More frequent action potentials', 'Slower signals', 'Different ions'], answer: 1, explain: 'All-or-none: intensity is coded by frequency.' },
    { id: 'nerves-q7', q: 'Vision is processed mainly in the…', options: ['Frontal lobe', 'Temporal lobe', 'Occipital lobe', 'Brainstem'], answer: 2, explain: 'The occipital lobe at the back of the brain.' },
    { id: 'nerves-q8', q: 'When is memory strongly consolidated?', options: ['During sleep', 'During meals', 'Only in childhood', 'Never'], answer: 0, explain: 'Sleep plays a major role in consolidating memory.' },
  ],
  liveIt: {
    law: 'Rest & Trust',
    tips: [
      'Aim for 7–9 hours of sleep; the hours before midnight are valuable for a regular rhythm.',
      'The weekly Sabbath rest gives the mind a full day away from work and screens.',
      'Protect your frontal lobe: avoid alcohol and other drugs, and limit overstimulating media.',
    ],
  },
  reflect: 'What habit would you like to "wire in" with repetition? What first small step could you take tomorrow?',
  game: 'ReflexLab',
  gameTitle: 'Reflex Lab',
  gameBlurb: 'Measure your real reaction time and see how fast your nerves really are.',
}
