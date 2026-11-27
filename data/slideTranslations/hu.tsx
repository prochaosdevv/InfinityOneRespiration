import type { SlideData } from '../slides'

// Hungarian slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const hu: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>A <strong className="text-brand">CapnoHeadset™</strong> menőn néz ki. Ez egy teljesítménynövelő tanulóeszköz, amely úgy is néz ki, és úgy is működik. Könnyű (28 g) és kényelmes. A fülekre illeszkedik, és a fej hátsó része körül fut.</p>
        <p>Csatlakozik a könnyen levehető <strong className="text-brand">CapnoSensor™</strong>-hoz (egy mikro-CO₂ szenzor mikroelektronikával), amely kényelmesen az orrra csíptethető. A kettő együtt nemcsak valós idejű adatokat továbbít azonnali megjelenítéshez és elemzéshez számítógépeken, tableteken és mobiltelefonokon, hanem <em><strong>a külső eszközöktől függetlenül is gyűjti és menti az adatokat a későbbi feltöltéshez.</strong></em> Ez a CapnoSensor™ egy keskeny, rugalmas és kissé átlátszó lapos vezetékkel mágnesen csatlakozik a CapnoHeadset™-hez, és szükség vagy kívánság szerint másodpercek alatt cserélhető.</p>
        <p>Nincsenek fogyóeszközök (pl. kanülök), bár a CapnoSensor™-t bármikor, bármilyen okból lecserélheti, pl. hogy egy adott személyhez rendelje. Ez a szenzor nem igényel manuális nullkalibrálást. A víz és a részecskék soha nem jelentenek problémát. A CO₂-kalibrálás nem szükséges; ha bizonytalan, egyszerűen cserélje ki a CapnoSensor™-t.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>A CapnoSoftware™ PC- és Apple-számítógépeken működik. App modulja mobiltelefonokon (Android és iPhone) és tableteken (beleértve az iPadet) működik.</p>
        <p>Ahogy másutt is szerepel, a CapnoSoftware moduláris. Szoftver<strong className="text-brand">MODUL</strong> alkalmazásokból áll, amelyek a légzéstanulási rendszert, a <strong className="text-brand">CapnoSystem</strong>-et alkotják, amelyet a felhasználó testreszabhat vagy ajánlott konfigurációkban vásárolhat meg saját preferenciái szerint.</p>
        <p>Számos valós idejű visszajelző képernyőt tartalmaz a légzésfiziológiához, beleértve a nyers PCO₂-t, a kapnogram-grafikát, a kilégzés végi CO₂-t (PetCO₂), a légzésszámot, a kapnia-indexet (CO₂-hiány index), a levegő után kapkodást, a légzésszüneteket és a megszakított légzéseket.</p>
        <p><em><strong>Egyszerre akár hat független CapnoHeadset™- és HRV-eszközt is kezel</strong></em> csoportos munkához (a Groupwork modullal).</p>
        <p><em><strong>Automatikusan csatlakozik harmadik féltől származó viselhető Bluetooth-eszközökhöz</strong></em> HRV, EMG és SpO₂ mérésekhez, majd megjeleníti, integrálja és rögzíti jeleiket az élő és rögzített CapnoGO™ légzési adatokkal együtt.</p>
        <p><strong>SEGÍTSÉG:</strong> Olvassa el a <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) könyvet, nézze meg a szoftverben elérhető számos videó bemutatót, tanulmányozza a részletes kézikönyvet, kérdezzen választ MI-nktől a szoftver működéséről és funkcióiról, és iratkozzon fel élő konzultációs szoftvertámogatási szolgáltatásunkra.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>A CapnoDatabase™ két átfogó, HIPAA-kompatibilis felhőalapú adatbázisrendszerből áll (egymást kölcsönösen kizáró):</p>
        <p><strong>(1) az alap Report modul, a következőkhöz:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>adatjelentések megtekintése</li>
          <li>adatjelentések szerkesztése</li>
          <li>jelentések letöltése</li>
          <li>adatjelentések nyomtatása</li>
        </ul>
        <p><strong>(2) az átfogó Management modul, a következőkhöz:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>jelentések létrehozása, megtekintése, letöltése, összeállítása és nyomtatása</li>
          <li>több Trainer és Client kezelése és nyomon követése</li>
          <li>több eszköz és kölcsönzési részletek nyomon követése</li>
          <li>csoportos munka adatjelentései</li>
          <li>ülésűrlapok kitöltése, mentése, feltöltése, letöltése és nyomtatása</li>
          <li>független CLIENT bejelentkezés az adatok, jelentések és űrlapok eléréséhez</li>
          <li>független TRAINER bejelentkezés az adatok, jelentések és űrlapok eléréséhez</li>
          <li>offline adatelemzési és jelentéskészítési eszközök</li>
          <li>számos adatjelentés-szerkesztési funkció</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Alapmodul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Tartalmazza a PC-hez és Apple-hez készült szoftvert, és már minden CapnoSystem részét képezi.</p>
        <p>Az Alapmodul tartalmazza a légzéstesztelési protokollokat, feladatkihívásokat, élő jel- és előzménymegjelenítést, nézetkezelő eszközöket, képernyőkezelő eszközöket, jelkezelő eszközöket, légzésminta-tréninget, biofeedback tréning képernyőket, képernyő- és grafikonkép-rögzítést (pillanatképek), szöveges jegyzeteket élő ülés közben, hangjegyzeteket élő ülés közben, jegyzetek és pillanatképek mentését egy asztali mappába (az adatrögzítéstől függetlenül), auditív visszajelzést, verbális visszajelzést, háttérmonitorozást (pl. számítógépes munka közben), jelküszöb-kezelést, élő grafikonjelölést, harmadik féltől származó Bluetooth SpO₂ szenzorok integrálását, több adatbejegyzés létrehozását rögzített üléseken belül, és számos megjelenítési és nézeti funkciót, mint például a jel lefagyasztása, X tengely abszolút időben vs. óraidőben, betűméret beállítása, és váltás a PetCO₂ és a becsült PaCO₂ között.</p>
      </div>
    ),
  },
  13: {
    title: 'Speciális funkciók modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Számos hasznos funkciót tartalmaz, beleértve más felhasználókkal való összekapcsolást (tethering).</p>
        <p>Az Alapmodul szabványos funkciói mellett a Speciális funkciók modul számos további szoftverfunkciót kínál, beleértve a kapcsolódó előzménygrafikonok hozzáadását az élő jelmegjelenítőkhöz (pl. légzés/perc és kapnia-index), több jel átfedését ugyanazon a grafikonon (pl. PCO₂ HRV-vel), becsült artériás PetCO₂ (PaCO₂) biofeedback-et, alternatív vizuális biofeedback lehetőségeket (jel- és háttérszín-változtatás), automatizált feladatsorozatok létrehozását/mentését (pl. alapérték, stresszfaktor, felépülés), az élő grafikonok feletti átlagok vagy mediánok több digitális megjelenítését (Névsor), a kapcsolódó jelértékek digitális megjelenítését az élő grafikonok felett (Kiegészítő sor), "képernyő törlése" lehetőséget, alternatív jelmérési egységeket (mmHg, kPa, %), Y tengely pozicionálást (a grafikon bal vagy jobb oldala), rácsvonal megjelenítést a grafikonon (IGEN/NEM), jelmegjelenítési lehetőségeket (pl. vonalak, oszlopok), jelszín-hozzárendelést, jelrejtés-vezérlést (BE, KI), küszöbmegjelenítési lehetőségeket (pl. szín és háttér), alternatív alapértelmezett lehetőségek mentését a kezdőképernyőhöz, <strong>és más CapnoGO™ tulajdonosokhoz való csatlakozást (tethering)</strong>, azaz az ügyfélkészülékekről érkező adatok mentését a szakember felhőfiókjaiba.</p>
        <p className="italic font-semibold">A tethering azt jelenti, hogy összekapcsolja a CapnoGO™-ját egy másik személy CapnoGO™-jával. A Clients modul szükséges hozzá.</p>
      </div>
    ),
  },
  14: {
    title: 'Mobiltelefon modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Gyakorolja a CapnoLearningot útközben.</p>
        <p>Sok felhasználó inkább a tabletjén és mobiltelefonján dolgozik, mint a számítógépén. A számítógépen való munka szintén nem praktikus, vagy akár lehetetlen is lehet. A mobiltelefon-alkalmazás Androidon és iPhone-on is működik, és letölthető az Apple App Store-ból vagy a Play Store-ból. Az adatok a Report modulba vagy a Management modulba mentődnek.</p>
        <p>A Mobiltelefon modul valós idejű monitorozása, biofeedback-je és adatrögzítése magában foglalja a nyers PCO₂-t (kapnogram), a PetCO₂-t, a kapnia-indexet, a légzés/perc értéket, valamint a harmadik féltől származó SpO₂- és HRV-fiziológiát <b>(csak a HRV modullal)</b>.
        </p>
        <p>
           Az alkalmazás funkciói közé tartozik a légzésminta-tréning, tesztelési protokollok (pl. légzésszámok), feladatkihívási lehetőségek, szöveges és hangjegyzetek, képernyőrögzítés (pillanatképek), jel- és küszöbvezérlők (pl. lefagyasztási funkció), verbális visszajelzési beállítások, digitális leolvasások (pl. SpO₂), Client és Trainer kiválasztása (csak a Clients és Trainers modulokkal), valamint adatfeltöltési funkció a CapnoHeadset™-ről.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Clients modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Gyűjtsön ügyféladatokat, szöveges jegyzeteket, hangjegyzeteket és pillanatképeket. Készítsen jelentéseket.</p>
        <p>A légzésértékelő és tanulási szolgáltatásokat nyújtó szakemberek szükségszerűen szeretnék üléseik adatait gyűjteni és jelentéseket generálni konkrét ügyfelekhez, vagy más felhasználókhoz — családtagokhoz, barátokhoz és kollégákhoz. Ez a modul biztosítja ezt a lehetőséget. E nélkül csak egyetlen néven (Self) rögzíthet adatokat és menthet információkat.</p>
        <p>Létrehozhat és szerkeszthet Client profilokat, és mentheti a nyers adatokat, ülésjegyzeteket, képernyőképeket és hangjegyzeteket a CapnoDatabase™ Report moduljába. Kiválaszthat egy meglévő Client-et, vagy létrehozhat egy újat, mind az élő képernyőkbe való belépés előtt, mind azután. Azt is választhatja, hogy saját egyedi adatbázis-bejelentkezést ad az ügyfelének a saját adatai és jelentései megtekintéséhez.</p>
      </div>
    ),
  },
  16: {
    title: 'E-sport modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Kövesse nyomon a légzést (CO₂) a kudarc és a siker pillanataiban játék közben. Rögzítse a reakcióidőt, a figyelmi időt és a pontosságot.</p>
        <p>A modul integrálja a CapnoLearning®-et a professzionális e-sport játékkal, beleértve a <em>League of Legends</em>, <em>Counter-Strike 2</em> és <em>Dota 2</em> játékokat. A modul valós időben nyomon követi a CO₂-t játék közben, és azonosítja a bizonyos eseményekre, pl. pontvesztésre kiváltott légzési szokásokat, amelyek súlyosan veszélyeztetik a légzést — a túllégzést, ami hipokapniához vezet.</p>
        <p>Konkrétan méri a hipokapnia hatásait a reakcióidőre, a figyelmi időre és a pontosságra a játékok kritikus pontjain. Ezután eszközöket és automatizált gyakorlatokat biztosít a játékosoknak, hogy megtanulják leválasztani a diszfunkcionális szokásokat, kikapcsolni a szokáskiváltókat, és új szokásokat kialakítani, amelyek optimalizálják a légzést és javítják a teljesítményt.</p>
        <p>A fent felsorolt teljesítménymérésen túl a rövid távú memóriát és a stratégiai döntéshozatalt is javíthatja, valamint csökkentheti a teljesítményszorongást és más veszélyeztető érzelmeket, pl. a hipokapnia által kiváltott dühöt.</p>
        <p className="font-semibold italic text-gray-600">MEGJEGYZÉS: A CapnoGO™ E-sport rendszer az Alapmodul zárolt verzióját is tartalmazza; a további modulok használatához meg kell vásárolni az Alapmodul feloldott verzióját (250,00 $).</p>
      </div>
    ),
  },
  17: {
    title: 'Groupwork modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Dolgozzon egyszerre akár hat CapnoGO eszközzel, beleértve a HRV-t is, workshop környezetben.</p>
        <p>Sok szakember csoportos környezetben dolgozik ügyfelekkel. Egyes csoportokban a tagok megosztják egymással a személyes légzésfiziológiájukat, ahol tanulhatnak egymástól egy szakember irányítása alatt, pl. terhes nők. Más csoportokban a szakemberek figyelemmel kísérik a tagok fiziológiáját, miközben ugyanazzal a kihívással néznek szembe, vagy ugyanazt a tevékenységet végzik, pl. elsősegélynyújtók és sportolók. Ez a modul lehetővé teszi a légzési viselkedés és a HRV élő megfigyelését egyszerre akár hat személy esetében. Ezt követően egyedi, digitális és grafikus csoportmunka-jelentések érhetők el a CapnoDatabase™-ben (Management modul).</p>
        <p className="italic font-semibold">Ehhez a modulhoz szükséges a Clients és a Management modul.</p>
      </div>
    ),
  },
  18: {
    title: 'HRV modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Csatlakoztassa a CapnoSoftware-t és a Mobiltelefon modult egy harmadik féltől származó HRV-eszközhöz. Integrálja az élő HRV-t az élő légzésfiziológiával és adatjelentésekkel.</p>
        <p>Emberek szerte a világon HRV tréninget folytatnak, amelyben a légzéstréning fontos részt képvisel, a stressz- és érzelemkezeléshez. A HRV modul EKG- vagy PPG-adatokat importál harmadik féltől származó Bluetooth-szenzorgyártóktól, pl. a Polar mellpánttól (elérhető az Amazonon), és kibővíti a CapnoSoftware™ képességeit átfogó HRV biofeedback tréninggel a CapnoLearning®-gel kombinálva.</p>
        <p>Integrálja a HRV tréning személyes és szakmai alkalmazásait a PCO₂ monitorozással számítógépeken, tableteken és mobiltelefonokon. A grafikonok tartalmazzák a valós idejű, ütésről ütésre mért pulzusszámot, a légzési szinusz-aritmia (RSA) amplitúdóját, a jelelőzményeket (átlagok vagy mediánok élő közvetítése), az R-R intervallum időket (takogram), az FFT grafikát (spektrálanalízis), az egyes frekvenciasávokat (VLF, LF és HF), valamint az aktivációs, paraszimpatikus tónus és paraszimpatikus tartalék indexeket.</p>
        <p>A képernyők több grafikont tartalmaznak ugyanezekről a jelekről a légzésfiziológiával együtt, pl. nyers PCO₂ és PetCO₂. A Mobiltelefon modul alkalmazása a fentiek egyszerűsített változatát kínálja.</p>
        <p className="italic font-semibold">Ehhez a modulhoz harmadik féltől származó Bluetooth HRV-eszközök szükségesek, pl. a Polar mellpánt (H9 és H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Management modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Átfogó gyakorlatirányítási funkciókat biztosít a légzési szolgáltatások nyújtásához.</p>
        <p>A Management modul felváltja a Reports modult, és a Client, Trainer és Groupwork modulokkal kombinálva átfogó irányítást biztosít az emberek, tevékenységek és adatok felett, beleértve az ügyfeleket, üléseket, több edzőt, több eszközt, csoportos munkát, terepi nyomon követést, eszközkölcsönzést, csatlakozást (tethering) független eszközökhöz, űrlapokat és azok kitöltését, automatizált jelentésösszeállítást és házi feladatokat.</p>
        <p>A kolléga-edzőknek saját bejelentkezésük van, és nyomon követhetik saját ügyfeleiket, akik szintén bejelentkezhetnek, és megtekinthetik saját ülésadataikat, szakemberjelentéseiket és kitöltött űrlapjaikat. Az ADMIN (tulajdonos) nyomon követheti az összes edzőt, eszközt, ügyfelet és ülést. Ez a modul elérhető mind a számítógépes CapnoSoftware™-ből, mind a mobiltelefon-alkalmazásból.</p>
        <p>Számos előre konfigurált ülésjelentés közül lehet választani, mind egyéni, mind csoportos alapon, amelyek átkonfigurálhatók és menthetők. A szakemberek kiválaszthatnak konkrét bejegyzéseket, és automatikusan összeállíthatják őket egyetlen átfogó jelentéssé, pl. ülésjegyzetek és jelentés, ülés-pillanatképek és jelentés, kitöltött űrlapok, számadatok, grafikonok és jegyzetek.</p>
        <p>A CapnoDatabase™ felhőalapú jelentéskészítő eszközei <strong>ARRA IS használhatók, hogy ugyanilyen típusú jelentéseket készítsenek olyan adatokkal, amelyek offline egy számítógépen találhatók</strong> a felhőfiókja helyett.</p>
      </div>
    ),
  },
  20: {
    title: 'Izommodul (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Integrálja a CapnoSoftware-t egy harmadik féltől származó Bluetooth EMG-szenzorral. Figyelje meg az élő izomaktivitást a CapnoLearning közben.</p>
        <p>A legtöbb biofeedback szakember izom- (EMG, elektromiográfiai) biofeedback tréninget is beépít, amikor légzési biofeedback-et végez az ügyfeleivel. Ez a modul egyidejűleg akár négy EMG-jelet is importál harmadik féltől származó EMG Bluetooth-szenzorgyártóktól.</p>
        <p>A modul kibővíti a CapnoSoftware™ képességeit többcsatornás EMG biofeedback tréninggel, a CapnoGO™ által biztosított légzésfiziológiával és a HRV modul által biztosított HRV-fiziológiával kombinálva (ha van). Multigrafikus EMG visszajelző képernyőket, EMG előzménygrafikonokat és bal-jobb EMG tréninggrafikonokat biztosít. A modul emellett kibővíti a CapnoDatabase™-t EMG adatjelentésekkel, a légzésfiziológiával (és HRV-vel, ha van) kombinálva.</p>
        <p className="italic font-semibold">Az EMG-szenzorokat közvetlenül a gyártótól kell megvásárolni, pl. az ANR-től a <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a> weboldalon</p>
      </div>
    ),
  },
  21: {
    title: 'Practicums modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">A CapnoLearning könyv gyakorlati gyakorlatai automatizáltak a személyes tanulás és az ügyfél házi feladatai számára.</p>
        <p>A <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) könyv 14 gyakorlati gyakorlatot (practicum) ír le mind a saját, mind az ügyfél légzési szokásainak értékeléséhez és a CapnoLearning®-hez. A Practicums modul mind a 14 gyakorlati gyakorlat automatizált verzióját elhozza a CapnoSoftware™-be, automatizált, lépésről lépésre haladó utasításokkal és gyakorlat utáni kérdőívekkel együtt. Mivel a gyakorlati és a kérdőíves adatokat is ismétlődő üléseken keresztül gyűjtik, a fejlődés (vagy annak hiánya) mind digitális, mind grafikus formában megjelenik.</p>
        <p>A jelentések elérhetők mind magában a számítógépes szoftverben, mind a CapnoDatabase™ Report és Management moduljaiban.</p>
      </div>
    ),
  },
  22: {
    title: 'Reports modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">PDF-jelentéseket biztosít minden CapnoSystem számára. Ha megvan, a Management modul felváltja a Reports modult.</p>
        <p>A Reports modul tartalmazza az előre konfigurált jelentéseket, amelyek testreszabhatók, PDF fájlként menthetők és nyomtathatók; hozzáférést biztosít az ülésjegyzetekhez, hangjegyzetekhez, pillanatképekhez és Zoom-felvételekhez; számos grafikonvezérlőt (pl. jelölés, görgetés, nagyítás), numerikus adattáblázatok megtekintését és nyomtatását, grafikonok összekapcsolását, több adatbejegyzés megtekintését adott üléseken belül, és élő jel-lejátszást; valamint jelentésjegyzetek és rögzített adatok pillanatképeinek készítését a PDF-jelentésekbe való beillesztéshez. Ez a modul elérhető mind a számítógépes CapnoSoftware™-ből, mind a mobiltelefon-alkalmazásból.</p>
      </div>
    ),
  },
  23: {
    title: 'Trainers modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Összekapcsolja a szakembereket és ügyfeleiket, akik az Ön CapnoSystem-jének részévé válnak.</p>
        <p>Sok szakember dolgozik ugyanazon szervezet kollégáival, akik ugyanazt a CapnoGO™ eszközt vagy az ugyanazon szervezet tulajdonában lévő további eszközöket használhatják.</p>
        <p>Ez a modul több szakembernek (Trainer) biztosít saját bejelentkezést ugyanahhoz az ADMIN (tulajdonos) -fiókhoz, hogy saját ügyfeleikkel dolgozhassanak. Ez lehetővé teszi a kolléga-szakemberek (edzők) munkájának nyomon követését és felülvizsgálatát az ügyfeleikkel, ahogyan azt az ADMIN megkövetelheti/kívánhatja.</p>
        <p className="italic font-semibold">A Trainers modulhoz szükséges mind a Clients modul, mind a Management modul.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">mindenkinek, aki érdeklődik a saját légzése iránt<br />a légzési önismeret, önfeltárás és önszabályozás</p>
        <div>
          <p className="font-bold underline mb-2">TARTALMAZZA:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ egy CapnoSensor™-ral</li>
            <li>CapnoSoftware™, Számítógép modul (Apple és/vagy PC szoftver)</li>
            <li>CapnoDatabase™, Report modul (felhőfiókkal)</li>
            <li>Egy év ingyenes szoftver- és felhő-előfizetés</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Ár: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Éves szoftver- és felhő-előfizetés: 60,00 $ (első év ingyenes)</p>
          <p className="text-gray-500 text-xs">(felülvizsgálatok, frissítések, felhőfiók)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sport',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">professzionális és komoly játékosoknak<br />Teljesítményjavítás — fizikai, kognitív és érzelmi</p>
        <div>
          <p className="font-bold underline mb-2">TARTALMAZZA:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ egy CapnoSensor™-ral</li>
            <li>CapnoSoftware™, E-sport alkalmazásmodul (Apple és/vagy PC szoftver)</li>
            <li>CapnoDatabase™, Report modul (felhőfiók)</li>
            <li>Egy év ingyenes szoftver- és felhő-előfizetés</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">MEGJEGYZÉS: A további modulokat vásárló CapnoGO™ E-sport ügyfeleknek meg kell vásárolniuk a feloldott Alapmodult is.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Ár: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Éves szoftver- és felhő-előfizetés: 60,00 $ (első év ingyenes)</p>
          <p className="text-gray-500 text-xs">(felülvizsgálatok, frissítések, felhőfiók)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ Advanced rendszer',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">önálló szakembereknek, akik<br />légzéstanulási szolgáltatásokat nyújtanak ügyfeleiknek</p>
        <div>
          <p className="font-bold underline mb-2">TARTALMAZZA:</p>
          <p>CapnoGO Basic, ezzel:</p>
          <p className="font-bold italic mt-1">Négy további modul</p>
          <ul className="space-y-1 mt-1">
            <li>Speciális funkciók modul (ingyenes)</li>
            <li>Mobiltelefon modul</li>
            <li>Clients modul</li>
            <li>Practicums modul</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Ár: 1745,00 $</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ Professional rendszer',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">légzéstanulási szolgáltatásokat nyújtó vállalkozásoknak,<br />amelyek embereket, tevékenységeket és technológiát kezelnek</p>
        <div>
          <p className="font-bold underline mb-2">TARTALMAZZA:</p>
          <p>CapnoGO Basic, ezzel:</p>
          <p className="font-bold italic mt-1">HÉT további modul további szolgáltatásokkal</p>
          <ul className="space-y-1 mt-1">
            <li>Speciális funkciók modul (ingyenes)</li>
            <li>Mobiltelefon modul</li>
            <li>Clients modul</li>
            <li>HRV modul</li>
            <li>Practicums modul</li>
            <li>Management modul (adatbázis)</li>
            <li>Trainers modul</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Hosszabbított garancia (két év, beleértve a véletlen károsodást)</li>
            <li>Egy év ingyenes Live Tech Support - négy időpont (195,00 $ ezután)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Ár: 2495,00 $</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Melyik CapnoSystem™ — Advanced vagy Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>A CapnoSystem™ Professional olyan szakembereknek, edzőknek és tanácsadóknak való, akik légzési szolgáltatásokat nyújtanak vállalkozásuk szerves részeként, pl. teljesítménytanácsadás. Ha az alábbi jellemzők/funkciók közül <strong>bármennyi</strong> igaz Önre, a CapnoSystem™ Professionalt ajánljuk.</p>
        <ul className="space-y-2">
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
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 w-2 h-2 rounded-full bg-brand flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  30: {
    title: 'CapnoGO™ Group rendszer',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">több játékos légzésfiziológiájának<br />egyidejű megfigyeléséhez csoportos interakció közben</p>
        <div>
          <p className="font-bold underline mb-2">TARTALMAZZA:</p>
          <p>CapnoGO Basic, ezzel:</p>
          <p className="font-bold italic mt-1">Négy további modul</p>
          <ul className="space-y-1 mt-1">
            <li>Speciális funkciók modul (ingyenes)</li>
            <li>Clients modul</li>
            <li>Group modul</li>
            <li>Management modul</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Ár: 1745,00 $, CapnoGO™-nként</p> */}
          <p className="font-bold text-base text-brand">CapnoGO™-nként</p>
          <p className="text-gray-500 text-xs">2–6 CapnoGO eszköz</p>
          <p className="text-gray-500 text-xs">2–6 Bluetooth HRV szenzor (a HRV modullal)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'A CapnoSensor™-ról',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>A CapnoSensor egy egyszer használatos mikroszenzor. Ha az eszköze kalibrálatlan, vagy a CO₂-jel nem olvasható helyesen, dobja ki a szenzort, és cserélje ki egy másikra.</p>
        <p><strong>Személyes használat:</strong> Egy szenzort korlátlan ideig használhat személyes célra. A szenzort 70%-os izopropil-alkohollal tisztíthatja. Ehhez használjon spray-flakont. Kövesse a CapnoSensor™-hoz mellékelt utasításokat.</p>
        <p><strong>Szakmai használat:</strong> Rendeljen egy CapnoSensor™-t egy ügyfélhez. Győződjön meg róla, hogy megértik, hogy az csak az ő saját használatukra szolgál. Foglalja bele a költséget a díjába, vagy számlázza külön. Adja vagy adja el az ügyfelének. Írja rá a nevét a CapnoSensor™-hoz mellékelt zacskóra. Korlátlan ideig használhatja ugyanazzal az ügyféllel. NE használja ugyanazt a CapnoSensor™-t több ügyféllel.</p>
        {/* <p className="font-semibold text-brand">Öt darabos CapnoSensor™ csomagot vásárolhat 295,00 $-ért.</p> */}
      </div>
    ),
  },
  32: {
    title: 'További eszközök',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Az alkalmazásmodulok konkrét eszközök összetevői. Megvásárláskor konkrét CapnoHeadset™-hez rendelik őket. Minden eszköz saját modulkonfigurációt igényel.</p>
        <p><em><strong>Ha úgy dönt, hogy további eszközöket vásárol</strong></em>, választhat, hogy <strong>FÜGGETLEN</strong> fiókokat állít be mindegyikhez, <strong>VAGY</strong> ugyanabba a <strong>FIÓKBA</strong> foglalja őket. Ha ugyanabban a fiókban vannak, mindannyiuk adatait ugyanazokkal a bejelentkezési adatokkal kezelik együtt. Ahhoz, hogy több rendszert konfiguráljon ugyanabban a fiókban, minden CapnoGO eszközt legalább ezzel a három modullal kell konfigurálni: Speciális funkciók, Clients és Management.</p>
        <p>Ha például hozzáadja a HRV modult az egyik CapnoGO rendszerhez, de nem a másikhoz, a HRV-munka csak az adott eszköz használatakor lesz lehetséges. Például két, Advanced rendszerként konfigurált CapnoGO™ eszköz összekapcsolásához két Management modult kell vásárolni, egyet minden Advanced rendszerhez.</p>
      </div>
    ),
  },
  33: {
    title: 'Éves előfizetések',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Szoftver- és felhő-előfizetés: 60,00 $</p>
          <p className="italic mb-2">Tartalmazza a következő szolgáltatásokat:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>MI-támogatás</li>
            <li>Szoftverfrissítések</li>
            <li>Szoftverfelülvizsgálatok</li>
            <li>Felhő adatbázisfiók</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Live Tech Support: 195,00 $</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Élő szoftver- és alkalmazástámogatás egyeztetés alapján</li>
            <li>Négy időpontot tartalmaz</li>
            <li className="text-red-600 font-medium">Ez a szolgáltatás NEM tartalmaz légzési konzultációt.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Hosszabbított garancia',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">BŐVÍTÉSEK</p>
          <ul className="space-y-1">
            <li>Frissítés Basicről Advancedre: 750,00 $</li>
            <li>Frissítés Basicről Professionalra: 1500 $</li>
            <li>Frissítés Advancedről Professionalra: 750,00 $</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Öt darabos csomag: 295,00 $ (59,00 $/db)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">HOSSZABBÍTOTT GARANCIA</p> */}
          <ul className="space-y-1">
            <li>A CapnoGO™-val együtt kell megvásárolni</li>
            <li>Két év, 145,00 $</li>
            <li>Véletlen károsodás</li>
            <li>Nem tartalmazza az egyszer használatos CapnoSensor™-t</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default hu
