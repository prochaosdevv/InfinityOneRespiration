import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Tráviace', 'nevoľnosť, vracanie, kŕče, nadúvanie'],
  ['Autonómne - stres', 'akútna únava, chronická únava, bolesť hlavy, bolesť svalov, slabosť'],
  ['Kardiovaskulárne', 'búšenie srdca, tachykardia, arytmie, príznaky podobné angíne pectoris, abnormality EKG'],
  ['Kognitívne', 'porucha pozornosti, ťažkosti s učením, zlá pamäť, mozgová hmla, neschopnosť myslieť'],
  ['Vedomie', 'disociácia, zmena stavu vedomia, závraty, mdloby, zmätenosť, halucinácie'],
  ['Emocionálne', 'úzkosť, hnev, strach, panika, fóbia, obavy, starosti, plačlivosť, znížená nálada'],
  ['Pohybové', 'znížená koordinácia, predĺžená reakčná doba, zhoršená rovnováha, zhoršené vnímanie a úsudok'],
  ['Výkonnostné', 'spánkové apnoe, nespavosť, úzkosť, mentálny nácvik, koncentrácia, vytrvalosť, svalová funkcia, únava, bolesť'],
  ['Periférne', 'mravčenie, necitlivosť, tras, zášklby, triaška, pocit chladu, potenie'],
  ['Psychologické', 'zmeny osobnosti, sebavedomia, pamäti, emócií, myslenia'],
  ['Dýchacie', 'dýchavičnosť, zvýšený odpor dýchacích ciest, zúženie priedušiek, príznaky podobné astme'],
  ['Zmyslové', 'rozmazané videnie, pocit vzdialenosti zvuku, znížený prah bolesti, znížená habituácia, sucho v ústach'],
  ['Kostrové svaly', 'tetánia, hyperreflexia, kŕče, slabosť, únava, bolesť, ťažkosti s prehĺtaním'],
  ['Hladké svaly', 'stiahnutie ciev v mozgu, koronárnych artériách, prieduškách, črevách, očiach, vnútorných orgánoch a placente'],
]

