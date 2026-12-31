/**
 * Every editable text, image and video on the landing page and in the header.
 * These are the defaults; what an admin changes at /admin is stored per site
 * in the database and laid over them.
 *
 * Items that can be added or removed are named in the list.* entries; an item's own
 * content is stored under its name, e.g. step1.title.
 *
 * Values may contain <b>, <i>, <sub> and <br>. A literal & or < is written &amp; or &lt;.
 */
export type LandingContent = Record<string, string>

export const DEFAULT_CONTENT: LandingContent = {
  'list.stats': 'hero.stat1,hero.stat2,hero.stat3',
  'list.steps': 'step1,step2,step3',
  'list.signals': 'signal1,signal2,signal3,signal4,signal5,signal6',
  'list.audiences': 'who1,who2,who3,who4,who5',
  'list.videos': 'video1',
  'list.about': 'about1,about2',
  'list.sections': '',

  'brand.mark': '∞',
  'brand.name': 'Infinity One Respiration',
  'brand.tagline': 'CapnoGO® · Santa Fe, NM',
  'nav.home': 'CapnoGO®',
  'nav.shop': 'Shop',
  'nav.videos': 'Videos',
  'nav.about': 'About',
  'nav.contact': 'Contact',
  'nav.cart': 'Cart',

  'hero.eyebrow': 'Better Physiology Ltd. · CapnoLearning®',
  'hero.title': "You can't manage what you can't measure. <i>Now you can see your breathing.</i>",
  'hero.lede':
    'CapnoGO® shows you your CO<sub>2</sub> — <b>live, breath by breath</b> — so you can stop guessing about your breathing. A wearable learning instrument, 26 years in development, from Dr. Peter Litchfield and Better Physiology.',
  'hero.shopButton': 'Shop CapnoGO® — $995',
  'hero.videoButton': 'Watch the videos',
  'hero.stat1.value': '26 yrs',
  'hero.stat1.label': 'in development',
  'hero.stat2.value': 'Live',
  'hero.stat2.label': 'breath-by-breath display',
  'hero.stat3.value': '1 year',
  'hero.stat3.label': 'replacement warranty',
  'hero.image': '/landing/capnogo-device.webp',
  'hero.imageAlt': 'CapnoGO wearable CO2 sensor and nasal headset beside a phone showing a live breathing waveform',

  'live.title': 'Live breathing',
  'live.unit': 'PetCO₂ mmHg',
  'live.breaths': 'Breaths/min',
  'live.index': 'Capnia Index 92',
  'live.pattern': 'Pattern: Steady',

  'elements.lead':
    'Breath is the oldest teacher — the life-force carried on the breath, moving through the five elements.',
  'elements.list': 'Earth \u00a0·\u00a0 Water \u00a0·\u00a0 Fire \u00a0·\u00a0 Air \u00a0·\u00a0 Space',
  'elements.note':
    'Ancient teachers mapped breathing thousands of years ago. CapnoGO does not replace that wisdom — it measures it, breath by breath, so you can see what they felt.',

  'how.eyebrow': 'CapnoLearning®',
  'how.title': 'You cannot feel CO<sub>2</sub>. The screen makes the invisible visible.',
  'how.body':
    'Most breathing coaching relies on feel. Capnometry measures: CapnoGO displays end-tidal CO<sub>2</sub> and breathing pattern live, so learners can observe their own breathing behavior during practice and review it afterwards. CapnoGO is a wellness device for teaching, learning, guiding, and exploring breathing behavior — not a medical monitor.',
  'step1.title': 'Wear it',
  'step1.body':
    'A light nasal sampling headset and a micro CO<sub>2</sub> sensor. It fits under helmets, eyewear, and masks — in the gym, the classroom, or scenario training.',
  'step2.title': 'See it live',
  'step2.body':
    'End-tidal CO<sub>2</sub>, the capnogram waveform, breaths per minute, and the Capnia Index stream by Bluetooth to your phone, tablet, or computer — breath by breath.',
  'step3.title': 'Observe the pattern',
  'step3.body':
    'Breathing patterns are habits you can learn to notice. With the number and the trace on screen, you can observe your pattern during practice and review how it varies from session to session.',
  'signal1.text': 'PetCO₂ — end-tidal CO₂',
  'signal2.text': 'Capnogram waveform',
  'signal3.text': 'Breaths / minute',
  'signal4.text': 'Capnia Index',
  'signal5.text': 'Gasps · breath-holds · aborted breaths',
  'signal6.text': 'HRV with paired belt',

  'breath.idle.phase': 'Try it',
  'breath.idle.label': 'Breathe with the circle',
  'breath.start': 'Start a 1-minute reset',
  'breath.stop': 'Stop',
  'breath.inhale.phase': 'Inhale',
  'breath.inhale.label': 'Slow, small breath in',
  'breath.hold.phase': 'Let go',
  'breath.hold.label': 'No forcing — just release',
  'breath.exhale.phase': 'Exhale',
  'breath.exhale.label': 'Easy breath out',
  'breath.done.phase': 'Done',
  'breath.done.label': 'Session complete',
  'breath.paused.phase': 'Paused',
  'breath.paused.label': 'Breathe normally',

  'lesson.eyebrow': 'The free lesson',
  'lesson.title': 'The simplest lesson costs nothing',
  'lesson.quote': "“You don't need to control your breathing. You need to stop interfering with it.”",
  'lesson.body':
    'The starting point is noticing: big breaths, forced exhales, sighs, and breath-holds are patterns you can learn to spot as they happen. The idea is free. The instrument lets you observe those patterns live on screen, because feel alone can be hard to judge.',

  'who.eyebrow': "Who it's for",
  'who.title': 'One instrument. Five settings where breathing is part of the work.',
  'who1.tab': 'Athletes &amp; performance',
  'who1.title': 'Observe your breathing in training',
  'who1.body':
    'Athletes and coaches use CapnoGO in training to display end-tidal CO2, breath rate, and breathing pattern live on screen. Sessions can be recorded and reviewed afterwards, so learners can connect what they were doing with what the display showed.',
  'who1.quote': "“Breathing harder isn't breathing better. The display lets you observe your pattern while you train.”",
  'who1.cite': 'Education use: live display for learning and review during training',
  'who2.tab': 'First responders &amp; tactical',
  'who2.title': 'Observe breathing during training',
  'who2.body':
    'In classroom and scenario training, responders can observe end-tidal CO2, breath rate, and breathing pattern live on screen while they practise breathing exercises. Instructors and learners can review the recorded trace together afterwards. CapnoGO is presented for education and measurement during training.',
  'who2.quote':
    '“Seeing the trace live helps learners connect what they are doing with what the display shows during training.”',
  'who2.cite': 'Education use: display for learning and review in training — not field monitoring',
  'who3.tab': 'Therapists — anxiety &amp; panic',
  'who3.title': 'Observe breathing patterns in session',
  'who3.body':
    'Therapists who include breathing education in their work can use CapnoGO to display end-tidal CO2 and breathing pattern during guided practice, so client and practitioner can observe the same trace together. Sessions can be saved and reviewed as part of that educational work.',
  'who3.quote':
    '“Seeing the same trace together gives client and practitioner a shared reference for discussing breathing patterns.”',
  'who3.cite':
    'Education use: shared display for learning and review. Wellness learning device — not a medical monitor',
  'who4.tab': 'Birthing &amp; hospitals',
  'who4.title': 'Teach labor breathing you can actually see',
  'who4.body':
    'Labor breathing is often taught in prenatal classes. CapnoGO can be used in prenatal education and staff training to display breathing pattern and end-tidal CO2 during classroom practice, so learners can observe the trace while they practise, before labor day.',
  'who4.quote':
    '“Practice with feedback in the classroom, so learners can see their breathing pattern while they learn.”',
  'who4.cite': 'Framing: education &amp; training — not bedside monitoring',
  'who5.tab': 'Wellness &amp; recovery',
  'who5.title': 'Learn about your own breathing pattern',
  'who5.body':
    'Wellness and recovery settings use CapnoGO for breathing education. Learners record a short practice session — at rest, talking, and during recovery — and review end-tidal CO2, breath rate, and pattern together. It is a way to learn about your own breathing behavior.',
  'who5.quote':
    '“Learning to observe your breathing pattern is the starting point — the display makes that observation concrete.”',
  'who5.cite': 'Wellness learning device — not a medical monitor',

  'videos.eyebrow': 'Videos',
  'videos.title': 'Andrew Leyba with Dr. Peter Litchfield',
  'videos.body':
    'Free guidance, on camera — no product pitch. Peter teaches, the product sells itself. New conversations are posted here first.',
  'videos.image': '/landing/interview.webp',
  'videos.caption': 'Andrew Leyba with Dr. Peter Litchfield — new conversations posted here first.',
  'videos.watch': '▶ Watch',
  'videos.signoff':
    "“I'm Andrew Leyba, here with Dr. Peter Litchfield. For more information, come to infinityonerespiration.com. We'll see you there.”",
  'video1.title': 'Your Breathing Could Be the Source of Your Problems',
  'video1.body':
    'A short on-camera introduction, followed by an interview clip about breathing and the problems people rarely connect to it.',
  'video1.duration': '3 min 16 sec',
  'video1.url': '/landing/breathing-causing-stress-with-oncamera-intro.mp4',

  'about.eyebrow': 'About',
  'about.title': 'Santa Fe, built on 26 years of breathing science.',
  'about1.title': 'Infinity One Respiration',
  'about1.body1':
    'Founded and owned by <b>Andrew Leyba</b> in Santa Fe, New Mexico, Infinity One Respiration is the authorized distributor for CapnoGO® and CapnoLearning® — bringing the instrument, the modules, and free interview-based guidance to athletes, responders, therapists, hospitals, and anyone who breathes.',
  'about1.body2':
    'Andrew signed the Better Physiology distributorship for CapnoGO on December 8, 2026 — and interviews Dr. Litchfield on camera so the teaching reaches people free, before anyone buys anything.',
  'about2.title': 'Dr. Peter Litchfield &amp; Better Physiology',
  'about2.body1':
    'Dr. Peter M. Litchfield is the breathing-science expert behind CapnoTrainer® and CapnoGO® at Better Physiology Ltd. His work reframes breathing as <i>behavior</i> — habits that can be seen and measured.',
  'about2.body2':
    'CapnoGO is presented for what it is: a wellness learning device for teaching and exploring breathing behavior. Wellness learning device — not a medical monitor.',

  'contact.title': 'Ask about CapnoGO® for your team, practice, or hospital.',
  'contact.address': 'Infinity One Respiration · Santa Fe, New Mexico<br>infinityonerespiration.com',
  'contact.email': 'andrewleybasells@gmail.com',
  'contact.subject': 'CapnoGO inquiry from infinityonerespiration.com',
  'contact.namePlaceholder': 'Your name',
  'contact.emailPlaceholder': 'Email',
  'contact.messagePlaceholder':
    'What are you breathing for? Training, therapy, birthing education, a department…',
  'contact.button': 'Send message',
  'contact.sent': 'Your message is ready in your email app — press send there to reach us.',
  'footer.copyright':
    '© 2026 Infinity One Respiration — a DBA of Infinity Real Estate Investments Inc., Santa Fe, NM · infinityonerespiration.com',
  'footer.trademark':
    'CapnoGO® &amp; CapnoLearning® are trademarks of Better Physiology Ltd. Wellness learning device — not a medical monitor.',

  'sound.off': 'Sound off — tap for ambient drone',
  'sound.on': 'Ambient drone on — tap to mute',

  'seo.title': 'Infinity One Respiration | CapnoGO® — See Your Breathing Live',
  'seo.description':
    'Infinity One Respiration — authorized distributor for CapnoGO® and CapnoLearning® by Better Physiology. Live CO2 breathing measurement, modules, and free teaching videos with Dr. Peter Litchfield. Santa Fe, NM.',
}

