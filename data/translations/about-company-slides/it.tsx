import type { AboutCompanyContent } from '@/components/about-company-slides'

// Italian translations. Only ids present here override the English base —
// see getAboutCompanySlides() in components/about-company-slides.tsx.
const it: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Missione aziendale',
    answer:
      "La nostra missione è unire fisiologia, psicologia e tecnologia per creare strumenti di apprendimento efficaci, capaci di identificare le abitudini respiratorie sane e disfunzionali, di aiutare a disattivare quelle dannose che compromettono le competenze fisiche e mentali, e di far acquisire nuove abitudini che promuovano la salute e le prestazioni.",
  },
  founded: {
    question: 'Quando è stata fondata la nostra azienda?',
    answer:
      "Better Physiology, Ltd. è stata costituita nel maggio 2000 in Colorado. Attualmente è una società privata del Wyoming, di proprietà di 52 azionisti provenienti da tutto il mondo, tutti accomunati dall'adesione all'importante missione dell'azienda.",
  },
  why: {
    question: 'Perché abbiamo fondato la nostra azienda?',
    answer:
      "L'azienda è stata fondata sulla base di statistiche che indicano come milioni di persone in tutto il mondo soffrano dei sintomi profondi e fraintesi, e delle carenze, causati da abitudini respiratorie disfunzionali apprese. Purtroppo, tali abitudini sono raramente identificate dai professionisti, i loro effetti vengono spesso attribuiti erroneamente ad altre cause, e le soluzioni proposte sono di natura prescrittiva, concentrandosi sui sintomi anziché sulle cause.",
  },
  product: {
    question: 'Qual è il nostro prodotto?',
    answer:
      "Abbiamo creato il CapnoTrainer® e la sua versione più recente, il CapnoGO, per identificare, esplorare e disimparare le abitudini respiratorie disfunzionali, e per apprenderne di nuove che ottimizzano la respirazione sulla base dei principi dell'analisi comportamentale.",
  },
  customers: {
    question: 'Chi sono i nostri clienti?',
    answer:
      "I nostri utenti comprendono (1) persone interessate a conoscere le proprie abitudini respiratorie e i loro effetti sulla salute personale e sulle prestazioni; (2) professionisti provenienti da un'ampia gamma di settori sanitari, di servizi alla persona e di formazione delle prestazioni; e (3) organizzazioni come club sportivi, cliniche, società di consulenza, grandi aziende, organizzazioni di primo soccorso (ad es. polizia), centri fitness, enti governativi, ospedali, istituzioni militari, studi privati, scuole, università e centri yoga.",
  },
  'customer-locations': {
    question: 'Dove si trovano i nostri clienti?',
    answer:
      "I nostri clienti provengono da oltre 60 paesi, che coprono ogni continente del pianeta (persino l'Antartide), e appartengono a un'ampia gamma di professioni sanitarie, di servizi alla persona e di formazione delle prestazioni.",
  },
  distributors: {
    question: 'Dove si trovano i nostri distributori?',
    answer:
      "I nostri distributori si trovano in Asia, Australia, Europa, Nord America e Sud America; alcuni di essi offrono anche formazione e competenza nell'analisi del comportamento respiratorio e nel CapnoLearning®.",
  },
}

export default it
