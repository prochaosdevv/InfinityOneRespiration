import type { ContentBlocksData } from './types'

// Slovenian translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/sl.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const sl: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Patent v postopku</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong> je naprava za dobro počutje za
        poučevanje, učenje, vodenje in raziskovanje vedenja pri dihanju z dihalnega in
        vedenjskega vidika.
      </p>
      <p>
        CapnoGO združuje fiziologijo dihanja, tehnologijo CO₂ in vedenjsko znanost, da bi
        uporabnikom pomagal usvojiti vedenja in navade dihanja, ki optimizirajo dihanje in
        uspešnost.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> je tehnologija za prepoznavanje,
        spreminjanje, opuščanje in učenje navad dihanja, ki neposredno vplivajo na regulacijo
        ogljikovega dioksida (CO₂); torej{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> je elektronska slušalka za dobro
        počutje, ki skupaj s CapnoSensor™, CapnoSoftware™ in CapnoDatabase™ zagotavlja povratne
        informacije v realnem času za učenje samostojne regulacije CO₂ in optimizacijo dihanja.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong> naredi veliko več, kot le
        zagotavlja zanimive in pomembne informacije o vašem dihanju; ponuja vedenjske rešitve v
        realnem času za optimizacijo dihanja.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Uporabe</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO lahko pomaga vsakomur</strong>, ki ga
        resno zanima znanost o dihanju z dihalnega in uspešnostnega vidika, tako profesionalnim
        kot zasebnim uporabnikom. CapnoGO™ je zasnovan tako, da pomaga ljudem s primanjkljaji in
        simptomi zaradi vedenjsko oteženega dihanja usvojiti navade dihanja, ki izboljšujejo
        zdravje in optimizirajo uspešnost.
      </p>
      <p>
        <strong className="italic text-gray-900">Profesionalne uporabe CapnoGO</strong>, kjer
        terapevti svetujejo strankam, so pomembne za športne trenerje, poslovne trenerje,
        svetovalce, prve posredovalce, fitnes trenerje, izobraževalce za zdravje, zdravstvene
        delavce, ponudnike socialnih storitev, strokovnjake za duševno zdravje, svetovalce za
        uspešnost, osebne trenerje, strokovnjake za samopomoč (npr. jogo, meditacijo) in učitelje.
      </p>
      <p>
        <strong className="italic text-gray-900">Osebne uporabe CapnoGO</strong>, kjer
        uporabniki raziskujejo lastno dihanje, so pomembne za vsakogar, ki ga zanima
        prepoznavanje in učenje o vedenjih, navadah in vzorcih dihanja, ki vplivajo na osebno
        zdravje in uspešnost, vključno s posebnimi primanjkljaji in simptomi (npr. primanjkljaj
        pozornosti med testi).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong> so sistemi za
        učenje dihanja. Sestavljajo jih CapnoHeadset™, CapnoSensor™, CapnoSoftware™ in
        CapnoDatabase™, ki uporabnikom skupaj zagotavljajo celovite učne načrte CapnoLearning
        za učenje samostojne regulacije CO₂ za optimizacijo dihanja in uspešnosti.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong> skupaj z
        elektronskim <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>{' '}
        <span className="text-red-600">zagotavlja</span> inovativno prelomno tehnologijo
        (patent v postopku), ki jo lahko nosite kjer koli in kadar koli za učenje dihalne
        samoregulacije, vključno z opazovanjem CO₂, biofeedbackom in beleženjem podatkov (npr.
        med športno aktivnostjo).
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> je modularen.
        Sestavlja ga 10 posebnih aplikacijskih modulov, CapnoModules™, za uporabo na
        računalnikih PC in Apple, tablicah in mobilnih telefonih. Uporabniki lahko konfigurirajo
        ali prilagodijo edinstvene CapnoSystem glede na svoje potrebe ali kupijo priporočeni
        System: <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (zasebni
        uporabniki), <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong>{' '}
        (igralci), <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (samostojni
        terapevti), Professional (podjetja) in{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (vodje delavnic).
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong> z dvema modula v oblaku
        sestavljata dve aplikaciji za analizo podatkov, skladni s HIPAA (modula Reports in
        Management), za ustvarjanje, urejanje in upravljanje poročil o dihanju in povezani
        fiziologiji.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> izgleda odlično.
        Gre za učno napravo za izboljšanje uspešnosti, ki tako izgleda in tako deluje. Je lahka
        (28 g) in udobna. Sedi na ušesih in obdaja zadnji del glave.
      </p>
      <p>
        Poveže se z enostavno odstranljivim{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (mikro senzorjem
        CO₂ z mikroelektroniko), ki se udobno pripne na nos. Skupaj prenašata podatke v
        realnem času za takojšen prikaz in analizo na računalnikih, tablicah in mobilnih
        telefonih, poleg tega pa tudi zbirata in shranjujeta podatke neodvisno od zunanjih
        naprav za poznejši prenos. Ta CapnoSensor™ se poveže s CapnoHeadset™ z ozko,
        prilagodljivo in rahlo prosojno ploščato žico z magnetom in ga je mogoče zamenjati v
        nekaj sekundah, kadar je to potrebno ali zaželeno.
      </p>
      <p>
        Ni potrošnega materiala (npr. kanil), čeprav lahko CapnoSensor™ zamenjate iz
        kateregakoli razloga kadarkoli, npr. da ga dodelite določeni osebi. Ta senzor ne
        zahteva ročne ničelne kalibracije. Voda in delci nikoli niso težava. Kalibracija CO₂
        ni potrebna; če ste v dvomih, preprosto zamenjajte CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor je mikrosenzor za enkratno uporabo. Če vaš instrument ni umerjen ali signal
        CO₂ ne bere pravilno, senzor zavrzite in ga zamenjajte z drugim.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Osebna uporaba</h4>
          <p className="text-sm text-gray-700">
            En senzor lahko uporabljate za nedoločen čas za osebno uporabo. Senzor lahko
            očistite s 70-odstotnim izopropilnim alkoholom. Za to uporabite razpršilno
            steklenico. Sledite navodilom, priloženim CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Poklicna uporaba</h4>
          <p className="text-sm text-gray-700">
            Dodelite CapnoSensor™ stranki. Prepričajte se, da razume, da je namenjen samo za
            njeno lastno uporabo. Vključite strošek v svoj honorar ali ga zaračunajte ločeno.
            Podarite ga ali prodajte svoji stranki. Napišite njeno ime na vrečko, priloženo
            CapnoSensor™. Uporabljate ga lahko za nedoločen čas z isto stranko. NE uporabljajte
            istega CapnoSensor™ z več strankami.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Pakete petih CapnoSensor™ lahko kupite za 295,00 $.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> deluje na računalnikih PC
          in Apple. Njegov modul App deluje na mobilnih telefonih (Android in iPhone) in
          tablicah (vključno z iPadom).
        </p>
        <p>
          Kot je opisano drugje, je CapnoSoftware modularen. Sestavljajo ga aplikacijski{' '}
          <strong className="italic text-[rgb(77,0,77)]">Modul</strong>i, ki tvorijo sistem za
          učenje dihanja, <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>,
          ki ga lahko uporabnik prilagodi ali kupi v priporočenih konfiguracijah glede na svoje
          želje.
        </p>
        <p>
          Vključuje številne zaslone za povratne informacije v realnem času o fiziologiji
          dihanja, vključno s surovim PCO₂, kapnogramsko grafiko, CO₂ ob koncu izdiha (PetCO₂),
          frekvenco dihanja, kapničnim indeksom (indeksom primanjkljaja CO₂), sopenjem, premori
          v dihanju in prekinjenimi vdihi.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Hkrati upravlja do šest neodvisnih naprav CapnoHeadsets™ in HRV
          </strong>{' '}
          za skupinsko delo (z modulom Groupwork).{' '}
          <strong className="italic text-gray-900">
            Samodejno se poveže z nosljivimi napravami Bluetooth tretjih oseb za HRV, EMG in
            SpO₂,
          </strong>{' '}
          nato pa prikaže, integrira in beleži njihove signale skupaj z živimi in posnetimi
          podatki o dihanju CapnoGO™.
        </p>
        <p>
          <strong className="text-gray-900">POMOČ:</strong> Preberite knjigo{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), oglejte
          si številne video vodiče, ki so na voljo v programski opremi, preučite podroben
          priročnik, vprašajte našo UI za odgovore o delovanju in funkcijah programske opreme
          ter se naročite na našo storitev svetovanja v živo za podporo programski opremi.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong> sestavljata dva obsežna, s
        HIPAA skladna sistema podatkovnih baz v oblaku (ki se medsebojno izključujeta):
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Osnovni <span className="text-[rgb(77,0,77)]">modul Report</span>, za:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• ogled poročil o podatkih;</li>
            <li>• urejanje poročil o podatkih;</li>
            <li>• prenos poročil; in</li>
            <li>• tiskanje poročil o podatkih.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Obsežni <span className="text-[rgb(77,0,77)]">modul Management</span>, za:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• ustvarjanje, ogled, prenos, sestavljanje in tiskanje poročil;</li>
            <li>• upravljanje in sledenje več Trainer in njihovim Client;</li>
            <li>• sledenje več instrumentom in podrobnostim o najemu;</li>
            <li>• poročila o podatkih za skupinsko delo;</li>
            <li>• izpolnjevanje, shranjevanje, nalaganje, prenos in tiskanje obrazcev sej;</li>
            <li>• neodvisno prijavo CLIENT za dostop do podatkov, poročil in obrazcev;</li>
            <li>• neodvisno prijavo TRAINER za dostop do podatkov, poročil in obrazcev;</li>
            <li>• orodja za analizo podatkov brez povezave in izdelavo poročil; in</li>
            <li>• številne funkcije za urejanje poročil o podatkih.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Možnosti CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Osnovne konfiguracije</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              za vsakogar, ki ga zanima lastno dihanje — samozavedanje dihanja, samoraziskovanje
              in samouravnavanje
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-šport</p>
            <p className="text-sm">
              za profesionalne in resne igralce — izboljšanje uspešnosti: fizične, kognitivne
              in čustvene
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Priporočeni CapnoSystem</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">Sistem CapnoGO™ Advanced</p>
            <p className="text-sm">za neodvisne terapevte, ki ponujajo storitve učenja dihanja svojim strankam</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">Sistem CapnoGO™ Professional</p>
            <p className="text-sm">
              za podjetja, ki ponujajo storitve učenja dihanja, medtem ko upravljajo ljudi,
              dejavnosti in tehnologijo
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">Sistem CapnoGO™ Group (2 do 6 instrumentov)</p>
            <p className="text-sm">
              za sočasno opazovanje fiziologije dihanja pri več igralcih med skupinsko
              interakcijo
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Opomba:</strong> Kadar koli lahko katerekoli od teh sistemov dopolnite z moduli,
        npr. Mišični modul (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced ali Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ Professional je namenjen terapevtom, trenerjem in svetovalcem, ki ponujajo
        storitve dihanja kot sestavni del svojega poslovanja, npr. svetovanje o uspešnosti. Če
        za vas velja katerokoli število naslednjih lastnosti/funkcij, priporočamo CapnoSystem™
        Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'Obsežen sistem za upravljanje storitev dihanja se nam zdi idealen.',
          'Načrtujemo uporabo več instrumentov v našem poslovanju, npr. v fitnes centru.',
          'CapnoGO™ bo uporabljal več kot en terapevt.',
          'Načrtujemo zbiranje podatkov na terenu, ne le na kraju samem.',
          'Stranke bodo potrebovale lastno prijavo za ogled svojih podatkov in poročil.',
          'Načrtujemo dajanje instrumentov CapnoGO™ v najem strankam.',
          'Prilagajanje in samodejno sestavljanje poročil o podatkih je za nas pomembno.',
          'Pomembno nam je, da lahko ustvarjamo poročila o podatkih brez povezave, ne le v oblaku.',
          'Vgrajen obrazec za intervju za stranke in trenerje bi nam koristil.',
          'CapnoGO™ uporabljamo za raziskovalne namene.',
          'Multimodalno delo, tj. EMG in HRV, je temelj naše storitve.',
          'Skupinsko delo z več strankami in instrumenti ustreza našemu poslovnemu modelu.',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Dodatni instrumenti</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Aplikacijski moduli so sestavni deli določenih instrumentov. Ob nakupu so dodeljeni
        določenim CapnoHeadsets™. Vsak instrument zahteva lastno konfiguracijo modulov.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Če se odločite kupiti dodatne instrumente</strong>, se
        lahko odločite za vzpostavitev <strong>NEODVISNIH</strong> računov za vsakega od njih{' '}
        <strong>ALI</strong> jih vključite v <strong>ISTI</strong> račun. Če so na istem
        računu, se podatki vseh upravljajo skupaj z istimi podatki za prijavo. Za konfiguracijo
        več sistemov na istem računu vsak instrument CapnoGO konfigurirajte vsaj s temi tremi
        moduli:{' '}
        <strong className="italic">Napredne funkcije, Clients in Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Če na primer dodate modul HRV enemu sistemu CapnoGO, ne pa drugemu, bo delo s HRV
        mogoče samo pri uporabi tega instrumenta. Na primer, povezovanje dveh instrumentov
        CapnoGO™, konfiguriranih kot sistema Advanced, zahteva nakup dveh modulov Management,
        po enega za vsak sistem Advanced.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Izdelki</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-šport:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>

      <p className="font-bold italic mt-6">Priporočeni vnaprej konfigurirani CapnoSystem™:</p>
      <p>Nakup Systema vključuje brezplačni Modul naprednih funkcij.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Sistem Advanced:{' '}
          <strong className="text-black">1.745,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Sistem Professional:{' '}
          <strong className="text-black">2.495,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Sistem Group (2 do 6 instrumentov):{' '}
          <strong className="text-black">1.745 $ za kos</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Posamezni Moduli:</span>{' '}
          <strong className="text-black">250,00 $ za kos</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">295,00 $</strong> za paket petih
        </p>
      </div>

      <div className="mt-6">
        <p>
          Podaljšana garancija: <strong className="text-black">145,00 $</strong>
        </p>
        <p>Kupiti jo je treba skupaj s CapnoGO™</p>
        <p>Dve leti, nenamerna škoda</p>
        <p>Ne vključuje CapnoSensor™ za enkratno uporabo</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Letne naročnine</h2>

      <p className="font-bold">
        Naročnina na programsko opremo in oblak: <strong className="text-black">60,00 $</strong>
      </p>
      <p className="italic mt-4">Vključuje naslednje storitve:</p>
      <p>Podpora UI</p>
      <p>Posodobitve programske opreme</p>
      <p>Revizije programske opreme</p>
      <p>Račun podatkovne baze v oblaku</p>

      <p className="font-bold mt-6">
        Live Tech Support: <strong className="text-black">195,00 $</strong>
      </p>
      <p className="mt-2">Podpora za programsko opremo in aplikacijo v živo po dogovoru</p>
      <p>Vključuje štiri termine</p>
      <p>Ta storitev NE vključuje svetovanja o dihanju.</p>
    </div>
  ),

  'system-detail': {
    price: 'Cena',
    includes: 'Vključuje',
  },

  'products-label': 'Izdelki',
  'annual-subscriptions-label': 'Letne naročnine',
}

export default sl
