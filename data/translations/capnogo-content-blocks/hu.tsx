import type { ContentBlocksData } from './types'

// Hungarian translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/hu.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const hu: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Szabadalom bejelentve</p>
      </div>
      <p>
        <strong className="text-gray-900">A CapnoGO™</strong> egy wellness eszköz a légzési
        viselkedés tanítására, tanulására, irányítására és feltárására légzésélettani és
        viselkedési szempontból.
      </p>
      <p>
        A CapnoGO egyesíti a légzésélettant, a CO₂-technológiát és a viselkedéstudományt, hogy
        segítsen a felhasználóknak olyan légzési viselkedést és szokásokat elsajátítani, amelyek
        optimalizálják a légzést és a teljesítményt.
      </p>
      <p>
        <strong className="text-gray-900">A CapnoGO</strong> egy technológia a szén-dioxid
        (CO₂) szabályozását közvetlenül befolyásoló légzési szokások azonosítására,
        módosítására, leválasztására és megtanulására; azaz{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">A CapnoGO</strong> egy elektronikus wellness fejhallgató,
        amely a CapnoSensor™-ral, a CapnoSoftware™-rel és a CapnoDatabase™-szel együtt valós
        idejű visszajelzést nyújt a CO₂ önszabályozásának megtanulásához és a légzés
        optimalizálásához.
      </p>
      <p>
        <strong className="italic text-gray-900">A CapnoGO™</strong> sokkal többet tesz, mint
        hogy egyszerűen érdekes és fontos információt nyújt a légzéséről; valós idejű viselkedési
        megoldásokat kínál a légzés optimalizálásához.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Alkalmazások</h2>
      <p>
        <strong className="italic text-gray-900">A CapnoGO bárkinek segíthet</strong>, aki
        komolyan érdeklődik a légzés tudománya iránt légzésélettani és teljesítménybeli
        szempontból, akár professzionális, akár személyes felhasználóként. A CapnoGO™-t azért
        tervezték, hogy segítsen a viselkedésileg zavart légzésből eredő deficittel és tünetekkel
        küzdő embereknek olyan légzési szokásokat elsajátítani, amelyek javítják az egészséget és
        optimalizálják a teljesítményt.
      </p>
      <p>
        <strong className="italic text-gray-900">A CapnoGO professzionális alkalmazásai</strong>,
        ahol szakemberek konzultálnak ügyfelekkel, relevánsak sportedzők, vállalati coachok,
        tanácsadók, mentősök, fitnesz edzők, egészségügyi oktatók, egészségügyi szakemberek,
        szociális szolgáltatók, mentális egészségügyi szakemberek, teljesítménytanácsadók,
        személyi edzők, önsegítő szakemberek (pl. jóga, meditáció) és tanárok számára.
      </p>
      <p>
        <strong className="italic text-gray-900">A CapnoGO személyes alkalmazásai</strong>, ahol
        a felhasználók a saját légzésüket fedezik fel, relevánsak mindenki számára, akit
        érdekel a személyes egészséget és teljesítményt befolyásoló légzési viselkedés,
        szokások és minták azonosítása és megismerése, beleértve konkrét deficiteket és
        tüneteket is (pl. figyelemhiány vizsgák alatt).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        A <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong> légzéstanulási
        rendszerek. Egy CapnoHeadset™-ből, egy CapnoSensor™-ból, a CapnoSoftware™-ből és a
        CapnoDatabase™-ből állnak, amelyek együtt átfogó CapnoLearning tanterveket biztosítanak a
        felhasználóknak a CO₂ önszabályozásának megtanulásához a légzés és a teljesítmény
        optimalizálása érdekében.
      </p>
      <p>
        A <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong> az elektronikus{' '}
        <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>-ral együtt{' '}
        <span className="text-red-600">innovatív</span> áttörő technológiát biztosít
        (szabadalom bejelentve), amely bárhol, bármikor viselhető a légzési önszabályozás
        megtanulásához, beleértve a CO₂ megfigyelését, a biofeedback-et és az adatrögzítést
        (pl. sportolás közben).
      </p>
      <p>
        A <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> moduláris. 10
        specifikus alkalmazásmodulból áll, a CapnoModules™-ból, amelyek PC- és Apple-
        számítógépeken, tableteken és mobiltelefonokon használhatók. A felhasználók egyedi
        CapnoSystem-eket konfigurálhatnak vagy testreszabhatnak igényeik szerint, vagy
        megvásárolhatják az ajánlott System-eket:{' '}
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (személyes felhasználók),{' '}
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (játékosok),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (önálló szakemberek),
        Professional (vállalatok) és{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (workshopvezetők).
      </p>
      <p>
        <strong className="text-gray-900">A CapnoDatabase™</strong> két felhőalapú moduljával
        két HIPAA-kompatibilis adatelemző alkalmazásból áll (a Reports és a Management
        modulokból), amelyek a légzésről és a kapcsolódó élettanról szóló jelentések
        létrehozására, szerkesztésére és kezelésére szolgálnak.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        A <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> menőn néz ki.
        Ez egy teljesítménynövelő tanulóeszköz, amely úgy is néz ki, és úgy is működik. Könnyű
        (28 g) és kényelmes. A fülekre illeszkedik, és a fej hátsó része körül fut.
      </p>
      <p>
        Csatlakozik a könnyen levehető{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong>-hoz (egy mikro-CO₂
        szenzor mikroelektronikával), amely kényelmesen az orrra csíptethető. A kettő együtt
        valós idejű adatokat továbbít azonnali megjelenítéshez és elemzéshez számítógépeken,
        tableteken és mobiltelefonokon, és a külső eszközöktől függetlenül is gyűjti és menti
        az adatokat a későbbi feltöltéshez. Ez a CapnoSensor™ egy keskeny, rugalmas és kissé
        átlátszó lapos vezetékkel mágnesen csatlakozik a CapnoHeadset™-hez, és szükség vagy
        kívánság szerint másodpercek alatt cserélhető.
      </p>
      <p>
        Nincsenek fogyóeszközök (pl. kanülök), bár a CapnoSensor™-t bármikor, bármilyen okból
        lecserélheti, pl. hogy egy adott személyhez rendelje. Ez a szenzor nem igényel manuális
        nullkalibrálást. A víz és a részecskék soha nem jelentenek problémát. A
        CO₂-kalibrálás nem szükséges; ha bizonytalan, egyszerűen cserélje ki a CapnoSensor™-t.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        A CapnoSensor egy egyszer használatos mikroszenzor. Ha az eszköze kalibrálatlan, vagy a
        CO₂-jel nem olvasható helyesen, dobja ki a szenzort, és cserélje ki egy másikra.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Személyes használat</h4>
          <p className="text-sm text-gray-700">
            Egy szenzort korlátlan ideig használhat személyes célra. A szenzort 70%-os
            izopropil-alkohollal tisztíthatja. Ehhez használjon spray-flakont. Kövesse a
            CapnoSensor™-hoz mellékelt utasításokat.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Szakmai használat</h4>
          <p className="text-sm text-gray-700">
            Rendeljen egy CapnoSensor™-t egy ügyfélhez. Győződjön meg róla, hogy megértik, hogy
            az csak az ő saját használatukra szolgál. Foglalja bele a költséget a díjába, vagy
            számlázza külön. Adja vagy adja el az ügyfelének. Írja rá a nevét a CapnoSensor™-hoz
            mellékelt zacskóra. Korlátlan ideig használhatja ugyanazzal az ügyféllel. NE
            használja ugyanazt a CapnoSensor™-t több ügyféllel.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Öt darabos CapnoSensor™ csomagot vásárolhat 295,00 $-ért.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          A <strong className="text-gray-900">CapnoSoftware™</strong> PC- és
          Apple-számítógépeken működik. App modulja mobiltelefonokon (Android és iPhone) és
          tableteken (beleértve az iPadet) működik.
        </p>
        <p>
          Ahogy másutt is szerepel, a CapnoSoftware moduláris.{' '}
          <strong className="italic text-[rgb(77,0,77)]">Modulokból</strong> áll, amelyek a
          légzéstanulási rendszert, a{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>-et alkotják,
          amelyet a felhasználó testreszabhat vagy ajánlott konfigurációkban vásárolhat meg
          saját preferenciái szerint.
        </p>
        <p>
          Számos valós idejű visszajelző képernyőt tartalmaz a légzésfiziológiához, beleértve a
          nyers PCO₂-t, a kapnogram-grafikát, a kilégzés végi CO₂-t (PetCO₂), a légzésszámot, a
          kapnia-indexet (CO₂-hiány index), a levegő után kapkodást, a légzésszüneteket és a
          megszakított légzéseket.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Egyszerre akár hat független CapnoHeadsets™- és HRV-eszközt is kezel
          </strong>{' '}
          csoportos munkához (a Groupwork modullal).{' '}
          <strong className="italic text-gray-900">
            Automatikusan csatlakozik harmadik féltől származó viselhető Bluetooth-eszközökhöz
            HRV, EMG és SpO₂ mérésekhez,
          </strong>{' '}
          majd megjeleníti, integrálja és rögzíti jeleiket az élő és rögzített CapnoGO™ légzési
          adatokkal együtt.
        </p>
        <p>
          <strong className="text-gray-900">SEGÍTSÉG:</strong> Olvassa el a{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) könyvet,
          nézze meg a szoftverben elérhető számos videó bemutatót, tanulmányozza a részletes
          kézikönyvet, kérdezzen választ MI-nktől a szoftver működéséről és funkcióiról, és
          iratkozzon fel élő konzultációs szoftvertámogatási szolgáltatásunkra.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        A <strong className="text-gray-900">CapnoDatabase™</strong> két átfogó,
        HIPAA-kompatibilis felhőalapú adatbázisrendszerből áll (egymást kölcsönösen kizáró):
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Az alap <span className="text-[rgb(77,0,77)]">Report modul</span>, a
            következőkhöz:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• adatjelentések megtekintése;</li>
            <li>• adatjelentések szerkesztése;</li>
            <li>• jelentések letöltése; és</li>
            <li>• adatjelentések nyomtatása.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Az átfogó <span className="text-[rgb(77,0,77)]">Management modul</span>, a
            következőkhöz:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• jelentések létrehozása, megtekintése, letöltése, összeállítása és nyomtatása;</li>
            <li>• több Trainer és Client kezelése és nyomon követése;</li>
            <li>• több eszköz és kölcsönzési részletek nyomon követése;</li>
            <li>• csoportos munka adatjelentései;</li>
            <li>• ülésűrlapok kitöltése, mentése, feltöltése, letöltése és nyomtatása;</li>
            <li>• független CLIENT bejelentkezés az adatok, jelentések és űrlapok eléréséhez;</li>
            <li>• független TRAINER bejelentkezés az adatok, jelentések és űrlapok eléréséhez;</li>
            <li>• offline adatelemzési és jelentéskészítési eszközök; és</li>
            <li>• számos adatjelentés-szerkesztési funkció.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem opciók</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Alap konfigurációk</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              mindenkinek, aki érdeklődik a saját légzése iránt — a légzési önismeret,
              önfeltárás és önszabályozás
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sport</p>
            <p className="text-sm">
              professzionális és komoly játékosoknak — teljesítményjavítás: fizikai, kognitív
              és érzelmi
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Ajánlott CapnoSystem</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Advanced rendszer</p>
            <p className="text-sm">önálló szakembereknek, akik légzéstanulási szolgáltatásokat nyújtanak ügyfeleiknek</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Professional rendszer</p>
            <p className="text-sm">
              légzéstanulási szolgáltatásokat nyújtó vállalkozásoknak, amelyek embereket,
              tevékenységeket és technológiát kezelnek
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Group rendszer (2–6 eszköz)</p>
            <p className="text-sm">
              több játékos légzésfiziológiájának egyidejű megfigyeléséhez csoportos interakció
              közben
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Megjegyzés:</strong> Bármikor hozzáadhat modulokat ezen rendszerek bármelyikéhez,
        pl. az Izommodult (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced vagy Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        A CapnoSystem™ Professional olyan szakembereknek, edzőknek és tanácsadóknak való, akik
        légzési szolgáltatásokat nyújtanak vállalkozásuk szerves részeként, pl.
        teljesítménytanácsadás. Ha az alábbi jellemzők/funkciók közül bármennyi igaz Önre, a
        CapnoSystem™ Professionalt ajánljuk.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'Egy átfogó rendszer a légzési szolgáltatások kezelésére számunkra ideálisnak hangzik.',
          'Több eszközt tervezünk használni a vállalkozásunkban, pl. egy edzőteremben.',
          'Egynél több szakember fogja használni a CapnoGO™-t.',
          'Adatokat tervezünk gyűjteni terepen, nem csak a helyszínen.',
          'Az ügyfeleknek saját bejelentkezésre lesz szükségük az adataik és jelentéseik megtekintéséhez.',
          'Tervezzük, hogy CapnoGO™ eszközöket kölcsönzünk ügyfeleknek.',
          'Fontos számunkra az adatjelentések testreszabása és automatikus összeállítása.',
          'Fontos számunkra, hogy offline is tudjunk adatjelentéseket készíteni, nem csak a felhőben.',
          'Hasznos lenne számunkra egy beépített interjűrlap ügyfelek és edzők számára.',
          'A CapnoGO™-t kutatási célokra használjuk.',
          'A multimodális munka, azaz az EMG és a HRV, alapvető a szolgáltatásunk számára.',
          'A csoportos munka több ügyféllel és eszközzel illeszkedik a szolgáltatási modellünkhöz.',
        ].map((item) => (
          <div key={item} className="flex items-start">
            <span className="text-black font-bold mr-3">→</span>
            <span className="text-gray-700">{item}</span>
          </div>
        ))}
      </div>
    </div>
  ),

  instruments: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">További eszközök</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Az alkalmazásmodulok konkrét eszközök összetevői. Megvásárláskor konkrét CapnoHeadsets™-hez
        rendelik őket. Minden eszköz saját modulkonfigurációt igényel.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Ha úgy dönt, hogy további eszközöket vásárol</strong>,
        választhat, hogy <strong>FÜGGETLEN</strong> fiókokat állít be mindegyikhez,{' '}
        <strong>VAGY</strong> ugyanabba a <strong>FIÓKBA</strong> foglalja őket. Ha ugyanabban a
        fiókban vannak, mindannyiuk adatait ugyanazokkal a bejelentkezési adatokkal kezelik
        együtt. Ahhoz, hogy több rendszert konfiguráljon ugyanabban a fiókban, minden CapnoGO
        eszközt legalább ezzel a három modullal kell konfigurálni:{' '}
        <strong className="italic">Speciális funkciók, Clients és Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Ha például hozzáadja a HRV modult az egyik CapnoGO rendszerhez, de nem a másikhoz, a
        HRV-munka csak az adott eszköz használatakor lesz lehetséges. Például két, Advanced
        rendszerként konfigurált CapnoGO™ eszköz összekapcsolásához két Management modult kell
        vásárolni, egyet minden Advanced rendszerhez.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Termékek</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sport:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>

      <p className="font-bold italic mt-6">Ajánlott előre konfigurált CapnoSystem™:</p>
      <p>Egy System megvásárlása ingyenesen tartalmazza a Speciális funkciók modult.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Advanced rendszer:{' '}
          <strong className="text-black">1745,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Professional rendszer:{' '}
          <strong className="text-black">2495,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Group rendszer (2–6 eszköz):{' '}
          <strong className="text-black">1745 $ / db</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Egyéni modulok:</span> <strong className="text-black">250,00 $ / db</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">295,00 $</strong> ötös csomagonként
        </p>
      </div>

      <div className="mt-6">
        <p>
          Hosszabbított garancia: <strong className="text-black">145,00 $</strong>
        </p>
        <p>A CapnoGO™-val együtt kell megvásárolni</p>
        <p>Két év, véletlen károsodás</p>
        <p>Nem tartalmazza az egyszer használatos CapnoSensor™-t</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Éves előfizetések</h2>

      <p className="font-bold">
        Szoftver- és felhő-előfizetés: <strong className="text-black">60,00 $</strong>
      </p>
      <p className="italic mt-4">Tartalmazza a következő szolgáltatásokat:</p>
      <p>MI-támogatás</p>
      <p>Szoftverfrissítések</p>
      <p>Szoftverfelülvizsgálatok</p>
      <p>Felhő adatbázisfiók</p>

      <p className="font-bold mt-6">
        Live Tech Support: <strong className="text-black">195,00 $</strong>
      </p>
      <p className="mt-2">Élő szoftver- és alkalmazástámogatás egyeztetés alapján</p>
      <p>Négy időpontot tartalmaz</p>
      <p>Ez a szolgáltatás NEM tartalmaz légzési konzultációt.</p>
    </div>
  ),

  'system-detail': {
    price: 'Ár',
    includes: 'Tartalmazza',
  },

  'products-label': 'Termékek',
  'annual-subscriptions-label': 'Éves előfizetések',
}

export default hu
