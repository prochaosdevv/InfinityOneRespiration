import type { CapnoDataTranslation } from '@/lib/capno-data'

// Czech translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const cs: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Modul Pokročilé funkce',
      tagline: 'Obsahuje mnoho užitečných funkcí, včetně tetheringu s jinými uživateli.',
      paragraphs: [
        'Kromě standardních funkcí modulu Basic nabízí Modul Pokročilé funkce mnoho dalších softwarových funkcí, včetně přidání doprovodných historických grafů k obrazovkám živého signálu (např. dechů za minutu a indexu kapnie), překrytí více signálů ve stejném grafu (např. PCO₂ s HRV), biofeedbacku odhadovaného arteriálního PetCO₂ (PaCO₂), alternativních možností vizuálního biofeedbacku (změny barvy signálu a pozadí), vytváření/ukládání automatizovaných sekvencí úkolů (např. výchozí stav, stresor, zotavení), více digitálních zobrazení průměrů nebo mediánů nad živými grafy (Panel jména), digitální prezentace souvisejících hodnot signálu nad živými grafy, např. dechů za minutu (Doplňkový panel), možnost "vymazat obrazovku", alternativní jednotky měření signálu (mmHg, kPa, %), umístění osy Y (vlevo nebo vpravo od grafu), zobrazení mřížkových čar v grafech (ANO/NE), možnosti zobrazení signálu (např. čáry, sloupce), přiřazení barvy signálu, ovládání skrytí signálu (ZAP, VYP), možnosti zobrazení prahových hodnot (např. barvy a pozadí), ukládání alternativních výchozích možností úvodní obrazovky a tethering s dalšími vlastníky CapnoGO™, tedy ukládání dat pocházejících z přístrojů klientů do Cloud účtů odborníka.',
      ],
      requires: 'Tethering znamená propojení vašeho CapnoGO™ s CapnoGO™ jiné osoby. Vyžaduje modul Clients.',
    },
    cellphone: {
      name: 'Modul Mobilní telefon',
      tagline: 'Procvičujte CapnoLearning kdekoli.',
      paragraphs: [
        'Mnoho uživatelů preferuje práci na tabletech a mobilních telefonech před počítači. Práce na počítači může být také nepraktická nebo dokonce nemožná. Mobilní aplikace funguje jak s Androidem, tak s iPhonem a lze ji stáhnout z Apple App Store nebo Play Store. Data se ukládají buď do modulu Reports, nebo do modulu Management.',
        'Monitorování v reálném čase, biofeedback a záznam dat modulu Mobilní telefon zahrnují surové PCO₂ (kapnogram), PetCO₂, index kapnie, dechy za minutu a fyziologii SpO₂ a HRV od třetích stran (§pouze s modulem HRV§).',
        'Funkce aplikace zahrnují trénink dechových šablon, testovací protokoly (např. dechové frekvence), možnosti výzev v úkolech, zaznamenávání textových a zvukových poznámek, snímání obrazovky (snímky), ovládání signálu a prahových hodnot (např. funkce zmrazení), nastavení verbální zpětné vazby, digitální hodnoty (např. SpO₂), výběr Client a Trainer (pouze s moduly Clients a Trainers) a funkci nahrávání dat z CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Modul Clients',
      tagline: 'Shromažďujte data klientů, textové poznámky, zvukové poznámky a snímky obrazovky. Vytvářejte zprávy.',
      paragraphs: [
        'Odborníci poskytující služby hodnocení a učení dýchání budou nutně chtít shromažďovat data ze sezení a generovat zprávy ze sezení pro konkrétní klienty, nebo v případě jiných uživatelů — rodinu, přátele a kolegy. Tento modul tuto možnost poskytuje. Bez něj můžete zaznamenávat data a ukládat informace pouze pod jedním jménem (Self). Můžete vytvářet a upravovat profily Client a ukládat surová data, poznámky ze sezení, snímky obrazovky a zvukové poznámky do modulu Reports vaší CapnoDatabase™. Můžete vybrat existujícího Client nebo vytvořit nového před vstupem do živých obrazovek nebo po něm. Můžete také poskytnout svému Client vlastní přihlášení do databáze, aby si mohl prohlížet svá vlastní data a zprávy.',
      ],
    },
    basic: {
      name: 'Modul Počítač',
      tagline: 'Obsahuje software pro PC a Apple a je součástí všech systémů CapnoSystem.',
      paragraphs: [
        'Modul Basic zahrnuje protokoly testování dýchání, úkolové výzvy, zobrazení živého signálu a historie, nástroje pro správu zobrazení, nástroje pro správu obrazovky, nástroje pro správu signálu, trénink dechových šablon, obrazovky tréninku biofeedbacku, snímání obrazovky a grafů (snímky), zaznamenávání textových poznámek během živého sezení, zaznamenávání zvukových poznámek během živého sezení, ukládání poznámek a snímků do složky na ploše (nezávisle na záznamu dat), sluchovou zpětnou vazbu, verbální zpětnou vazbu, monitorování na pozadí (např. při práci na počítači), správu prahových hodnot signálu, anotace živého grafu, integraci bluetooth senzorů SpO₂ třetích stran, vytváření více datových záznamů v rámci zaznamenaných sezení a mnoho funkcí obrazovky a zobrazení, jako je zmrazení signálu, osa X v absolutním čase vs. čase hodin, úprava velikosti písma a přepínání mezi PetCO₂ a odhadovaným PaCO₂.',
      ],
    },
    esports: {
      name: 'Modul E-sport',
      tagline: 'Sledujte dýchání (CO₂) ve chvílích neúspěchu a úspěchu při hraní.\nZaznamenávejte reakční čas, dobu pozornosti a přesnost.',
      paragraphs: [
        'Modul integruje CapnoLearning® s profesionálním hraním E-sportu, včetně League of Legends, Counter-Strike 2 a Dota 2. Modul sleduje CO₂ v reálném čase během hraní a identifikuje dechové návyky vyvolané konkrétními událostmi (např. ztrátou bodů), které vážně narušují dýchání — tedy hyperventilaci vedoucí k hypokapnii.',
        'Konkrétně měří účinky hypokapnie na reakční čas, dobu pozornosti a přesnost v kritických okamžicích her. Poté poskytuje hráčům nástroje a automatizované praktikum, aby se naučili odpoutat se od dysfunkčních návyků, deaktivovat spouštěče návyků a vytvořit nové návyky, které optimalizují dýchání a zlepšují výkon.',
        'Kromě výše uvedených měření výkonu může také zlepšit krátkodobou paměť a strategické rozhodování, stejně jako snížit úzkost z výkonu a další ohrožující emoce, např. hněv vyvolaný hypokapnií.',
      ],
      requires: 'POZNÁMKA: Systém CapnoGO™ E-sport také obsahuje uzamčenou verzi modulu Basic; použití dalších modulů vyžaduje zakoupení odemčené verze modulu Basic (250,00 USD).',
    },
    groupwork: {
      name: 'Modul Groupwork',
      tagline: 'Pracujte současně s až šesti přístroji CapnoGO,\nvčetně HRV, v prostředí workshopu.',
      paragraphs: [
        'Mnoho odborníků pracuje s klienty ve skupinovém prostředí. V některých skupinách si členové navzájem sdílejí svou osobní fyziologii dýchání a učí se od sebe navzájem pod vedením odborníka, např. těhotné ženy. V jiných skupinách odborníci sledují fyziologii členů, když čelí stejné výzvě nebo provádějí stejnou aktivitu, např. záchranáři a sportovci. Tento modul podporuje živé pozorování dechového chování a HRV pro až šest subjektů najednou. Jedinečné zprávy o skupinové práci, včetně digitálních a grafických zpráv, jsou pak dostupné v CapnoDatabase™ (modul Management).',
      ],
      requires: 'Tento modul vyžaduje moduly Clients a Management.',
    },
    hrv: {
      name: 'Modul HRV',
      tagline: 'Propojte svůj CapnoSoftware a modul Mobilní telefon se zařízeními HRV třetích stran.\nIntegrujte živé HRV s živou fyziologií dýchání a datovými zprávami.',
      paragraphs: [
        'Lidé po celém světě provádějí trénink HRV, jehož důležitou součástí je trénink dýchání, pro zvládání stresu a emocí. Modul HRV importuje data EKG nebo PPG od výrobců bluetooth senzorů třetích stran, např. pásu Polar (dostupného na Amazonu), a rozšiřuje kapacitu CapnoSoftware™ o komplexní trénink biofeedbacku HRV v kombinaci s CapnoLearning®.',
        'Integruje osobní a profesionální aplikace tréninku HRV s monitorováním PCO₂ na počítačích, tabletech a mobilních telefonech. Grafy zahrnují srdeční frekvenci v reálném čase úder po úderu, amplitudu respirační sinusové arytmie (RSA), historie signálu (živé streamování průměrů nebo mediánů), časy intervalů R-R (tachogram), grafiku FFT (spektrální analýzu), jednotlivá frekvenční pásma (VLF, LF a HF) a indexy aktivace, parasympatického tonu a parasympatické rezervy.',
        'Obrazovky zahrnují více grafů těchto stejných signálů společně s fyziologií dýchání, např. surové PCO₂ a PetCO₂. Aplikace modulu Mobilní telefon poskytuje zjednodušenou verzi výše uvedeného.',
      ],
      requires: 'Tento modul vyžaduje bluetooth zařízení HRV třetích stran, např. pás Polar (H9 a H10).',
    },
    management: {
      name: 'Modul Management',
      tagline: 'Poskytuje komplexní funkce správy praxe\npro nabízení dechových služeb.',
      paragraphs: [
        'Modul Management nahrazuje modul Reports a v kombinaci s moduly Clients, Trainers a Groupwork poskytuje komplexní správu osob, aktivit a dat, včetně klientů, sezení, více trainerů, více přístrojů, skupinové práce, terénního sledování, pronájmu přístrojů, tetheringu k nezávislým přístrojům, formulářů a jejich vyplňování, automatizovaného sestavování zpráv a zadávání domácích úkolů.',
        'Kolegové trainer mají vlastní přihlášení a mohou sledovat své vlastní klienty, kteří se také mohou přihlásit, aby viděli svá data ze sezení, zprávy odborníka a vyplněné formuláře. ADMIN (vlastník) může sledovat všechny trainery, přístroje, klienty a sezení. Tento modul je přístupný jak z počítačového CapnoSoftware™, tak z aplikace Mobilní telefon.',
        'K dispozici je mnoho předem nakonfigurovaných zpráv ze sezení k výběru, jak individuálních, tak skupinových, které lze rekonfigurovat a uložit. Odborníci mohou vybrat konkrétní záznamy a automaticky je sestavit do jedné komplexní zprávy, např. poznámky ze sezení a zprávy, snímky ze sezení a zprávy, vyplněné formuláře, číselná data, grafy a anotace. Nástroje pro tvorbu zpráv CapnoDatabase™ v Cloud lze TAKÉ použít k vytvoření stejných zpráv s daty umístěnými offline v počítači namísto v Cloud účtu.',
      ],
    },
    muscles: {
      name: 'Modul Svaly (EMG)',
      tagline: 'Integrujte CapnoSoftware s bluetooth senzory EMG třetích stran.\nSledujte živou svalovou aktivitu během CapnoLearning.',
      paragraphs: [
        'Většina odborníků na biofeedback zahrnuje trénink svalového (EMG, elektromyografického) biofeedbacku při provádění dechového biofeedbacku se svými klienty. Tento modul importuje až čtyři signály EMG současně od výrobců bluetooth senzorů EMG třetích stran.',
        'Tento modul rozšiřuje kapacitu CapnoSoftware™ o vícekanálový trénink biofeedbacku EMG, kombinovaný s fyziologií dýchání z CapnoGO™ a fyziologií HRV z modulu HRV (pokud je přítomen). Poskytuje víceGrafové obrazovky zpětné vazby EMG, historické grafy EMG a levo-pravé tréninkové grafy EMG. Modul také rozšiřuje CapnoDatabase™ o zprávy dat EMG v kombinaci s fyziologií dýchání (a HRV, pokud je přítomna).',
      ],
      requires: 'Senzory EMG je nutné zakoupit přímo od výrobce, např. ANR na www.anrcorp.com.',
    },
    practicums: {
      name: 'Modul Practicums',
      tagline: 'Praktika prezentovaná v knize CapnoLearning jsou automatizována\npro osobní učení a domácí úkoly klientů.',
      paragraphs: [
        'Kniha CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) popisuje 14 praktik pro hodnocení dechových návyků jak vlastních, tak klientů, a pro CapnoLearning®. Modul Practicums přináší automatizované verze všech 14 praktik do CapnoSoftware™ spolu s automatizovanými pokyny krok za krokem a dotazníky po praktiku. Jelikož jsou data z praktik i dotazníků shromažďována během opakovaných sezení, pokrok (nebo jeho absence) je prezentován jak v digitálním, tak v grafickém formátu.',
        'Zprávy jsou přístupné jak přímo v počítačovém softwaru, tak v modulech Reports a Management CapnoDatabase™.',
      ],
    },
    reports: {
      name: 'Modul Reports',
      tagline: 'Poskytuje PDF zprávy pro všechny systémy CapnoSystem.\nPokud je přítomen, modul Management nahrazuje modul Reports.',
      paragraphs: [
        'Modul Reports zahrnuje předem nakonfigurované zprávy, které lze přizpůsobit, uložit jako soubory PDF a vytisknout; přístup k poznámkám ze sezení, zvukovým poznámkám, snímkům a nahrávkám Zoom; mnoho ovládacích prvků grafu (např. anotace, posouvání, přiblížení), zobrazení a tisk tabulek číselných dat, propojení grafů, zobrazení více datových záznamů v rámci konkrétních sezení a přehrávání živého signálu; a pořizování poznámek ke zprávě a snímků zaznamenaných dat pro zahrnutí do zpráv PDF. Tento modul je přístupný jak z počítačového CapnoSoftware™, tak z mobilní aplikace.',
      ],
    },
    trainers: {
      name: 'Modul Trainers',
      tagline: 'Propojte odborníky a jejich klienty,\nkteří se stanou součástí vašeho CapnoSystem.',
      paragraphs: [
        'Mnoho odborníků pracuje s kolegy ve stejné organizaci, kteří mohou používat stejný přístroj CapnoGO™ nebo další přístroje vlastněné stejnou organizací.',
        'Tento modul poskytuje více odborníkům (Trainer) vlastní přihlášení do stejného účtu ADMIN (vlastníka) pro práci s vlastními klienty. To umožňuje sledovat a kontrolovat práci kolegů odborníků (trainer) s jejich klienty podle potřeby/přání ADMIN.',
      ],
      requires: 'Modul Trainers vyžaduje jak modul Clients, tak modul Management.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Pro každého, kdo se zajímá o vlastní dýchání\nuvědomění si dýchání, sebepoznávání a sebeřízení.',
      includes: [
        'CapnoHeadset™ s jedním CapnoSensor™',
        'CapnoSoftware™, Modul Počítač (software Apple a/nebo PC)',
        'CapnoDatabase™, Modul Reports (s Cloud účtem)',
        'Jeden rok zdarma Předplatné softwaru a Cloud (60,00 $ poté)',
      ],
      subscriptions: ['Roční předplatné softwaru a Cloud: 60,00 $ (první rok zdarma)'],
    },
    esports: {
      subtitle: 'Pro profesionální a vážně smýšlející hráče\nZlepšení výkonu - fyzického, kognitivního a emocionálního.',
      includes: [
        'CapnoHeadset™ s jedním CapnoSensor™',
        'CapnoSoftware™, Modul aplikace E-sport (software Apple a/nebo PC)',
        'CapnoDatabase™, Modul Reports (Cloud účet)',
        'Jeden rok zdarma Předplatné softwaru a Cloud (60,00 $ poté)',
      ],
      subscriptions: ['Roční předplatné softwaru a Cloud: 60,00 $ (první rok zdarma)'],
      note: 'POZNÁMKA: zákazníci E-sport kupující další moduly musí také zakoupit odemčený modul Basic.',
    },
    advanced: {
      name: 'Systém CapnoGO™ Advanced',
      subtitle: 'Pro nezávislé odborníky poskytující \nslužby výuky dýchání klientům.',
      includes: [
        'CapnoGO Basic se čtyřmi dalšími moduly:',
        '— Modul Pokročilé funkce (zdarma)',
        '— Modul Mobilní telefon',
        '— Modul Clients',
        '— Modul Practicums',
      ],
      subscriptions: ['Roční předplatné softwaru a Cloud: 60,00 $ (první rok zdarma)'],
    },
    professional: {
      name: 'Systém CapnoGO™ Professional',
      subtitle: 'Pro firmy nabízející služby výuky dýchání \npři současné správě lidí, aktivit a technologií.',
      includes: [
        'CapnoGO Basic se sedmi dalšími moduly a službami:',
        '— Modul Pokročilé funkce (zdarma)',
        '— Modul Mobilní telefon',
        '— Modul Clients',
        '— Modul HRV',
        '— Modul Practicums',
        '— Modul Management (Databáze)',
        '— Modul Trainers',
        '— Prodloužená záruka (dva roky a náhodné poškození)',
      ],
      subscriptions: [
        'Roční předplatné softwaru a Cloud: 60,00 $ (první rok zdarma)',
        'Jeden rok zdarma živá technická podpora — čtyři schůzky (195,00 $ poté)',
      ],
    },
    group: {
      name: 'Systém CapnoGO™ Group',
      subtitle: 'Pro současné pozorování fyziologie dýchání\nu více účastníků během skupinových interakcí.',
      includes: [
        'Každý přístroj zahrnuje:',
        'CapnoHeadset™ s jedním CapnoSensor™',
        'CapnoSoftware™, Modul Počítač + CapnoDatabase™ Modul Reports',
        'Čtyři další moduly, jeden zdarma:',
        '— Modul Pokročilé funkce (zdarma)',
        '— Modul Clients',
        '— Modul Group',
        '— Modul Management',
      ],
      subscriptions: [
        'Roční předplatné softwaru a Cloud: 60,00 $ za přístroj (první rok zdarma)',
        '2 až 6 přístrojů CapnoGO',
        '2 až 6 bluetooth senzorů HRV (s modulem HRV)',
      ],
    },
  },
  professionalCriteria: [
    'Komplexní systém pro správu dechových služeb nám zní ideálně.',
    'Plánujeme používat více přístrojů v našem podnikání, např. ve fitness centru.',
    'CapnoGO™ bude používat více než jeden odborník.',
    'Plánujeme shromažďovat data v terénu, nejen na místě.',
    'Klienti budou potřebovat vlastní přihlášení, aby viděli svá data a zprávy.',
    'Plánujeme pronajímat přístroje CapnoGO™ klientům.',
    'Přizpůsobení a automatizace datových zpráv je pro nás důležité.',
    'Je pro nás nezbytné, abychom mohli vytvářet datové zprávy offline, nejen v Cloud.',
    'Vestavěné formuláře rozhovorů pro klienty a trainery by nám byly užitečné.',
    'Budeme používat CapnoGO™ pro výzkumné účely.',
    'Multimodální práce, tedy EMG a HRV, je základem našich služeb.',
    'Skupinová práce s více klienty a přístroji odpovídá našemu modelu služeb.',
  ],
}

export default cs
