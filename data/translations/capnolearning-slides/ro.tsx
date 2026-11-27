import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Abdominale', 'greață, vărsături, crampe, balonare'],
  ['Autonom-stres', 'oboseală acută, oboseală cronică, durere de cap, dureri musculare, slăbiciune'],
  ['Cardiovasculare', 'palpitații, tahicardie, aritmii, simptome de angină, anomalii ECG'],
  ['Cognitive', 'deficit de atenție, dificultăți de învățare, memorie slabă, ceață mentală, incapacitate de a gândi'],
  ['Conștiență', 'disociere, schimbare de stare, amețeală, leșin, confuzie, halucinații'],
  ['Emoționale', 'anxietate, furie, frică, panică, fobie, îngrijorare, plâns, dispoziție scăzută'],
  ['Mișcare', 'coordonare diminuată, timp de reacție, echilibru, judecată perceptivă'],
  ['Performanță', 'apnee în somn, insomnie, anxietate, repetiție mentală, concentrare, rezistență, funcție musculară, oboseală, durere'],
  ['Periferice', 'furnicături, amorțeală, tremor, spasme musculare, frisoane, senzație de frig, transpirație'],
  ['Psihologice', 'schimbări ale personalității, stimei de sine, memoriei, emoției, gândirii'],
  ['Respiratorii', 'lipsă de aer, rezistență a căilor respiratorii, constricție bronșică, simptome de astm'],
  ['Senzoriale', 'vedere încețoșată, sunetul pare îndepărtat, prag de durere redus, dishabituare, gură uscată'],
  ['Mușchi scheletici', 'tetanie, hiperreflexie, spasme, slăbiciune, oboseală, durere, dificultate la înghițire'],
  ['Mușchi netezi', 'vasoconstricție cerebrală, coronariană, bronșică, intestinală, oculară, splahnică și placentară'],
]

