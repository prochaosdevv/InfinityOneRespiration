import type { CapnoDataTranslation } from '@/lib/capno-data'

// Slovak translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const sk: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Modul Pokročilé funkcie',
      tagline: 'Obsahuje mnoho užitočných funkcií vrátane tetheringu s inými používateľmi.',
      paragraphs: [
        'Okrem štandardných funkcií modulu Basic ponúka modul Pokročilé funkcie mnoho ďalších softvérových funkcií, vrátane pridania sprievodných historických grafov k obrazovkám živého signálu (napr. dychy za minútu a index kapnie), prekrytia viacerých signálov v tom istom grafe (napr. PCO₂ s HRV), biofeedbacku odhadovaného arteriálneho PetCO₂ (PaCO₂), alternatívnych možností vizuálneho biofeedbacku (zmeny farby signálu a pozadia), vytvárania/ukladania automatizovaných sekvencií úloh (napr. východisková hodnota, stresor, zotavenie), viacerých digitálnych zobrazení priemerov alebo mediánov nad živými grafmi (Panel mena), digitálnej prezentácie súvisiacich hodnôt signálu nad živými grafmi, napr. dychy za minútu (Doplnkový panel), možnosti „vymazať obrazovku", alternatívnych jednotiek merania signálu (mmHg, kPa, %), umiestnenia osi Y (vľavo alebo vpravo od grafu), zobrazenia mriežkových čiar v grafoch (ÁNO/NIE), možností zobrazenia signálu (napr. čiary, stĺpce), priradenia farby signálu, ovládania skrytia signálu (ZAP, VYP), možností zobrazenia prahových hodnôt (napr. farby a pozadie), ukladania alternatívnych predvolených možností úvodnej obrazovky a tetheringu s ďalšími vlastníkmi CapnoGO™, teda ukladania údajov pochádzajúcich z prístrojov klientov do Cloud účtov odborníka.',
      ],
      requires: 'Tethering znamená prepojenie vášho CapnoGO™ s CapnoGO™ inej osoby. Vyžaduje modul Clients.',
    },
    cellphone: {
      name: 'Modul Mobilný telefón',
      tagline: 'Precvičujte CapnoLearning kdekoľvek.',
      paragraphs: [
        'Mnoho používateľov uprednostňuje prácu na tabletoch a mobilných telefónoch pred počítačmi. Práca na počítači môže byť tiež nepraktická alebo dokonca nemožná. Mobilná aplikácia funguje s Androidom aj s iPhonom a možno ju stiahnuť z Apple App Store alebo Play Store. Údaje sa ukladajú buď do modulu Reports, alebo do modulu Management.',
        'Monitorovanie v reálnom čase, biofeedback a záznam údajov modulu Mobilný telefón zahŕňajú surové PCO₂ (kapnogram), PetCO₂, index kapnie, dychy za minútu a fyziológiu SpO₂ a HRV od tretích strán (§len s modulom HRV§).',
        'Funkcie aplikácie zahŕňajú tréning dychových šablón, testovacie protokoly (napr. dychové frekvencie), možnosti výziev v úlohách, zaznamenávanie textových a zvukových poznámok, snímanie obrazovky (snímky), ovládanie signálu a prahových hodnôt (napr. funkciu zmrazenia), nastavenia verbálnej spätnej väzby, digitálne hodnoty (napr. SpO₂), výber Client a Trainer (len s modulmi Clients a Trainers) a funkciu nahrávania údajov z CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Modul Clients',
      tagline: 'Zhromažďujte údaje klientov, textové poznámky, zvukové poznámky a snímky obrazovky. Vytvárajte správy.',
      paragraphs: [
        'Odborníci poskytujúci služby hodnotenia a učenia dýchania budú nutne chcieť zhromažďovať údaje zo sedení a generovať správy zo sedení pre konkrétnych klientov, alebo v prípade iných používateľov — rodinu, priateľov a kolegov. Tento modul poskytuje túto možnosť. Bez neho môžete zaznamenávať údaje a ukladať informácie iba pod jedným menom (Self). Môžete vytvárať a upravovať profily Client a ukladať surové údaje, poznámky zo sedenia, snímky obrazovky a zvukové poznámky do modulu Reports vašej CapnoDatabase™. Môžete vybrať existujúceho Client alebo vytvoriť nového pred vstupom do živých obrazoviek alebo po ňom. Môžete tiež poskytnúť svojmu Client vlastné prihlásenie do databázy, aby si mohol prezerať svoje vlastné údaje a správy.',
      ],
    },
    basic: {
      name: 'Modul Počítač',
      tagline: 'Obsahuje softvér pre PC a Apple a je súčasťou všetkých systémov CapnoSystem.',
      paragraphs: [
        'Modul Basic zahŕňa protokoly testovania dýchania, úlohové výzvy, zobrazenia živého signálu a histórie, nástroje na správu zobrazenia, nástroje na správu obrazovky, nástroje na správu signálu, tréning dychových šablón, obrazovky tréningu biofeedbacku, snímanie obrazovky a grafov (snímky), zaznamenávanie textových poznámok počas živého sedenia, zaznamenávanie zvukových poznámok počas živého sedenia, ukladanie poznámok a snímok do priečinka na pracovnej ploche (nezávisle od záznamu údajov), sluchovú spätnú väzbu, verbálnu spätnú väzbu, monitorovanie na pozadí (napr. pri práci na počítači), správu prahových hodnôt signálu, anotácie živého grafu, integráciu bluetooth senzorov SpO₂ tretích strán, vytváranie viacerých dátových záznamov v rámci zaznamenaných sedení a mnoho funkcií obrazovky a zobrazenia, ako je zmrazenie signálu, os X v absolútnom čase vs. čase hodín, úpravu veľkosti písma a prepínanie medzi PetCO₂ a odhadovaným PaCO₂.',
      ],
    },
    esports: {
      name: 'Modul E-šport',
      tagline: 'Sledujte dýchanie (CO₂) v chvíľach neúspechu a úspechu pri hraní.\nZaznamenávajte reakčný čas, dobu pozornosti a presnosť.',
      paragraphs: [
        'Modul integruje CapnoLearning® s profesionálnym hraním E-športu, vrátane League of Legends, Counter-Strike 2 a Dota 2. Modul sleduje CO₂ v reálnom čase počas hrania a identifikuje dychové návyky vyvolané konkrétnymi udalosťami (napr. stratou bodov), ktoré vážne narúšajú dýchanie — teda hyperventiláciu vedúcu k hypokapnii.',
        'Konkrétne meria účinky hypokapnie na reakčný čas, dobu pozornosti a presnosť v kritických okamihoch hier. Následne poskytuje hráčom nástroje a automatizované praktiká, aby sa naučili odpútať sa od dysfunkčných návykov, deaktivovať spúšťače návykov a vytvoriť nové návyky, ktoré optimalizujú dýchanie a zlepšujú výkon.',
        'Okrem vyššie uvedených meraní výkonu môže tiež zlepšiť krátkodobú pamäť a strategické rozhodovanie, ako aj znížiť úzkosť z výkonu a ďalšie ohrozujúce emócie, napr. hnev vyvolaný hypokapniou.',
      ],
      requires: 'POZNÁMKA: Systém CapnoGO™ E-šport tiež obsahuje uzamknutú verziu modulu Basic; použitie ďalších modulov vyžaduje kúpu odomknutej verzie modulu Basic (250,00 USD).',
    },
    groupwork: {
      name: 'Modul Groupwork',
      tagline: 'Pracujte súčasne s až šiestimi prístrojmi CapnoGO,\nvrátane HRV, v prostredí workshopu.',
      paragraphs: [
        'Mnoho odborníkov pracuje s klientmi v skupinovom prostredí. V niektorých skupinách si členovia navzájom zdieľajú svoju osobnú fyziológiu dýchania a učia sa od seba navzájom pod vedením odborníka, napr. tehotné ženy. V iných skupinách odborníci sledujú fyziológiu členov, keď čelia rovnakej výzve alebo vykonávajú rovnakú aktivitu, napr. záchranári a športovci. Tento modul podporuje živé pozorovanie dychového správania a HRV pre až šesť subjektov naraz. Jedinečné správy o skupinovej práci, vrátane digitálnych a grafických správ, sú potom dostupné v CapnoDatabase™ (modul Management).',
      ],
      requires: 'Tento modul vyžaduje moduly Clients a Management.',
    },
    hrv: {
      name: 'Modul HRV',
      tagline: 'Prepojte svoj CapnoSoftware a modul Mobilný telefón so zariadeniami HRV tretích strán.\nIntegrujte živé HRV so živou fyziológiou dýchania a dátovými správami.',
      paragraphs: [
        'Ľudia po celom svete vykonávajú tréning HRV, ktorého dôležitou súčasťou je tréning dýchania, na zvládanie stresu a emócií. Modul HRV importuje údaje EKG alebo PPG od výrobcov bluetooth senzorov tretích strán, napr. pásu Polar (dostupného na Amazone), a rozširuje kapacitu CapnoSoftware™ o komplexný tréning biofeedbacku HRV v kombinácii s CapnoLearning®.',
        'Integruje osobné a profesionálne aplikácie tréningu HRV s monitorovaním PCO₂ na počítačoch, tabletoch a mobilných telefónoch. Grafy zahŕňajú srdcovú frekvenciu v reálnom čase úder po údere, amplitúdu respiračnej sínusovej arytmie (RSA), histórie signálu (živé streamovanie priemerov alebo mediánov), časy intervalov R-R (takogram), grafiku FFT (spektrálnu analýzu), jednotlivé frekvenčné pásma (VLF, LF a HF) a indexy aktivácie, parasympatického tonusu a parasympatickej rezervy.',
        'Obrazovky zahŕňajú viacero grafov týchto istých signálov spolu s fyziológiou dýchania, napr. surové PCO₂ a PetCO₂. Aplikácia modulu Mobilný telefón poskytuje zjednodušenú verziu vyššie uvedeného.',
      ],
      requires: 'Tento modul vyžaduje bluetooth zariadenia HRV tretích strán, napr. pás Polar (H9 a H10).',
    },
    management: {
      name: 'Modul Management',
      tagline: 'Poskytuje komplexné funkcie správy praxe\npre poskytovanie dychových služieb.',
      paragraphs: [
        'Modul Management nahrádza modul Reports a v kombinácii s modulmi Clients, Trainers a Groupwork poskytuje komplexnú správu ľudí, aktivít a údajov, vrátane klientov, sedení, viacerých trainerov, viacerých prístrojov, skupinovej práce, terénneho sledovania, prenájmu prístrojov, tetheringu k nezávislým prístrojom, formulárov a ich vypĺňania, automatizovaného zostavovania správ a zadávania domácich úloh.',
        'Kolegovia trainer majú vlastné prihlásenia a môžu sledovať svojich vlastných klientov, ktorí sa tiež môžu prihlásiť, aby videli svoje údaje zo sedenia, správy odborníka a vyplnené formuláre. ADMIN (vlastník) môže sledovať všetkých trainerov, prístroje, klientov a sedenia. Tento modul je prístupný z počítačového CapnoSoftware™ aj z aplikácie Mobilný telefón.',
        'K dispozícii je mnoho vopred nakonfigurovaných správ zo sedenia na výber, individuálnych aj skupinových, ktoré možno rekonfigurovať a uložiť. Odborníci môžu vybrať konkrétne záznamy a automaticky ich zostaviť do jednej komplexnej správy, napr. poznámky zo sedenia a správy, snímky zo sedenia a správy, vyplnené formuláre, číselné údaje, grafy a anotácie. Nástroje na tvorbu správ CapnoDatabase™ v Cloud možno TIEŽ použiť na vytvorenie rovnakých správ s údajmi umiestnenými offline v počítači namiesto v Cloud účte.',
      ],
    },
    muscles: {
      name: 'Modul Svaly (EMG)',
      tagline: 'Integrujte CapnoSoftware s bluetooth senzormi EMG tretích strán.\nSledujte živú svalovú aktivitu počas CapnoLearning.',
      paragraphs: [
        'Väčšina odborníkov na biofeedback zahŕňa tréning svalového (EMG, elektromyografického) biofeedbacku pri vykonávaní dychového biofeedbacku so svojimi klientmi. Tento modul importuje až štyri signály EMG súčasne od výrobcov bluetooth senzorov EMG tretích strán.',
        'Tento modul rozširuje kapacitu CapnoSoftware™ o viackanálový tréning biofeedbacku EMG, kombinovaný s fyziológiou dýchania z CapnoGO™ a fyziológiou HRV z modulu HRV (ak je prítomný). Poskytuje viacgrafové obrazovky spätnej väzby EMG, historické grafy EMG a ľavo-pravé tréningové grafy EMG. Modul tiež rozširuje CapnoDatabase™ o správy údajov EMG v kombinácii s fyziológiou dýchania (a HRV, ak je prítomná).',
      ],
      requires: 'Senzory EMG je potrebné kúpiť priamo od výrobcu, napr. ANR na www.anrcorp.com.',
    },
    practicums: {
      name: 'Modul Practicums',
      tagline: 'Praktiká prezentované v knihe CapnoLearning sú automatizované\npre osobné učenie a domáce úlohy klientov.',
      paragraphs: [
        'Kniha CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) opisuje 14 praktík na hodnotenie dychových návykov, vlastných aj klientov, a tiež pre CapnoLearning®. Modul Practicums prináša automatizované verzie všetkých 14 praktík do CapnoSoftware™ spolu s automatizovanými pokynmi krok za krokom a dotazníkmi po praktiku. Keďže sa údaje z praktík aj dotazníkov zhromažďujú počas opakovaných sedení, pokrok (alebo jeho absencia) sa prezentuje v digitálnom aj grafickom formáte.',
        'Správy sú prístupné priamo v počítačovom softvéri aj v moduloch Reports a Management CapnoDatabase™.',
      ],
    },
    reports: {
      name: 'Modul Reports',
      tagline: 'Poskytuje PDF správy pre všetky systémy CapnoSystem.\nAk je prítomný, modul Management nahrádza modul Reports.',
      paragraphs: [
        'Modul Reports zahŕňa vopred nakonfigurované správy, ktoré možno prispôsobiť, uložiť ako súbory PDF a vytlačiť; prístup k poznámkam zo sedenia, zvukovým poznámkam, snímkam a nahrávkam Zoom; mnoho ovládacích prvkov grafu (napr. anotácie, posúvanie, priblíženie), zobrazenie a tlač tabuliek číselných údajov, prepojenie grafov, zobrazenie viacerých dátových záznamov v rámci konkrétnych sedení a prehrávanie živého signálu; a zaznamenávanie poznámok k správe a snímok zaznamenaných údajov na zahrnutie do PDF správ. Tento modul je prístupný z počítačového CapnoSoftware™ aj z mobilnej aplikácie.',
      ],
    },
    trainers: {
      name: 'Modul Trainers',
      tagline: 'Prepojte odborníkov a ich klientov,\nktorí sa stanú súčasťou vášho CapnoSystem.',
      paragraphs: [
        'Mnoho odborníkov pracuje s kolegami v rámci tej istej organizácie, ktorí môžu používať rovnaký prístroj CapnoGO™ alebo ďalšie prístroje vlastnené rovnakou organizáciou.',
        'Tento modul poskytuje viacerým odborníkom (Trainer) vlastné prihlásenie do rovnakého účtu ADMIN (vlastníka) na prácu s vlastnými klientmi. To umožňuje sledovať a kontrolovať prácu kolegov odborníkov (trainer) s ich klientmi podľa potreby/priania ADMIN.',
      ],
      requires: 'Modul Trainers vyžaduje modul Clients aj modul Management.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Pre každého, kto sa zaujíma o vlastné dýchanie\nuvedomenie si dýchania, sebapoznávanie a sebariadenie.',
      includes: [
        'CapnoHeadset™ s jedným CapnoSensor™',
        'CapnoSoftware™, Modul Počítač (softvér Apple a/alebo PC)',
        'CapnoDatabase™, Modul Reports (s Cloud účtom)',
        'Jeden rok zdarma Predplatné softvéru a Cloud (60,00 $ potom)',
      ],
      subscriptions: ['Ročné predplatné softvéru a Cloud: 60,00 $ (prvý rok zdarma)'],
    },
    esports: {
      subtitle: 'Pre profesionálnych a vážne zmýšľajúcich hráčov\nZlepšenie výkonu - fyzického, kognitívneho a emocionálneho.',
      includes: [
        'CapnoHeadset™ s jedným CapnoSensor™',
        'CapnoSoftware™, Modul aplikácie E-šport (softvér Apple a/alebo PC)',
        'CapnoDatabase™, Modul Reports (Cloud účet)',
        'Jeden rok zdarma Predplatné softvéru a Cloud (60,00 $ potom)',
      ],
      subscriptions: ['Ročné predplatné softvéru a Cloud: 60,00 $ (prvý rok zdarma)'],
      note: 'POZNÁMKA: zákazníci E-športu kupujúci ďalšie moduly musia tiež zakúpiť odomknutý modul Basic.',
    },
    advanced: {
      name: 'Systém CapnoGO™ Advanced',
      subtitle: 'Pre nezávislých odborníkov poskytujúcich \nslužby výučby dýchania klientom.',
      includes: [
        'CapnoGO Basic so štyrmi ďalšími modulmi:',
        '— Modul Pokročilé funkcie (zdarma)',
        '— Modul Mobilný telefón',
        '— Modul Clients',
        '— Modul Practicums',
      ],
      subscriptions: ['Ročné predplatné softvéru a Cloud: 60,00 $ (prvý rok zdarma)'],
    },
    professional: {
      name: 'Systém CapnoGO™ Professional',
      subtitle: 'Pre firmy ponúkajúce služby výučby dýchania \npri súčasnej správe ľudí, aktivít a technológií.',
      includes: [
        'CapnoGO Basic so siedmimi ďalšími modulmi a službami:',
        '— Modul Pokročilé funkcie (zdarma)',
        '— Modul Mobilný telefón',
        '— Modul Clients',
        '— Modul HRV',
        '— Modul Practicums',
        '— Modul Management (Databáza)',
        '— Modul Trainers',
        '— Predĺžená záruka (dva roky a náhodné poškodenie)',
      ],
      subscriptions: [
        'Ročné predplatné softvéru a Cloud: 60,00 $ (prvý rok zdarma)',
        'Jeden rok zdarma živá technická podpora — štyri stretnutia (195,00 $ potom)',
      ],
    },
    group: {
      name: 'Systém CapnoGO™ Group',
      subtitle: 'Na súčasné pozorovanie fyziológie dýchania\nu viacerých účastníkov počas skupinových interakcií.',
      includes: [
        'Každý prístroj zahŕňa:',
        'CapnoHeadset™ s jedným CapnoSensor™',
        'CapnoSoftware™, Modul Počítač + CapnoDatabase™ Modul Reports',
        'Štyri ďalšie moduly, jeden zdarma:',
        '— Modul Pokročilé funkcie (zdarma)',
        '— Modul Clients',
        '— Modul Group',
        '— Modul Management',
      ],
      subscriptions: [
        'Ročné predplatné softvéru a Cloud: 60,00 $ za prístroj (prvý rok zdarma)',
        '2 až 6 prístrojov CapnoGO',
        '2 až 6 bluetooth senzorov HRV (s modulom HRV)',
      ],
    },
  },
  professionalCriteria: [
    'Komplexný systém na správu dychových služieb nám znie ideálne.',
    'Plánujeme používať viacero prístrojov v našom podnikaní, napr. vo fitness centre.',
    'CapnoGO™ bude používať viac ako jeden odborník.',
    'Plánujeme zbierať údaje v teréne, nielen na mieste.',
    'Klienti budú potrebovať vlastné prihlásenie, aby videli svoje údaje a správy.',
    'Plánujeme prenajímať prístroje CapnoGO™ klientom.',
    'Prispôsobenie a automatizácia dátových správ je pre nás dôležité.',
    'Je pre nás nevyhnutné, aby sme mohli vytvárať dátové správy offline, nielen v Cloud.',
    'Vstavané formuláre rozhovorov pre klientov a trainerov by nám boli užitočné.',
    'Budeme používať CapnoGO™ na výskumné účely.',
    'Multimodálna práca, teda EMG a HRV, je základom našich služieb.',
    'Skupinová práca s viacerými klientmi a prístrojmi zodpovedá nášmu modelu služieb.',
  ],
}

export default sk
