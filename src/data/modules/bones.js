export default {
  id: 'bones',
  title: 'The Framework',
  subtitle: 'Bones, joints and levers',
  icon: '🦴',
  color: '#e8dcc0',
  cover: 'covers/bones.webp',
  model: 'skeleton',
  verse: { text: 'Thou hast clothed me with skin and flesh, and hast fenced me with bones and sinews.', ref: 'Job 10:11' },
  wonder:
    'In 1902 the New York surgeon Dr. Stephen Smith told medical students to study anatomy "as an inventor": first understand what the body must <b>do</b>, then follow how each part was built to do it, so that you "think the thought of the Creator". He said every inventor builds the <b>framework first</b>. So here you will not memorise bones; you will <b>design</b> them, and then see how the Master Designer did it.',
  design: {
    need: 'A man is to be made "to till the ground" and "have dominion": to stand upright, walk, run, lift, carry and make fine movements with his hands, while protecting his brain, heart and lungs, for a lifetime.',
    prompt: 'What must the framework be made of, and what shapes and joints would you give it?',
    reveal: 'A framework of about <b>206 living bones</b>: <b>hollow tubes</b> for the long levers of the limbs, <b>arched internal struts</b> where weight is carried, <b>curved plates</b> to shield the brain, a <b>flexible cage</b> for the heart and lungs, and a stacked, S-curved <b>spine</b>. They are linked by joints shaped for each motion and built from a material that is both hard and tough.',
  },
  lessons: [
    {
      id: 'material',
      title: 'The perfect material',
      simple:
        'Bone must be <b>hard</b> (so it does not bend) yet <b>tough</b> (so it does not shatter). It is made of about two-thirds <b>mineral</b> (calcium phosphate, from "the dust of the ground") and one-third mostly <b>collagen</b>, a strong protein fibre.',
      deeper:
        'The mineral gives stiffness, like chalk. The collagen gives flexibility, like rope. Soak a bone in vinegar to remove the mineral and it becomes bendy as rubber; bake out the collagen and it crumbles. Together they behave like steel-reinforced concrete.',
      advanced:
        'Bone also stores about <b>99% of your body\'s calcium</b>, releasing it into the blood when nerves and muscles need it. Its red marrow is where your blood cells are made (remember the 2 million red cells a second from <i>The River of Life</i>).',
      analogy: 'Reinforced concrete: rigid stone with steel rods running through it.',
      check: { id: 'bones-c1', q: 'Bone is strong but not brittle because it combines…', options: ['Fat and water', 'Mineral and collagen fibres', 'Only calcium', 'Muscle and skin'], answer: 1, explain: 'Mineral gives hardness; collagen gives toughness.' },
    },
    {
      id: 'tube',
      title: 'The hollow tube',
      simple:
        'The long bones of your arms and legs are <b>hollow tubes</b>, not solid rods. Using the same amount of material, a tube resists bending much better than a solid rod, and it is lighter.',
      deeper:
        'Smith pointed to this as the first principle an engineer would use: it "economizes the materials employed and renders the structure comparatively light, thus adding to facility of movement". Bicycle frames and scaffolding poles use the same idea.',
      advanced:
        'When a rod bends, the material at its outer edges carries most of the stress while the centre does little. Moving material outward (a tube) gives more strength per gram. The hollow centre is not wasted: it holds marrow.',
      analogy: 'Try bending a sheet of paper flat, then roll it into a tube. Same paper, far stronger.',
      check: { id: 'bones-c2', q: 'Why are long bones hollow tubes?', options: ['To float in water', 'More bending strength per gram, and lighter', 'Because they are unfinished', 'To store air'], answer: 1, explain: 'Tubes are stronger for their weight than solid rods.' },
    },
    {
      id: 'arches',
      title: 'Arches inside the bone',
      simple:
        'At the ends of bones, where weight presses down, the inside is filled with a light <b>web of tiny struts</b> called spongy bone. The struts line up along the lines of force, like the arches of a cathedral.',
      deeper:
        'Smith called this the second principle: the <b>Gothic arch</b>, which "gives the greatest power of sustaining weight with the least amount of material". The head of the thigh bone is a beautiful example.',
      advanced:
        'Bone is alive and remodels to match its loads (<b>Wolff\'s law</b>). Cells called osteoclasts remove bone and osteoblasts lay it down. In adults roughly a tenth of the skeleton is renewed each year, so exercise literally reshapes your bones.',
      analogy: 'The ceiling of a cathedral: light ribs placed exactly where the weight flows.',
      check: { id: 'bones-c3', q: 'Weight-bearing exercise makes bones…', options: ['Weaker', 'Stronger, because bone remodels to its loads', 'Unchanged', 'Hollow'], answer: 1, explain: 'Bone responds to load by building more where it is needed.' },
    },
    {
      id: 'joints',
      title: 'Joints made for each motion',
      simple:
        'Where bones meet, the shape of the joint decides how they move. The <b>elbow</b> is a <b>hinge</b> (one direction). The <b>shoulder</b> and <b>hip</b> are <b>ball-and-socket</b> joints (all directions). Turning your head "no" uses a <b>pivot</b> joint at the top of the spine.',
      deeper:
        'Moving joints are capped with smooth <b>cartilage</b> and bathed in slippery <b>synovial fluid</b>, giving remarkably low friction. <b>Ligaments</b> (bone to bone) hold joints together; <b>tendons</b> (muscle to bone) move them.',
      advanced:
        'The shoulder trades stability for range: its socket is shallow, so it moves more freely than any other joint but dislocates more easily. The hip trades range for stability: a deep socket to carry the body\'s weight. Each design fits its function.',
      analogy: 'A door hinge, a joystick and a swivel chair, each in the right place.',
      check: { id: 'bones-c4', q: 'Which joint lets you move your arm in almost every direction?', options: ['Hinge', 'Pivot', 'Ball-and-socket', 'Fixed suture'], answer: 2, explain: 'The shoulder is a ball-and-socket joint.' },
    },
    {
      id: 'levers',
      title: 'Levers: the body as a machine',
      simple:
        'Bones act as <b>levers</b>, joints as <b>pivots</b> and muscles as the <b>force</b>. When your biceps pulls on your forearm just below the elbow, the forearm swings up like a lever.',
      deeper:
        'There are three classes of lever. <b>First class</b> (pivot in the middle): nodding your head on your spine. <b>Second class</b> (load in the middle): rising onto your toes. <b>Third class</b> (force in the middle): bending the elbow, the most common type in the body.',
      advanced:
        'Third-class levers need a lot of muscle force, but they turn a small, short contraction into a large, fast movement of the hand. The body is designed more for speed and range than for raw lifting power.',
      analogy: 'A see-saw, a wheelbarrow and a pair of tweezers.',
      check: { id: 'bones-c5', q: 'Bending your elbow with the biceps is which lever class?', options: ['First', 'Second', 'Third', 'Not a lever'], answer: 2, explain: 'The effort (biceps) lies between the pivot (elbow) and the load (hand).' },
    },
    {
      id: 'shields',
      title: 'Shields, cage and column',
      simple:
        'The <b>skull</b> is made of curved plates that shield the brain. The <b>ribcage</b> is a flexible cage of 12 pairs of ribs that protects the heart and lungs yet expands with every breath. The <b>spine</b> is a column of 33 vertebrae that carries the body and protects the spinal cord.',
      deeper:
        'Between vertebrae sit cushioning <b>discs</b>. The spine\'s gentle <b>S-curve</b> works like a spring, absorbing the shock of each step. The ribs join the breastbone through flexible cartilage, so the cage can widen when the diaphragm pulls air in.',
      advanced:
        'A newborn\'s skull plates are not yet joined; soft spots (fontanelles) let the head pass through birth and the brain grow. The plates later lock together along wavy seams (sutures). A baby starts with around 300 bones; many fuse, leaving about 206 in the adult.',
      analogy: 'A helmet, a birdcage that can breathe, and a stack of shock-absorbing building blocks.',
      check: { id: 'bones-c6', q: 'What lets the ribcage expand when you breathe?', options: ['It is made of muscle', 'Flexible cartilage joining ribs to the breastbone', 'The ribs are hollow', 'It does not expand'], answer: 1, explain: 'Costal cartilage lets the cage move with each breath.' },
    },
  ],
  quiz: [
    { id: 'bones-q1', q: 'About how many bones does an adult have?', options: ['106', '206', '306', '1,000'], answer: 1, explain: 'About 206; babies start with more, and some fuse.' },
    { id: 'bones-q2', q: 'According to Dr. Stephen Smith, what should a student learn FIRST about any part of the body?', options: ['Its Latin name', 'Its function: what it must do', 'Its weight', 'Its colour'], answer: 1, explain: '"Function first, structure second": think like the inventor.' },
    { id: 'bones-q3', q: 'Where are blood cells made?', options: ['In the heart', 'In red bone marrow', 'In the lungs', 'In the skin'], answer: 1, explain: 'Red marrow inside bones makes blood cells.' },
    { id: 'bones-q4', q: 'Tendons connect…', options: ['Bone to bone', 'Muscle to bone', 'Nerve to muscle', 'Skin to bone'], answer: 1, explain: 'Tendons: muscle to bone. Ligaments: bone to bone.' },
    { id: 'bones-q5', q: 'Which joint lets you shake your head "no"?', options: ['Hinge at the jaw', 'Pivot between the top two vertebrae', 'Ball-and-socket at the neck', 'A suture'], answer: 1, explain: 'The atlas turns on the axis, a pivot joint.' },
    { id: 'bones-q6', q: 'Spongy bone inside the ends of bones is arranged…', options: ['Randomly', 'Along the lines of force, like arches', 'In flat sheets', 'As a solid block'], answer: 1, explain: 'Struts align with stress, Smith\'s "Gothic arch" principle.' },
    { id: 'bones-q7', q: 'Why is the spine S-curved rather than straight?', options: ['It has no purpose', 'It acts like a spring to absorb shock', 'To make us shorter', 'To hold more marrow'], answer: 1, explain: 'The curves and discs cushion each step.' },
    { id: 'bones-q8', q: 'Almost all of the body\'s calcium is stored in…', options: ['Blood', 'Bones and teeth', 'Muscle', 'The brain'], answer: 1, explain: 'About 99% is in bones and teeth.' },
  ],
  liveIt: {
    law: 'Exercise & Sunlight',
    tips: [
      'Weight-bearing exercise (walking, gardening, climbing stairs) signals bones to grow stronger.',
      'Sunlight on the skin helps your body make vitamin D, which you need to absorb calcium.',
      'Leafy greens, legumes, nuts and seeds supply calcium and other bone minerals.',
    ],
  },
  reflect: 'Dr. Smith said studying the body as its inventor leads us to "think the thought of the Creator". Pick one bone or joint and explain in your own words why its shape fits its job.',
  game: 'InventorWorkshop',
  gameTitle: "Inventor's Workshop",
  gameBlurb: 'You are the designer. Solve each engineering problem, then see how the body solved it.',
}
