import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// Hungarian translations. Only ids present here override the English base —
// see getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const hu: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'Mi az a CapnoLearning®?',
    paragraphs: [
      'A CapnoLearning® egy légzési viselkedéselemzésen alapuló tanulási program, amely összekapcsolja a légzésfiziológiát, az oktatási kapnográfiát és a viselkedéstudományt a légzést optimalizáló viselkedésformák és szokások elsajátítása érdekében.',
    ],
  },
  capnogo: {
    question: 'Mi az a CapnoGO™?',
    paragraphs: [
      'A CapnoGO™ egy forradalmian új, viselhető technológia — hardver és szoftver egyben —, amely lehetővé teszi a CapnoLearning®-et az élet legkülönfélébb helyzeteiben és tevékenységei során, mentálisan és fizikailag egyaránt. Egyedülállóan hatékony eszköztárat kínál a légzési szokások felismeréséhez, szerkesztéséhez, kezeléséhez és elsajátításához, beleértve a légzést károsító, azonnali, mély, finom, hosszú távú és gyakran alattomos hatású rossz szokások leszokását.',
      'A CapnoHeadset™-ből annak elektronikus CapnoSensorával, a CapnoSoftware™-ből (számítógépek, mobiltelefonok, táblagépek) és a CapnoDatabase™-ből (a felhőben) áll. Sokkal többet nyújt, mint érdekes és fontos információt a légzésről; valós idejű viselkedésmegoldásokat kínál a légzést optimalizáló szokások és viselkedésformák elsajátításához.',
    ],
  },
  'who-for': {
    question: 'Kinek szól a CapnoGO™?',
    paragraphs: [
      'A CapnoGO™ személyes, szakmai és szervezeti alkalmazásokat kínál a légzéstudomány iránt komolyan érdeklődő, képzett közönség széles köre számára, beleértve mind a szakembereket, MIND azok klienseit, együtt és egymástól függetlenül is: sportedzők, vállalati trénerek, tanácsadók, elsősegélynyújtók, személyi edzők, egészségügyi oktatók, egészségügyi szakemberek, szociális szolgáltatók, mentálhigiénés szakemberek, teljesítménytanácsadók, önsegítő szakemberek (pl. jóga, meditáció) és tanárok.',
    ],
  },
  module: {
    question: 'Mi az a CapnoGO™ modul?',
    paragraphs: [
      'A CapnoSoftware™ a CapnoDatabase™-szel kombinálva 12 szoftveralkalmazási modul átfogó és testreszabható gyűjteményéből áll, amelyek PC és Apple számítógépeken, táblagépeken és mobiltelefonokon használhatók, és együttesen számos széles körű képességet biztosítanak a légzési viselkedéselemzéshez és a CapnoLearning® oktatáshoz.',
    ],
  },
  system: {
    question: 'Mi az a CapnoSystem™?',
    paragraphs: [
      'A CapnoSoftware™ modulok konkrét konfigurációi alkotják a CapnoSystems™-eket. A rendszerek testreszabhatók a vásárlók által, vagy előre konfigurált rendszerként vásárolhatók meg az alábbiak szerint:',
      'CapnoGO™ Basic: $995.00 — bárkinek, aki érdeklődik saját légzése iránt, beleértve a légzési önismeret, önfeltárás és önszabályozás (AER) elsajátítását',
      'CapnoSystem™ Advanced: $1,745.00 — önálló szakembereknek és nagyobb funkcionalitást kereső felhasználóknak, beleértve a légzési tanulási szolgáltatások nyújtását mások megsegítésére',
      'CapnoSystem™ Professional System: $2,495.00 — légzési tanulási szolgáltatásokat kínáló szervezeteknek, ahol az emberek, tevékenységek és technológia kezelése alapvető fontosságú',
      'CapnoSystem™ Group (2-6 eszköz): $1,745 darabonként — akár hat kliens egyidejű megfigyelésére képzési, tanulási és bemutató foglalkozások során',
    ],
  },
  'right-system': {
    question: 'Melyik CapnoSystem™ a megfelelő számomra?',
    paragraphs: [
      'Ha az alábbi jellemzők/funkciók közül bármelyik igaz Önre, a CapnoSystem™ Professional-t ajánljuk.',
      '• Ideálisnak tűnik egy átfogó rendszer a légzési szolgáltatások kezelésére.',
      '• Több eszközt tervezünk használni a vállalkozásunkban, pl. egy edzőteremben.',
      '• Egynél több szakember fogja használni a CapnoGO™-t.',
      '• Terepen is tervezünk adatokat gyűjteni, nem csak a helyszínen.',
      '• A klienseknek saját bejelentkezésre lesz szükségük adataik és jelentéseik megtekintéséhez.',
      '• Terveink szerint CapnoGO™ eszközöket bérbe adunk klienseknek.',
      '• Fontos számunkra az adatjelentések testreszabása és automatizálása.',
      '• Elengedhetetlen, hogy offline is tudjunk adatjelentéseket készíteni, ne csak a felhőben.',
      '• Beépített interjúűrlapok segítenének nekünk a klienseknél és a trénereknél.',
      '• Kutatási célokra fogjuk használni a CapnoGO™-t.',
      '• A multimodális munka, azaz az EMG és a HRV, alapvető fontosságú szolgáltatásaink szempontjából.',
      '• A csoportmunka több klienssel és eszközzel illeszkedik szolgáltatási modellünkhöz.',
    ],
  },
  sensor: {
    question: 'Mi az a CapnoSensor™?',
    paragraphs: [
      'A CapnoSensor egy eldobható mikroszenzor. Ez a CapnoSensor™ egy keskeny, hajlékony, lapos vezetékkel mágnes segítségével csatlakozik a CapnoHeadset™-hez, és szükség esetén másodpercek alatt cserélhető. Ha az eszköz kalibrálatlan, vagy úgy tűnik, hogy a CO₂-jel hibásan olvas, dobja ki a szenzort, és cserélje ki egy másikra.',
    ],
  },
  warranty: {
    question: 'Milyen garancia vonatkozik a CapnoGO™-ra?',
    paragraphs: [
      'A garanciák a CapnoGO Headset™-re vonatkoznak. A garanciák NEM terjednek ki a CapnoSensors™-ekre, amelyeket fogyóeszköznek tekintünk, és nem az eszköz részének.',
      'A CapnoGO standard garanciája egy évig érvényes, és magában foglalja az alkatrészeket, a munkadíjat, valamint a visszaküldést, ha azt a gyártó, a Better Physiology Ltd megköveteli. A garancia a CapnoGO szállítási dátumán aktiválódik.',
      'Kiterjesztett garanciaprogram is elérhető $145.00-ért.',
    ],
  },
  'customer-help': {
    question: 'Hogyan kaphatok segítséget vásárlóként?',
    paragraphs: [
      'Kifejezetten Önnek biztosítunk egy ügyfélszolgálati weboldalt (www.capno.us)!',
      'Hozzáférést biztosítunk olyan szolgáltatásokhoz, amelyek a többnyelvű mesterséges intelligenciától és hírösszefoglalóktól kezdve a képzési programokig és a személyes konzultációkig terjednek.',
    ],
  },
  'learn-capnolearning': {
    question: 'Hogyan tanulhatom meg gyakorolni a CapnoLearning®-et?',
    paragraphs: [
      'Ha magánfelhasználó, minden vásárló megkapja a CapnoLearning: An Introductory Guide című könyv PDF verzióját.',
      'Ha légzési szolgáltatásokat nyújtó szakember, látogasson el a www.bp.edu oldalra, vagy kattintson ide egy tájékoztató füzetért. A Professional School of Behavioral Health Sciences tanúsítványprogramot kínál a CapnoLearning®-ben.',
    ],
  },
}

export default hu
