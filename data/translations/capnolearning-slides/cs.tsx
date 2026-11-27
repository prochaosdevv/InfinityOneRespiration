import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Trávicí', 'nevolnost, zvracení, křeče, nadýmání'],
  ['Autonomní - stres', 'akutní únava, chronická únava, bolest hlavy, bolest svalů, slabost'],
  ['Kardiovaskulární', 'bušení srdce, tachykardie, arytmie, příznaky podobné angině pectoris, abnormality EKG'],
  ['Kognitivní', 'porucha pozornosti, potíže s učením, špatná paměť, mozková mlha, neschopnost myslet'],
  ['Vědomí', 'disociace, změna stavu vědomí, závratě, mdloby, zmatenost, halucinace'],
  ['Emoční', 'úzkost, hněv, strach, panika, fobie, obavy, starosti, plačtivost, snížená nálada'],
  ['Pohybové', 'snížená koordinace, prodloužená reakční doba, zhoršená rovnováha, zhoršené vnímání a úsudek'],
  ['Výkonnostní', 'spánková apnoe, nespavost, úzkost, mentální nácvik, koncentrace, vytrvalost, svalová funkce, únava, bolest'],
  ['Periferní', 'brnění, necitlivost, třes, záškuby, zimnice, pocit chladu, pocení'],
  ['Psychologické', 'změny osobnosti, sebevědomí, paměti, emocí, myšlení'],
  ['Dýchací', 'dušnost, zvýšený odpor dýchacích cest, zúžení průdušek, příznaky podobné astmatu'],
  ['Smyslové', 'rozmazané vidění, pocit vzdálenosti zvuku, snížený práh bolesti, snížená habituace, sucho v ústech'],
  ['Kosterní svaly', 'tetanie, hyperreflexie, křeče, slabost, únava, bolest, potíže s polykáním'],
  ['Hladké svaly', 'stažení cév v mozku, koronárních tepnách, průduškách, střevech, očích, vnitřních orgánech a placentě'],
]

