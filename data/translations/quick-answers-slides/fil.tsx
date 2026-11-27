import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// TODO: translate. Only ids present here override the English base — see
// getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const fil: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'Ano ang CapnoLearning®?',
    paragraphs: [
      'Ang CapnoLearning® ay isang programa sa pag-aaral ng breathing behavior analysis na pinagsasama ang respiratory physiology, educational capnography, at behavioral science para sa pagkatuto ng mga ugali at asal sa paghinga na nag-oo-optimize ng respiration.',
    ],
  },
  capnogo: {
    question: 'Ano ang CapnoGO™?',
    paragraphs: [
      'Ang CapnoGO™ ay isang rebolusyonaryong wearable technology — hardware at software na magkasama — na nagpapagana sa CapnoLearning® sa malawak na hanay ng iba\'t ibang sitwasyon at aktibidad sa buhay, mental man o pisikal. Nagbibigay ito ng natatangi at makapangyarihang toolbox para sa pagkilala, pag-eedit, pamamahala, at pagkatuto ng mga ugali sa paghinga, kasama na ang pag-iwas sa masasamang ugaling nakakasira sa respiration at may agad, malalim, banayad, pangmatagalan, at kadalasang tahimik na epekto sa kalusugan at performance.',
      'Binubuo ito ng CapnoHeadset™ kasama ang electronic na CapnoSensor nito, ang CapnoSoftware™ (para sa computer, cellphone, tablet), at ang CapnoDatabase™ (nasa Cloud). Higit pa sa simpleng pagbibigay ng kawili-wili at mahalagang impormasyon tungkol sa paghinga; nagbibigay ito ng real-time na behavioral solutions para sa pagkatuto ng mga ugali at asal sa paghinga na nag-oo-optimize ng respiration.',
    ],
  },
  'who-for': {
    question: 'Para kanino ang CapnoGO™?',
    paragraphs: [
      'Kasama sa CapnoGO™ ang mga personal, propesyonal, at organisasyonal na aplikasyon para sa malawak na hanay ng edukadong madla na seryosong interesado sa breathing science, kabilang ang mga practitioner AT ang kanilang mga kliyente, sabay man o hiwalay: mga athletic coach, corporate trainer, counselor, first responder, fitness trainer, health educator, healthcare practitioner, human service provider, mental health professional, performance consultant, personal trainer, self-help specialist (hal., yoga, meditation), at mga guro.',
    ],
  },
  module: {
    question: 'Ano ang CapnoGO™ Module?',
    paragraphs: [
      'Ang CapnoSoftware™, kasama ang CapnoDatabase™, ay binubuo ng komprehensibo at maaaring i-customize na koleksyon ng 12 Application Modules na pang-software para sa PC at Apple computers, tablet, at cellphone, na sama-samang nagbibigay ng maraming malawak na kakayahan para sa breathing behavior analysis at CapnoLearning® education.',
    ],
  },
  system: {
    question: 'Ano ang CapnoSystem™?',
    paragraphs: [
      'Ang mga tiyak na configuration ng CapnoSoftware™ Module ay ang mga CapnoSystems™. Maaaring i-customize ng mga customer ang mga sistema o bilhin bilang naka-preconfigure nang Sistema, tulad ng mga sumusunod:',
      'CapnoGO™ Basic: $995.00 — para sa sinumang interesado sa sarili nilang paghinga, kasama ang pag-aaral ng self-Awareness, self-Exploration, at self-Regulation (AER) sa paghinga',
      'CapnoSystem™ Advanced: $1,745.00 — para sa mga solo practitioner at mga gumagamit na gustong magkaroon ng mas maraming kapaki-pakinabang na tampok, kabilang ang pagbibigay ng breathing learning services para tulungan ang iba',
      'CapnoSystem™ Professional System: $2,495.00 — para sa mga organisasyong nag-aalok ng breathing learning services, kung saan mahalaga ang pamamahala ng mga tao, aktibidad, at teknolohiya',
      'CapnoSystem™ Group (2 hanggang 6 na instrumento): $1,745 bawat isa — para sa sabayang obserbasyon ng hanggang anim na kliyente sa panahon ng training, learning, at demonstration sessions',
    ],
  },
  'right-system': {
    question: 'Alin ang tamang CapnoSystem™ para sa akin?',
    paragraphs: [
      'Kung ilan man sa mga sumusunod na feature/function ang totoo para sa iyo, inirerekomenda namin ang CapnoSystem™ Professional.',
      '• Isang komprehensibong sistema para sa pamamahala ng breathing services ang tila mainam.',
      '• Plano naming gumamit ng maraming instrumento sa aming negosyo, hal., sa isang fitness center.',
      '• Higit sa isang practitioner ang gagamit ng CapnoGO™.',
      '• Plano naming mangolekta ng datos sa field, hindi lang onsite.',
      '• Kakailanganin ng mga kliyente ng sarili nilang login para makita ang kanilang datos at reports.',
      '• Plano naming paupahan ang mga instrumentong CapnoGO™ sa mga kliyente.',
      '• Mahalaga sa amin ang pag-customize at pag-automate ng data reports.',
      '• Mahalaga para sa amin na makagawa ng data reports offline, hindi lang sa Cloud.',
      '• Makakatulong sa amin ang built-in na Interview Forms para sa mga kliyente at trainer.',
      '• Gagamitin namin ang CapnoGO™ para sa mga layuning pananaliksik.',
      '• Ang multimodality work, ibig sabihin, EMG at HRV, ay pangunahing bahagi ng aming mga serbisyo.',
      '• Angkop sa aming service model ang Group Work na may maraming kliyente at instrumento.',
    ],
  },
  sensor: {
    question: 'Ano ang CapnoSensor™?',
    paragraphs: [
      'Ang CapnoSensor ay isang disposable microsensor. Ang CapnoSensor™ na ito ay kumokonekta sa CapnoHeadset™ sa pamamagitan ng manipis at flexible na patag na wire gamit ang magnet, at mapapalitan, kung kinakailangan o ninanais, sa loob lamang ng ilang segundo. Kung ang instrumento mo ay hindi na nakaka-calibrate nang tama o mukhang mali ang pagbasa ng CO₂ signal, itapon ang sensor at palitan ng bago.',
    ],
  },
  warranty: {
    question: 'Ano ang warranty ng CapnoGO™?',
    paragraphs: [
      'Ang mga warranty ay para sa CapnoGO Headset™. HINDI kasama sa warranty ang mga CapnoSensors™, dahil ang mga ito ay itinuturing na consumable at hindi bahagi ng instrumento.',
      'Ang standard na warranty ng CapnoGO ay para sa isang taon at kasama dito ang mga parte, labor, at return shipment kung kinakailangan ng manufacturer, ang Better Physiology Ltd. Nagsisimula ang bisa ng Warranty sa petsa ng pagpapadala ng CapnoGO.',
      'Mayroon ding available na Extended Warranty program sa halagang $145.00.',
    ],
  },
  'customer-help': {
    question: 'Paano ako makakakuha ng tulong bilang customer?',
    paragraphs: [
      'Nagbibigay kami ng website para sa customer service (www.capno.us) na para sa iyo lamang!',
      'Bibigyan ka namin ng access sa mga serbisyong sumasaklaw mula sa multilingual AI at balita hanggang sa training programs at personal consulting sessions.',
    ],
  },
  'learn-capnolearning': {
    question: 'Paano ako matututo ng CapnoLearning®?',
    paragraphs: [
      'Kung ikaw ay isang personal user, ibibigay sa lahat ng customer ang isang PDF na bersyon ng aklat na CapnoLearning: An Introductory Guide.',
      'Kung ikaw ay isang practitioner na nag-aalok ng breathing services, pumunta sa www.bp.edu o mag-click dito para sa isang brochure. Nag-aalok ang Professional School of Behavioral Health Sciences ng certification program sa CapnoLearning®.',
    ],
  },
}

export default fil