const sk: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Dychové Správanie',
    body: (
      <TextSlide
        title="Dychové Správanie"
        paragraphs={[
          'Dýchanie je oveľa širšia téma, než ste si možno kedy predstavovali. Nejde len o jednoduchú mechaniku, ktorá môže byť dobrá alebo menej dobrá, napríklad či dýchate bránicou, alebo nie. Nejde ani len o príjem kyslíka a výdaj oxidu uhličitého. Zameriavať sa iba na dychové techniky pre lepší pocit, napríklad pomalé dýchanie na relaxáciu, znamená prehliadať obrovskú úlohu dýchania ako správania pre zdravie a výkonnosť.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Dychové Návyky',
    body: (
      <TextSlide
        title="Dychové Návyky"
        italicBody
        citation="journal"
        paragraphs={[
          'Všetci máme dychové návyky, z ktorých niektoré môžu narúšať dýchaciu funkciu, keď sa dychová mechanika dostane do nesúladu s dychovou chémiou. Ich vplyv na fyziológiu môže byť zásadný a vedie k oslabujúcim telesným príznakom, psychologickým zmenám a poklesu výkonnosti. Návyky, ktoré narúšajú dýchanie, sa bohužiaľ len zriedka správne rozpoznajú, ich účinky sa mylne pripisujú iným príčinám a ich riešenia mávajú skôr preskriptívny charakter, zameraný na príznaky, nie na príčiny, napríklad relaxačné techniky. Chápanie dýchania ako správania, riadeného tak fyziologickými, ako aj behaviorálnymi princípmi, stavia tieto nedostatky do správnej perspektívy a ponúka riešenia založené na analýze dychového správania.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Dobré, Zlé Návyky',
    body: (
      <TextSlide
        title="Dobré, Zlé Návyky"
        italicBody
        citation="book"
        paragraphs={[
          'Dýchanie je správanie a je riadené psychologicky, nielen fyzicky. To znamená, že si všetci osvojujeme dychové návyky, zlé aj dobré. Dobré dýchanie optimalizuje dýchaciu funkciu a vyvažuje acidobázickú fyziológiu. Vyžaduje presnú reflexnú reguláciu CO₂ v krvi (a inde), ktorá z okamihu na okamih reguluje pH tela. Zlé dychové návyky narúšajú túto fyziológiu a môžu nenápadne spustiť oslabujúce následky, napríklad záchvat paniky. Dobré dychové návyky môžu túto fyziológiu optimalizovať a zlepšiť zdravie aj výkonnosť, a to jednak okamžite, jednak dlhodobo, napríklad pri úspešnej verejnej prezentácii.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Narušené Dýchanie',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Narušené Dýchanie</h2>
        <div className="space-y-4">
          <p>
            Štatistiky naznačujú, že desiatky miliónov ľudí na celom svete trpia hlbokými a často
            nepochopenými príznakmi a poruchami spôsobenými dychovými návykmi, ktoré narúšajú dýchanie.
          </p>
          <p>
            Toto narušenie je primárne dôsledkom{' '}
            <strong className="italic text-[rgb(77,0,77)]">behaviorálnej hypokapnie</strong>, teda
            nedostatku oxidu uhličitého (CO₂), ktorý spôsobujú dychové návyky fungujúce ako začarovaný kruh.
          </p>
          <p>
            Prieskumy naznačujú, že tvorí 60 % výjazdov sanitiek vo veľkých amerických mestách a je
            príčinou nevysvetliteľných príznakov a porúch až u 25 % populácie USA.
          </p>
          <p>
            Tieto návyky bohužiaľ odborníci len zriedka rozpoznajú, ich účinky sa mylne pripisujú iným
            príčinám a ich riešenia majú väčšinou preskriptívny charakter so zameraním na príznaky, nie
            na príčiny.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Behaviorálna Hypokapnia',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Behaviorálna Hypokapnia</h2>
        <p className="font-bold text-gray-900 mb-3">Vplyv na Zdravie a Výkonnosť</p>
        <ul className="space-y-1.5 text-sm text-left">
          {hypocapniaEffects.map(([label, text]) => (
            <li key={label}>
              • {label}: {text}
            </li>
          ))}
        </ul>
        <JournalCitation />
      </div>
    ),
  },
  'breathing-psychophysiology': {
    label: 'Psychofyziológia Dýchania',
    body: (
      <TextSlide
        title="Psychofyziológia Dýchania"
        italicBody
        citation="journal"
        paragraphs={[
          'Vzťah medzi vedomým dýchaním a reflexným dýchaním, medzi mechanikou a chémiou, nemožno plne pochopiť bez porozumenia psychologickej povahe samotnej fyziológie. Dýchanie, rovnako ako akékoľvek iné správanie, je motivované a mení sa v závislosti od svojich dôsledkov. Dýchanie nie je len bezmyšlienkovitá automatizácia fyziológie, ktorú by bolo možné vedome ovládať v mene svojpomoci. V skutočnosti je toho oveľa viac. Iba ovplyvňovanie dychovej fyziológie s dobrým úmyslom, bez ohľadu na jej psychologickú povahu, nerobí spravodlivosť bohatosti a zložitosti dýchania.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Vedomé Dýchanie a Reflexné Dýchanie',
    body: (
      <TextSlide
        title="Vedomé Dýchanie a Reflexné Dýchanie"
        italicBody
        citation="book"
        paragraphs={[
          'Vedomé dýchanie a reflexné dýchanie nie sú to isté. Vedomé dýchanie je správanie. Reflexné dýchanie je reflexné. Dychové návyky fungujú na základe svojich spúšťačov, motivácie a psychologických dôsledkov. Keď tieto návyky nie sú v súlade s dychovou chémiou, vznikajú problémy - a nemálo. Fungujú vaše návyky vo váš prospech, alebo proti vám? Ako vás ovplyvňujú? Čo s tým môžete urobiť? Bohužiaľ existuje mnoho nedorozumení ohľadom toho, ako spolu vedomé a reflexné dýchanie súvisia, čo vedie k zavádzajúcim dychovým technikám svojpomoci, ktoré sa všade praktizujú.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Analýza Dychového Správania',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Analýza Dychového Správania</h2>
        <p>
          <strong className="italic text-gray-900">Analýza dychového správania</strong> spája fyziológiu,
          psychológiu a technológiu a vytvára tak silné nástroje na rozpoznávanie dobrých a zlých dychových
          návykov, na učenie sa odbúravať návyky, ktoré narúšajú fyzickú a psychickú výkonnosť, a na
          osvojovanie si nových dychových návykov, ktoré podporujú zdravie a výkonnosť. Chápanie dýchania ako
          správania to umožňuje.
        </p>
      </div>
    ),
  },
  capnolearning: {
    label: 'CapnoLearning®',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold italic text-[rgb(77,0,77)] mb-6 text-center">CapnoLearning®</h2>
        <p>
          <strong className="italic text-gray-900">CapnoLearning</strong> integruje princípy analýzy
          dychového správania s biofeedbackom CO₂, aby bolo možné identifikovať, upravovať, riadiť, odnaučiť
          sa a naučiť sa dychové návyky, ktoré{' '}
          <strong className="italic text-gray-900">ovplyvňujú dýchanie</strong>. Ponúka behaviorálne riešenia
          na osvojenie si dychových návykov sebariadenia, ktoré sa zaoberajú dýchaním, behaviorálnou
          hypokapniou a ich vplyvom na optimalizáciu dýchania a výkonnosti.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Vzdelávanie',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Vzdelávanie</h2>

        <h4 className="font-bold text-gray-900 mb-3">Osobné Využitie</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Kniha:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">PDF verzia je súčasťou dodávky CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Softvér:</strong> Modul CapnoGO™:{' '}
            <strong className="text-gray-900">Practicums</strong>, jeden z 10 modulov dostupných na kúpu od
            Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Modul používajte v kombinácii s knihou.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Akademický kurz:</strong>{' '}
            <em>CapnoLearning®</em>, automatizovaný online kurz ponúkaný inštitúciou Professional School of
            Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Registrujte sa na{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              .
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Profesionálne Využitie</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Certifikácia:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, ponúkaná inštitúciou Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Registrujte sa na{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              .
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Profesijný diplom:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, ponúkaný inštitúciou Professional School of Behavioral
            Health Sciences.{' '}
            <strong className="text-gray-900">
              Viac informácií na{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              .
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default sk
