import type { ContentBlocksData } from './types'

// Slovak translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/sk.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const sk: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Patent prihlásený</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong> je wellness zariadenie na
        vyučovanie, učenie, vedenie a skúmanie dychového správania z fyziologickej a
        behaviorálnej perspektívy.
      </p>
      <p>
        CapnoGO spája dychovú fyziológiu, technológiu CO₂ a behaviorálnu vedu, aby pomohlo
        používateľom naučiť sa dychové správanie a návyky, ktoré optimalizujú dýchanie a výkon.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> je technológia na identifikáciu,
        úpravu, odpojenie a učenie sa dychových návykov, ktoré priamo ovplyvňujú reguláciu
        oxidu uhličitého (CO₂); teda{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> je elektronický wellness headset,
        ktorý spolu s CapnoSensor™, CapnoSoftware™ a CapnoDatabase™ poskytuje spätnú väzbu v
        reálnom čase pre učenie, ako samostatne regulovať CO₂ a optimalizovať dýchanie.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong> robí oveľa viac, než len
        poskytuje zaujímavé a dôležité informácie o vašom dýchaní; ponúka behaviorálne riešenia
        v reálnom čase na optimalizáciu dýchania.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Aplikácie</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO môže pomôcť komukoľvek</strong>, kto
        sa vážne zaujíma o vedu o dýchaní z fyziologickej a výkonnostnej perspektívy, či už
        profesionálnym, alebo osobným používateľom. CapnoGO™ je navrhnuté tak, aby pomohlo
        ľuďom s deficitmi a symptómami vyplývajúcimi z behaviorálne narušeného dýchania naučiť
        sa dychové návyky, ktoré zlepšujú zdravie a optimalizujú výkon.
      </p>
      <p>
        <strong className="italic text-gray-900">Profesionálne aplikácie CapnoGO</strong>, kde
        odborníci konzultujú s klientmi, sú relevantné pre športových trénerov, firemných
        koučov, poradcov, záchranárov, fitness trénerov, zdravotných edukátorov, zdravotníckych
        pracovníkov, poskytovateľov sociálnych služieb, odborníkov na duševné zdravie,
        výkonnostných konzultantov, osobných trénerov, špecialistov na svojpomoc (napr. jóga,
        meditácia) a učiteľov.
      </p>
      <p>
        <strong className="italic text-gray-900">Osobné aplikácie CapnoGO</strong>, kde
        používatelia skúmajú svoje vlastné dýchanie, sú relevantné pre kohokoľvek, kto sa
        zaujíma o identifikáciu a učenie sa o dychovom správaní, návykoch a vzoroch, ktoré
        ovplyvňujú osobné zdravie a výkon, vrátane konkrétnych deficitov a symptómov (napr.
        deficit pozornosti pri skúškach).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong> sú systémy na
        učenie dýchania. Skladajú sa z CapnoHeadset™, CapnoSensor™, CapnoSoftware™ a
        CapnoDatabase™, ktoré spoločne poskytujú používateľom komplexné osnovy CapnoLearning na
        učenie samostatnej regulácie CO₂ za účelom optimalizácie dýchania a výkonu.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong> spolu s
        elektronickým <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>{' '}
        <span className="text-red-600">poskytuje</span> inovatívnu prelomovú technológiu
        (patent prihlásený), ktorú je možné nosiť kdekoľvek a kedykoľvek pre učenie
        respiračnej samoregulácie, vrátane sledovania CO₂, biofeedbacku a záznamu dát (napr.
        pri športovej aktivite).
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> je modulárny.
        Skladá sa z 10 konkrétnych aplikačných modulov, CapnoModules™, na použitie na PC a
        Apple počítačoch, tabletoch a mobilných telefónoch. Používatelia môžu konfigurovať
        alebo prispôsobiť jedinečné CapnoSystem podľa svojich požiadaviek alebo zakúpiť
        odporúčané Systemy: <strong className="italic text-[rgb(77,0,77)]">Basic</strong>{' '}
        (osobní používatelia),{' '}
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (hráči),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (samostatní
        odborníci), Professional (firmy) a{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (vedúci workshopov).
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong> so svojimi dvoma cloudovými
        modulmi sa skladá z dvoch aplikácií na analýzu dát vyhovujúcich HIPAA (moduly Reports a
        Management) na vytváranie, úpravu a správu správ o dýchaní a súvisiacej fyziológii.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> vyzerá skvele.
        Je to výkonnostná učebná pomôcka, ktorá tak vyzerá aj funguje. Je ľahká (28 g) a
        pohodlná. Sedí na ušiach a obopína zadnú časť hlavy.
      </p>
      <p>
        Pripája sa k ľahko odnímateľnému{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (mikro-CO₂
        senzoru s mikroelektronikou), ktorý sa pohodlne pripína na nos. Obidva spolu prenášajú
        dáta v reálnom čase pre okamžité zobrazenie a analýzu na počítačoch, tabletoch a
        mobilných telefónoch, a tiež nezávisle od externých zariadení zbierajú a ukladajú dáta
        na neskoršie nahratie. Tento CapnoSensor™ sa pripája ku CapnoHeadset™ pomocou úzkeho,
        ohybného a mierne priehľadného plochého vodiča magnetom a dá sa vymeniť za pár sekúnd,
        ak je to potrebné alebo žiaduce.
      </p>
      <p>
        Neexistuje žiadny spotrebný materiál (napr. kanyly), hoci CapnoSensor™ môžete z
        akéhokoľvek dôvodu kedykoľvek vymeniť, napr. aby ste ho priradili konkrétnej osobe.
        Tento senzor nevyžaduje manuálnu nulovú kalibráciu. Voda a častice nikdy nie sú
        problémom. Kalibrácia CO₂ nie je potrebná; ak si nie ste istí, jednoducho vymeňte
        CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor je jednorazový mikrosenzor. Ak je váš nástroj nekalibrovaný alebo signál
        CO₂ nečíta správne, senzor zahoďte a nahraďte ho iným.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Osobné použitie</h4>
          <p className="text-sm text-gray-700">
            Jeden senzor môžete používať neobmedzene dlho na osobné použitie. Senzor môžete
            čistiť 70% izopropylalkoholom. Použite na to rozprašovaciu fľašu. Postupujte podľa
            pokynov dodaných s CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Profesionálne použitie</h4>
          <p className="text-sm text-gray-700">
            Priraďte CapnoSensor™ klientovi. Uistite sa, že rozumejú, že je určený iba na ich
            vlastné použitie. Zahrňte náklady do svojho honoráru alebo ich účtujte samostatne.
            Dajte alebo predajte ho svojmu klientovi. Napíšte jeho meno na sáčok dodaný s
            CapnoSensor™. Môžete ho používať neobmedzene dlho s rovnakým klientom.
            NEPOUŽÍVAJTE rovnaký CapnoSensor™ s viacerými klientmi.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Balenia piatich CapnoSensor™ si môžete zakúpiť za 295,00 $.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> funguje na PC a Apple
          počítačoch. Jeho modul App funguje na mobilných telefónoch (Android a iPhone) a
          tabletoch (vrátane iPadu).
        </p>
        <p>
          Ako je opísané inde, CapnoSoftware je modulárny. Skladá sa z{' '}
          <strong className="italic text-[rgb(77,0,77)]">Modulov</strong>, ktoré tvoria systém
          na učenie dýchania,{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>, ktorý si
          používateľ môže prispôsobiť alebo zakúpiť v odporúčaných konfiguráciách podľa svojich
          preferencií.
        </p>
        <p>
          Zahŕňa mnoho obrazoviek spätnej väzby v reálnom čase pre dychovú fyziológiu, vrátane
          surového PCO₂, kapnogramovej grafiky, koncového exspiračného CO₂ (PetCO₂), dychovej
          frekvencie, kapnického indexu (indexu deficitu CO₂), lapania po dychu, prestávok v
          dýchaní a prerušených nádychov.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Spravuje až šesť nezávislých zariadení CapnoHeadsets™ a HRV súčasne
          </strong>{' '}
          pre skupinovú prácu (s modulom Groupwork).{' '}
          <strong className="italic text-gray-900">
            Automaticky sa pripája k nositeľným Bluetooth zariadeniam tretích strán pre HRV,
            EMG a SpO₂,
          </strong>{' '}
          a potom zobrazuje, integruje a zaznamenáva ich signály spolu so živými a nahratými
          dychovými dátami CapnoGO™.
        </p>
        <p>
          <strong className="text-gray-900">POMOC:</strong> Prečítajte si knihu{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), pozrite
          si mnohé video návody dostupné v softvéri, preštudujte si podrobný návod, opýtajte sa
          našej AI na odpovede o fungovaní a funkciách softvéru a prihláste sa na odber našej
          živej konzultačnej služby pre softvérovú podporu.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong> pozostáva z dvoch
        (vzájomne sa vylučujúcich) komplexných cloudových databázových systémov v súlade s
        HIPAA:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Základný <span className="text-[rgb(77,0,77)]">modul Report</span>, na:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• zobrazovanie dátových správ;</li>
            <li>• úpravu dátových správ;</li>
            <li>• sťahovanie správ; a</li>
            <li>• tlač dátových správ.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Komplexný <span className="text-[rgb(77,0,77)]">modul Management</span>, na:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• vytváranie, zobrazovanie, sťahovanie, zostavovanie a tlač správ;</li>
            <li>• správu a sledovanie viacerých Trainer a ich Client;</li>
            <li>• sledovanie viacerých nástrojov a podrobností o prenájme;</li>
            <li>• dátové správy pre skupinovú prácu;</li>
            <li>• vypĺňanie, ukladanie, nahrávanie, sťahovanie a tlač formulárov relácií;</li>
            <li>• nezávislé prihlásenie CLIENT na prístup k dátam, správam a formulárom;</li>
            <li>• nezávislé prihlásenie TRAINER na prístup k dátam, správam a formulárom;</li>
            <li>• nástroje na offline analýzu dát a tvorbu správ; a</li>
            <li>• mnoho funkcií na úpravu dátových správ.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Možnosti CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Základné konfigurácie</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              pre každého, kto sa zaujíma o svoje vlastné dýchanie — dychové sebauvedomenie,
              sebaskúmanie a sebaregulácia
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-šport</p>
            <p className="text-sm">
              pre profesionálnych a vážnych hráčov — zlepšenie výkonu: fyzického, kognitívneho
              a emocionálneho
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Odporúčané CapnoSystem</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">Systém CapnoGO™ Advanced</p>
            <p className="text-sm">pre nezávislých odborníkov, ktorí poskytujú služby dychového vzdelávania svojim klientom</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">Systém CapnoGO™ Professional</p>
            <p className="text-sm">
              pre firmy ponúkajúce služby dychového vzdelávania, ktoré zároveň spravujú ľudí,
              aktivity a technológie
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">Systém CapnoGO™ Group (2 až 6 nástrojov)</p>
            <p className="text-sm">
              na simultánne pozorovanie dychovej fyziológie u viacerých hráčov počas skupinovej
              interakcie
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Poznámka:</strong> K ktorémukoľvek z týchto systémov môžete kedykoľvek pridať
        moduly, napr. Svalový modul (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced alebo Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ Professional je pre odborníkov, trénerov a konzultantov, ktorí ponúkajú
        dychové služby ako neoddeliteľnú súčasť svojho podnikania, napr. poradenstvo v oblasti
        výkonu. Ak platí akýkoľvek počet z nasledujúcich charakteristík/funkcií, odporúčame
        CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Ďalšie nástroje</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Aplikačné moduly sú súčasťami konkrétnych nástrojov. Pri zakúpení sú priradené
        konkrétnym CapnoHeadsets™. Každý nástroj vyžaduje svoju vlastnú konfiguráciu modulov.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Ak sa rozhodnete zakúpiť ďalšie nástroje</strong>, môžete sa
        rozhodnúť nastaviť <strong>NEZÁVISLÉ</strong> účty pre každý z nich{' '}
        <strong>ALEBO</strong> ich zahrnúť do <strong>ROVNAKÉHO</strong> účtu. Ak sú na
        rovnakom účte, dáta všetkých sú spravované spolu s rovnakými prihlasovacími údajmi. Ak
        chcete nakonfigurovať viacero systémov na rovnakom účte, nakonfigurujte každý nástroj
        CapnoGO aspoň s týmito tromi modulmi:{' '}
        <strong className="italic">Pokročilé funkcie, Clients a Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Ak napríklad pridáte modul HRV k jednému systému CapnoGO, ale nie k druhému, práca s
        HRV bude možná iba pri použití daného nástroja. Napríklad prepojenie dvoch nástrojov
        CapnoGO™ nakonfigurovaných ako systémy Advanced vyžaduje zakúpenie dvoch modulov
        Management, jedného pre každý systém Advanced.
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
        <span className="italic">CapnoGO™ E-šport:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>

      <p className="font-bold italic mt-6">Odporúčané prednastavené CapnoSystem™:</p>
      <p>Zakúpenie Systemu zahŕňa Modul pokročilých funkcií zdarma.</p>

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
          <span className="italic">CapnoGO™</span> Systém Group (2 až 6 nástrojov):{' '}
          <strong className="text-black">1 745 $ za kus</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Jednotlivé Moduly:</span>{' '}
          <strong className="text-black">250,00 $ za kus</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">295,00 $</strong> za balenie piatich
        </p>
      </div>

      <div className="mt-6">
        <p>
          Predĺžená záruka: <strong className="text-black">145,00 $</strong>
        </p>
        <p>Musí sa zakúpiť spolu s CapnoGO™</p>
        <p>Dva roky, náhodné poškodenie</p>
        <p>Nezahŕňa jednorazový CapnoSensor™</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Ročné predplatné</h2>

      <p className="font-bold">
        Softvérové a cloudové predplatné: <strong className="text-black">60,00 $</strong>
      </p>
      <p className="italic mt-4">Zahŕňa nasledujúce služby:</p>
      <p>Podpora AI</p>
      <p>Softvérové aktualizácie</p>
      <p>Softvérové revízie</p>
      <p>Cloudový databázový účet</p>

      <p className="font-bold mt-6">
        Live Tech Support: <strong className="text-black">195,00 $</strong>
      </p>
      <p className="mt-2">Živá softvérová a aplikačná podpora podľa dohody</p>
      <p>Zahŕňa štyri termíny</p>
      <p>Táto služba NEZAHŔŇA dychovú konzultáciu.</p>
    </div>
  ),

  'system-detail': {
    price: 'Cena',
    includes: 'Zahŕňa',
  },

  'products-label': 'Produkty',
  'annual-subscriptions-label': 'Ročné predplatné',
}

export default sk
