import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Hasi', 'hányinger, hányás, görcsök, puffadás'],
  ['Autonóm-stressz', 'akut fáradtság, krónikus fáradtság, fejfájás, izomfájdalom, gyengeség'],
  ['Szív- és érrendszeri', 'szívdobogásérzés, tachycardia, ritmuszavarok, angina tünetei, EKG-eltérések'],
  ['Kognitív', 'figyelemhiány, tanulási nehézségek, gyenge memória, agyköd, gondolkodásképtelenség'],
  ['Tudatállapot', 'disszociáció, tudatállapot-változás, szédülés, ájulás, zavartság, hallucinációk'],
  ['Érzelmi', 'szorongás, harag, félelem, pánik, fóbia, aggodalom, sírás, lehangoltság'],
  ['Mozgás', 'csökkent koordináció, reakcióidő, egyensúly, észlelési ítélőképesség'],
  ['Teljesítmény', 'alvási apnoe, álmatlanság, szorongás, mentális próba, koncentráció, állóképesség, izomműködés, fáradtság, fájdalom'],
  ['Perifériás', 'bizsergés, zsibbadás, remegés, izomrángás, borzongás, hidegségérzet, izzadás'],
  ['Pszichológiai', 'változások a személyiségben, önértékelésben, memóriában, érzelmekben, gondolkodásban'],
  ['Légzőszervi', 'légszomj, légúti ellenállás, hörgőösszehúzódás, asztmás tünetek'],
  ['Érzékszervi', 'homályos látás, távolinak tűnő hangok, csökkent fájdalomküszöb, deshabituáció, szájszárazság'],
  ['Vázizmok', 'tetánia, hiperreflexia, görcs, gyengeség, fáradtság, fájdalom, nyelési nehézség'],
  ['Simaizmok', 'agyi, koszorúér-, hörgő-, bél-, szem-, zsigeri és méhlepényi érszűkület'],
]

