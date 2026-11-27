import type { ContentBlocksData } from './types'

// Czech translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/cs.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const cs: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Patent přihlášen</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong> je wellness zařízení pro výuku,
        učení, vedení a zkoumání dechového chování z fyziologické a behaviorální perspektivy.
      </p>
      <p>
        CapnoGO spojuje dechovou fyziologii, technologii CO₂ a behaviorální vědu, aby pomohlo
        uživatelům naučit se dechové chování a návyky, které optimalizují dýchání a výkon.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> je technologie pro identifikaci,
        úpravu, odpojení a učení dechových návyků, které přímo ovlivňují regulaci oxidu
        uhličitého (CO₂); tedy{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> je elektronický wellness headset,
        který spolu s CapnoSensor™, CapnoSoftware™ a CapnoDatabase™ poskytuje zpětnou vazbu v
        reálném čase pro učení, jak samostatně regulovat CO₂ a optimalizovat dýchání.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong> dělá mnohem víc, než jen
        poskytuje zajímavé a důležité informace o vašem dýchání; nabízí behaviorální řešení v
        reálném čase pro optimalizaci dýchání.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Aplikace</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO může pomoci komukoli</strong>, kdo se
        vážně zajímá o vědu o dýchání z fyziologické a výkonnostní perspektivy, ať už
        profesionálním, nebo osobním uživatelům. CapnoGO™ je navrženo tak, aby pomohlo lidem s
        deficity a symptomy vyplývajícími z behaviorálně narušeného dýchání naučit se dechové
        návyky, které zlepšují zdraví a optimalizují výkon.
      </p>
      <p>
        <strong className="italic text-gray-900">Profesionální aplikace CapnoGO</strong>, kde
        odborníci konzultují s klienty, jsou relevantní pro sportovní trenéry, firemní kouče,
        poradce, záchranáře, fitness trenéry, zdravotní edukátory, zdravotnické pracovníky,
        poskytovatele sociálních služeb, odborníky na duševní zdraví, výkonnostní konzultanty,
        osobní trenéry, specialisty na svépomoc (např. jóga, meditace) a učitele.
      </p>
      <p>
        <strong className="italic text-gray-900">Osobní aplikace CapnoGO</strong>, kde
        uživatelé zkoumají své vlastní dýchání, jsou relevantní pro kohokoli, kdo se zajímá o
        identifikaci a učení se o dechovém chování, návycích a vzorcích, které ovlivňují
        osobní zdraví a výkon, včetně konkrétních deficitů a symptomů (např. deficit pozornosti
        při zkouškách).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong> jsou systémy pro
        učení dýchání. Skládají se z CapnoHeadset™, CapnoSensor™, CapnoSoftware™ a
        CapnoDatabase™, které společně poskytují uživatelům komplexní osnovy CapnoLearning pro
        učení samostatné regulace CO₂ za účelem optimalizace dýchání a výkonu.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong> spolu s
        elektronickým <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>{' '}
        <span className="text-red-600">poskytuje</span> inovativní průlomovou technologii
        (patent přihlášen), kterou lze nosit kdekoli a kdykoli pro učení respirační
        samoregulace, včetně sledování CO₂, biofeedbacku a záznamu dat (např. při sportovní
        aktivitě).
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> je modulární.
        Skládá se z 10 konkrétních aplikačních modulů, CapnoModules™, pro použití na PC a Apple
        počítačích, tabletech a mobilních telefonech. Uživatelé mohou konfigurovat nebo
        přizpůsobit jedinečné CapnoSystem podle svých požadavků nebo zakoupit doporučené
        Systemy: <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (osobní
        uživatelé), <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (hráči),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (samostatní
        odborníci), Professional (firmy) a{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (vedoucí workshopů).
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong> se svými dvěma cloudovými
        moduly se skládá ze dvou aplikací pro analýzu dat vyhovujících HIPAA (moduly Reports a
        Management) pro vytváření, úpravu a správu sestav o dýchání a související fyziologii.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> vypadá skvěle.
        Je to výkonnostní učební pomůcka, která tak vypadá i funguje. Je lehká (28 g) a
        pohodlná. Sedí na uších a obepíná zadní část hlavy.
      </p>
      <p>
        Připojuje se ke snadno odnímatelnému{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (mikro-CO₂
        senzoru s mikroelektronikou), který se pohodlně připíná na nos. Oba dohromady
        streamují data v reálném čase pro okamžité zobrazení a analýzu na počítačích, tabletech
        a mobilních telefonech, a také nezávisle na externích zařízeních sbírají a ukládají data
        pro pozdější nahrání. Tento CapnoSensor™ se připojuje ke CapnoHeadset™ pomocí úzkého,
        ohebného a mírně průhledného plochého vodiče magnetem a lze jej vyměnit během několika
        sekund podle potřeby nebo přání.
      </p>
      <p>
        Neexistují žádné spotřební materiály (např. kanyly), i když CapnoSensor™ můžete z
        jakéhokoli důvodu kdykoli vyměnit, např. abyste jej přiřadili konkrétní osobě. Tento
        senzor nevyžaduje ruční nulovou kalibraci. Voda a částice nikdy nejsou problémem.
        Kalibrace CO₂ není nutná; pokud si nejste jisti, jednoduše vyměňte CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor je jednorázový mikrosenzor. Pokud je váš přístroj nekalibrovaný nebo signál
        CO₂ nečte správně, senzor zahoďte a vyměňte za jiný.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Osobní použití</h4>
          <p className="text-sm text-gray-700">
            Jeden senzor můžete používat neomezeně dlouho pro osobní použití. Senzor můžete
            čistit 70% izopropylalkoholem. Použijte k tomu rozprašovací láhev. Postupujte podle
            pokynů dodaných s CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Profesionální použití</h4>
          <p className="text-sm text-gray-700">
            Přiřaďte CapnoSensor™ klientovi. Ujistěte se, že chápou, že je pouze pro jejich
            vlastní použití. Zahrňte náklady do svého honoráře nebo je účtujte samostatně.
            Dejte nebo prodejte jej svému klientovi. Napište jeho jméno na sáček dodaný s
            CapnoSensor™. Můžete jej používat neomezeně dlouho se stejným klientem.
            NEPOUŽÍVEJTE stejný CapnoSensor™ s více klienty.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Balení pěti CapnoSensor™ můžete zakoupit za 295,00 $.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> funguje na PC a Apple
          počítačích. Jeho App modul funguje na mobilních telefonech (Android a iPhone) a
          tabletech (včetně iPadu).
        </p>
        <p>
          Jak je popsáno jinde, CapnoSoftware je modulární. Skládá se ze softwarových
          aplikačních{' '}
          <strong className="italic text-[rgb(77,0,77)]">Modulů</strong>, které tvoří systém
          pro učení dýchání, <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>,
          který si uživatel může přizpůsobit nebo zakoupit v doporučených konfiguracích podle
          svých preferencí.
        </p>
        <p>
          Zahrnuje mnoho obrazovek zpětné vazby v reálném čase pro dechovou fyziologii, včetně
          surového PCO₂, kapnografické grafiky, koncového exspiračního CO₂ (PetCO₂), dechové
          frekvence, kapnického indexu (indexu deficitu CO₂), lapání po dechu, zástav dechu a
          přerušovaných dechů.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Spravuje až šest nezávislých zařízení CapnoHeadsets™ a HRV současně
          </strong>{' '}
          pro skupinovou práci (s modulem Groupwork).{' '}
          <strong className="italic text-gray-900">
            Automaticky se připojuje k nositelným zařízením Bluetooth třetích stran pro HRV,
            EMG a SpO₂,
          </strong>{' '}
          a poté zobrazuje, integruje a zaznamenává jejich signály společně s živými a nahranými
          dechovými daty CapnoGO™.
        </p>
        <p>
          <strong className="text-gray-900">NÁPOVĚDA:</strong> Přečtěte si knihu{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023),
          prohlédněte si mnoho video tutoriálů dostupných v softwaru, prostudujte si podrobný
          manuál, zeptejte se naší AI na odpovědi o fungování a funkcích softwaru, a přihlaste
          se k odběru naší živé konzultační služby pro softwarovou podporu.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong> se skládá ze dvou
        (vzájemně se vylučujících) komplexních cloudových databázových systémů kompatibilních s
        HIPAA:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Základní <span className="text-[rgb(77,0,77)]">modul Report</span>, pro:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• zobrazování datových sestav;</li>
            <li>• úpravu datových sestav;</li>
            <li>• stahování sestav; a</li>
            <li>• tisk datových sestav.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Komplexní <span className="text-[rgb(77,0,77)]">modul Management</span>, pro:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• vytváření, zobrazování, stahování, sestavování a tisk sestav;</li>
            <li>• správu a sledování více trenérů (Trainer) a jejich klientů (Client);</li>
            <li>• sledování více přístrojů a podrobností o pronájmu;</li>
            <li>• datové sestavy pro skupinovou práci;</li>
            <li>• vyplňování, ukládání, nahrávání, stahování a tisk formulářů relací;</li>
            <li>• nezávislé přihlášení KLIENTA pro přístup k datům, sestavám a formulářům;</li>
            <li>• nezávislé přihlášení TRENÉRA pro přístup k datům, sestavám a formulářům;</li>
            <li>• nástroje pro offline analýzu dat a tvorbu sestav; a</li>
            <li>• mnoho funkcí pro úpravu datových sestav.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Možnosti CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Základní konfigurace</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              pro každého, kdo se zajímá o své vlastní dýchání — sebeuvědomění dechu,
              sebezkoumání a sebekontrola
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sport</p>
            <p className="text-sm">
              pro profesionální a vážné hráče — zlepšení výkonu: fyzického, kognitivního a
              emocionálního
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Doporučené CapnoSystem</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">Systém CapnoGO™ Advanced</p>
            <p className="text-sm">pro samostatné odborníky, kteří poskytují služby dechového vzdělávání svým klientům</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">Systém CapnoGO™ Professional</p>
            <p className="text-sm">
              pro podniky nabízející služby dechového vzdělávání, které zároveň řídí lidi,
              aktivity a technologie
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">Systém CapnoGO™ Group (2 až 6 přístrojů)</p>
            <p className="text-sm">
              pro simultánní pozorování dechové fyziologie u více hráčů během skupinové
              interakce
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Poznámka:</strong> K libovolnému z těchto systémů můžete kdykoli přidat moduly,
        např. Svalový modul (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced nebo Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ Professional je pro odborníky, trenéry a konzultanty, kteří nabízejí
        dechové služby jako nedílnou součást svého podnikání, např. poradenství v oblasti
        výkonu. Pokud na vás platí jakýkoli počet z následujících vlastností/funkcí,
        doporučujeme CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Další přístroje</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Aplikační moduly jsou komponentami konkrétních přístrojů. Po zakoupení jsou přiřazeny
        konkrétním CapnoHeadsets™. Každý přístroj vyžaduje svou vlastní konfiguraci modulů.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Pokud se rozhodnete zakoupit další přístroje</strong>,
        můžete se rozhodnout nastavit <strong>NEZÁVISLÉ</strong> účty pro každý z nich{' '}
        <strong>NEBO</strong> je zahrnout do <strong>STEJNÉHO</strong> účtu. Pokud jsou na
        stejném účtu, data všech jsou spravována společně se stejnými přihlašovacími údaji.
        Chcete-li nakonfigurovat více systémů na stejném účtu, nakonfigurujte každý přístroj
        CapnoGO alespoň s těmito třemi moduly:{' '}
        <strong className="italic">Pokročilé funkce, Clients a Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Pokud například přidáte modul HRV do jednoho systému CapnoGO, ale ne do druhého, práce
        s HRV bude možná pouze při použití daného přístroje. Například propojení dvou přístrojů
        CapnoGO™ nakonfigurovaných jako systémy Advanced vyžaduje zakoupení dvou modulů
        Management, jednoho pro každý systém Advanced.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Produkty</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sport:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>

      <p className="font-bold italic mt-6">Doporučené předkonfigurované CapnoSystem™:</p>
      <p>Zakoupení Systemu zahrnuje Modul pokročilých funkcí zdarma.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Systém Advanced:{' '}
          <strong className="text-black">1 745,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Systém Professional:{' '}
          <strong className="text-black">2 495,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Systém Group (2 až 6 přístrojů):{' '}
          <strong className="text-black">1 745 $ za kus</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Jednotlivé Moduly:</span>{' '}
          <strong className="text-black">250,00 $ za kus</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">295,00 $</strong> za balení pěti
        </p>
      </div>

      <div className="mt-6">
        <p>
          Prodloužená záruka: <strong className="text-black">145,00 $</strong>
        </p>
        <p>Musí být zakoupena společně s CapnoGO™</p>
        <p>Dva roky, náhodné poškození</p>
        <p>Nezahrnuje jednorázový CapnoSensor™</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Roční předplatná</h2>

      <p className="font-bold">
        Předplatné softwaru a cloudu: <strong className="text-black">60,00 $</strong>
      </p>
      <p className="italic mt-4">Zahrnuje následující služby:</p>
      <p>Podpora AI</p>
      <p>Aktualizace softwaru</p>
      <p>Revize softwaru</p>
      <p>Cloudový databázový účet</p>

      <p className="font-bold mt-6">
        Live Tech Support: <strong className="text-black">195,00 $</strong>
      </p>
      <p className="mt-2">Živá softwarová a aplikační podpora dle domluvy</p>
      <p>Zahrnuje čtyři schůzky</p>
      <p>Tato služba NEZAHRNUJE dechovou konzultaci.</p>
    </div>
  ),

  'system-detail': {
    price: 'Cena',
    includes: 'Zahrnuje',
  },

  'products-label': 'Produkty',
  'annual-subscriptions-label': 'Roční předplatná',
}

export default cs
