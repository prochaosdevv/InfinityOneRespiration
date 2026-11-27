import type { SlideData } from '../slides'

// Czech slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const cs: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p><strong className="text-brand">CapnoHeadset™</strong> vypadá skvěle. Je to výkonnostní učební pomůcka, která tak vypadá i funguje. Je lehká (28 g) a pohodlná. Sedí na uších a obepíná zadní část hlavy.</p>
        <p>Připojuje se ke snadno odnímatelnému <strong className="text-brand">CapnoSensor™</strong> (mikro-CO₂ senzoru s mikroelektronikou), který se pohodlně připíná na nos. Oba dohromady nejen streamují data v reálném čase pro okamzité zobrazení a analýzu na počítačích, tabletech a mobilních telefonech, ale <em><strong>také nezávisle na externích zařízeních sbírají a ukládají data pro pozdější nahrání.</strong></em> Tento CapnoSensor™ se připojuje ke CapnoHeadset™ pomocí úzkého, ohebného a mírně průhledného plochého vodiče magnetem a lze jej vyměnit během několika sekund podle potřeby nebo přání.</p>
        <p>Neexistují žádné spotřební materiály (např. kanyly), i když CapnoSensor™ můžete z jakéhokoli důvodu kdykoli vyměnit, např. abyste jej přiřadili konkrétní osobě. Tento senzor nevyžaduje ruční nulovou kalibraci. Voda a částice nikdy nejsou problémem. Kalibrace CO₂ není nutná; pokud si nejste jisti, jednoduše vyměňte CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™ funguje na PC a Apple počítačích. Jeho App modul funguje na mobilních telefonech (Android a iPhone) a tabletech (včetně iPadu).</p>
        <p>Jak je popsáno jinde, CapnoSoftware je modulární. Skládá se ze softwarových <strong className="text-brand">MODULŮ</strong> aplikací, které tvoří systém pro učení dýchání, <strong className="text-brand">CapnoSystem</strong>, který si uživatel může přizpůsobit nebo zakoupit v doporučených konfiguracích podle svých preferencí.</p>
        <p>Zahrnuje mnoho obrazovek zpětné vazby v reálném čase pro dechovou fyziologii, včetně surového PCO₂, kapnografické grafiky, koncového exspiračního CO₂ (PetCO₂), dechové frekvence, kapnického indexu (indexu deficitu CO₂), lapání po dechu, zástav dechu a přerušovaných dechů.</p>
        <p><em><strong>Spravuje až šest nezávislých zařízení CapnoHeadset™ a HRV současně</strong></em> pro skupinovou práci (s modulem Groupwork).</p>
        <p><em><strong>Automaticky se připojuje k nositelným zařízením Bluetooth třetích stran</strong></em> pro HRV, EMG a SpO₂ a poté zobrazuje, integruje a zaznamenává jejich signály společně s živými a nahranými dechovými daty CapnoGO™.</p>
        <p><strong>NÁPOVĚDA:</strong> Přečtěte si knihu <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), prohlédněte si mnoho video tutoriálů dostupných v softwaru, prostudujte si podrobný manuál, zeptejte se naší AI na odpovědi o fungování a funkcích softwaru, a přihlaste se k odběru naší živé konzultační služby pro softwarovou podporu.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoDatabase™ se skládá ze dvou komplexních cloudových databázových systémů kompatibilních s HIPAA (vzájemně se vylučujících):</p>
        <p><strong>(1) základní modul Report, pro:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>zobrazování datových sestav</li>
          <li>úpravu datových sestav</li>
          <li>stahování sestav</li>
          <li>tisk datových sestav</li>
        </ul>
        <p><strong>(2) komplexní modul Management, pro:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>vytváření, zobrazování, stahování, sestavování a tisk sestav</li>
          <li>správu a sledování více trenérů (Trainer) a jejich klientů (Client)</li>
          <li>sledování více přístrojů a podrobností o pronájmu</li>
          <li>datové sestavy pro skupinovou práci</li>
          <li>vyplňování, ukládání, nahrávání, stahování a tisk formulářů relací</li>
          <li>nezávislé přihlášení KLIENTA pro přístup k datům, sestavám a formulářům</li>
          <li>nezávislé přihlášení TRENÉRA pro přístup k datům, sestavám a formulářům</li>
          <li>nástroje pro offline analýzu dat a tvorbu sestav</li>
          <li>mnoho funkcí pro úpravu datových sestav</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Základní modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Zahrnuje software pro PC a Apple a je již součástí všech systémů CapnoSystem.</p>
        <p>Základní modul zahrnuje protokoly dechových testů, úkolové výzvy, zobrazení živého signálu a historie, nástroje pro správu zobrazení, nástroje pro správu obrazovky, nástroje pro správu signálu, trénink dechových vzorců, obrazovky biofeedback tréninku, snímání obrazovky a grafů (snímky), textové poznámky během živé relace, zvukové poznámky během živé relace, ukládání poznámek a snímků do složky na ploše (nezávisle na zaznamenávání dat), sluchovou zpětnou vazbu, verbální zpětnou vazbu, monitorování na pozadí (např. při práci na počítači), správu prahových hodnot signálu, anotaci živého grafu, integraci senzorů SpO₂ Bluetooth třetích stran, vytváření více datových záznamů v rámci nahraných relací a mnoho funkcí zobrazení a náhledu, jako je zmrazení signálu, osa X v absolutním čase vs. čase hodin, úprava velikosti písma a přepínání mezi PetCO₂ a odhadovaným PaCO₂.</p>
      </div>
    ),
  },
  13: {
    title: 'Modul pokročilých funkcí',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Zahrnuje mnoho užitečných funkcí, včetně propojení s ostatními uživateli.</p>
        <p>Kromě standardních funkcí Základního modulu nabízí Modul pokročilých funkcí mnoho dalších softwarových funkcí, včetně přidávání souvisejících historických grafů k obrazovkám živého signálu (např. dechů za minutu a kapnického indexu), překrývání více signálů na stejném grafu (např. PCO₂ s HRV), odhadovaného arteriálního PetCO₂ (PaCO₂) biofeedbacku, alternativních možností vizuálního biofeedbacku (změny barvy signálu a pozadí), vytváření/ukládání automatizovaných sekvencí úkolů (např. výchozí stav, stresor, zotavení), více digitálních zobrazení průměrů nebo mediánů nad živými grafy (Řádek jmen), digitální prezentace souvisejících hodnot signálu nad živými grafy (Doplňkový řádek), možnosti "vyčistit obrazovku", alternativních jednotek měření signálu (mmHg, kPa, %), umístění osy Y (levá nebo pravá strana grafu), zobrazení mřížky v grafu (ANO/NE), možností zobrazení signálu (např. čáry, sloupce), přiřazení barvy signálu, ovládání skrytí signálu (ZAPNUTO, VYPNUTO), možností zobrazení prahových hodnot (např. barva a pozadí), ukládání alternativních výchozích možností pro úvodní obrazovku, <strong>a propojení s dalšími vlastníky CapnoGO™</strong>, tj. ukládání dat pocházejících z klientských přístrojů do cloudových účtů odborníka.</p>
        <p className="italic font-semibold">Propojení znamená připojení vašeho CapnoGO™ k CapnoGO™ jiné osoby. Vyžaduje modul Clients.</p>
      </div>
    ),
  },
  14: {
    title: 'Modul mobilního telefonu',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Procvičujte CapnoLearning na cestách.</p>
        <p>Mnoho uživatelů dává přednost práci na svých tabletech a mobilních telefonech před počítači. Práce na počítači může být také nepraktická nebo dokonce nemožná. Aplikace pro mobilní telefon funguje jak na Androidu, tak na iPhonu a lze ji stáhnout z Apple App Store nebo Play Store. Data se ukládají do modulu Report nebo modulu Management.</p>
        <p>Monitorování v reálném čase, biofeedback a zaznamenávání dat v Modulu mobilního telefonu zahrnují surové PCO₂ (kapnogram), PetCO₂, kapnický index, dechy za minutu a fyziologii SpO₂ a HRV třetích stran <b>(pouze s modulem HRV)</b>.
        </p>
        <p>
           Funkce aplikace zahrnují trénink dechových vzorců, testovací protokoly (např. dechové frekvence), možnosti úkolových výzev, textové a zvukové poznámky, snímání obrazovky (snímky), ovládání signálu a prahových hodnot (např. funkci zmrazení), nastavení verbální zpětné vazby, digitální odečty (např. SpO₂), výběr klienta a trenéra (pouze s moduly Clients a Trainers) a funkci nahrávání dat z CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Modul Clients',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Shromažďujte data klientů, textové poznámky, zvukové poznámky a snímky. Vytvářejte sestavy.</p>
        <p>Odborníci nabízející služby hodnocení dechu a vzdělávání budou nutně chtít shromažďovat data relací a generovat sestavy relací pro konkrétní klienty nebo pro jiné uživatele — rodinu, přátele a kolegy. Tento modul poskytuje tuto možnost. Bez něj můžete zaznamenávat data a ukládat informace pouze pod jedním jménem (Self).</p>
        <p>Můžete vytvářet a upravovat profily klientů a ukládat surová data, poznámky k relacím, snímky obrazovky a zvukové poznámky do svého modulu CapnoDatabase™ Report. Můžete vybrat existujícího klienta nebo vytvořit nového, a to jak před vstupem do živých obrazovek, tak po něm. Můžete se také rozhodnout poskytnout svému klientovi vlastní jedinečné přihlášení do databáze pro zobrazení jeho vlastních dat a sestav.</p>
      </div>
    ),
  },
  16: {
    title: 'Modul E-sport',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Sledujte dýchání (CO₂) ve chvílích neúspěchu a úspěchu při hraní. Zaznamenávejte reakční dobu, dobu pozornosti a přesnost.</p>
        <p>Modul integruje CapnoLearning® s profesionálním e-sportovním hraním, včetně <em>League of Legends</em>, <em>Counter-Strike 2</em> a <em>Dota 2</em>. Modul sleduje CO₂ v reálném čase během hraní a identifikuje dechové návyky vyvolané konkrétními událostmi, např. ztrátou bodů, které vážně narušují dýchání — nadměrné dýchání vedoucí k hypokapnii.</p>
        <p>Konkrétně měří účinky hypokapnie na reakční dobu, dobu pozornosti a přesnost v kritických bodech her. Poté poskytuje hráčům nástroje a automatizovaná cvičení, jak se naučit odpojit dysfunkční návyky, deaktivovat spouštěče návyků a zavést nové návyky, které optimalizují dýchání a zlepšují výkon.</p>
        <p>Kromě výše uvedených výkonnostních měření může také zlepšit krátkodobou paměť a strategické rozhodování, jakož i snížit úzkost z výkonu a další ohrožující emoce, např. hněv vyvolaný hypokapnií.</p>
        <p className="font-semibold italic text-gray-600">POZNÁMKA: Systém CapnoGO™ E-sport také zahrnuje uzamčenou verzi Základního modulu; používání dalších modulů vyžaduje zakoupení odemčené verze Základního modulu (250,00 $).</p>
      </div>
    ),
  },
  17: {
    title: 'Modul Groupwork',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Pracujte současně s až šesti přístroji CapnoGO, včetně HRV, v prostředí workshopu.</p>
        <p>Mnoho odborníků pracuje s klienty ve skupinovém prostředí. V některých skupinách si členové sdílejí svou osobní dechovou fyziologii navzájem, kde se od sebe mohou učit pod vedením odborníka, např. těhotné ženy. V jiných skupinách odborníci monitorují fyziologii členů, zatímco čelí stejné výzvě nebo provádějí stejnou aktivitu, např. záchranáři a sportovci. Tento modul umožňuje živé pozorování dechového chování a HRV pro až šest osob najednou. Jedinečné sestavy skupinové práce, digitální i grafické, jsou pak dostupné v CapnoDatabase™ (modul Management).</p>
        <p className="italic font-semibold">Tento modul vyžaduje moduly Clients a Management.</p>
      </div>
    ),
  },
  18: {
    title: 'Modul HRV',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Připojte CapnoSoftware a Modul mobilního telefonu k zařízení HRV třetí strany. Integrujte živé HRV s živou dechovou fyziologií a datovými sestavami.</p>
        <p>Lidé po celém světě provozují HRV trénink, kde je dechový trénink důležitou součástí, pro zvládání stresu a emocí. Modul HRV importuje EKG nebo PPG data od výrobců Bluetooth senzorů třetích stran, např. hrudní pás Polar (dostupný na Amazonu), a rozšiřuje kapacitu CapnoSoftware™ o komplexní HRV biofeedback trénink v kombinaci s CapnoLearning®.</p>
        <p>Integruje osobní a profesní aplikace HRV tréninku s monitorováním PCO₂ na počítačích, tabletech a mobilních telefonech. Grafy zahrnují srdeční frekvenci v reálném čase úder po úderu, amplitudu respirační sinusové arytmie (RSA), historii signálu (živé streamování průměrů nebo mediánů), časy R-R intervalů (takogram), FFT grafiku (spektrální analýzu), jednotlivá frekvenční pásma (VLF, LF a HF) a indexy aktivace, parasympatického tonu a parasympatické rezervy.</p>
        <p>Obrazovky zahrnují více grafů těchto stejných signálů společně s dechovou fyziologií, např. surovým PCO₂ a PetCO₂. Aplikace Modulu mobilního telefonu nabízí zjednodušenou verzi výše uvedeného.</p>
        <p className="italic font-semibold">Tento modul vyžaduje zařízení Bluetooth HRV třetích stran, např. hrudní pás Polar (H9 a H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Modul Management',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Poskytuje komplexní funkce pro správu praxe pro poskytování dechových služeb.</p>
        <p>Modul Management nahrazuje modul Reports a v kombinaci s moduly Client, Trainer a Groupwork poskytuje komplexní správu lidí, aktivit a dat, včetně klientů, relací, více trenérů, více přístrojů, skupinové práce, sledování v terénu, pronájmu přístrojů, propojení s nezávislými přístroji, formulářů a jejich vyplňování, automatizovaného sestavování sestav a domácích úkolů.</p>
        <p>Kolegové-trenéři mají vlastní přihlášení a mohou sledovat své vlastní klienty, kteří se také mohou přihlásit a zobrazit si vlastní data relací, sestavy odborníka a vyplněné formuláře. ADMIN (vlastník) může sledovat všechny trenéry, přístroje, klienty a relace. Tento modul je dostupný jak z počítačového CapnoSoftware™, tak z aplikace pro mobilní telefon.</p>
        <p>K dispozici je mnoho předkonfigurovaných sestav relací, jak individuálních, tak skupinových, které lze překonfigurovat a uložit. Odborníci mohou vybrat konkrétní záznamy a automaticky je sestavit do jedné komplexní sestavy, např. poznámky k relaci a sestavu, snímky relace a sestavu, vyplněné formuláře, číselná data, grafy a anotace.</p>
        <p>Cloudové nástroje pro tvorbu sestav CapnoDatabase™ <strong>lze TAKÉ použít k vytváření stejného typu sestav s daty, která se nacházejí offline na počítači</strong> namísto ve vašem cloudovém účtu.</p>
      </div>
    ),
  },
  20: {
    title: 'Svalový modul (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Integrujte CapnoSoftware se senzorem EMG Bluetooth třetí strany. Sledujte živou svalovou aktivitu během CapnoLearningu.</p>
        <p>Většina odborníků na biofeedback zahrnuje svalový (EMG, elektromyografický) biofeedback trénink při provádění dechového biofeedbacku se svými klienty. Tento modul importuje až čtyři EMG signály současně od výrobců EMG Bluetooth senzorů třetích stran.</p>
        <p>Modul rozšiřuje kapacitu CapnoSoftware™ o vícekanálový EMG biofeedback trénink v kombinaci s dechovou fyziologií poskytovanou CapnoGO™ a HRV fyziologií poskytovanou modulem HRV (pokud je k dispozici). Poskytuje multigrafické obrazovky zpětné vazby EMG, historické grafy EMG a levo-pravé tréninkové grafy EMG. Modul také rozšiřuje CapnoDatabase™ o datové sestavy EMG v kombinaci s dechovou fyziologií (a HRV, pokud je k dispozici).</p>
        <p className="italic font-semibold">EMG senzory musí být zakoupeny přímo od výrobce, např. ANR na adrese <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Modul Practicums',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Praktická cvičení z knihy CapnoLearning jsou automatizována pro osobní učení a domácí úkoly klientů.</p>
        <p>Kniha <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) popisuje 14 praktických cvičení (practicums) jak pro sebehodnocení, tak pro hodnocení dechových návyků klienta a pro CapnoLearning®. Modul Practicums přináší automatizované verze všech 14 praktických cvičení do CapnoSoftware™ spolu s automatizovanými pokyny krok za krokem a dotazníky po cvičení. Jak jsou data cvičení i dotazníku shromažďována v opakovaných relacích, pokrok (nebo jeho nedostatek) je prezentován jak v digitálním, tak v grafickém formátu.</p>
        <p>K sestavám lze přistupovat jak v samotném počítačovém softwaru, tak v modulech Report a Management CapnoDatabase™.</p>
      </div>
    ),
  },
  22: {
    title: 'Modul Reports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Poskytuje PDF sestavy pro všechny systémy CapnoSystem. Pokud je k dispozici, modul Management nahrazuje modul Reports.</p>
        <p>Modul Reports zahrnuje předkonfigurované sestavy, které lze přizpůsobit, uložit jako soubory PDF a vytisknout; přístup k poznámkám relací, zvukovým poznámkám, snímkům a nahrávkám Zoom; mnoho grafických ovládacích prvků (např. anotace, posouvání, přiblížení), zobrazení a tisk číselných datových tabulek, propojování grafů, zobrazení více datových záznamů v rámci konkrétních relací a přehrávání živého signálu; a pořizování poznámek k sestavám a snímků nahraných dat pro zahrnutí do PDF sestav. Tento modul je dostupný jak z počítačového CapnoSoftware™, tak z aplikace pro mobilní telefon.</p>
      </div>
    ),
  },
  23: {
    title: 'Modul Trainers',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Propojuje odborníky a jejich klienty, kteří se stávají součástí vašeho CapnoSystem.</p>
        <p>Mnoho odborníků pracuje s kolegy ve stejné organizaci, kteří mohou používat stejný přístroj CapnoGO™ nebo další přístroje vlastněné stejnou organizací.</p>
        <p>Tento modul poskytuje více odborníkům (Trainer) vlastní přihlášení do stejného účtu ADMIN (vlastníka) pro práci s vlastními klienty. To umožňuje sledovat a kontrolovat práci kolegů-odborníků (trenérů) s jejich klienty, jak to může vyžadovat/přát si ADMIN.</p>
        <p className="italic font-semibold">Modul Trainers vyžaduje jak modul Clients, tak modul Management.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">pro každého, kdo se zajímá o své vlastní dýchání<br />sebeuvědomění dechu, sebezkoumání a sebekontrola</p>
        <div>
          <p className="font-bold underline mb-2">ZAHRNUJE:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ s jedním CapnoSensor™</li>
            <li>CapnoSoftware™, Modul Computer (software pro Apple a/nebo PC)</li>
            <li>CapnoDatabase™, modul Report (s cloudovým účtem)</li>
            <li>Jeden rok bezplatného předplatného softwaru a cloudu</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Roční předplatné softwaru a cloudu: 60,00 $ (první rok zdarma)</p>
          <p className="text-gray-500 text-xs">(revize, aktualizace, cloudový účet)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sport',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">pro profesionální a vážné hráče<br />Zlepšení výkonu — fyzického, kognitivního a emocionálního</p>
        <div>
          <p className="font-bold underline mb-2">ZAHRNUJE:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ s jedním CapnoSensor™</li>
            <li>CapnoSoftware™, modul aplikace E-sport (software pro Apple a/nebo PC)</li>
            <li>CapnoDatabase™, modul Report (cloudový účet)</li>
            <li>Jeden rok bezplatného předplatného softwaru a cloudu</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">POZNÁMKA: Zákazníci CapnoGO™ E-sport, kteří kupují další moduly, musí zakoupit také odemčený Základní modul.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Roční předplatné softwaru a cloudu: 60,00 $ (první rok zdarma)</p>
          <p className="text-gray-500 text-xs">(revize, aktualizace, cloudový účet)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'Systém CapnoGO™ Advanced',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">pro samostatné odborníky, kteří poskytují<br />služby dechového vzdělávání svým klientům</p>
        <div>
          <p className="font-bold underline mb-2">ZAHRNUJE:</p>
          <p>CapnoGO Basic s</p>
          <p className="font-bold italic mt-1">Čtyřmi dalšími moduly</p>
          <ul className="space-y-1 mt-1">
            <li>Modul pokročilých funkcí (zdarma)</li>
            <li>Modul mobilního telefonu</li>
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
        <p className="italic font-semibold text-center">pro podniky nabízející služby dechového vzdělávání,<br />které zároveň řídí lidi, aktivity a technologie</p>
        <div>
          <p className="font-bold underline mb-2">ZAHRNUJE:</p>
          <p>CapnoGO Basic s</p>
          <p className="font-bold italic mt-1">SEDMI dalšími moduly s dalšími službami</p>
          <ul className="space-y-1 mt-1">
            <li>Modul pokročilých funkcí (zdarma)</li>
            <li>Modul mobilního telefonu</li>
            <li>Modul Clients</li>
            <li>Modul HRV</li>
            <li>Modul Practicums</li>
            <li>Modul Management (databáze)</li>
            <li>Modul Trainers</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Prodloužená záruka (dva roky, včetně náhodného poškození)</li>
            <li>Jeden rok bezplatné Live Tech Support - čtyři schůzky (195,00 $ poté)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: 2 495,00 $</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Který CapnoSystem™ — Advanced nebo Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSystem™ Professional je pro odborníky, trenéry a konzultanty, kteří nabízejí dechové služby jako nedílnou součást svého podnikání, např. poradenství v oblasti výkonu. Pokud na vás platí <strong>jakýkoli počet</strong> z následujících vlastností/funkcí, doporučujeme CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
          {[
            'Komplexní systém pro správu dechových služeb nám zní ideálně.',
            'Plánujeme používat více přístrojů v našem podnikání, např. ve fitness centru.',
            'CapnoGO™ bude používat více než jeden odborník.',
            'Plánujeme sbírat data v terénu, ne jen na místě.',
            'Klienti budou potřebovat vlastní přihlášení pro zobrazení svých dat a sestav.',
            'Plánujeme pronajímat přístroje CapnoGO™ klientům.',
            'Přizpůsobení a automatické sestavování datových sestav je pro nás důležité.',
            'Je pro nás důležité mít možnost vytvářet datové sestavy offline, ne jen v cloudu.',
            'Vestavěný formulář rozhovoru pro klienty a trenéry by pro nás byl užitečný.',
            'Používáme CapnoGO™ pro výzkumné účely.',
            'Multimodální práce, tj. EMG a HRV, je základem naší služby.',
            'Skupinová práce s více klienty a přístroji odpovídá našemu modelu služeb.',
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
        <p className="italic font-semibold text-center">pro simultánní pozorování dechové fyziologie<br />u více hráčů během skupinové interakce</p>
        <div>
          <p className="font-bold underline mb-2">ZAHRNUJE:</p>
          <p>CapnoGO Basic s</p>
          <p className="font-bold italic mt-1">Čtyřmi dalšími moduly</p>
          <ul className="space-y-1 mt-1">
            <li>Modul pokročilých funkcí (zdarma)</li>
            <li>Modul Clients</li>
            <li>Modul Group</li>
            <li>Modul Management</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: 1 745,00 $, za CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">za CapnoGO™</p>
          <p className="text-gray-500 text-xs">2 až 6 přístrojů CapnoGO</p>
          <p className="text-gray-500 text-xs">2 až 6 Bluetooth HRV senzorů (s modulem HRV)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'O CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSensor je jednorázový mikrosenzor. Pokud je váš přístroj nekalibrovaný nebo signál CO₂ nečte správně, senzor zahoďte a vyměňte za jiný.</p>
        <p><strong>Osobní použití:</strong> Jeden senzor můžete používat neomezeně dlouho pro osobní použití. Senzor můžete čistit 70% izopropylalkoholem. Použijte k tomu rozprašovací láhev. Postupujte podle pokynů dodaných s CapnoSensor™.</p>
        <p><strong>Profesionální použití:</strong> Přiřaďte CapnoSensor™ klientovi. Ujistěte se, že chápou, že je pouze pro jejich vlastní použití. Zahrňte náklady do svého honoráře nebo je účtujte samostatně. Dejte nebo prodejte jej svému klientovi. Napište jeho jméno na sáček dodaný s CapnoSensor™. Můžete jej používat neomezeně dlouho se stejným klientem. NEPOUŽÍVEJTE stejný CapnoSensor™ s více klienty.</p>
        {/* <p className="font-semibold text-brand">Balení pěti CapnoSensor™ můžete zakoupit za 295,00 $.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Další přístroje',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Aplikační moduly jsou komponentami konkrétních přístrojů. Po zakoupení jsou přiřazeny konkrétním CapnoHeadset™. Každý přístroj vyžaduje svou vlastní konfiguraci modulů.</p>
        <p><em><strong>Pokud se rozhodnete zakoupit další přístroje</strong></em>, můžete se rozhodnout nastavit <strong>NEZÁVISLÉ</strong> účty pro každý z nich <strong>NEBO</strong> je zahrnout do <strong>STEJNÉHO</strong> účtu. Pokud jsou na stejném účtu, data všech jsou spravována společně se stejnými přihlašovacími údaji. Chcete-li nakonfigurovat více systémů na stejném účtu, nakonfigurujte každý přístroj CapnoGO alespoň s těmito třemi moduly: Pokročilé funkce, Clients a Management.</p>
        <p>Pokud například přidáte modul HRV do jednoho systému CapnoGO, ale ne do druhého, práce s HRV bude možná pouze při použití daného přístroje. Například propojení dvou přístrojů CapnoGO™ nakonfigurovaných jako systémy Advanced vyžaduje zakoupení dvou modulů Management, jednoho pro každý systém Advanced.</p>
      </div>
    ),
  },
  33: {
    title: 'Roční předplatná',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Předplatné softwaru a cloudu: 60,00 $</p>
          <p className="italic mb-2">Zahrnuje následující služby:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Podpora AI</li>
            <li>Aktualizace softwaru</li>
            <li>Revize softwaru</li>
            <li>Cloudový databázový účet</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Live Tech Support: 195,00 $</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Živá softwarová a aplikační podpora dle domluvy</li>
            <li>Zahrnuje čtyři schůzky</li>
            <li className="text-red-600 font-medium">Tato služba NEZAHRNUJE dechovou konzultaci.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Prodloužená záruka',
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
            <li>Balení pěti: 295,00 $ (59,00 $ za kus)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">PRODLOUŽENÁ ZÁRUKA</p> */}
          <ul className="space-y-1">
            <li>Musí být zakoupena společně s CapnoGO™</li>
            <li>Dva roky, 145,00 $</li>
            <li>Náhodné poškození</li>
            <li>Nezahrnuje jednorázový CapnoSensor™</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default cs
