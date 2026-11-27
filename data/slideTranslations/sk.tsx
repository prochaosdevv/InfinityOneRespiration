import type { SlideData } from '../slides'

// Slovak slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const sk: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p><strong className="text-brand">CapnoHeadset™</strong> vyzerá skvele. Je to výkonnostná učebná pomôcka, ktorá tak vyzerá aj funguje. Je ľahká (28 g) a pohodlná. Sedí na ušiach a obopína zadnú časť hlavy.</p>
        <p>Pripája sa k ľahko odnímateľnému <strong className="text-brand">CapnoSensor™</strong> (mikro-CO₂ senzoru s mikroelektronikou), ktorý sa pohodlne pripína na nos. Obidva spolu nielenže prenášajú dáta v reálnom čase pre okamžité zobrazenie a analýzu na počítačoch, tabletoch a mobilných telefónoch, ale <em><strong>tiež nezávisle od externých zariadení zbierajú a ukladajú dáta na neskoršie nahratie.</strong></em> Tento CapnoSensor™ sa pripája ku CapnoHeadset™ pomocou úzkeho, ohybného a mierne priehľadného plochého vodiča magnetom a dá sa vymeniť za pár sekúnd, ak je to potrebné alebo žiaduce.</p>
        <p>Neexistuje žiadny spotrebný materiál (napr. kanyly), hoci CapnoSensor™ môžete z akéhokoľvek dôvodu kedykoľvek vymeniť, napr. aby ste ho priradili konkrétnej osobe. Tento senzor nevyžaduje manuálnu nulovú kalibráciu. Voda a častice nikdy nie sú problémom. Kalibrácia CO₂ nie je potrebná; ak si nie ste istí, jednoducho vymeňte CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™ funguje na PC a Apple počítačoch. Jeho modul App funguje na mobilných telefónoch (Android a iPhone) a tabletoch (vrátane iPadu).</p>
        <p>Ako je opísané inde, CapnoSoftware je modulárny. Skladá sa z aplikácií softvérových <strong className="text-brand">MODULOV</strong>, ktoré tvoria systém na učenie dýchania, <strong className="text-brand">CapnoSystem</strong>, ktorý si používateľ môže prispôsobiť alebo zakúpiť v odporúčaných konfiguráciách podľa svojich preferencií.</p>
        <p>Zahŕňa mnoho obrazoviek spätnej väzby v reálnom čase pre dychovú fyziológiu, vrátane surového PCO₂, kapnogramovej grafiky, koncového exspiračného CO₂ (PetCO₂), dychovej frekvencie, kapnického indexu (indexu deficitu CO₂), lapania po dychu, prestávok v dýchaní a prerušených nádychov.</p>
        <p><em><strong>Spravuje až šesť nezávislých zariadení CapnoHeadset™ a HRV súčasne</strong></em> pre skupinovú prácu (s modulom Groupwork).</p>
        <p><em><strong>Automaticky sa pripája k nositeľným Bluetooth zariadeniam tretích strán</strong></em> pre HRV, EMG a SpO₂, a potom zobrazuje, integruje a zaznamenáva ich signály spolu so živými a nahratými dychovými dátami CapnoGO™.</p>
        <p><strong>POMOC:</strong> Prečítajte si knihu <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), pozrite si mnohé video návody dostupné v softvéri, preštudujte si podrobný návod, opýtajte sa našej AI na odpovede o fungovaní a funkciách softvéru a prihláste sa na odber našej živej konzultačnej služby pre softvérovú podporu.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoDatabase™ pozostáva z dvoch komplexných cloudových databázových systémov v súlade s HIPAA (vzájomne sa vylučujúcich):</p>
        <p><strong>(1) základný modul Report, na:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>zobrazovanie dátových správ</li>
          <li>úpravu dátových správ</li>
          <li>sťahovanie správ</li>
          <li>tlač dátových správ</li>
        </ul>
        <p><strong>(2) komplexný modul Management, na:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>vytváranie, zobrazovanie, sťahovanie, zostavovanie a tlač správ</li>
          <li>správu a sledovanie viacerých Trainer a ich Client</li>
          <li>sledovanie viacerých nástrojov a podrobností o prenájme</li>
          <li>dátové správy pre skupinovú prácu</li>
          <li>vypĺňanie, ukladanie, nahrávanie, sťahovanie a tlač formulárov relácií</li>
          <li>nezávislé prihlásenie CLIENT na prístup k dátam, správam a formulárom</li>
          <li>nezávislé prihlásenie TRAINER na prístup k dátam, správam a formulárom</li>
          <li>nástroje na offline analýzu dát a tvorbu správ</li>
          <li>mnoho funkcií na úpravu dátových správ</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Základný modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Zahŕňa softvér pre PC a Apple a je už súčasťou všetkých CapnoSystem.</p>
        <p>Základný modul zahŕňa protokoly testovania dýchania, výzvy úloh, zobrazenie živého signálu a histórie, nástroje na správu zobrazenia, nástroje na správu obrazovky, nástroje na správu signálu, tréning dychového vzoru, obrazovky tréningu biofeedbacku, snímanie obrazovky a grafov (snímky), textové poznámky počas živej relácie, zvukové poznámky počas živej relácie, ukladanie poznámok a snímok do priečinka na pracovnej ploche (nezávisle od zaznamenávania dát), sluchovú spätnú väzbu, verbálnu spätnú väzbu, monitorovanie na pozadí (napr. pri práci na počítači), správu prahov signálu, anotáciu živého grafu, integráciu senzorov SpO₂ Bluetooth tretích strán, vytváranie viacerých dátových záznamov v rámci nahratých relácií a mnoho funkcií zobrazenia a náhľadu, ako zmrazenie signálu, os X v absolútnom čase vs. čase hodín, úpravu veľkosti písma a prepínanie medzi PetCO₂ a odhadovaným PaCO₂.</p>
      </div>
    ),
  },
  13: {
    title: 'Modul pokročilých funkcií',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Zahŕňa mnoho užitočných funkcií, vrátane prepojenia (tethering) s inými používateľmi.</p>
        <p>Okrem štandardných funkcií Základného modulu ponúka Modul pokročilých funkcií mnoho ďalších softvérových funkcií, vrátane pridávania súvisiacich historických grafov k obrazovkám živého signálu (napr. dychov za minútu a kapnického indexu), prekrývania viacerých signálov na tom istom grafe (napr. PCO₂ s HRV), odhadovaného arteriálneho PetCO₂ (PaCO₂) biofeedbacku, alternatívnych možností vizuálneho biofeedbacku (zmeny farby signálu a pozadia), vytvárania/ukladania automatizovaných sekvencií úloh (napr. východiskový stav, stresor, zotavenie), viacerých digitálnych zobrazení priemerov alebo mediánov nad živými grafmi (Riadok mien), digitálnej prezentácie súvisiacich hodnôt signálu nad živými grafmi (Doplnkový riadok), možnosti "vyčistiť obrazovku", alternatívnych jednotiek merania signálu (mmHg, kPa, %), umiestnenia osi Y (ľavá alebo pravá strana grafu), prezentácie mriežkových čiar na grafe (ÁNO/NIE), možností zobrazenia signálu (napr. čiary, stĺpce), priradenia farby signálu, ovládania skrytia signálu (ZAPNUTÉ, VYPNUTÉ), možností zobrazenia prahu (napr. farba a pozadie), ukladania alternatívnych predvolených možností pre úvodnú obrazovku, <strong>a prepojenia (tethering) s inými vlastníkmi CapnoGO™</strong>, t. j. ukladania dát pochádzajúcich z klientskych nástrojov do cloudových účtov odborníka.</p>
        <p className="italic font-semibold">Tethering znamená pripojenie vášho CapnoGO™ ku CapnoGO™ inej osoby. Vyžaduje modul Clients.</p>
      </div>
    ),
  },
  14: {
    title: 'Modul mobilného telefónu',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Precvičujte si CapnoLearning na cestách.</p>
        <p>Existuje mnoho používateľov, ktorí uprednostňujú prácu na svojich tabletoch a mobilných telefónoch pred počítačmi. Práca na počítači môže byť tiež nepraktická alebo dokonca nemožná. Aplikácia pre mobilný telefón funguje s Android aj iPhone a dá sa stiahnuť z Apple App Store alebo Play Store. Dáta sa ukladajú do modulu Report alebo modulu Management.</p>
        <p>Monitorovanie v reálnom čase, biofeedback a záznam dát v Module mobilného telefónu zahŕňajú surový PCO₂ (kapnogram), PetCO₂, kapnický index, dychy za minútu, a fyziológiu SpO₂ a HRV tretích strán <b>(iba s modulom HRV)</b>.
        </p>
        <p>
           Funkcie aplikácie zahŕňajú tréning dychového vzoru, testovacie protokoly (napr. dychové frekvencie), možnosti výzvy úloh, textové a zvukové poznámky, snímanie obrazovky (snímky), ovládanie signálu a prahu (napr. funkciu zmrazenia), nastavenia verbálnej spätnej väzby, digitálne odčítania (napr. SpO₂), výber Client a Trainer (iba s modulmi Clients a Trainers), a funkciu nahrávania dát z CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Modul Clients',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Zbierajte dáta klientov, textové poznámky, zvukové poznámky a snímky. Vytvárajte správy.</p>
        <p>Odborníci ponúkajúci služby hodnotenia a vzdelávania dýchania budú nevyhnutne chcieť zhromažďovať dáta relácií a generovať správy relácií pre konkrétnych klientov, alebo pre iných používateľov — rodinu, priateľov a kolegov. Tento modul poskytuje túto možnosť. Bez neho môžete zaznamenávať dáta a ukladať informácie iba pod jedným menom (Self).</p>
        <p>Môžete vytvárať a upravovať profily Client a ukladať surové dáta, poznámky relácií, snímky obrazovky a zvukové poznámky do vášho modulu CapnoDatabase™ Report. Môžete vybrať existujúceho Client alebo vytvoriť nového, a to pred aj po vstupe do živých obrazoviek. Môžete sa tiež rozhodnúť poskytnúť svojmu Client vlastné jedinečné prihlásenie do databázy na zobrazenie jeho vlastných dát a správ.</p>
      </div>
    ),
  },
  16: {
    title: 'Modul E-šport',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Sledujte dýchanie (CO₂) v okamihoch neúspechu a úspechu počas hrania. Zaznamenávajte reakčný čas, čas pozornosti a presnosť.</p>
        <p>Modul integruje CapnoLearning® s profesionálnym e-športovým hraním, vrátane <em>League of Legends</em>, <em>Counter-Strike 2</em> a <em>Dota 2</em>. Modul sleduje CO₂ v reálnom čase počas hrania a identifikuje dychové návyky vyvolané konkrétnymi udalosťami, napr. stratou bodov, ktoré vážne ohrozujú dýchanie — nadmerné dýchanie vedúce k hypokapnii.</p>
        <p>Konkrétne meria účinky hypokapnie na reakčný čas, čas pozornosti a presnosť v kritických bodoch hier. Potom poskytuje hráčom nástroje a automatizované cvičenia, ako sa naučiť odpojiť dysfunkčné návyky, deaktivovať spúšťače návykov a zaviesť nové návyky, ktoré optimalizujú dýchanie a zlepšujú výkon.</p>
        <p>Okrem vyššie uvedených meraní výkonu môže tiež zlepšiť krátkodobú pamäť a strategické rozhodovanie, ako aj znížiť úzkosť z výkonu a ďalšie ohrozujúce emócie, napr. hnev vyvolaný hypokapniou.</p>
        <p className="font-semibold italic text-gray-600">POZNÁMKA: Systém CapnoGO™ E-šport tiež zahŕňa uzamknutú verziu Základného modulu; používanie ďalších modulov vyžaduje zakúpenie odomknutej verzie Základného modulu (250,00 $).</p>
      </div>
    ),
  },
  17: {
    title: 'Modul Groupwork',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Pracujte súčasne s až šiestimi nástrojmi CapnoGO, vrátane HRV, v prostredí workshopu.</p>
        <p>Mnoho odborníkov pracuje s klientmi v skupinových nastaveniach. V niektorých skupinách si členovia navzájom zdieľajú svoju osobnú dychovú fyziológiu, kde sa môžu učiť jeden od druhého pod vedením odborníka, napr. tehotné ženy. V iných skupinách odborníci monitorujú fyziológiu členov, zatiaľ čo čelia rovnakej výzve alebo vykonávajú rovnakú aktivitu, napr. záchranári a športovci. Tento modul umožňuje živé pozorovanie dychového správania a HRV pre až šesť osôb naraz. Jedinečné správy o skupinovej práci, digitálne aj grafické, sú potom dostupné v CapnoDatabase™ (modul Management).</p>
        <p className="italic font-semibold">Tento modul vyžaduje moduly Clients a Management.</p>
      </div>
    ),
  },
  18: {
    title: 'Modul HRV',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Pripojte svoj CapnoSoftware a Modul mobilného telefónu k HRV zariadeniu tretej strany. Integrujte živé HRV so živou dychovou fyziológiou a dátovými správami.</p>
        <p>Ľudia na celom svete praktizujú HRV tréning, kde je dychový tréning dôležitou súčasťou, na zvládanie stresu a emócií. Modul HRV importuje EKG alebo PPG dáta od výrobcov Bluetooth senzorov tretích strán, napr. hrudného pásu Polar (dostupného na Amazone), a rozširuje kapacitu CapnoSoftware™ o komplexný HRV biofeedback tréning v kombinácii s CapnoLearning®.</p>
        <p>Integruje osobné a profesionálne aplikácie HRV tréningu s monitorovaním PCO₂ na počítačoch, tabletoch a mobilných telefónoch. Grafy zahŕňajú srdcovú frekvenciu v reálnom čase úder po údere, amplitúdu respiračnej sínusovej arytmie (RSA), históriu signálu (živé streamovanie priemerov alebo mediánov), časy R-R intervalov (takogram), FFT grafiku (spektrálnu analýzu), jednotlivé frekvenčné pásma (VLF, LF a HF) a indexy aktivácie, parasympatického tonusu a parasympatickej rezervy.</p>
        <p>Obrazovky zahŕňajú viacero grafov týchto istých signálov spolu s dychovou fyziológiou, napr. surovým PCO₂ a PetCO₂. Aplikácia Modulu mobilného telefónu ponúka zjednodušenú verziu vyššie uvedeného.</p>
        <p className="italic font-semibold">Tento modul vyžaduje Bluetooth HRV zariadenia tretích strán, napr. hrudný pás Polar (H9 a H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Modul Management',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Poskytuje komplexné funkcie správy praxe na poskytovanie dychových služieb.</p>
        <p>Modul Management nahrádza modul Reports a v kombinácii s modulmi Client, Trainer a Groupwork poskytuje komplexnú správu ľudí, aktivít a dát, vrátane klientov, relácií, viacerých trénerov, viacerých nástrojov, skupinovej práce, sledovania v teréne, prenájmu nástrojov, prepojenia (tethering) na nezávislé nástroje, formulárov a ich vypĺňania, automatizovaného zostavovania správ a domácich úloh.</p>
        <p>Kolegovia-tréneri majú vlastné prihlásenia a môžu sledovať svojich vlastných klientov, ktorí sa tiež môžu prihlásiť a zobraziť si vlastné dáta relácií, správy odborníka a vyplnené formuláre. ADMIN (vlastník) môže sledovať všetkých trénerov, nástroje, klientov a relácie. Tento modul je dostupný z počítačového CapnoSoftware™ aj z aplikácie pre mobilný telefón.</p>
        <p>K dispozícii je mnoho vopred nakonfigurovaných správ relácií na výber, individuálnych aj skupinových, ktoré je možné prekonfigurovať a uložiť. Odborníci môžu vybrať konkrétne záznamy a automaticky ich zostaviť do jednej komplexnej správy, napr. poznámky relácie a správu, snímky relácie a správu, vyplnené formuláre, číselné dáta, grafy a anotácie.</p>
        <p>Cloudové nástroje na tvorbu správ CapnoDatabase™ <strong>je možné TIEŽ použiť na vytváranie rovnakého typu správ s dátami, ktoré sa nachádzajú offline na počítači</strong>, namiesto vo vašom cloudovom účte.</p>
      </div>
    ),
  },
  20: {
    title: 'Svalový modul (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Integrujte CapnoSoftware s EMG Bluetooth senzorom tretej strany. Sledujte svalovú aktivitu naživo počas CapnoLearning.</p>
        <p>Väčšina odborníkov na biofeedback zahŕňa svalový (EMG, elektromyografický) biofeedback tréning pri vykonávaní dychového biofeedbacku so svojimi klientmi. Tento modul importuje až štyri EMG signály súčasne od výrobcov EMG Bluetooth senzorov tretích strán.</p>
        <p>Modul rozširuje kapacitu CapnoSoftware™ o viackanálový EMG biofeedback tréning v kombinácii s dychovou fyziológiou poskytovanou CapnoGO™ a HRV fyziológiou poskytovanou modulom HRV (ak existuje). Poskytuje multigrafické obrazovky spätnej väzby EMG, grafy histórie EMG a grafy tréningu EMG vľavo-vpravo. Modul tiež rozširuje CapnoDatabase™ o dátové správy EMG v kombinácii s dychovou fyziológiou (a HRV, ak existuje).</p>
        <p className="italic font-semibold">EMG senzory sa musia zakúpiť priamo od výrobcu, napr. ANR na <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Modul Practicums',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Praktické cvičenia z knihy CapnoLearning sú automatizované pre osobné učenie a domáce úlohy klientov.</p>
        <p>Kniha <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) popisuje 14 praktických cvičení (practicums) na sebahodnotenie aj hodnotenie klienta o dychových návykoch, a na CapnoLearning®. Modul Practicums prináša automatizované verzie všetkých 14 praktických cvičení do CapnoSoftware™ spolu s automatizovanými pokynmi krok za krokom a dotazníkmi po cvičení. Keďže sa dáta z cvičení aj dotazníkov zbierajú počas opakovaných relácií, pokrok (alebo jeho nedostatok) sa prezentuje digitálne aj graficky.</p>
        <p>Správy je možné prehliadať v samotnom počítačovom softvéri aj v moduloch Report a Management CapnoDatabase™.</p>
      </div>
    ),
  },
  22: {
    title: 'Modul Reports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Poskytuje PDF správy pre všetky CapnoSystem. Ak existuje, modul Management nahrádza modul Reports.</p>
        <p>Modul Reports zahŕňa vopred nakonfigurované správy, ktoré je možné prispôsobiť, uložiť ako súbory PDF a vytlačiť; prístup k poznámkam relácií, zvukovým poznámkam, snímkam a nahrávkam Zoom; mnoho grafických ovládacích prvkov (napr. anotácia, posúvanie, priblíženie), zobrazenie a tlač číselných dátových tabuliek, prepojenie grafov, zobrazenie viacerých dátových záznamov v rámci konkrétnych relácií a prehrávanie živého signálu; a robenie poznámok správ a snímok nahratých dát na zahrnutie do PDF správ. Tento modul je dostupný z počítačového CapnoSoftware™ aj z aplikácie pre mobilný telefón.</p>
      </div>
    ),
  },
  23: {
    title: 'Modul Trainers',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Spája odborníkov a ich klientov, ktorí sa stávajú súčasťou vášho CapnoSystem.</p>
        <p>Mnoho odborníkov pracuje s kolegami v rovnakej organizácii, ktorí môžu používať rovnaký nástroj CapnoGO™ alebo ďalšie nástroje vlastnené rovnakou organizáciou.</p>
        <p>Tento modul poskytuje viacerým odborníkom (Trainer) vlastné prihlásenie do rovnakého účtu ADMIN (vlastníka) na prácu s vlastnými klientmi. To umožňuje sledovať a preverovať prácu kolegov-odborníkov (trénerov) s ich klientmi, ako to môže vyžadovať/chcieť ADMIN.</p>
        <p className="italic font-semibold">Modul Trainers vyžaduje modul Clients aj modul Management.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">pre každého, kto sa zaujíma o svoje vlastné dýchanie<br />dychové sebauvedomenie, sebaskúmanie a sebaregulácia</p>
        <div>
          <p className="font-bold underline mb-2">ZAHŔŇA:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ s jedným CapnoSensor™</li>
            <li>CapnoSoftware™, Modul Počítač (softvér pre Apple a/alebo PC)</li>
            <li>CapnoDatabase™, modul Report (s cloudovým účtom)</li>
            <li>Jeden rok bezplatného softvérového a cloudového predplatného</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Ročné softvérové a cloudové predplatné: 60,00 $ (prvý rok zdarma)</p>
          <p className="text-gray-500 text-xs">(revízie, aktualizácie, cloudový účet)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-šport',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">pre profesionálnych a vážnych hráčov<br />Zlepšenie výkonu — fyzického, kognitívneho a emocionálneho</p>
        <div>
          <p className="font-bold underline mb-2">ZAHŔŇA:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ s jedným CapnoSensor™</li>
            <li>CapnoSoftware™, modul aplikácie E-šport (softvér pre Apple a/alebo PC)</li>
            <li>CapnoDatabase™, modul Report (cloudový účet)</li>
            <li>Jeden rok bezplatného softvérového a cloudového predplatného</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">POZNÁMKA: Klienti CapnoGO™ E-šport, ktorí kupujú ďalšie moduly, musia zakúpiť aj odomknutý Základný modul.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Ročné softvérové a cloudové predplatné: 60,00 $ (prvý rok zdarma)</p>
          <p className="text-gray-500 text-xs">(revízie, aktualizácie, cloudový účet)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'Systém CapnoGO™ Advanced',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">pre nezávislých odborníkov, ktorí poskytujú<br />služby dychového vzdelávania svojim klientom</p>
        <div>
          <p className="font-bold underline mb-2">ZAHŔŇA:</p>
          <p>CapnoGO Basic s</p>
          <p className="font-bold italic mt-1">Štyrmi ďalšími modulmi</p>
          <ul className="space-y-1 mt-1">
            <li>Modul pokročilých funkcií (zdarma)</li>
            <li>Modul mobilného telefónu</li>
            <li>Modul Clients</li>
            <li>Modul Practicums</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: 1 745,00 $</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'Systém CapnoGO™ Professional',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">pre firmy ponúkajúce služby dychového vzdelávania,<br />ktoré zároveň spravujú ľudí, aktivity a technológie</p>
        <div>
          <p className="font-bold underline mb-2">ZAHŔŇA:</p>
          <p>CapnoGO Basic s</p>
          <p className="font-bold italic mt-1">SIEDMIMI ďalšími modulmi s ďalšími službami</p>
          <ul className="space-y-1 mt-1">
            <li>Modul pokročilých funkcií (zdarma)</li>
            <li>Modul mobilného telefónu</li>
            <li>Modul Clients</li>
            <li>Modul HRV</li>
            <li>Modul Practicums</li>
            <li>Modul Management (databáza)</li>
            <li>Modul Trainers</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Predĺžená záruka (dva roky, vrátane náhodného poškodenia)</li>
            <li>Jeden rok bezplatný Live Tech Support - štyri termíny (195,00 $ potom)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: 2 495,00 $</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Ktorý CapnoSystem™ — Advanced alebo Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSystem™ Professional je pre odborníkov, trénerov a konzultantov, ktorí ponúkajú dychové služby ako neoddeliteľnú súčasť svojho podnikania, napr. poradenstvo v oblasti výkonu. Ak platí <strong>akýkoľvek počet</strong> z nasledujúcich charakteristík/funkcií, odporúčame CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
          {[
            'Komplexný systém na správu dychových služieb znie pre nás ideálne.',
            'Plánujeme používať viacero nástrojov v našom podnikaní, napr. vo fitness centre.',
            'CapnoGO™ bude používať viac ako jeden odborník.',
            'Plánujeme zbierať dáta v teréne, nielen na mieste.',
            'Klienti budú potrebovať vlastné prihlásenie na zobrazenie svojich dát a správ.',
            'Plánujeme prenajímať nástroje CapnoGO™ klientom.',
            'Prispôsobenie a automatické zostavovanie dátových správ je pre nás dôležité.',
            'Je pre nás dôležité vedieť vytvárať dátové správy offline, nielen v cloude.',
            'Vstavaný formulár rozhovoru pre klientov a trénerov by nám bol užitočný.',
            'Používame CapnoGO™ na výskumné účely.',
            'Multimodálna práca, t. j. EMG a HRV, je základom našej služby.',
            'Skupinová práca s viacerými klientmi a nástrojmi zodpovedá nášmu modelu služieb.',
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
    title: 'Systém CapnoGO™ Group',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">na simultánne pozorovanie dychovej fyziológie<br />u viacerých hráčov počas skupinovej interakcie</p>
        <div>
          <p className="font-bold underline mb-2">ZAHŔŇA:</p>
          <p>CapnoGO Basic s</p>
          <p className="font-bold italic mt-1">Štyrmi ďalšími modulmi</p>
          <ul className="space-y-1 mt-1">
            <li>Modul pokročilých funkcií (zdarma)</li>
            <li>Modul Clients</li>
            <li>Modul Group</li>
            <li>Modul Management</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: 1 745,00 $, za CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">za CapnoGO™</p>
          <p className="text-gray-500 text-xs">2 až 6 nástrojov CapnoGO</p>
          <p className="text-gray-500 text-xs">2 až 6 Bluetooth HRV senzorov (s modulom HRV)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'O CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSensor je jednorazový mikrosenzor. Ak je váš nástroj nekalibrovaný alebo signál CO₂ nečíta správne, senzor zahoďte a nahraďte ho iným.</p>
        <p><strong>Osobné použitie:</strong> Jeden senzor môžete používať neobmedzene dlho na osobné použitie. Senzor môžete čistiť 70% izopropylalkoholom. Použite na to rozprašovaciu fľašu. Postupujte podľa pokynov dodaných s CapnoSensor™.</p>
        <p><strong>Profesionálne použitie:</strong> Priraďte CapnoSensor™ klientovi. Uistite sa, že rozumejú, že je určený iba na ich vlastné použitie. Zahrňte náklady do svojho honoráru alebo ich účtujte samostatne. Dajte alebo predajte ho svojmu klientovi. Napíšte jeho meno na sáčok dodaný s CapnoSensor™. Môžete ho používať neobmedzene dlho s rovnakým klientom. NEPOUŽÍVAJTE rovnaký CapnoSensor™ s viacerými klientmi.</p>
        {/* <p className="font-semibold text-brand">Balenia piatich CapnoSensor™ si môžete zakúpiť za 295,00 $.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Ďalšie nástroje',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Aplikačné moduly sú súčasťami konkrétnych nástrojov. Pri zakúpení sú priradené konkrétnym CapnoHeadset™. Každý nástroj vyžaduje svoju vlastnú konfiguráciu modulov.</p>
        <p><em><strong>Ak sa rozhodnete zakúpiť ďalšie nástroje</strong></em>, môžete sa rozhodnúť nastaviť <strong>NEZÁVISLÉ</strong> účty pre každý z nich <strong>ALEBO</strong> ich zahrnúť do <strong>ROVNAKÉHO</strong> účtu. Ak sú na rovnakom účte, dáta všetkých sú spravované spolu s rovnakými prihlasovacími údajmi. Ak chcete nakonfigurovať viacero systémov na rovnakom účte, nakonfigurujte každý nástroj CapnoGO aspoň s týmito tromi modulmi: Pokročilé funkcie, Clients a Management.</p>
        <p>Ak napríklad pridáte modul HRV k jednému systému CapnoGO, ale nie k druhému, práca s HRV bude možná iba pri použití daného nástroja. Napríklad prepojenie dvoch nástrojov CapnoGO™ nakonfigurovaných ako systémy Advanced vyžaduje zakúpenie dvoch modulov Management, jedného pre každý systém Advanced.</p>
      </div>
    ),
  },
  33: {
    title: 'Ročné predplatné',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Softvérové a cloudové predplatné: 60,00 $</p>
          <p className="italic mb-2">Zahŕňa nasledujúce služby:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Podpora AI</li>
            <li>Softvérové aktualizácie</li>
            <li>Softvérové revízie</li>
            <li>Cloudový databázový účet</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Live Tech Support: 195,00 $</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Živá softvérová a aplikačná podpora podľa dohody</li>
            <li>Zahŕňa štyri termíny</li>
            <li className="text-red-600 font-medium">Táto služba NEZAHŔŇA dychovú konzultáciu.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Predĺžená záruka',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">UPGRADY</p>
          <ul className="space-y-1">
            <li>Upgrade z Basic na Advanced: 750,00 $</li>
            <li>Upgrade z Basic na Professional: 1 500 $</li>
            <li>Upgrade z Advanced na Professional: 750,00 $</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Balenie piatich: 295,00 $ (59,00 $ za kus)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">PREDĹŽENÁ ZÁRUKA</p> */}
          <ul className="space-y-1">
            <li>Musí sa zakúpiť spolu s CapnoGO™</li>
            <li>Dva roky, 145,00 $</li>
            <li>Náhodné poškodenie</li>
            <li>Nezahŕňa jednorazový CapnoSensor™</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default sk
