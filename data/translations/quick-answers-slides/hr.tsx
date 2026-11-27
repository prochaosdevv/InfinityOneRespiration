import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// Croatian translations. Only ids present here override the English base —
// see getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const hr: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'Što je CapnoLearning®?',
    paragraphs: [
      'CapnoLearning® je program učenja temeljen na analizi ponašanja pri disanju koji povezuje respiratornu fiziologiju, edukativnu kapnografiju i bihevioralnu znanost radi učenja ponašanja i navika disanja koje optimiziraju disanje.',
    ],
  },
  capnogo: {
    question: 'Što je CapnoGO™?',
    paragraphs: [
      'CapnoGO™ je revolucionarna nosiva tehnologija — hardver i softver zajedno — koja omogućuje CapnoLearning® u širokom rasponu različitih životnih okolnosti i aktivnosti, mentalnih i fizičkih. Nudi jedinstveno snažan skup alata za prepoznavanje, uređivanje, upravljanje i učenje navika disanja, uključujući odvikavanje od loših navika koje narušavaju disanje i imaju trenutačne, duboke, suptilne, dugoročne i često podmukle učinke na zdravlje i uspješnost.',
      'Sastoji se od CapnoHeadset™-a s njegovim elektroničkim CapnoSensorom, CapnoSoftware™-a (računala, mobiteli, tableti) i CapnoDatabase™-a (u oblaku). Nudi mnogo više od zanimljivih i važnih informacija o disanju; pruža bihevioralna rješenja u stvarnom vremenu za učenje navika i ponašanja pri disanju koja optimiziraju disanje.',
    ],
  },
  'who-for': {
    question: 'Za koga je namijenjen CapnoGO™?',
    paragraphs: [
      'CapnoGO™ obuhvaća osobne, profesionalne i organizacijske primjene za širok raspon obrazovane publike sa ozbiljnim interesom za znanost o disanju, uključujući i stručnjake I njihove klijente, zajedno i neovisno: sportske trenere, korporativne trenere, savjetnike, hitne službe, osobne trenere, zdravstvene edukatore, zdravstvene stručnjake, pružatelje socijalnih usluga, stručnjake za mentalno zdravlje, konzultante za uspješnost, stručnjake za samopomoć (npr. jogu, meditaciju) i nastavnike.',
    ],
  },
  module: {
    question: 'Što je CapnoGO™ modul?',
    paragraphs: [
      'CapnoSoftware™, u kombinaciji s CapnoDatabase™-om, sastoji se od sveobuhvatne i prilagodljive zbirke od 12 softverskih aplikacijskih modula za uporabu na PC i Apple računalima, tabletima i mobitelima, koji zajedno pružaju brojne opsežne mogućnosti za analizu ponašanja pri disanju i CapnoLearning® edukaciju.',
    ],
  },
  system: {
    question: 'Što je CapnoSystem™?',
    paragraphs: [
      'Specifične konfiguracije CapnoSoftware™ modula predstavljaju CapnoSystems™. Sustave korisnici mogu prilagoditi sami ili ih kupiti kao unaprijed konfigurirane sustave, kako slijedi:',
      'CapnoGO™ Basic: $995.00 — za sve koji su zainteresirani za vlastito disanje, uključujući učenje samosvijesti, samoistraživanja i samoregulacije disanja (AER)',
      'CapnoSystem™ Advanced: $1,745.00 — za samostalne stručnjake i korisnike koji žele veću korisnost, uključujući pružanje usluga učenja disanja radi pomoći drugima',
      'CapnoSystem™ Professional System: $2,495.00 — za organizacije koje nude usluge učenja disanja, gdje je upravljanje ljudima, aktivnostima i tehnologijom ključno',
      'CapnoSystem™ Group (2 do 6 instrumenata): $1,745 po instrumentu — za istovremeno promatranje do šest klijenata tijekom sesija obuke, učenja i demonstracije',
    ],
  },
  'right-system': {
    question: 'Koji je CapnoSystem™ pravi za mene?',
    paragraphs: [
      'Ako vam se bilo koja od sljedećih značajki/funkcija čini poznatom, preporučujemo CapnoSystem™ Professional.',
      '• Sveobuhvatan sustav za upravljanje uslugama disanja zvuči idealno.',
      '• Planiramo koristiti više instrumenata u našem poslovanju, npr. u fitness centru.',
      '• Više od jednog stručnjaka koristit će CapnoGO™.',
      '• Planiramo prikupljati podatke na terenu, ne samo na licu mjesta.',
      '• Klijentima će trebati vlastite prijave za pregled njihovih podataka i izvještaja.',
      '• Planiramo iznajmljivati CapnoGO™ instrumente klijentima.',
      '• Prilagođavanje i automatizacija izvještaja o podacima važni su nam.',
      '• Ključno je da možemo izraditi izvještaje o podacima offline, ne samo u oblaku.',
      '• Ugrađeni obrasci za intervjue za klijente i trenere bili bi nam korisni.',
      '• CapnoGO™ ćemo koristiti u istraživačke svrhe.',
      '• Multimodalni rad, tj. EMG i HRV, temeljni su za naše usluge.',
      '• Grupni rad s više klijenata i instrumenata odgovara našem modelu usluga.',
    ],
  },
  sensor: {
    question: 'Što je CapnoSensor™?',
    paragraphs: [
      'CapnoSensor je mikrosenzor za jednokratnu uporabu. Ovaj CapnoSensor™ spaja se na CapnoHeadset™ pomoću uskog, fleksibilnog, plosnatog kabela putem magneta i može se zamijeniti u nekoliko sekundi, kada je to potrebno ili poželjno. Ako je vaš instrument nekalibriran ili se čini da CO₂ signal pogrešno očitava, bacite senzor i zamijenite ga drugim.',
    ],
  },
  warranty: {
    question: 'Kakvo je jamstvo za CapnoGO™?',
    paragraphs: [
      'Jamstva vrijede za CapnoGO Headset™. Jamstva NE obuhvaćaju CapnoSensors™, koji se smatraju potrošnim materijalom, a ne dijelom instrumenta.',
      'Standardno jamstvo za CapnoGO vrijedi jednu godinu i uključuje dijelove, rad i povratnu dostavu ako to zahtijeva proizvođač, Better Physiology Ltd. Jamstvo se aktivira na datum otpreme CapnoGO uređaja.',
      'Dostupan je i program produženog jamstva za $145.00.',
    ],
  },
  'customer-help': {
    question: 'Kako mogu dobiti pomoć kao korisnik?',
    paragraphs: [
      'Pružamo web-stranicu korisničke podrške (www.capno.us) samo za vas!',
      'Pružamo vam pristup uslugama koje se kreću od višejezične umjetne inteligencije i informativnih izvještaja do programa obuke i osobnih konzultacija.',
    ],
  },
  'learn-capnolearning': {
    question: 'Kako naučiti prakticirati CapnoLearning®?',
    paragraphs: [
      'Ako ste osobni korisnik, svim korisnicima pruža se PDF verzija knjige CapnoLearning: An Introductory Guide.',
      'Ako ste stručnjak koji pruža usluge disanja, posjetite www.bp.edu ili kliknite ovdje za brošuru. Professional School of Behavioral Health Sciences nudi program certifikacije u CapnoLearning®-u.',
    ],
  },
}

export default hr
