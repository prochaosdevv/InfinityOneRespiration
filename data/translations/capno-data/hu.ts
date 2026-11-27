import type { CapnoDataTranslation } from '@/lib/capno-data'

// Hungarian translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const hu: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Speciális funkciók modul',
      tagline: 'Számos hasznos funkciót tartalmaz, beleértve a tetheringet más felhasználókkal.',
      paragraphs: [
        'A Basic modul szabványos funkciói mellett a Speciális funkciók modul számos további szoftverfunkciót kínál, többek között kísérő előzménygrafikonok hozzáadását az élő jelzőképernyőkhöz (pl. légzésszám percenként és kapnia index), több jel egymásra rétegzését ugyanazon a grafikonon (pl. PCO₂ HRV-vel), becsült artériás PetCO₂ (PaCO₂) biofeedback, alternatív vizuális biofeedback lehetőségeket (jel- és háttérszín-változtatások), automatizált feladatsorozatok létrehozását/mentését (pl. alapérték, stresszfaktor, felépülés), több digitális átlag- vagy medián-kijelzőt az élő grafikonok felett (Névsáv), kapcsolódó jelértékek digitális megjelenítését az élő grafikonok felett, pl. légzésszám percenként (Kiegészítő sáv), "képernyő törlése" opciót, alternatív jelmérési egységeket (mmHg, kPa, %), az Y tengely elhelyezését (a grafikon bal vagy jobb oldalán), rácsvonalak megjelenítését a grafikonokon (IGEN/NEM), jelmegjelenítési lehetőségeket (pl. vonalak, oszlopok), jelszín hozzárendelést, jelrejtés vezérlést (BE, KI), küszöbérték-megjelenítési lehetőségeket (pl. színek és háttér), alternatív alapértelmezett kezdőképernyő-beállítások mentését, valamint tetheringet más CapnoGO™-tulajdonosokkal, azaz az ügyfélkészülékekből származó adatok mentését a szakember Cloud-fiókjaiba.',
      ],
      requires: 'A tethering azt jelenti, hogy összekapcsolod a CapnoGO™-adat egy másik személy CapnoGO™-jával. Ehhez a Clients modul szükséges.',
    },
    cellphone: {
      name: 'Mobil modul',
      tagline: 'Gyakorold a CapnoLearninget bárhol.',
      paragraphs: [
        'Sok felhasználó szívesebben dolgozik táblagépeken és mobiltelefonokon, mint számítógépeken. A számítógépen való munka kényelmetlen, sőt lehetetlen is lehet. A mobilalkalmazás Androiddal és iPhone-nal is működik, letölthető az Apple App Store-ból vagy a Play Store-ból. Az adatok a Reports modulban vagy a Management modulban tárolódnak.',
        'A Mobil modul valós idejű megfigyelése, biofeedbackje és adatrögzítése tartalmazza a nyers PCO₂-t (kapnogram), a PetCO₂-t, a kapnia indexet, a légzésszámot percenként, valamint harmadik féltől származó SpO₂ és HRV fiziológiát (§csak a HRV modullal§).',
        'Az alkalmazás funkciói közé tartozik a légzésminta-tréning, tesztprotokollok (pl. légzési frekvenciák), feladatkihívási lehetőségek, szöveges és hangjegyzetek készítése, képernyőfelvétel (pillanatképek), jel- és küszöbvezérlők (pl. fagyasztási funkció), verbális visszajelzési beállítások, digitális kijelzések (pl. SpO₂), Client és Trainer kiválasztása (csak a Clients és Trainers modullal), valamint az adatfeltöltési funkció a CapnoHeadset™-ről.',
      ],
    },
    clients: {
      name: 'Clients modul',
      tagline: 'Gyűjts ügyféladatokat, szöveges jegyzeteket, hangjegyzeteket és pillanatképeket. Készíts jelentéseket.',
      paragraphs: [
        'A légzésértékelési és tanulási szolgáltatásokat nyújtó szakemberek szükségszerűen szeretnék majd összegyűjteni az egyes ülések adatait, és jelentéseket készíteni meghatározott ügyfelekről, vagy más felhasználók esetében — családtagokról, barátokról és kollégákról. Ez a modul biztosítja ezt a lehetőséget. Nélküle csak egyetlen név (Self) alatt tudsz adatot rögzíteni és információt menteni. Client profilokat hozhatsz létre és szerkeszthetsz, valamint nyers adatokat, üléses jegyzeteket, képernyőfelvételeket és hangjegyzeteket menthetsz a CapnoDatabase™ Reports moduljába. Kiválaszthatsz egy meglévő Client-et, vagy létrehozhatsz egy újat az élő képernyőkre való belépés előtt vagy után. Az ügyfelednek egyedi adatbázis-bejelentkezést is biztosíthatsz, hogy megtekinthesse saját adatait és jelentéseit.',
      ],
    },
    basic: {
      name: 'Számítógép modul',
      tagline: 'PC- és Apple-szoftvert tartalmaz, és minden CapnoSystem rendszerhez jár.',
      paragraphs: [
        'A Basic modul tartalmaz légzésteszt-protokollokat, feladatkihívásokat, élő jel- és előzménymegjelenítéseket, megjelenítés-kezelő eszközöket, képernyőkezelő eszközöket, jelkezelő eszközöket, légzésminta-tréninget, biofeedback tréningképernyőket, képernyő- és grafikonkép-rögzítést (pillanatképek), szöveges jegyzetelést élő ülés közben, hangjegyzetelést élő ülés közben, jegyzetek és pillanatképek mentését egy asztali mappába (az adatrögzítéstől függetlenül), auditív visszajelzést, verbális visszajelzést, háttérfigyelést (pl. miközben a számítógépeden dolgozol), jelküszöb-kezelést, élő grafikon annotálást, harmadik féltől származó Bluetooth SpO₂-érzékelők integrációját, több adatrekord létrehozását rögzített üléseken belül, valamint számos képernyő- és megjelenítési funkciót, mint például a jel befagyasztása, X-tengely abszolút idő vs. óraidő, betűméret-beállítás, és a PetCO₂ - becsült PaCO₂ közötti váltás.',
      ],
    },
    esports: {
      name: 'E-sport modul',
      tagline: 'Kövesd nyomon a légzést (CO₂) a kudarc és a siker pillanataiban játék közben.\nRögzítsd a reakcióidőt, a figyelemidőt és a pontosságot.',
      paragraphs: [
        'A modul integrálja a CapnoLearning®-et a professzionális E-sport játékokkal, köztük a League of Legends, Counter-Strike 2 és Dota 2 játékokkal. A modul valós időben követi a CO₂-t játék közben, és azonosítja a bizonyos eseményekkel (pl. pontvesztéssel) kiváltott légzési szokásokat, amelyek súlyosan veszélyeztetik a légzést — vagyis a túllégzést, amely hipokapniához vezet.',
        'Konkrétan méri a hipokapnia hatását a reakcióidőre, a figyelemidőre és a pontosságra a játékok kritikus pontjain. Ezután eszközöket és automatizált gyakorlatokat biztosít a játékosoknak, hogy megtanulják levetkőzni a diszfunkcionális szokásokat, kikapcsolni a szokáskiváltókat, és új, a légzést optimalizáló és a teljesítményt javító szokásokat kialakítani.',
        'A fent felsorolt teljesítménymérések mellett javíthatja a rövid távú memóriát és a stratégiai döntéshozatalt is, valamint csökkentheti a teljesítményszorongást és más veszélyeztető érzelmeket, pl. a hipokapnia által kiváltott dühöt.',
      ],
      requires: 'MEGJEGYZÉS: A CapnoGO™ E-sport rendszer a Basic modul zárolt verzióját is tartalmazza; további modulok használatához meg kell vásárolni a Basic modul feloldott verzióját (250,00 USD).',
    },
    groupwork: {
      name: 'Groupwork modul',
      tagline: 'Dolgozz egyszerre akár hat CapnoGO eszközzel,\nbeleértve a HRV-t is, workshop-környezetben.',
      paragraphs: [
        'Sok szakember csoportos környezetben dolgozik ügyfelekkel. Egyes csoportokban a tagok megosztják egymással a saját légzésfiziológiájukat, és egy szakember irányítása alatt tanulnak egymástól, pl. várandós nők. Más csoportokban a szakemberek figyelemmel kísérik a tagok fiziológiáját, miközben ugyanazzal a kihívással szembesülnek, vagy ugyanazt a tevékenységet végzik, pl. mentősök és sportolók. Ez a modul támogatja a légzési viselkedés és a HRV élő megfigyelését akár hat alany esetében egyszerre. Egyedi csoportmunka-jelentések, beleértve a digitális és grafikus jelentéseket, ezután elérhetők a CapnoDatabase™-ben (Management modul).',
      ],
      requires: 'Ehhez a modulhoz szükséges a Clients és a Management modul.',
    },
    hrv: {
      name: 'HRV modul',
      tagline: 'Kösd össze a CapnoSoftware-t és a Mobil modult harmadik féltől származó HRV-eszközökkel.\nIntegráld az élő HRV-t az élő légzésfiziológiával és adatjelentésekkel.',
      paragraphs: [
        'Az emberek világszerte HRV-tréninget végeznek, amelynek fontos része a légzéstréning, a stressz- és érzelemkezelés érdekében. A HRV modul EKG- vagy PPG-adatokat importál harmadik féltől származó Bluetooth-érzékelő gyártóktól, pl. a Polar-övtől (Amazon-on kapható), és kibővíti a CapnoSoftware™ képességeit átfogó HRV-biofeedback tréninggel a CapnoLearning®-gel kombinálva.',
        'Integrálja a HRV-tréning személyes és professzionális alkalmazásait a PCO₂ figyeléssel számítógépeken, táblagépeken és mobiltelefonokon. A grafikonok tartalmazzák a valós idejű, ütésről ütésre mért szívfrekvenciát, a légzési sinus arritmia (RSA) amplitúdóját, a jeltörténetet (átlagok vagy mediánok élő streamelése), az R-R intervallum időket (takogram), az FFT-grafikákat (spektrális elemzés), az egyéni frekvenciasávokat (VLF, LF és HF), valamint az aktivációs, paraszimpatikus tónus és paraszimpatikus tartalék indexeket.',
        'A képernyők ugyanezen jelek több grafikonját tartalmazzák a légzésfiziológiával együtt, pl. nyers PCO₂ és PetCO₂. A Mobil modul alkalmazás a fentiek egyszerűsített verzióját nyújtja.',
      ],
      requires: 'Ehhez a modulhoz harmadik féltől származó Bluetooth HRV-eszközök szükségesek, pl. a Polar-öv (H9 és H10).',
    },
    management: {
      name: 'Management modul',
      tagline: 'Átfogó praxiskezelési funkciókat biztosít\na légzési szolgáltatások nyújtásához.',
      paragraphs: [
        'A Management modul felváltja a Reports modult, és a Clients, Trainers és Groupwork modulokkal kombinálva átfogó kezelést biztosít az emberek, tevékenységek és adatok terén, beleértve az ügyfeleket, üléseket, több trainert, több eszközt, csoportmunkát, terepi nyomon követést, eszközbérlést, tetheringet független eszközökhöz, űrlapokat és azok kitöltését, automatizált jelentésösszeállítást és házi feladatok kiosztását.',
        'A kolléga trainerek saját bejelentkezéssel rendelkeznek, és nyomon követhetik saját ügyfeleiket, akik szintén bejelentkezhetnek, hogy megtekintsék saját üléses adataikat, a szakember jelentéseit és a kitöltött űrlapokat. Az ADMIN (tulajdonos) minden trainert, eszközt, ügyfelet és ülést nyomon követhet. Ez a modul mind a számítógépes CapnoSoftware™-ből, mind a Mobil alkalmazásból elérhető.',
        'Számos előre konfigurált üléses jelentés közül választhatsz, mind egyéni, mind csoportos, amelyek újrakonfigurálhatók és menthetők. A szakemberek kiválaszthatnak bizonyos rekordokat, és automatikusan összeállíthatják őket egyetlen átfogó jelentésbe, pl. üléses és jelentésjegyzetek, üléses és jelentéspillanatképek, kitöltött űrlapok, numerikus adatok, grafikonok és annotációk. A CapnoDatabase™ jelentéskészítő eszközei a Cloud-ban IS használhatók ugyanazon jelentések elkészítéséhez olyan adatokkal, amelyek offline állapotban vannak egy számítógépen a Cloud-fiók helyett.',
      ],
    },
    muscles: {
      name: 'Izmok (EMG) modul',
      tagline: 'Integráld a CapnoSoftware-t harmadik féltől származó Bluetooth EMG-érzékelőkkel.\nFigyeld meg az élő izomaktivitást CapnoLearning közben.',
      paragraphs: [
        'A legtöbb biofeedback szakember izom- (EMG, elektromiográfiás) biofeedback tréninget is beépít, miközben légzési biofeedbacket végez ügyfeleivel. Ez a modul egyidejűleg akár négy EMG-jelet importál harmadik féltől származó Bluetooth EMG-érzékelő gyártóktól.',
        'Ez a modul kibővíti a CapnoSoftware™ képességeit többcsatornás EMG-biofeedback tréninggel, kombinálva a CapnoGO™ légzésfiziológiájával és a HRV modul HRV-fiziológiájával (ha jelen van). Több grafikonos EMG-visszajelzési képernyőket, EMG-előzménygrafikonokat és bal-jobb EMG-tréninggrafikonokat biztosít. A modul kibővíti a CapnoDatabase™-t is EMG-adatjelentésekkel, kombinálva a légzésfiziológiával (és a HRV-vel, ha jelen van).',
      ],
      requires: 'Az EMG-érzékelőket közvetlenül a gyártótól kell megvásárolni, pl. az ANR-t a www.anrcorp.com oldalon.',
    },
    practicums: {
      name: 'Practicums modul',
      tagline: 'A CapnoLearning könyvben bemutatott gyakorlatok automatizáltak\na személyes tanuláshoz és az ügyfelek házi feladataihoz.',
      paragraphs: [
        'A CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) című könyv 14 gyakorlatot ír le mind a saját, mind az ügyfél légzési szokásainak felmérésére, valamint a CapnoLearning®-hez. A Practicums modul mind a 14 gyakorlat automatizált verzióját elhozza a CapnoSoftware™-be, automatizált lépésről lépésre útmutatókkal és gyakorlat utáni kérdőívekkel együtt. Mivel mind a gyakorlat, mind a kérdőív adatai ismétlődő üléseken keresztül kerülnek összegyűjtésre, a fejlődés (vagy annak hiánya) digitális és grafikus formátumban egyaránt megjelenik.',
        'A jelentések elérhetők mind magában a számítógépes szoftverben, mind a CapnoDatabase™ Reports és Management moduljaiban.',
      ],
    },
    reports: {
      name: 'Reports modul',
      tagline: 'PDF-jelentéseket biztosít minden CapnoSystem rendszerhez.\nHa jelen van, a Management modul felváltja a Reports modult.',
      paragraphs: [
        'A Reports modul tartalmaz előre konfigurált jelentéseket, amelyek testreszabhatók, PDF-fájlként menthetők és nyomtathatók; hozzáférést az üléses jegyzetekhez, hangjegyzetekhez, pillanatképekhez és Zoom-felvételekhez; számos grafikonvezérlőt (pl. annotálás, görgetés, nagyítás), numerikus adattáblázatok megtekintését és nyomtatását, grafikonok összekapcsolását, több adatrekord megtekintését bizonyos üléseken belül és élő jel-lejátszást; valamint jelentésjegyzetek és rögzített adatok pillanatképeinek elkészítését PDF-jelentésekbe való beillesztéshez. Ez a modul mind a számítógépes CapnoSoftware™-ből, mind a mobilalkalmazásból elérhető.',
      ],
    },
    trainers: {
      name: 'Trainers modul',
      tagline: 'Kapcsold össze a szakembereket és ügyfeleiket,\nakik a CapnoSystem részévé válnak.',
      paragraphs: [
        'Sok szakember ugyanazon szervezet kollégáival dolgozik együtt, akik ugyanazt a CapnoGO™ eszközt, vagy az ugyanazon szervezet tulajdonában lévő további eszközöket használhatják.',
        'Ez a modul több szakembernek (Trainer) biztosítja saját bejelentkezését ugyanahhoz az ADMIN-fiókhoz (tulajdonos), hogy saját ügyfeleikkel dolgozhassanak. Ez lehetővé teszi a kolléga szakemberek (trainer) munkájának nyomon követését és felülvizsgálatát ügyfeleikkel az ADMIN igényei/kívánságai szerint.',
      ],
      requires: 'A Trainers modulhoz mind a Clients modul, mind a Management modul szükséges.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Mindenkinek, aki érdeklődik a saját légzése iránt\nlégzési önismeret, önfelfedezés és önszabályozás.',
      includes: [
        'CapnoHeadset™ egy CapnoSensor™-ral',
        'CapnoSoftware™, Számítógép modul (Apple és/vagy PC szoftver)',
        'CapnoDatabase™, Reports modul (Cloud-fiókkal)',
        'Egy év ingyenes Szoftver- és Cloud-előfizetés (utána 60,00 USD)',
      ],
      subscriptions: ['Éves Szoftver- és Cloud-előfizetés: 60,00 USD (az első év ingyenes)'],
    },
    esports: {
      subtitle: 'Professzionális és komoly játékosoknak\nTeljesítményjavítás - fizikai, kognitív és érzelmi.',
      includes: [
        'CapnoHeadset™ egy CapnoSensor™-ral',
        'CapnoSoftware™, E-sport alkalmazásmodul (Apple és/vagy PC szoftver)',
        'CapnoDatabase™, Reports modul (Cloud-fiók)',
        'Egy év ingyenes Szoftver- és Cloud-előfizetés (utána 60,00 USD)',
      ],
      subscriptions: ['Éves Szoftver- és Cloud-előfizetés: 60,00 USD (az első év ingyenes)'],
      note: 'MEGJEGYZÉS: a további modulokat vásárló E-sport ügyfeleknek meg kell vásárolniuk a feloldott Basic modult is.',
    },
    advanced: {
      name: 'CapnoGO™ Advanced rendszer',
      subtitle: 'Önálló szakembereknek, akik \nlégzéstanulási szolgáltatásokat nyújtanak ügyfeleknek.',
      includes: [
        'CapnoGO Basic négy további modullal:',
        '— Speciális funkciók modul (ingyenes)',
        '— Mobil modul',
        '— Clients modul',
        '— Practicums modul',
      ],
      subscriptions: ['Éves Szoftver- és Cloud-előfizetés: 60,00 USD (az első év ingyenes)'],
    },
    professional: {
      name: 'CapnoGO™ Professional rendszer',
      subtitle: 'Vállalkozásoknak, amelyek légzéstanulási szolgáltatásokat kínálnak, \nközben embereket, tevékenységeket és technológiát kezelnek.',
      includes: [
        'CapnoGO Basic hét további modullal és szolgáltatással:',
        '— Speciális funkciók modul (ingyenes)',
        '— Mobil modul',
        '— Clients modul',
        '— HRV modul',
        '— Practicums modul',
        '— Management (Adatbázis) modul',
        '— Trainers modul',
        '— Kiterjesztett garancia (két év és véletlen károsodás)',
      ],
      subscriptions: [
        'Éves Szoftver- és Cloud-előfizetés: 60,00 USD (az első év ingyenes)',
        'Egy év ingyenes élő technikai támogatás — négy időpont (utána 195,00 USD)',
      ],
    },
    group: {
      name: 'CapnoGO™ Group rendszer',
      subtitle: 'Több résztvevő légzésfiziológiájának egyidejű\nmegfigyeléséhez csoportos interakciók során.',
      includes: [
        'Minden eszköz tartalmazza:',
        'CapnoHeadset™ egy CapnoSensor™-ral',
        'CapnoSoftware™, Számítógép modul + CapnoDatabase™ Reports modul',
        'Négy további modul, egy ingyenes:',
        '— Speciális funkciók modul (ingyenes)',
        '— Clients modul',
        '— Group modul',
        '— Management modul',
      ],
      subscriptions: [
        'Éves Szoftver- és Cloud-előfizetés: 60,00 USD eszközönként (az első év ingyenes)',
        '2-6 CapnoGO eszköz',
        '2-6 HRV Bluetooth-érzékelő (HRV modullal)',
      ],
    },
  },
  professionalCriteria: [
    'Ideálisnak tűnik számunkra egy átfogó rendszer a légzési szolgáltatások kezelésére.',
    'Több eszközt tervezünk használni a vállalkozásunkban, pl. egy fitneszközpontban.',
    'Egynél több szakember fogja használni a CapnoGO™-t.',
    'Terepen is tervezünk adatokat gyűjteni, nem csak a helyszínen.',
    'Az ügyfeleknek saját bejelentkezésre lesz szükségük, hogy megtekintsék adataikat és jelentéseiket.',
    'CapnoGO™ eszközöket tervezünk bérbe adni ügyfeleknek.',
    'Az adatjelentések testreszabása és automatizálása fontos számunkra.',
    'Elengedhetetlen, hogy offline is tudjunk adatjelentéseket készíteni, nem csak a Cloud-ban.',
    'Beépített interjúűrlapok az ügyfelek és trainerek számára hasznosak lennének számunkra.',
    'A CapnoGO™-t kutatási célokra fogjuk használni.',
    'A multimodális munka, azaz az EMG és a HRV, alapvető a szolgáltatásaink szempontjából.',
    'A csoportmunka több ügyféllel és eszközzel illeszkedik a szolgáltatási modellünkhöz.',
  ],
}

export default hu