const ro: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Comportamentul Respirator',
    body: (
      <TextSlide
        title="Comportamentul Respirator"
        paragraphs={[
          'Respirația este un subiect mult mai amplu decât ți-ai fi putut imagina vreodată. Este vorba despre mult mai mult decât mecanica simplă, care poate fi bună sau nu foarte bună, de exemplu, respirația cu diafragma sau nu. Este vorba despre mult mai mult decât intrarea oxigenului și eliminarea dioxidului de carbon. Concentrarea exclusiv pe tehnici de respirație pentru a te simți mai bine, de exemplu, respirația lentă pentru relaxare, ignoră rolul enorm al respirației ca și comportament în sănătate și performanță.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Obiceiuri Respiratorii',
    body: (
      <TextSlide
        title="Obiceiuri Respiratorii"
        italicBody
        citation="journal"
        paragraphs={[
          'Toți avem obiceiuri respiratorii, dintre care unele pot compromite respirația, atunci când mecanica respirației nu mai este aliniată cu chimia respiratorie. Efectele lor asupra fiziologiei pot fi profunde, ducând la simptome fizice debilitante, schimbări psihologice și deficite de performanță. Din păcate, obiceiurile care compromit respirația sunt rareori identificate, efectele lor fiind atribuite în mod eronat altor cauze, iar soluțiile fiind de natură prescriptivă, concentrate pe simptome mai degrabă decât pe cauze, de exemplu, tehnici de relaxare. Înțelegerea respirației ca și comportament, guvernat atât de principii fiziologice, cât și comportamentale, pune aceste deficiențe în perspectivă și oferă soluții bazate pe analiza comportamentului respirator.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Obiceiuri Bune, Rele',
    body: (
      <TextSlide
        title="Obiceiuri Bune, Rele"
        italicBody
        citation="book"
        paragraphs={[
          'Respirația este comportament și este determinată psihologic, nu doar fizic. Aceasta înseamnă că toți învățăm obiceiuri respiratorii, atât rele, cât și bune. Respirația bună optimizează respirația și echilibrează fiziologia acido-bazică. Aceasta necesită un management reflex de precizie al CO₂ din sânge (și din alte locuri) care reglează pH-ul corpului din moment în moment. Obiceiurile respiratorii proaste compromit această fiziologie și pot declanșa rezultate insidios de debilitante, de exemplu, un atac de panică. Obiceiurile respiratorii bune pot optimiza această fiziologie și pot îmbunătăți sănătatea și performanța, atât imediat, cât și pe termen lung, de exemplu, o prezentare publică reușită.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Respirație Compromisă',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Respirație Compromisă</h2>
        <div className="space-y-4">
          <p>
            Statisticile sugerează că zeci de milioane de oameni din întreaga lume suferă de
            simptomele și deficitele profunde și greșit înțelese ale obiceiurilor respiratorii care
            compromit respirația.
          </p>
          <p>
            Această afectare este în principal rezultatul{' '}
            <strong className="italic text-[rgb(77,0,77)]">hipocapniei comportamentale</strong>, un
            deficit de dioxid de carbon (CO₂) provocat de obiceiuri respiratorii de tip cerc vicios.
          </p>
          <p>
            Datele din sondaje sugerează că aceasta reprezintă 60% din intervențiile de ambulanță în
            marile orașe din SUA și simptome și deficite inexplicabile la până la 25% din populația
            SUA.
          </p>
          <p>
            Din păcate, aceste obiceiuri sunt rareori identificate de practicieni, efectele lor
            fiind atribuite eronat altor cauze, iar soluțiile fiind majoritar prescriptive,
            concentrate pe simptome mai degrabă decât pe cauze.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Hipocapnia Comportamentală',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Hipocapnia Comportamentală</h2>
        <p className="font-bold text-gray-900 mb-3">Efecte asupra Sănătății și Performanței</p>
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
    label: 'Psihofiziologia Respirației',
    body: (
      <TextSlide
        title="Psihofiziologia Respirației"
        italicBody
        citation="journal"
        paragraphs={[
          'Relația dintre respirația voluntară și respirația reflexă, dintre mecanică și chimie, nu poate fi apreciată pe deplin fără a înțelege natura psihologică a fiziologiei în sine. Respirația, la fel ca orice alt comportament, este motivată și se schimbă în funcție de rezultatele sale. Respirația nu este pur și simplu o automatizare mecanică a fiziologiei, care poate fi manipulată conștient în numele auto-ajutorării. Este, de fapt, mult mai mult decât atât. Manipularea fiziologiei respiratorii cu intenții bune, fără a ține cont de natura sa psihologică, nu face dreptate bogăției și complexității respirației.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Respirație Voluntară și Reflexă',
    body: (
      <TextSlide
        title="Respirație Voluntară și Reflexă"
        italicBody
        citation="book"
        paragraphs={[
          'Respirația voluntară și respirația reflexă nu sunt același lucru. Respirația voluntară este comportament. Respirația reflexă este involuntară. Obiceiurile respiratorii funcționează în baza declanșatorilor lor, a motivației și a rezultatelor psihologice. Atunci când aceste obiceiuri nu sunt aliniate cu chimia respiratorie, apar probleme - multe. Obiceiurile tale lucrează pentru tine sau împotriva ta? Cum te afectează? Ce poți face în privința lor? Din păcate, există multe neînțelegeri despre modul în care se relaționează respirația voluntară și cea reflexă, ceea ce dă naștere unor tehnici greșit orientate de auto-ajutorare respiratorie, practicate pretutindeni.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Analiza Comportamentului Respirator',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Analiza Comportamentului Respirator</h2>
        <p>
          <strong className="italic text-gray-900">Analiza comportamentului respirator</strong>{' '}
          reunește fiziologia, psihologia și tehnologia pentru a crea instrumente puternice pentru
          identificarea obiceiurilor respiratorii bune și rele, pentru a învăța să dezactivezi
          obiceiurile care compromit competența fizică și mentală și pentru a învăța noi obiceiuri
          respiratorii care promovează sănătatea și performanța. Înțelegerea respirației ca și
          comportament face acest lucru posibil.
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
          <strong className="italic text-gray-900">CapnoLearning</strong> integrează principiile
          analizei comportamentului respirator cu biofeedback-ul CO₂ pentru a identifica, ajusta,
          gestiona, dezvăța și învăța obiceiuri respiratorii care{' '}
          <strong className="italic text-gray-900">afectează respirația</strong>. Oferă soluții
          comportamentale pentru învățarea unor obiceiuri respiratorii de auto-reglare care
          abordează respirația, hipocapnia comportamentală și efectele acestora asupra optimizării
          respirației și performanței.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Educație',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Educație</h2>

        <h4 className="font-bold text-gray-900 mb-3">Aplicații Personale</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Carte:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">O versiune PDF este inclusă împreună cu CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Software:</strong> Modulul CapnoGO™:{' '}
            <strong className="text-gray-900">Practicums</strong>, unul dintre cele 10 module
            disponibile pentru achiziționare de la Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Folosește Modulul în combinație cu cartea.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Curs academic:</strong>{' '}
            <em>CapnoLearning®</em>, un curs online automatizat oferit de Professional School of
            Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Accesează{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              pentru a te înscrie.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Aplicații Profesionale</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Certificare:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, oferită de Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Accesează{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              pentru a te înscrie.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Diplomă profesională:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, oferită de Professional School of Behavioral
            Health Sciences.{' '}
            <strong className="text-gray-900">
              Accesează{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              pentru a afla mai multe.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default ro
