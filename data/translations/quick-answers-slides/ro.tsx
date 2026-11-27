import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// Romanian translations. Only ids present here override the English base —
// see getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const ro: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'Ce este CapnoLearning®?',
    paragraphs: [
      'CapnoLearning® este un program de învățare bazat pe analiza comportamentului respirator, care reunește fiziologia respiratorie, capnografia educațională și știința comportamentală pentru a învăța comportamente și obiceiuri respiratorii care optimizează respirația.',
    ],
  },
  capnogo: {
    question: 'Ce este CapnoGO™?',
    paragraphs: [
      'CapnoGO™ este o tehnologie purtabilă revoluționară — hardware și software împreună — care face posibil CapnoLearning® într-o gamă largă de circumstanțe și activități diverse ale vieții, mentale și fizice. Oferă o trusă de instrumente extraordinar de eficientă pentru identificarea, editarea, gestionarea și învățarea obiceiurilor respiratorii, inclusiv renunțarea la obiceiurile proaste care compromit respirația și au efecte imediate, profunde, subtile, pe termen lung și adesea insidioase asupra sănătății și performanței.',
      'Constă din CapnoHeadset™ cu CapnoSensor-ul său electronic, CapnoSoftware™ (computere, telefoane mobile, tablete) și CapnoDatabase™ (în Cloud). Face mult mai mult decât să ofere informații interesante și importante despre respirație; oferă soluții comportamentale în timp real pentru învățarea obiceiurilor și comportamentelor respiratorii care optimizează respirația.',
    ],
  },
  'who-for': {
    question: 'Pentru cine este CapnoGO™?',
    paragraphs: [
      'CapnoGO™ include aplicații personale, profesionale și organizaționale pentru o gamă largă de public educat, cu un interes serios pentru știința respirației, incluzând atât practicienii, CÂT ȘI clienții acestora, împreună sau independent: antrenori sportivi, traineri corporativi, consilieri, echipe de prim ajutor, antrenori personali, educatori în domeniul sănătății, practicieni din domeniul sănătății, furnizori de servicii umane, profesioniști în sănătate mintală, consultanți de performanță, specialiști în autoajutorare (de exemplu, yoga, meditație) și profesori.',
    ],
  },
  module: {
    question: 'Ce este un Modul CapnoGO™?',
    paragraphs: [
      'CapnoSoftware™, în combinație cu CapnoDatabase™, constă dintr-o colecție cuprinzătoare și personalizabilă de 12 Module de aplicații software pentru utilizare pe computere PC și Apple, tablete și telefoane mobile, care împreună oferă numeroase capacități extinse pentru analiza comportamentului respirator și educația CapnoLearning®.',
    ],
  },
  system: {
    question: 'Ce este un CapnoSystem™?',
    paragraphs: [
      'Configurațiile specifice de Module CapnoSoftware™ sunt CapnoSystems™. Sistemele pot fi personalizate de clienți sau achiziționate ca Sisteme preconfigurate, după cum urmează:',
      'CapnoGO™ Basic: $995.00 — pentru oricine este interesat de propria respirație, inclusiv pentru a învăța autoconștientizarea, autoexplorarea și autoreglarea respirației (AER)',
      'CapnoSystem™ Advanced: $1,745.00 — pentru practicieni independenți și utilizatori care doresc mai multă utilitate, inclusiv furnizarea de servicii de învățare a respirației pentru a-i ajuta pe alții',
      'CapnoSystem™ Professional System: $2,495.00 — pentru organizații care oferă servicii de învățare a respirației, unde gestionarea oamenilor, activităților și tehnologiei este esențială',
      'CapnoSystem™ Group (2 până la 6 instrumente): $1,745 fiecare — pentru observarea simultană a până la șase clienți în timpul sesiunilor de instruire, învățare și demonstrație',
    ],
  },
  'right-system': {
    question: 'Care este CapnoSystem™-ul potrivit pentru mine?',
    paragraphs: [
      'Dacă oricare dintre următoarele caracteristici/funcții vi se par familiare, vă recomandăm un CapnoSystem™ Professional.',
      '• Un sistem cuprinzător pentru gestionarea serviciilor respiratorii pare ideal.',
      '• Plănuim să folosim mai multe instrumente în afacerea noastră, de exemplu, într-un centru de fitness.',
      '• Mai mult de un practician va folosi CapnoGO™.',
      '• Plănuim să colectăm date pe teren, nu doar la sediu.',
      '• Clienții vor avea nevoie de propriile date de autentificare pentru a-și vedea datele și rapoartele.',
      '• Plănuim să închiriem instrumente CapnoGO™ clienților.',
      '• Personalizarea și automatizarea rapoartelor de date este importantă pentru noi.',
      '• Este esențial să putem crea rapoarte de date offline, nu doar în Cloud.',
      '• Formularele de interviu integrate pentru clienți și traineri ne-ar fi de folos.',
      '• Vom folosi CapnoGO™ în scopuri de cercetare.',
      '• Lucrul multimodal, adică EMG și HRV, este esențial pentru serviciile noastre.',
      '• Lucrul în grup cu mai mulți clienți și instrumente se potrivește modelului nostru de servicii.',
    ],
  },
  sensor: {
    question: 'Ce este CapnoSensor™?',
    paragraphs: [
      'CapnoSensor este un microsenzor de unică folosință. Acest CapnoSensor™ se conectează la CapnoHeadset™ printr-un fir plat îngust și flexibil, fixat magnetic, și este înlocuibil în câteva secunde, atunci când este necesar sau dorit. Dacă instrumentul dumneavoastră este decalibrat sau semnalul de CO₂ pare să fie citit incorect, aruncați senzorul și înlocuiți-l cu altul.',
    ],
  },
  warranty: {
    question: 'Care este garanția CapnoGO™?',
    paragraphs: [
      'Garanțiile se aplică pentru CapnoGO Headset™. Garanțiile NU includ CapnoSensors™, care sunt considerate consumabile și nu fac parte din instrument.',
      'Garanția standard CapnoGO este valabilă timp de un an și include piese, manoperă și expediere de retur, dacă este solicitată de producător, Better Physiology Ltd. Garanția se activează la data expedierii CapnoGO.',
      'Este disponibil și un program de garanție extinsă pentru $145.00.',
    ],
  },
  'customer-help': {
    question: 'Cum obțin ajutor ca și client?',
    paragraphs: [
      'Vă oferim un site web de asistență pentru clienți (www.capno.us) special pentru dumneavoastră!',
      'Vă oferim acces la servicii care variază de la AI multilingvă și buletine informative, la programe de instruire și sesiuni de consultanță personală.',
    ],
  },
  'learn-capnolearning': {
    question: 'Cum învăț să practic CapnoLearning®?',
    paragraphs: [
      'Dacă sunteți un utilizator personal, o versiune PDF a cărții CapnoLearning: An Introductory Guide este oferită tuturor clienților.',
      'Dacă sunteți un practician care oferă servicii respiratorii, accesați www.bp.edu sau faceți clic aici pentru o broșură. Professional School of Behavioral Health Sciences oferă un program de certificare în CapnoLearning®.',
    ],
  },
}

export default ro
