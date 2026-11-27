import type { AboutCompanyContent } from '@/components/about-company-slides'

// Slovenian translations. Only ids present here override the English base —
// see getAboutCompanySlides() in components/about-company-slides.tsx.
const sl: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Poslanstvo podjetja',
    answer:
      'Naše poslanstvo je združiti fiziologijo, psihologijo in tehnologijo ter ustvariti močna učna orodja za prepoznavanje dobrih in slabih dihalnih navad, za opuščanje slabih navad, ki ogrožajo telesno in duševno sposobnost, ter za usvajanje novih navad, ki spodbujajo zdravje in učinkovitost.',
  },
  founded: {
    question: 'Kdaj smo ustanovili naše podjetje?',
    answer:
      'Podjetje Better Physiology, Ltd. je bilo ustanovljeno maja 2000 v Koloradu. Trenutno je zasebna korporacija s sedežem v Wyomingu, katere lastnikov je 52 delničarjev z vsega sveta, ki vsi podpirajo pomembno poslanstvo podjetja.',
  },
  why: {
    question: 'Zakaj smo ustanovili naše podjetje?',
    answer:
      'Podjetje je bilo ustanovljeno na podlagi statistik, ki kažejo, da milijoni ljudi po svetu trpijo zaradi globokih in napačno razumljenih simptomov ter primanjkljajev, ki so posledica naučenih disfunkcionalnih dihalnih navad. Žal strokovnjaki te navade redko prepoznajo, njihove učinke pogosto napačno pripisujejo drugim vzrokom, predlagane rešitve pa so predpisovalne narave in se osredotočajo na simptome, ne na vzroke.',
  },
  product: {
    question: 'Kaj je naš izdelek?',
    answer:
      'Ustvarili smo CapnoTrainer® in njegovo najnovejšo različico CapnoGO, da bi pomagali prepoznati, raziskati in opustiti disfunkcionalne dihalne navade ter usvojiti nove, ki optimizirajo dihanje na podlagi načel vedenjske analize.',
  },
  customers: {
    question: 'Kdo so naše stranke?',
    answer:
      'Med naše uporabnike sodijo (1) osebe, ki jih zanimajo lastne dihalne navade in njihov vpliv na osebno zdravje ter učinkovitost; (2) strokovnjaki s širokega spektra zdravstvenih, socialnih in tekmovalno-treningovih poklicev; ter (3) organizacije, kot so športni klubi, klinike, svetovalna podjetja, velike korporacije, reševalne organizacije (npr. policija), fitnes centri, državne institucije, bolnišnice, vojaške institucije, zasebne prakse, šole, univerze in jogijski centri.',
  },
  'customer-locations': {
    question: 'Kje se nahajajo naše stranke?',
    answer:
      'Naše stranke prihajajo iz več kot 60 držav z vseh celin sveta (celo iz Antarktike) in predstavljajo širok spekter zdravstvenih, socialnih in tekmovalno-treningovih poklicev.',
  },
  distributors: {
    question: 'Kje se nahajajo naši distributerji?',
    answer:
      'Naši distributerji se nahajajo v Aziji, Avstraliji, Evropi, Severni Ameriki in Južni Ameriki, nekateri med njimi pa nudijo tudi usposabljanje in strokovno znanje na področju analize dihalnega vedenja in CapnoLearning®.',
  },
}

export default sl
