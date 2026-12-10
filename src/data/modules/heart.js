export default {
  id: 'heart',
  title: 'The River of Life',
  subtitle: 'Heart, blood and vessels',
  icon: '❤️',
  color: '#e2574c',
  cover: 'covers/heart.webp',
  model: 'heart',
  verse: { text: 'For the life of the flesh is in the blood.', ref: 'Leviticus 17:11' },
  wonder:
    'Moses wrote that "the life of the flesh is in the blood" thousands of years before anyone knew blood carried oxygen, food, heat, defence and messages to every cell. The heart that drives it begins beating weeks after conception and does not stop to rest for a lifetime.',
  design: {
    need: 'Thirty trillion cells, some over a metre from the centre, all need food and oxygen delivered and waste removed every minute, for a whole lifetime, without a break.',
    prompt: 'What kind of delivery system would you design? What must the pump be like?',
    reveal: 'A closed network of tubes (vessels) filled with a <b>carrier fluid</b> (blood), driven by a <b>self-starting, two-sided pump</b> with one-way valves: one side to the lungs, one side to the body.',
  },
  lessons: [
    {
      id: 'pump',
      title: 'The tireless pump',
      simple:
        'Your heart is a muscle about the size of your <b>fist</b>, sitting slightly left of the centre of your chest. At rest it beats about <b>60–100 times a minute</b>, roughly <b>100,000 times a day</b>.',
      deeper:
        'Each minute at rest it pumps about <b>5 litres</b>, roughly all the blood in your body. During hard exercise this can rise four to five times.',
      advanced:
        '<b>Cardiac output</b> = heart rate × stroke volume. With 70 beats × 70 mL per beat ≈ 4.9 L per minute. Over a lifetime the heart beats more than 2.5 billion times.',
      analogy: 'A two-sided pump that never takes a holiday.',
      check: { id: 'heart-c1', q: 'About how many times does your heart beat each day?', options: ['1,000', '10,000', '100,000', '10 million'], answer: 2, explain: 'Around 100,000 beats a day.' },
    },
    {
      id: 'chambers',
      title: 'Four rooms and four doors',
      simple:
        'The heart has <b>four chambers</b>: two upper <b>atria</b> (receiving rooms) and two lower <b>ventricles</b> (pumping rooms). Four <b>valves</b> act as one-way doors so blood never flows backward.',
      deeper:
        'Right side: right atrium → <b>tricuspid valve</b> → right ventricle → <b>pulmonary valve</b>. Left side: left atrium → <b>mitral valve</b> → left ventricle → <b>aortic valve</b>. The "lub-dub" you hear is valves snapping shut.',
      advanced:
        '"Lub" is the tricuspid and mitral valves closing as the ventricles squeeze; "dub" is the aortic and pulmonary valves closing as the ventricles relax. The left ventricle wall is much thicker because it pumps to the whole body.',
      analogy: 'A two-storey house with two families, and doors that only swing one way.',
      check: { id: 'heart-c2', q: 'Which chamber pumps blood out to the whole body?', options: ['Right atrium', 'Right ventricle', 'Left atrium', 'Left ventricle'], answer: 3, explain: 'The left ventricle pumps into the aorta.' },
    },
    {
      id: 'circuits',
      title: 'Two circuits',
      simple:
        'Blood makes two loops. The <b>right</b> side sends tired, low-oxygen blood to the <b>lungs</b> to pick up oxygen. The <b>left</b> side sends fresh, oxygen-rich blood to the <b>body</b>.',
      deeper:
        '<b>Arteries</b> carry blood <b>away</b> from the heart; <b>veins</b> carry it <b>back</b>. So the pulmonary artery is the one artery carrying low-oxygen blood, and the pulmonary veins carry oxygen-rich blood.',
      advanced:
        'The heart feeds itself first: the <b>coronary arteries</b> branch off the aorta right at its start. A blockage in one is what causes a heart attack.',
      analogy: 'A figure-eight track: one loop to the refuelling station (lungs), one loop round the city (body).',
      check: { id: 'heart-c3', q: 'Arteries are defined as vessels that carry blood…', options: ['Toward the heart', 'Away from the heart', 'Only with oxygen', 'Only in the legs'], answer: 1, explain: 'Away from the heart, whatever their oxygen level.' },
    },
    {
      id: 'spark',
      title: 'The built-in spark',
      simple:
        'The heart has its own <b>pacemaker</b>, a small patch of cells called the <b>SA node</b>. It fires an electrical signal that spreads through the heart and makes it squeeze in perfect order.',
      deeper:
        'The signal spreads through the atria, pauses briefly at the <b>AV node</b> (so the atria can finish filling the ventricles), then races down special fibres to squeeze the ventricles from the bottom up.',
      advanced:
        'An <b>ECG</b> records this: the P wave (atria firing), the QRS complex (ventricles firing), and the T wave (ventricles resetting). A heart removed from the body can keep beating for a while because the spark is built in.',
      analogy: 'A conductor (SA node) giving the beat, with a deliberate pause before the big section comes in.',
      check: { id: 'heart-c4', q: 'What is the heart\'s natural pacemaker?', options: ['AV node', 'SA node', 'Aorta', 'Mitral valve'], answer: 1, explain: 'The sinoatrial (SA) node starts each beat.' },
    },
    {
      id: 'blood',
      title: 'What blood is made of',
      simple:
        'You have about <b>5 litres</b> of blood. Just over half is <b>plasma</b>, a yellowish liquid. The rest is mostly <b>red blood cells</b>, plus <b>white blood cells</b> (defenders) and <b>platelets</b> (clot makers).',
      deeper:
        'Red cells have no nucleus, so they have room for about 270 million <b>hemoglobin</b> molecules, each able to carry 4 oxygen molecules. A red cell lives about <b>120 days</b>.',
      advanced:
        'Your bone marrow makes about <b>2 million red cells every second</b> to replace the old ones. Hemoglobin\'s iron is what makes blood red, and the iron is recycled when old cells are broken down.',
      analogy: 'A river (plasma) carrying delivery trucks (red cells), police (white cells) and repair crews (platelets).',
      check: { id: 'heart-c5', q: 'How long does a red blood cell live?', options: ['About 1 day', 'About 120 days', 'About 10 years', 'For life'], answer: 1, explain: 'About 120 days, then it is recycled.' },
    },
    {
      id: 'vessels',
      title: 'The road network',
      simple:
        'Laid end to end, your blood vessels would stretch tens of thousands of kilometres, more than once around the earth. The tiniest, <b>capillaries</b>, have walls just one cell thick, so oxygen and food can slip through to the cells.',
      deeper:
        '<b>Blood pressure</b> is written like 120/80: the higher number is pressure while the heart squeezes (systolic), the lower while it relaxes (diastolic). Veins have little valves, and your leg muscles squeeze them to push blood back up.',
      advanced:
        'Artery walls are muscular and elastic; their inner lining (endothelium) releases nitric oxide to relax and widen them. Exercise and plant-rich diets help keep the lining healthy.',
      analogy: 'Highways (arteries), side streets (capillaries) and return roads with one-way gates (veins).',
      check: { id: 'heart-c6', q: 'Which vessels have walls only one cell thick?', options: ['Aorta', 'Veins', 'Capillaries', 'Arteries'], answer: 2, explain: 'Capillaries are thin so exchange can happen.' },
    },
  ],
  quiz: [
    { id: 'heart-q1', q: 'Blood returning from the body first enters the…', options: ['Left atrium', 'Right atrium', 'Left ventricle', 'Aorta'], answer: 1, explain: 'The venae cavae empty into the right atrium.' },
    { id: 'heart-q2', q: 'The valve between the left atrium and left ventricle is the…', options: ['Tricuspid', 'Mitral', 'Aortic', 'Pulmonary'], answer: 1, explain: 'The mitral (bicuspid) valve.' },
    { id: 'heart-q3', q: 'Which vessel carries LOW-oxygen blood despite being an artery?', options: ['Aorta', 'Pulmonary artery', 'Coronary artery', 'Carotid artery'], answer: 1, explain: 'The pulmonary artery carries blood to the lungs.' },
    { id: 'heart-q4', q: 'In a blood pressure of 120/80, the 120 is the…', options: ['Diastolic', 'Systolic', 'Heart rate', 'Oxygen level'], answer: 1, explain: 'Systolic: pressure while the heart contracts.' },
    { id: 'heart-q5', q: 'The "dub" heart sound is made by…', options: ['Aortic and pulmonary valves closing', 'Blood hitting the ribs', 'The SA node firing', 'Lungs inflating'], answer: 0, explain: 'The semilunar valves (aortic and pulmonary) closing.' },
    { id: 'heart-q6', q: 'On an ECG, the QRS complex shows…', options: ['Atria firing', 'Ventricles firing', 'Valves opening', 'Breathing'], answer: 1, explain: 'QRS = ventricular depolarisation.' },
    { id: 'heart-q7', q: 'Which blood component helps form clots?', options: ['Red cells', 'Plasma', 'Platelets', 'Hemoglobin'], answer: 2, explain: 'Platelets plug leaks and start clotting.' },
    { id: 'heart-q8', q: 'Why is the left ventricle\'s wall thicker than the right?', options: ['It is older', 'It pumps blood to the whole body', 'It holds more blood', 'It has the pacemaker'], answer: 1, explain: 'It must push blood around the entire body.' },
  ],
  liveIt: {
    law: 'Exercise & Trust',
    tips: [
      'Thirty minutes of brisk walking most days strengthens the heart and lowers blood pressure.',
      'Whole plant foods low in salt and saturated fat help keep arteries clear.',
      'Chronic worry raises heart rate and blood pressure; trust in God and gratitude are good for the heart in every sense.',
    ],
  },
  reflect: '"The life of the flesh is in the blood." After this module, list three ways that statement is literally true.',
  game: 'BloodPath',
  gameTitle: 'Blood Path',
  gameBlurb: 'Guide a red blood cell through the heart in the correct order.',
}