const cs: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Dechové Chování',
    body: (
      <TextSlide
        title="Dechové Chování"
        paragraphs={[
          'Dýchání je mnohem širší téma, než jste si možná kdy představovali. Nejde jen o prostou mechaniku, která může být dobrá nebo méně dobrá, například zda dýcháte bránicí, nebo ne. Nejde ani jen o příjem kyslíku a výdej oxidu uhličitého. Zaměřovat se pouze na dechové techniky pro lepší pocit, například pomalé dýchání pro relaxaci, znamená přehlížet obrovskou roli dýchání jakožto chování pro zdraví a výkonnost.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Dechové Návyky',
    body: (
      <TextSlide
        title="Dechové Návyky"
        italicBody
        citation="journal"
        paragraphs={[
          'Všichni máme dechové návyky, z nichž některé mohou narušovat dýchací funkci, kdy se dechová mechanika dostane do nesouladu s dechovou chemií. Jejich dopady na fyziologii mohou být zásadní a vedou k oslabujícím tělesným příznakům, psychologickým změnám a poklesu výkonnosti. Návyky, které narušují dýchání, se bohužel jen zřídka správně rozpoznají, jejich účinky se mylně přisuzují jiným příčinám a jejich řešení mívají spíše preskriptivní charakter, zaměřený na příznaky, nikoli na příčiny, například relaxační techniky. Chápání dýchání jako chování, řízeného jak fyziologickými, tak behaviorálními principy, staví tyto nedostatky do správné perspektivy a nabízí řešení založená na analýze dechového chování.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Dobré, Špatné Návyky',
    body: (
      <TextSlide
        title="Dobré, Špatné Návyky"
        italicBody
        citation="book"
        paragraphs={[
          'Dýchání je chování a je řízeno psychologicky, nejen fyzicky. To znamená, že si všichni osvojujeme dechové návyky, špatné i dobré. Dobré dýchání optimalizuje dýchací funkci a vyvažuje acidobazickou fyziologii. Vyžaduje přesnou reflexní regulaci CO₂ v krvi (a jinde), která z okamžiku na okamžik reguluje pH těla. Špatné dechové návyky narušují tuto fyziologii a mohou nenápadně spustit oslabující následky, například záchvat paniky. Dobré dechové návyky mohou tuto fyziologii optimalizovat a zlepšit zdraví i výkonnost, a to jak okamžitě, tak dlouhodobě, například při úspěšné veřejné prezentaci.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Narušené Dýchání',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Narušené Dýchání</h2>
        <div className="space-y-4">
          <p>
            Statistiky naznačují, že desítky milionů lidí na celém světě trpí hlubokými a často
            nepochopenými příznaky a poruchami způsobenými dechovými návyky, které narušují dýchání.
          </p>
          <p>
            Toto narušení je primárně důsledkem{' '}
            <strong className="italic text-[rgb(77,0,77)]">behaviorální hypokapnie</strong>, tedy nedostatku
            oxidu uhličitého (CO₂), který způsobují dechové návyky fungující jako začarovaný kruh.
          </p>
          <p>
            Průzkumy naznačují, že tvoří 60 % výjezdů sanitek ve velkých amerických městech a je příčinou
            nevysvětlitelných příznaků a poruch až u 25 % populace USA.
          </p>
          <p>
            Tyto návyky bohužel odborníci jen zřídka rozpoznají, jejich účinky se mylně přisuzují jiným
            příčinám a jejich řešení mají většinou preskriptivní charakter se zaměřením na příznaky, nikoli
            na příčiny.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Behaviorální Hypokapnie',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Behaviorální Hypokapnie</h2>
        <p className="font-bold text-gray-900 mb-3">Dopady na Zdraví a Výkonnost</p>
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
    label: 'Psychofyziologie Dýchání',
    body: (
      <TextSlide
        title="Psychofyziologie Dýchání"
        italicBody
        citation="journal"
        paragraphs={[
          'Vztah mezi vědomým dýcháním a reflexním dýcháním, mezi mechanikou a chemií, nelze plně pochopit bez porozumění psychologické povaze samotné fyziologie. Dýchání, stejně jako jakékoli jiné chování, je motivováno a mění se v závislosti na svých důsledcích. Dýchání není pouhou bezmyšlenkovitou automatizací fyziologie, kterou by bylo možné vědomě ovládat ve jménu svépomoci. Ve skutečnosti je toho mnohem víc. Pouhé ovlivňování dechové fyziologie s dobrým úmyslem, bez ohledu na její psychologickou povahu, nedělá spravedlnost bohatosti a složitosti dýchání.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Vědomé Dýchání a Reflexní Dýchání',
    body: (
      <TextSlide
        title="Vědomé Dýchání a Reflexní Dýchání"
        italicBody
        citation="book"
        paragraphs={[
          'Vědomé dýchání a reflexní dýchání nejsou totéž. Vědomé dýchání je chování. Reflexní dýchání je reflexní. Dechové návyky fungují na základě svých spouštěčů, motivace a psychologických důsledků. Když tyto návyky nejsou v souladu s dechovou chemií, vznikají problémy - a nemálo jich. Fungují vaše návyky ve váš prospěch, nebo proti vám? Jak vás ovlivňují? Co s tím můžete dělat? Bohužel existuje mnoho nedorozumění ohledně toho, jak spolu vědomé a reflexní dýchání souvisejí, což vede k zavádějícím dechovým technikám svépomoci, které se všude praktikují.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Analýza Dechového Chování',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Analýza Dechového Chování</h2>
        <p>
          <strong className="italic text-gray-900">Analýza dechového chování</strong> spojuje fyziologii,
          psychologii a technologii a vytváří tak silné nástroje pro rozpoznávání dobrých a špatných
          dechových návyků, pro učení se odbourávat návyky, které narušují fyzickou a psychickou výkonnost,
          a pro osvojování nových dechových návyků, které podporují zdraví a výkonnost. Chápání dýchání jako
          chování to umožňuje.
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
          <strong className="italic text-gray-900">CapnoLearning</strong> integruje principy analýzy
          dechového chování s biofeedbackem CO₂, aby bylo možné identifikovat, upravovat, řídit, odnaučovat
          se a učit se dechové návyky, které{' '}
          <strong className="italic text-gray-900">ovlivňují dýchání</strong>. Nabízí behaviorální řešení
          pro osvojení si dechových návyků sebeřízení, které se zabývají dýcháním, behaviorální hypokapnií a
          jejich dopady na optimalizaci dýchání a výkonnosti.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Vzdělávání',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Vzdělávání</h2>

        <h4 className="font-bold text-gray-900 mb-3">Osobní Využití</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Kniha:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">PDF verze je součástí dodávky CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Software:</strong> Modul CapnoGO™:{' '}
            <strong className="text-gray-900">Practicums</strong>, jeden z 10 modulů dostupných ke koupi u
            Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Modul používejte v kombinaci s knihou.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Akademický kurz:</strong>{' '}
            <em>CapnoLearning®</em>, automatizovaný online kurz nabízený institucí Professional School of
            Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Registrujte se na{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              .
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Profesní Využití</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Certifikace:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, nabízená institucí Professional School
            of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Registrujte se na{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              .
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Profesní diplom:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, nabízený institucí Professional School of Behavioral
            Health Sciences.{' '}
            <strong className="text-gray-900">
              Více informací na{' '}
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

export default cs