const hu: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Légzési Viselkedés',
    body: (
      <TextSlide
        title="Légzési Viselkedés"
        paragraphs={[
          'A légzés sokkal tágabb téma, mint amilyennek valaha is képzelted. Sokkal többről szól, mint az egyszerű mechanikáról, amely lehet jó vagy kevésbé jó, például a rekeszizommal történő légzésről vagy annak hiányáról. Sokkal többről szól, mint az oxigén bejutásáról és a szén-dioxid távozásáról. Ha kizárólag a jobb közérzetet célzó légzéstechnikákra összpontosítunk, például a lassú légzésre a relaxáció érdekében, az figyelmen kívül hagyja a légzésnek mint viselkedésnek az egészségben és a teljesítményben betöltött hatalmas szerepét.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Légzési Szokások',
    body: (
      <TextSlide
        title="Légzési Szokások"
        italicBody
        citation="journal"
        paragraphs={[
          'Mindannyiunknak vannak légzési szokásai, amelyek közül némelyik veszélyeztetheti a légzést, amikor a légzés mechanikája már nem igazodik a légzési kémiához. Ennek hatásai a fiziológiára mélyrehatóak lehetnek, legyengítő fizikai tünetekhez, pszichológiai változásokhoz és teljesítménybeli hiányosságokhoz vezetve. Sajnos a légzést veszélyeztető szokásokat ritkán azonosítják, hatásaikat tévesen más okoknak tulajdonítják, megoldásaik pedig jellemzően előíró jellegűek, a tünetekre és nem az okokra összpontosítva, például relaxációs technikákkal. A légzés mint viselkedés megértése - amelyet egyaránt élettani és viselkedési elvek irányítanak - perspektívába helyezi ezeket a hiányosságokat, és a légzési viselkedés elemzésén alapuló megoldásokat kínál.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Jó és Rossz Szokások',
    body: (
      <TextSlide
        title="Jó és Rossz Szokások"
        italicBody
        citation="book"
        paragraphs={[
          'A légzés viselkedés, amelyet nemcsak fizikailag, hanem pszichológiailag is meghatározunk. Ez azt jelenti, hogy mindannyian tanulunk légzési szokásokat, rosszakat és jókat egyaránt. A jó légzés optimalizálja a légzést, és egyensúlyban tartja a sav-bázis fiziológiát. Ehhez a vér (és más helyek) CO₂-szintjének precíz, reflexes szabályozására van szükség, amely pillanatról pillanatra szabályozza a szervezet pH-értékét. A rossz légzési szokások veszélyeztetik ezt a fiziológiát, és alattomosan legyengítő következményeket idézhetnek elő, például egy pánikrohamot. A jó légzési szokások optimalizálhatják ezt a fiziológiát, és javíthatják az egészséget és a teljesítményt, mind azonnal, mind hosszú távon, például egy sikeres nyilvános előadás során.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Károsodott Légzés',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Károsodott Légzés</h2>
        <div className="space-y-4">
          <p>
            A statisztikák arra utalnak, hogy világszerte több tízmillió ember szenved a légzést
            veszélyeztető légzési szokások mélyreható és félreértett tüneteitől és hiányosságaitól.
          </p>
          <p>
            Ez a károsodás elsősorban a{' '}
            <strong className="italic text-[rgb(77,0,77)]">viselkedési hipokapnia</strong>{' '}
            következménye, amely egy ördögi körben kialakuló légzési szokások által okozott
            szén-dioxid- (CO₂-) hiány.
          </p>
          <p>
            Felmérési adatok szerint ez felelős az Egyesült Államok nagyvárosaiban történő
            mentőhívások 60%-áért, valamint az amerikai lakosság akár 25%-ánál jelentkező
            megmagyarázhatatlan tünetekért és hiányosságokért.
          </p>
          <p>
            Sajnos ezeket a szokásokat a szakemberek ritkán azonosítják, hatásaikat tévesen más
            okoknak tulajdonítják, megoldásaik pedig többnyire előíró jellegűek, a tünetekre és nem
            az okokra összpontosítva.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Viselkedési Hipokapnia',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Viselkedési Hipokapnia</h2>
        <p className="font-bold text-gray-900 mb-3">Hatások az Egészségre és a Teljesítményre</p>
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
    label: 'Légzési Pszichofiziológia',
    body: (
      <TextSlide
        title="Légzési Pszichofiziológia"
        italicBody
        citation="journal"
        paragraphs={[
          'A légzés és a lélegzés, a mechanika és a kémia közötti kapcsolat nem érthető meg teljesen a fiziológia pszichológiai természetének megértése nélkül. A légzés, akárcsak bármely más viselkedés, motivált, és kimeneteinek függvényében változik. A légzés nem egyszerűen a fiziológia gondolkodás nélküli automatizmusa, amelyet valamiképp tudatosan manipulálni lehetne az önsegítés nevében. Valójában sokkal több ennél. A légzési fiziológia jó szándékú, de a pszichológiai természetét figyelmen kívül hagyó manipulálása nem tesz igazságot a légzés gazdagságának és összetettségének.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Akaratlagos és Reflexes Légzés',
    body: (
      <TextSlide
        title="Akaratlagos és Reflexes Légzés"
        italicBody
        citation="book"
        paragraphs={[
          'Az akaratlagos légzés és a reflexes légzés nem ugyanaz. Az akaratlagos légzés viselkedés. A reflexes légzés önkéntelen. A légzési szokások a kiváltó tényezőik, motivációjuk és pszichológiai kimeneteik alapján működnek. Amikor ezek a szokások nincsenek összhangban a légzési kémiával, gondok adódnak - méghozzá sok. A te szokásaid neked dolgoznak, vagy ellened? Hogyan hatnak rád? Mit tehetsz ellenük? Sajnos sok félreértés van azzal kapcsolatban, hogy az akaratlagos és a reflexes légzés hogyan viszonyul egymáshoz, ami mindenütt gyakorolt, téves önsegítő légzéstechnikákhoz vezet.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Légzési Viselkedéselemzés',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Légzési Viselkedéselemzés</h2>
        <p>
          A <strong className="italic text-gray-900">légzési viselkedéselemzés</strong> egyesíti a
          fiziológiát, a pszichológiát és a technológiát, hogy hatékony eszközöket hozzon létre a
          jó és rossz légzési szokások azonosítására, a fizikai és mentális képességeket
          veszélyeztető szokások leépítésének megtanulására, valamint az egészséget és a
          teljesítményt elősegítő új légzési szokások elsajátítására. A légzés mint viselkedés
          megértése teszi mindezt lehetővé.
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
          A <strong className="italic text-gray-900">CapnoLearning</strong> ötvözi a légzési
          viselkedéselemzés alapelveit a CO₂-biofeedbackkel, hogy azonosítsa, módosítsa, kezelje,
          leszoktassa és megtanítsa azokat a légzési szokásokat, amelyek{' '}
          <strong className="italic text-gray-900">befolyásolják a légzést</strong>. Viselkedési
          megoldásokat kínál olyan önszabályozó légzési szokások elsajátításához, amelyek kezelik a
          légzést, a viselkedési hipokapniát, és ezek hatásait a légzés és a teljesítmény
          optimalizálására.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Oktatás',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Oktatás</h2>

        <h4 className="font-bold text-gray-900 mb-3">Személyes Alkalmazások</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Könyv:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">PDF-verzió a CapnoGO™-val együtt jár.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Szoftver:</strong> CapnoGO™ Modul:{' '}
            <strong className="text-gray-900">Practicums</strong>, a Better Physiology Ltd.-től
            megvásárolható 10 modul egyike.{' '}
            <strong className="text-gray-900">Használd a Modult a könyvvel együtt.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Egyetemi kurzus:</strong>{' '}
            <em>CapnoLearning®</em>, a Professional School of Behavioral Health Sciences által
            kínált automatizált online kurzus.{' '}
            <strong className="text-gray-900">
              Látogass el a{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              oldalra a jelentkezéshez.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Szakmai Alkalmazások</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Tanúsítvány:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, a Professional School of
            Behavioral Health Sciences kínálatában.{' '}
            <strong className="text-gray-900">
              Látogass el a{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              oldalra a jelentkezéshez.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Szakmai diploma:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, a Professional School of Behavioral Health
            Sciences kínálatában.{' '}
            <strong className="text-gray-900">
              Látogass el a{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              oldalra a további információkért.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default hu
