export default {
  id: 'dna',
  title: 'The Book of Life',
  subtitle: 'DNA, genes and proteins',
  icon: '🧬',
  color: '#a78bfa',
  cover: 'covers/dna.webp',
  scene: 'dna',
  verse: {
    text: 'Thine eyes did see my substance, yet being unperfect; and in thy book all my members were written, which in continuance were fashioned, when as yet there was none of them.',
    ref: 'Psalm 139:16',
  },
  wonder:
    'David wrote of a <b>book</b> in which all his members were written before they were formed. Three thousand years later, scientists found that every cell does carry a written text: a code of four letters, read in three-letter words, that directs how the body is built. Information always points the believer back to a Mind.',
  design: {
    need: 'The plans for an entire body must fit inside every cell, be copied billions of times with almost no errors, and be read in pieces as needed.',
    prompt: 'How would you store and copy that much information in a space too small to see?',
    reveal: 'A <b>four-letter code</b> on a long, twisted, two-stranded molecule. Each strand is a template for the other, so copying is built in. Working copies (mRNA) are read in three-letter words, and proofreading enzymes fix mistakes.',
  },
  lessons: [
    {
      id: 'letters',
      title: 'Four letters, two strands',
      simple:
        'DNA is a long molecule shaped like a twisted ladder, the <b>double helix</b>. Each rung is a pair of "letters" called bases: <b>A, T, G and C</b>. A always pairs with T, and G always pairs with C.',
      deeper:
        'Your full set of DNA (the <b>genome</b>) has about <b>3 billion letter pairs</b>, and you have two copies, one from each parent. Typed out, one copy would fill around a thousand thick books.',
      advanced:
        'The two strands run in opposite directions (called 5′→3′ and 3′→5′). Because A–T and G–C pairing is fixed, each strand holds enough information to rebuild the other.',
      analogy: 'A zip whose teeth only fit their exact partner.',
      check: { id: 'dna-c1', q: 'In DNA, A always pairs with…', options: ['G', 'C', 'T', 'U'], answer: 2, explain: 'A–T and G–C.' },
    },
    {
      id: 'genes',
      title: 'Genes: the recipes',
      simple:
        'A <b>gene</b> is a section of DNA that holds the recipe for one protein (or a few). You have about <b>20,000</b> protein-making genes.',
      deeper:
        'Only a small part of the genome (around 1–2%) directly spells out proteins. Much of the rest helps control <b>when, where and how much</b> each gene is used, and scientists are still discovering what many regions do.',
      advanced:
        'Switches called promoters and enhancers, plus chemical tags on DNA and histones (<b>epigenetics</b>), turn genes up or down. Diet, stress and habits can influence some of these tags.',
      analogy: 'A cookbook (genome) with recipes (genes) and notes in the margin saying when to cook each dish (regulation).',
      check: { id: 'dna-c2', q: 'About how many protein-coding genes do humans have?', options: ['200', '20,000', '2 million', '3 billion'], answer: 1, explain: 'About 20,000. (3 billion is the number of letter pairs.)' },
    },
    {
      id: 'transcription',
      title: 'Copying a recipe: transcription',
      simple:
        'The DNA stays safe in the nucleus. When a protein is needed, the cell makes a working copy of that one gene called <b>messenger RNA (mRNA)</b>. This step is <b>transcription</b>.',
      deeper:
        'An enzyme called <b>RNA polymerase</b> unzips a small part of the DNA and builds the matching mRNA. RNA uses <b>U (uracil)</b> instead of T, so a DNA "A" is copied as a "U".',
      advanced:
        'Human genes contain sections that are cut out (<b>introns</b>) and sections that are kept (<b>exons</b>). <b>Splicing</b> joins exons together, and different splicing can make different proteins from one gene.',
      analogy: 'Photocopying one recipe from a precious reference book instead of carrying the book into the kitchen.',
      check: { id: 'dna-c3', q: 'In RNA, which letter replaces T?', options: ['A', 'U', 'G', 'X'], answer: 1, explain: 'RNA uses uracil (U) in place of thymine (T).' },
    },
    {
      id: 'translation',
      title: 'Reading the recipe: translation',
      simple:
        'The mRNA travels to a <b>ribosome</b>, which reads it <b>three letters at a time</b>. Each three-letter word is a <b>codon</b> and stands for one amino acid. The ribosome links the amino acids into a chain: a protein.',
      deeper:
        '<b>Transfer RNA (tRNA)</b> molecules bring the right amino acid for each codon. <b>AUG</b> means "start" (and the amino acid methionine). <b>UAA, UAG and UGA</b> mean "stop".',
      advanced:
        'There are 64 codons but only 20 amino acids, so most amino acids have several codons. This redundancy means some letter changes do no harm at all, a built-in tolerance.',
      analogy: 'A translator reading a sentence in a 3-letter-word language and placing the matching bead on a string.',
      check: { id: 'dna-c4', q: 'How many mRNA letters make one codon?', options: ['1', '2', '3', '4'], answer: 2, explain: 'Codons are three letters long.' },
    },
    {
      id: 'folding',
      title: 'Folding into shape',
      simple:
        'A new protein chain folds itself into a precise <b>3D shape</b>. Its shape decides its job, like a key that fits only one lock.',
      deeper:
        'Helper proteins called <b>chaperones</b> guide folding. A misfolded protein can stop working or even cause disease.',
      advanced:
        'In <b>sickle cell disease</b>, one DNA letter change makes hemoglobin\'s 6th amino acid valine instead of glutamic acid. That tiny change makes hemoglobin clump when oxygen is low, bending red cells into sickles. One letter, out of billions, matters.',
      analogy: 'A paper strip that only becomes a working tool after precise origami.',
      check: { id: 'dna-c5', q: 'In sickle cell disease, how many amino acids in hemoglobin\'s beta chain are changed?', options: ['One', 'Ten', 'Half of them', 'All of them'], answer: 0, explain: 'One: position 6 changes from glutamic acid to valine.' },
    },
    {
      id: 'copying',
      title: 'Copying and proofreading',
      simple:
        'Before a cell divides, it copies all its DNA so each new cell gets a full set. This is <b>replication</b>.',
      deeper:
        'Each strand serves as a template for a new partner. The copying enzyme, <b>DNA polymerase</b>, checks its own work and fixes most mistakes. Other repair systems patch damage.',
      advanced:
        'After proofreading and repair, errors are roughly <b>one in a billion</b> letters per copy. Still, mutations slowly accumulate. Creationist scientists point to this steady loss of information as consistent with a creation that was made "very good" and has been declining since the Fall.',
      analogy: 'A scribe copying Scripture who checks every line against the original.',
      check: { id: 'dna-c6', q: 'Which enzyme copies DNA and proofreads its work?', options: ['Amylase', 'DNA polymerase', 'Hemoglobin', 'Insulin'], answer: 1, explain: 'DNA polymerase copies and proofreads.' },
    },
  ],
  quiz: [
    { id: 'dna-q1', q: 'G always pairs with…', options: ['A', 'T', 'C', 'U'], answer: 2, explain: 'G–C pairs, A–T pairs.' },
    { id: 'dna-q2', q: 'Transcription makes…', options: ['A protein', 'mRNA', 'New DNA', 'Fat'], answer: 1, explain: 'Transcription copies a gene into mRNA.' },
    { id: 'dna-q3', q: 'Translation happens at the…', options: ['Ribosome', 'Golgi', 'Membrane', 'Lysosome'], answer: 0, explain: 'Ribosomes read mRNA and build proteins.' },
    { id: 'dna-q4', q: 'The mRNA codon AUG means…', options: ['Stop', 'Start (methionine)', 'Glycine', 'Nothing'], answer: 1, explain: 'AUG is the start codon and codes for methionine.' },
    { id: 'dna-q5', q: 'Which is a STOP codon?', options: ['AUG', 'UAA', 'GGG', 'CCU'], answer: 1, explain: 'UAA, UAG and UGA are stop codons.' },
    { id: 'dna-q6', q: 'A DNA template strand reads TAC. What mRNA codon is made?', options: ['ATG', 'AUG', 'UAC', 'TUG'], answer: 1, explain: 'T→A, A→U, C→G gives AUG.' },
    { id: 'dna-q7', q: 'About how many DNA letter pairs are in one copy of the human genome?', options: ['3 thousand', '3 million', '3 billion', '3 trillion'], answer: 2, explain: 'About 3 billion, and you carry two copies.' },
    { id: 'dna-q8', q: 'What decides what job a protein can do?', options: ['Its colour', 'Its 3D shape', 'Its weight only', 'Where it was made'], answer: 1, explain: 'Shape determines function.' },
  ],
  liveIt: {
    law: 'Temperance',
    tips: [
      'Tobacco smoke contains chemicals that directly damage DNA; avoiding it protects your "book".',
      'Alcohol is broken down into acetaldehyde, which also damages DNA. Abstinence is the safest choice.',
      'Sleep and a plant-rich diet support the cell\'s natural DNA repair systems.',
    ],
  },
  reflect: 'DNA is information, and information usually comes from a mind. How would you explain this idea to a friend in two sentences?',
  game: 'CodeBreaker',
  gameTitle: 'Code Breaker',
  gameBlurb: 'Transcribe DNA into mRNA, then translate codons into a protein.',
}