/** What a newly added item starts with. */
export const NEW_ITEMS = {
  stats: { value: '100', label: 'new label' },
  steps: { title: 'New step', body: 'Write the text here.' },
  signals: { text: 'New tag' },
  audiences: { tab: 'New tab', title: 'New title', body: 'Write the text here.', quote: '“New quote”', cite: 'Source' },
  videos: { title: 'New video', body: 'Write a short description here.', duration: '0 min', url: '' },
  about: { title: 'New card', body1: 'Write the text here.' },
  sections: { title: 'New section', body: 'Write the text here.' },
}

export type ListName = keyof typeof NEW_ITEMS

export const listItems = (content: LandingContent, list: ListName) =>
  (content[`list.${list}`] ?? '').split(',').filter(Boolean)

export function withItem(content: LandingContent, list: ListName): LandingContent {
  const id = `${list}.new${crypto.getRandomValues(new Uint32Array(1))[0].toString(36)}`
  const next = { ...content, [`list.${list}`]: [...listItems(content, list), id].join(',') }
  for (const [field, value] of Object.entries(NEW_ITEMS[list])) next[`${id}.${field}`] = value
  return next
}

/** Lays saved content over the defaults. */
export function withDefaults(saved: unknown): LandingContent {
  const content = { ...DEFAULT_CONTENT }
  if (saved && typeof saved === 'object') {
    for (const [key, value] of Object.entries(saved)) if (typeof value === 'string') content[key] = value
  }
  return content
}

/**
 * Only what differs from the defaults is stored, so untouched texts keep following the code.
 * The contents of added items that were removed again are dropped.
 */
export function changedOnly(content: LandingContent): LandingContent {
  const used = new Set((Object.keys(NEW_ITEMS) as ListName[]).flatMap((list) => listItems(content, list)))
  return Object.fromEntries(
    Object.entries(content).filter(([key, value]) => {
      const added = key.match(/^[a-z]+\.new[a-z0-9]+/)?.[0]
      return value !== DEFAULT_CONTENT[key] && (!added || used.has(added))
    })
  )
}

export const escapeText = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export const unescapeText = (text: string) =>
  text.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')

/** For places that can't show formatting: placeholders, alt text, links. */
export const plainText = (value: string) => unescapeText(value.replace(/<br>/g, ' ').replace(/<\/?(?:b|i|sub)>/g, ''))
