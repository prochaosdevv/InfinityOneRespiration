import type { AboutCompanyContent } from '@/components/about-company-slides'

// TODO: translate. Only ids present here override the English base — see
// getAboutCompanySlides() in components/about-company-slides.tsx.
const fil: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Misyon ng Kumpanya',
    answer:
      'Ang misyon namin ay pagsamahin ang physiology, psychology, at teknolohiya upang lumikha ng makapangyarihang kasangkapan sa pag-aaral para makilala ang mabuti at masamang mga ugali sa paghinga, matutong iwaksi ang masasamang ugaling nakakasira sa kakayahang pisikal at mental, at matutong bumuo ng mga bagong ugali na nagtataguyod ng kalusugan at performance.',
  },
  founded: {
    question: 'Kailan itinatag ang aming Kumpanya?',
    answer:
      'Ang Better Physiology, Ltd. ay itinatag noong Mayo 2000 sa Colorado. Kasalukuyan itong isang pribadong korporasyon na nakarehistro sa Wyoming, na pag-aari ng 52 stockholders mula sa iba\'t ibang panig ng mundo, na lahat ay sumasang-ayon sa mahalagang misyon ng Kumpanya.',
  },
  why: {
    question: 'Bakit namin itinatag ang aming Kumpanya?',
    answer:
      'Itinatag ang Kumpanya batay sa mga istatistikang nagpapakita na milyun-milyong tao sa buong mundo ang dumaranas ng malalim at kadalasang di-nauunawaang mga sintomas at kakulangan na resulta ng natutunang mga ugaling di-functional sa paghinga. Sa kasamaang-palad, bihirang makilala ng mga practitioner ang mga ugaling ito, kadalasang maling itinuturo ang mga epekto nito sa ibang mga sanhi, at ang mga solusyon na ibinibigay ay karaniwang tungkol lamang sa gamot o reseta, na nakatuon sa mga sintomas sa halip na sa ugat na sanhi.',
  },
  product: {
    question: 'Ano ang aming produkto?',
    answer:
      'Nilikha namin ang CapnoTrainer® at ang pinakabagong bersyon nito, ang CapnoGO, upang makilala, masuri, at maiwaksi ang di-functional na mga ugali sa paghinga at matutong bumuo ng mga bagong ugali na nag-oo-optimize ng paghinga batay sa mga prinsipyo ng behavioral analysis.',
  },
  customers: {
    question: 'Sino ang aming mga customer?',
    answer:
      'Kabilang sa mga gumagamit ay (1) mga taong interesado sa pag-aaral ng kanilang sariling ugali sa paghinga at ang epekto nito sa personal na kalusugan at performance; (2) mga practitioner mula sa iba\'t ibang larangan ng kalusugan, human service, at performance training; at (3) mga organisasyon tulad ng athletic clubs, klinika, consulting firms, malalaking korporasyon, mga organisasyong first responder (hal., pulisya), fitness centers, ahensya ng pamahalaan, ospital, institusyong militar, pribadong practice, paaralan, unibersidad, at yoga centers.',
  },
  'customer-locations': {
    question: 'Nasaan ang aming mga customer?',
    answer:
      'Ang mga customer namin ay mula sa mahigit 60 bansa, saklaw ang bawat kontinente sa mundo (maging ang Antarctica), at may iba\'t ibang larangan ng kalusugan, human service, at performance training.',
  },
  distributors: {
    question: 'Nasaan ang aming mga distributor?',
    answer:
      'Ang mga distributor namin ay matatagpuan sa Asia, Australia, Europe, North America, at South America, kung saan ang ilan sa kanila ay nag-aalok din ng training at kadalubhasaan sa breathing behavior analysis at CapnoLearning®.',
  },
}

export default fil
