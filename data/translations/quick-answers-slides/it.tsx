import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// Italian translations. Only ids present here override the English base —
// see getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const it: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: "Cos'è il CapnoLearning®?",
    paragraphs: [
      "Il CapnoLearning® è un programma di apprendimento basato sull'analisi del comportamento respiratorio che unisce fisiologia respiratoria, capnografia educativa e scienze comportamentali per apprendere comportamenti e abitudini respiratorie che ottimizzano la respirazione.",
    ],
  },
  capnogo: {
    question: "Cos'è il CapnoGO™?",
    paragraphs: [
      "Il CapnoGO™ è una tecnologia indossabile rivoluzionaria — hardware e software insieme — che rende possibile il CapnoLearning® in un'ampia varietà di circostanze e attività della vita quotidiana, mentali e fisiche. Offre una cassetta degli attrezzi straordinariamente potente per identificare, modificare, gestire e apprendere le abitudini respiratorie, incluso il disimparare le cattive abitudini che compromettono la respirazione e hanno effetti immediati, profondi, sottili, a lungo termine e spesso insidiosi sulla salute e sulle prestazioni.",
      "È costituito dal CapnoHeadset™ con il suo CapnoSensor elettronico, dal CapnoSoftware™ (computer, cellulari, tablet) e dal CapnoDatabase™ (nel Cloud). Fa molto di più che fornire informazioni interessanti e importanti sulla respirazione: offre soluzioni comportamentali in tempo reale per apprendere abitudini e comportamenti respiratori che ottimizzano la respirazione.",
    ],
  },
  'who-for': {
    question: 'A chi è destinato il CapnoGO™?',
    paragraphs: [
      "Il CapnoGO™ include applicazioni personali, professionali e organizzative per un'ampia gamma di pubblici qualificati con un serio interesse per la scienza della respirazione, inclusi sia i professionisti CHE i loro clienti, insieme o separatamente: allenatori sportivi, formatori aziendali, consulenti, soccorritori, personal trainer, educatori sanitari, professionisti sanitari, operatori dei servizi alla persona, professionisti della salute mentale, consulenti delle prestazioni, specialisti di auto-aiuto (ad es. yoga, meditazione) e insegnanti.",
    ],
  },
  module: {
    question: "Cos'è un Modulo CapnoGO™?",
    paragraphs: [
      "Il CapnoSoftware™, in combinazione con il CapnoDatabase™, è costituito da una raccolta completa e personalizzabile di 12 Moduli applicativi software per l'uso con computer PC e Apple, tablet e cellulari, che insieme offrono numerose funzionalità ad ampio raggio per l'analisi del comportamento respiratorio e la formazione CapnoLearning®.",
    ],
  },
  system: {
    question: "Cos'è un CapnoSystem™?",
    paragraphs: [
      'Configurazioni specifiche dei Moduli CapnoSoftware™ costituiscono i CapnoSystems™. I sistemi possono essere personalizzati dai clienti oppure acquistati come Sistemi preconfigurati, come segue:',
      "CapnoGO™ Basic: $995.00 — per chiunque sia interessato alla propria respirazione, incluso l'apprendimento dell'auto-consapevolezza, dell'auto-esplorazione e dell'auto-regolazione respiratoria (AER)",
      'CapnoSystem™ Advanced: $1.745,00 — per professionisti individuali e utenti che desiderano maggiore utilità, incluso offrire servizi di apprendimento respiratorio per aiutare gli altri',
      'CapnoSystem™ Professional System: $2.495,00 — per organizzazioni che offrono servizi di apprendimento respiratorio, dove è essenziale gestire persone, attività e tecnologia',
      'CapnoSystem™ Group (da 2 a 6 strumenti): $1.745 ciascuno — per l\'osservazione simultanea di un massimo di sei clienti durante sessioni di formazione, apprendimento e dimostrazione',
    ],
  },
  'right-system': {
    question: 'Qual è il CapnoSystem™ giusto per me?',
    paragraphs: [
      'Se un qualsiasi numero delle seguenti caratteristiche/funzioni ti sembra pertinente, ti consigliamo un CapnoSystem™ Professional.',
      '• Un sistema completo per la gestione dei servizi respiratori sembra ideale.',
      '• Prevediamo di utilizzare più strumenti nella nostra attività, ad es. in un centro fitness.',
      '• Più di un professionista utilizzerà il CapnoGO™.',
      '• Prevediamo di raccogliere dati sul campo, non solo in sede.',
      '• I clienti avranno bisogno di accessi propri per visualizzare i loro dati e report.',
      '• Prevediamo di noleggiare strumenti CapnoGO™ ai clienti.',
      '• Personalizzare e automatizzare i report dei dati è importante per noi.',
      '• È essenziale poter creare report dei dati offline, non solo nel Cloud.',
      '• Moduli di intervista integrati per clienti e formatori ci sarebbero utili.',
      '• Utilizzeremo il CapnoGO™ per scopi di ricerca.',
      '• Il lavoro multimodale, cioè EMG e HRV, è basilare per i nostri servizi.',
      '• Il lavoro di gruppo con più clienti e strumenti si adatta al nostro modello di servizio.',
    ],
  },
  sensor: {
    question: "Cos'è il CapnoSensor™?",
    paragraphs: [
      "Il CapnoSensor è un microsensore monouso. Questo CapnoSensor™ si collega al CapnoHeadset™ tramite un cavo piatto stretto e flessibile, fissato magneticamente, ed è sostituibile in pochi secondi quando necessario o desiderato. Se lo strumento risulta scalibrato o il segnale di CO₂ non sembra essere letto correttamente, gettare il sensore e sostituirlo con un altro.",
    ],
  },
  warranty: {
    question: 'Qual è la garanzia del CapnoGO™?',
    paragraphs: [
      'Le garanzie riguardano il CapnoGO Headset™. Le garanzie NON includono i CapnoSensors™, considerati materiali di consumo e non parte dello strumento.',
      'La garanzia standard del CapnoGO ha una durata di un anno e include parti, manodopera e spedizione di reso qualora richiesta dal produttore, Better Physiology Ltd. La garanzia si attiva dalla data di spedizione del CapnoGO.',
      'È inoltre disponibile un programma di Garanzia Estesa al costo di $145,00.',
    ],
  },
  'customer-help': {
    question: 'Come posso ricevere assistenza come cliente?',
    paragraphs: [
      'Mettiamo a disposizione un sito web di assistenza clienti (www.capno.us) pensato apposta per te!',
      "Ti offriamo l'accesso a servizi che spaziano dall'IA multilingue e da report informativi a programmi di formazione e sessioni di consulenza personale.",
    ],
  },
  'learn-capnolearning': {
    question: 'Come posso imparare a praticare il CapnoLearning®?',
    paragraphs: [
      'Se sei un utente privato, a tutti i clienti viene fornita una versione PDF del libro CapnoLearning: An Introductory Guide.',
      'Se sei un professionista che offre servizi respiratori, visita www.bp.edu oppure clicca qui per una brochure. La Professional School of Behavioral Health Sciences offre un programma di certificazione in CapnoLearning®.',
    ],
  },
}

export default it
