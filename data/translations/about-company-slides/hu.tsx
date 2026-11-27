import type { AboutCompanyContent } from '@/components/about-company-slides'

// Hungarian translations. Only ids present here override the English base —
// see getAboutCompanySlides() in components/about-company-slides.tsx.
const hu: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Vállalati küldetésünk',
    answer:
      'Küldetésünk, hogy a fiziológiát, a pszichológiát és a technológiát összekapcsolva olyan hatékony tanulási eszközöket hozzunk létre, amelyek segítenek felismerni a jó és rossz légzési szokásokat, leszoktatni a fizikai és mentális teljesítményt rontó rossz szokásokról, valamint elsajátítani az egészséget és a teljesítményt elősegítő új szokásokat.',
  },
  founded: {
    question: 'Mikor alapítottuk a vállalatunkat?',
    answer:
      'A Better Physiology, Ltd. 2000 májusában alakult meg Coloradóban. Jelenleg egy magántulajdonban lévő wyomingi társaság, amelyet 52, a világ minden tájáról érkező részvényes birtokol, akik mindannyian osztják a vállalat fontos küldetését.',
  },
  why: {
    question: 'Miért hoztuk létre a vállalatunkat?',
    answer:
      'A vállalatot olyan statisztikák alapján alapítottuk, amelyek szerint világszerte emberek milliói szenvednek a tanult, diszfunkcionális légzési szokások mély és félreértett tünetei és hiányosságai miatt. Sajnos ezeket a szokásokat a szakemberek ritkán ismerik fel, hatásaikat gyakran tévesen más okoknak tulajdonítják, megoldásaik pedig receptszerű jellegűek, a tünetekre és nem az okokra összpontosítanak.',
  },
  product: {
    question: 'Mi a termékünk?',
    answer:
      'Megalkottuk a CapnoTrainer®-t és annak legújabb verzióját, a CapnoGO-t, hogy segítsünk felismerni, feltárni és leszokni a diszfunkcionális légzési szokásokról, valamint a viselkedéselemzés elvei alapján új, a légzést optimalizáló szokásokat elsajátítani.',
  },
  customers: {
    question: 'Kik a vásárlóink?',
    answer:
      'Felhasználóink közé tartoznak (1) azok, akik érdeklődnek a saját légzési szokásaik és azok személyes egészségre és teljesítményre gyakorolt hatásai iránt; (2) egészségügyi, szociális szolgáltatási és teljesítménytréner szakmák széles köréből érkező szakemberek; és (3) szervezetek, például sportklubok, klinikák, tanácsadó cégek, nagyvállalatok, elsősegélynyújtó szervezetek (pl. rendőrség), edzőtermek, kormányzati szervek, kórházak, katonai intézmények, magánpraxisok, iskolák, egyetemek és jógaközpontok.',
  },
  'customer-locations': {
    question: 'Hol találhatók a vásárlóink?',
    answer:
      'Vásárlóink több mint 60 országból érkeznek, a bolygó szinte minden kontinenséről (még az Antarktiszról is), és az egészségügyi, szociális szolgáltatási és teljesítménytréner szakmák széles skáláját képviselik.',
  },
  distributors: {
    question: 'Hol találhatók a forgalmazóink?',
    answer:
      'Forgalmazóink Ázsiában, Ausztráliában, Európában, Észak-Amerikában és Dél-Amerikában találhatók, közülük néhányan képzést és szakértelmet is nyújtanak a légzési viselkedéselemzés és a CapnoLearning® területén.',
  },
}

export default hu
