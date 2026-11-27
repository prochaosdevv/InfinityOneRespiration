import type { SlideData } from '../slides'

// Slovenian slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const sl: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p><strong className="text-brand">CapnoHeadset™</strong> izgleda odlično. Gre za učno napravo za izboljšanje uspešnosti, ki tako izgleda in tako deluje. Je lahka (28 g) in udobna. Sedi na ušesih in obdaja zadnji del glave.</p>
        <p>Poveže se z enostavno odstranljivim <strong className="text-brand">CapnoSensor™</strong> (mikro senzorjem CO₂ z mikroelektroniko), ki se udobno pripne na nos. Skupaj ne le prenašata podatke v realnem času za takojšen prikaz in analizo na računalnikih, tablicah in mobilnih telefonih, temveč <em><strong>tudi zbirata in shranjujeta podatke neodvisno od zunanjih naprav za poznejši prenos.</strong></em> Ta CapnoSensor™ se poveže s CapnoHeadset™ z ozko, prilagodljivo in rahlo prosojno ploščato žico z magnetom in ga je mogoče zamenjati v nekaj sekundah, kadar je to potrebno ali zaželeno.</p>
        <p>Ni potrošnega materiala (npr. kanil), čeprav lahko CapnoSensor™ zamenjate iz kateregakoli razloga kadarkoli, npr. da ga dodelite določeni osebi. Ta senzor ne zahteva ročne ničelne kalibracije. Voda in delci nikoli niso težava. Kalibracija CO₂ ni potrebna; če ste v dvomih, preprosto zamenjajte CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™ deluje na računalnikih PC in Apple. Njegov modul App deluje na mobilnih telefonih (Android in iPhone) in tablicah (vključno z iPadom).</p>
        <p>Kot je opisano drugje, je CapnoSoftware modularen. Sestavljajo ga programske aplikacije <strong className="text-brand">MODUL</strong>, ki tvorijo sistem za učenje dihanja, <strong className="text-brand">CapnoSystem</strong>, ki ga lahko uporabnik prilagodi ali kupi v priporočenih konfiguracijah glede na svoje želje.</p>
        <p>Vključuje številne zaslone za povratne informacije v realnem času o fiziologiji dihanja, vključno s surovim PCO₂, kapnogramsko grafiko, CO₂ ob koncu izdiha (PetCO₂), frekvenco dihanja, kapničnim indeksom (indeksom primanjkljaja CO₂), sopenjem, premori v dihanju in prekinjenimi vdihi.</p>
        <p><em><strong>Hkrati upravlja do šest neodvisnih naprav CapnoHeadset™ in HRV</strong></em> za skupinsko delo (z modulom Groupwork).</p>
        <p><em><strong>Samodejno se poveže z nosljivimi napravami Bluetooth tretjih oseb</strong></em> za HRV, EMG in SpO₂, nato pa prikaže, integrira in beleži njihove signale skupaj z živimi in posnetimi podatki o dihanju CapnoGO™.</p>
        <p><strong>POMOČ:</strong> Preberite knjigo <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), oglejte si številne video vodiče, ki so na voljo v programski opremi, preučite podroben priročnik, vprašajte našo UI za odgovore o delovanju in funkcijah programske opreme ter se naročite na našo storitev svetovanja v živo za podporo programski opremi.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoDatabase™ sestavljata dva obsežna, s HIPAA skladna sistema podatkovnih baz v oblaku (ki se medsebojno izključujeta):</p>
        <p><strong>(1) osnovni modul Report, za:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>ogled poročil o podatkih</li>
          <li>urejanje poročil o podatkih</li>
          <li>prenos poročil</li>
          <li>tiskanje poročil o podatkih</li>
        </ul>
        <p><strong>(2) obsežni modul Management, za:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>ustvarjanje, ogled, prenos, sestavljanje in tiskanje poročil</li>
          <li>upravljanje in sledenje več Trainer in njihovim Client</li>
          <li>sledenje več instrumentom in podrobnostim o najemu</li>
          <li>poročila o podatkih za skupinsko delo</li>
          <li>izpolnjevanje, shranjevanje, nalaganje, prenos in tiskanje obrazcev sej</li>
          <li>neodvisno prijavo CLIENT za dostop do podatkov, poročil in obrazcev</li>
          <li>neodvisno prijavo TRAINER za dostop do podatkov, poročil in obrazcev</li>
          <li>orodja za analizo podatkov brez povezave in izdelavo poročil</li>
          <li>številne funkcije za urejanje poročil o podatkih</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Osnovni modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Vključuje programsko opremo za PC in Apple ter je že vključen v vse CapnoSystem.</p>
        <p>Osnovni modul vključuje protokole za testiranje dihanja, izzive nalog, prikaz signala v živo in zgodovine, orodja za upravljanje pogledov, orodja za upravljanje zaslona, orodja za upravljanje signala, trening vzorca dihanja, zaslone za trening biofeedback, zajemanje zaslona in grafov (posnetki), besedilne opombe med sejo v živo, zvočne opombe med sejo v živo, shranjevanje opomb in posnetkov v mapo na namizju (neodvisno od snemanja podatkov), slušne povratne informacije, verbalne povratne informacije, spremljanje v ozadju (npr. med delom na računalniku), upravljanje pragov signala, opombe grafa v živo, integracijo senzorjev SpO₂ Bluetooth tretjih oseb, ustvarjanje več podatkovnih vnosov znotraj posnetih sej ter številne funkcije prikaza in ogleda, kot so zamrznitev signala, os X v absolutnem času proti uri, prilagoditev velikosti pisave in preklapljanje med PetCO₂ in ocenjenim PaCO₂.</p>
      </div>
    ),
  },
  13: {
    title: 'Modul naprednih funkcij',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Vključuje številne uporabne funkcije, vključno s povezovanjem (tethering) z drugimi uporabniki.</p>
        <p>Poleg standardnih funkcij Osnovnega modula Modul naprednih funkcij ponuja številne dodatne programske funkcije, vključno z dodajanjem povezanih zgodovinskih grafov prikazom signala v živo (npr. vdihov na minuto in kapničnega indeksa), prekrivanjem več signalov na istem grafu (npr. PCO₂ s HRV), ocenjenim arterijskim PetCO₂ (PaCO₂) biofeedbackom, alternativnimi možnostmi vizualnega biofeedbacka (spremembe barve signala in ozadja), ustvarjanjem/shranjevanjem avtomatiziranih zaporedij nalog (npr. izhodišče, stresor, okrevanje), več digitalnimi prikazi povprečij ali median nad grafi v živo (Vrstica imen), digitalno predstavitvijo povezanih vrednosti signala nad grafi v živo (Dopolnilna vrstica), možnostjo "počisti zaslon", alternativnimi enotami merjenja signala (mmHg, kPa, %), pozicioniranjem osi Y (leva ali desna stran grafa), prikazom mrežnih črt na grafu (DA/NE), možnostmi prikaza signala (npr. črte, stolpci), dodelitvijo barve signala, nadzorom skrivanja signala (VKLOPLJENO, IZKLOPLJENO), možnostmi prikaza praga (npr. barva in ozadje), shranjevanjem alternativnih privzetih možnosti za začetni zaslon, <strong>ter povezovanjem (tethering) z drugimi lastniki CapnoGO™</strong>, tj. shranjevanjem podatkov, ki prihajajo iz instrumentov strank, v račune terapevta v oblaku.</p>
        <p className="italic font-semibold">Tethering pomeni povezavo vašega CapnoGO™ s CapnoGO™ druge osebe. Zahteva modul Clients.</p>
      </div>
    ),
  },
  14: {
    title: 'Modul mobilnega telefona',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Vadite CapnoLearning na poti.</p>
        <p>Veliko uporabnikov raje dela na svojih tablicah in mobilnih telefonih kot na računalnikih. Delo na računalniku je lahko tudi nepraktično ali celo nemogoče. Aplikacija za mobilni telefon deluje tako na Androidu kot na iPhonu in jo je mogoče prenesti iz Apple App Storea ali Play Storea. Podatki se shranjujejo v modulu Report ali modulu Management.</p>
        <p>Spremljanje v realnem času, biofeedback in beleženje podatkov v Modulu mobilnega telefona vključujejo surov PCO₂ (kapnogram), PetCO₂, kapnični indeks, vdihe na minuto ter fiziologijo SpO₂ in HRV tretjih oseb <b>(samo z modulom HRV)</b>.
        </p>
        <p>
           Funkcije aplikacije vključujejo trening vzorca dihanja, protokole testiranja (npr. frekvence dihanja), možnosti izzivov nalog, besedilne in zvočne opombe, snemanje zaslona (posnetki), nadzor signala in praga (npr. funkcijo zamrznitve), nastavitve verbalnih povratnih informacij, digitalne odčitke (npr. SpO₂), izbiro Client in Trainer (samo z modula Clients in Trainers) ter funkcijo nalaganja podatkov s CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Modul Clients',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Zbirajte podatke strank, besedilne opombe, zvočne opombe in posnetke. Ustvarjajte poročila.</p>
        <p>Terapevti, ki ponujajo storitve ocenjevanja in učenja dihanja, bodo nujno želeli zbirati podatke sej in ustvarjati poročila sej za določene stranke ali za druge uporabnike — družino, prijatelje in kolege. Ta modul zagotavlja to zmožnost. Brez njega lahko beležite podatke in shranjujete informacije samo pod enim imenom (Self).</p>
        <p>Ustvarite in urejate lahko profile Client ter shranjujete surove podatke, opombe sej, posnetke zaslona in zvočne opombe v svoj modul CapnoDatabase™ Report. Izberete lahko obstoječega Client ali ustvarite novega, tako pred vstopom v zaslone v živo kot po njem. Prav tako se lahko odločite, da svojemu Client zagotovite lastno edinstveno prijavo v podatkovno bazo za ogled lastnih podatkov in poročil.</p>
      </div>
    ),
  },
  16: {
    title: 'Modul E-šport',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Sledite dihanju (CO₂) v trenutkih neuspeha in uspeha med igranjem. Beležite reakcijski čas, čas pozornosti in natančnost.</p>
        <p>Modul integrira CapnoLearning® s profesionalnim e-športnim igranjem, vključno z <em>League of Legends</em>, <em>Counter-Strike 2</em> in <em>Dota 2</em>. Modul med igranjem v realnem času spremlja CO₂ in prepoznava navade dihanja, sprožene z določenimi dogodki, npr. izgubo točk, ki resno ogrožajo dihanje — prekomerno dihanje, ki vodi v hipokapnijo.</p>
        <p>Natančneje, meri učinke hipokapnije na reakcijski čas, čas pozornosti in natančnost v kritičnih točkah iger. Nato igralcem ponudi orodja in avtomatizirane vaje, da se naučijo prekiniti disfunkcionalne navade, deaktivirati sprožilce navad in vzpostaviti nove navade, ki optimizirajo dihanje in izboljšajo uspešnost.</p>
        <p>Poleg zgoraj naštetih meritev uspešnosti lahko izboljša tudi kratkoročni spomin in strateško odločanje ter zmanjša tesnobo zaradi uspešnosti in druga ogrožajoča čustva, npr. jezo, sproženo s hipokapnijo.</p>
        <p className="font-semibold italic text-gray-600">OPOMBA: Sistem CapnoGO™ E-šport vključuje tudi zaklenjeno različico Osnovnega modula; uporaba dodatnih modulov zahteva nakup odklenjene različice Osnovnega modula (250,00 $).</p>
      </div>
    ),
  },
  17: {
    title: 'Modul Groupwork',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Delajte hkrati z do šestimi instrumenti CapnoGO, vključno s HRV, v delavniškem okolju.</p>
        <p>Veliko terapevtov dela s strankami v skupinskih okoljih. V nekaterih skupinah člani med seboj delijo svojo osebno fiziologijo dihanja, kjer se lahko učijo drug od drugega pod vodstvom terapevta, npr. nosečnice. V drugih skupinah terapevti spremljajo fiziologijo članov, medtem ko se soočajo z istim izzivom ali izvajajo isto aktivnost, npr. prva pomoč in športniki. Ta modul omogoča opazovanje vedenja dihanja in HRV v živo za do šest oseb hkrati. Edinstvena poročila o skupinskem delu, tako digitalna kot grafična, so nato na voljo v CapnoDatabase™ (modul Management).</p>
        <p className="italic font-semibold">Ta modul zahteva modula Clients in Management.</p>
      </div>
    ),
  },
  18: {
    title: 'Modul HRV',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Povežite svoj CapnoSoftware in Modul mobilnega telefona z napravo HRV tretje osebe. Integrirajte HRV v živo z živo fiziologijo dihanja in poročili o podatkih.</p>
        <p>Ljudje po vsem svetu izvajajo trening HRV, kjer je trening dihanja pomemben del, za obvladovanje stresa in čustev. Modul HRV uvaža podatke EKG ali PPG od proizvajalcev senzorjev Bluetooth tretjih oseb, npr. pasu Polar (na voljo na Amazonu), in razširja zmogljivost CapnoSoftware™, da vključuje obsežen trening biofeedback HRV v kombinaciji s CapnoLearning®.</p>
        <p>Integrira osebne in poklicne uporabe treninga HRV s spremljanjem PCO₂ na računalnikih, tablicah in mobilnih telefonih. Grafi vključujejo srčni utrip v realnem času od utripa do utripa, amplitudo dihalne sinusne aritmije (RSA), zgodovino signala (pretakanje povprečij ali median v živo), čase intervalov R-R (takogram), grafiko FFT (spektralno analizo), posamezne frekvenčne pasove (VLF, LF in HF) ter indekse aktivacije, parasimpatičnega tonusa in parasimpatične rezerve.</p>
        <p>Zasloni vključujejo več grafov istih signalov skupaj s fiziologijo dihanja, npr. surovim PCO₂ in PetCO₂. Aplikacija Modula mobilnega telefona ponuja poenostavljeno različico zgoraj navedenega.</p>
        <p className="italic font-semibold">Ta modul zahteva naprave Bluetooth HRV tretjih oseb, npr. pas Polar (H9 in H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Modul Management',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Zagotavlja obsežne funkcije upravljanja prakse za izvajanje storitev dihanja.</p>
        <p>Modul Management nadomešča modul Reports in v kombinaciji z modulom Client, Trainer in Groupwork zagotavlja obsežno upravljanje ljudi, dejavnosti in podatkov, vključno s strankami, sejami, več trenerji, več instrumenti, skupinskim delom, sledenjem na terenu, najemom instrumentov, povezovanjem (tethering) na neodvisne instrumente, obrazci in njihovim izpolnjevanjem, avtomatizirano sestavljanje poročil in domačimi nalogami.</p>
        <p>Sodelavci-trenerji imajo svoje prijave in lahko sledijo svojim lastnim strankam, ki se prav tako lahko prijavijo in si ogledajo svoje lastne podatke sej, poročila terapevta in izpolnjene obrazce. ADMIN (lastnik) lahko sledi vsem trenerjem, instrumentom, strankam in sejam. Ta modul je na voljo tako iz namiznega CapnoSoftware™ kot iz aplikacije za mobilni telefon.</p>
        <p>Na voljo je veliko vnaprej konfiguriranih poročil sej za izbiro, tako individualnih kot skupinskih, ki jih je mogoče znova konfigurirati in shraniti. Terapevti lahko izberejo določene zapise in jih samodejno sestavijo v eno obsežno poročilo, npr. opombe seje in poročilo, posnetke seje in poročilo, izpolnjene obrazce, številčne podatke, grafe in opombe.</p>
        <p>Orodja za izdelavo poročil v oblaku CapnoDatabase™ <strong>je mogoče TUDI uporabiti za ustvarjanje enake vrste poročil s podatki, ki so brez povezave na računalniku</strong>, namesto v vašem računu v oblaku.</p>
      </div>
    ),
  },
  20: {
    title: 'Mišični modul (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Integrirajte CapnoSoftware s senzorjem EMG Bluetooth tretje osebe. Opazujte mišično aktivnost v živo med CapnoLearning.</p>
        <p>Večina terapevtov za biofeedback vključuje mišični (EMG, elektromiografski) trening biofeedback, ko izvajajo dihalni biofeedback s svojimi strankami. Ta modul hkrati uvaža do štiri signale EMG od proizvajalcev senzorjev EMG Bluetooth tretjih oseb.</p>
        <p>Modul razširja zmogljivost CapnoSoftware™, da vključuje večkanalni trening biofeedback EMG v kombinaciji s fiziologijo dihanja, ki jo zagotavlja CapnoGO™, in fiziologijo HRV, ki jo zagotavlja modul HRV (če obstaja). Zagotavlja multigrafične zaslone povratnih informacij EMG, zgodovinske grafe EMG in leve-desne trening grafe EMG. Modul prav tako razširja CapnoDatabase™, da vključuje poročila o podatkih EMG v kombinaciji s fiziologijo dihanja (in HRV, če obstaja).</p>
        <p className="italic font-semibold">Senzorje EMG je treba kupiti neposredno od proizvajalca, npr. ANR na <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Modul Practicums',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Praktične vaje iz knjige CapnoLearning so avtomatizirane za osebno učenje in domače naloge strank.</p>
        <p>Knjiga <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) opisuje 14 praktičnih vaj (practicums) tako za samoocenjevanje kot za ocenjevanje navad dihanja s strani stranke ter za CapnoLearning®. Modul Practicums prinaša avtomatizirane različice vseh 14 praktičnih vaj v CapnoSoftware™ skupaj z avtomatiziranimi navodili po korakih in vprašalniki po vaji. Ko se podatki tako vaj kot vprašalnikov zbirajo skozi ponavljajoče se seje, je napredek (ali njegovo pomanjkanje) predstavljen tako v digitalni kot grafični obliki.</p>
        <p>Do poročil je mogoče dostopati tako v sami računalniški programski opremi kot v modulih Report in Management CapnoDatabase™.</p>
      </div>
    ),
  },
  22: {
    title: 'Modul Reports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Zagotavlja poročila PDF za vse CapnoSystem. Če obstaja, modul Management nadomešča modul Reports.</p>
        <p>Modul Reports vključuje vnaprej konfigurirana poročila, ki jih je mogoče prilagoditi, shraniti kot datoteke PDF in natisniti; dostop do opomb sej, zvočnih opomb, posnetkov zaslona in posnetkov Zoom; številne kontrole grafov (npr. opombe, pomikanje, povečava), ogled in tiskanje številčnih podatkovnih tabel, povezovanje grafov, ogled več podatkovnih vnosov znotraj določenih sej in predvajanje signala v živo; ter izdelavo opomb poročil in posnetkov posnetih podatkov za vključitev v poročila PDF. Ta modul je na voljo tako iz namiznega CapnoSoftware™ kot iz aplikacije za mobilni telefon.</p>
      </div>
    ),
  },
  23: {
    title: 'Modul Trainers',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Povezuje terapevte in njihove stranke, ki postanejo del vašega CapnoSystem.</p>
        <p>Veliko terapevtov dela s kolegi v isti organizaciji, ki lahko uporabljajo isti instrument CapnoGO™ ali dodatne instrumente v lasti iste organizacije.</p>
        <p>Ta modul omogoča več terapevtom (Trainer) lastno prijavo v isti račun ADMIN (lastnika) za delo z lastnimi strankami. To omogoča sledenje in pregled dela sodelavcev-terapevtov (trenerjev) z njihovimi strankami, kot ga lahko zahteva/želi ADMIN.</p>
        <p className="italic font-semibold">Modul Trainers zahteva tako modul Clients kot modul Management.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">za vsakogar, ki ga zanima lastno dihanje<br />samozavedanje dihanja, samoraziskovanje in samouravnavanje</p>
        <div>
          <p className="font-bold underline mb-2">VKLJUČUJE:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ z enim CapnoSensor™</li>
            <li>CapnoSoftware™, Modul Computer (programska oprema za Apple in/ali PC)</li>
            <li>CapnoDatabase™, modul Report (z računom v oblaku)</li>
            <li>Eno leto brezplačne naročnine na programsko opremo in oblak</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Letna naročnina na programsko opremo in oblak: 60,00 $ (prvo leto brezplačno)</p>
          <p className="text-gray-500 text-xs">(revizije, posodobitve, račun v oblaku)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-šport',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">za profesionalne in resne igralce<br />Izboljšanje uspešnosti — fizične, kognitivne in čustvene</p>
        <div>
          <p className="font-bold underline mb-2">VKLJUČUJE:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ z enim CapnoSensor™</li>
            <li>CapnoSoftware™, aplikacijski modul E-šport (programska oprema za Apple in/ali PC)</li>
            <li>CapnoDatabase™, modul Report (račun v oblaku)</li>
            <li>Eno leto brezplačne naročnine na programsko opremo in oblak</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">OPOMBA: Stranke CapnoGO™ E-šport, ki kupijo dodatne module, morajo kupiti tudi odklenjeni Osnovni modul.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Letna naročnina na programsko opremo in oblak: 60,00 $ (prvo leto brezplačno)</p>
          <p className="text-gray-500 text-xs">(revizije, posodobitve, račun v oblaku)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'Sistem CapnoGO™ Advanced',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">za neodvisne terapevte, ki ponujajo<br />storitve učenja dihanja svojim strankam</p>
        <div>
          <p className="font-bold underline mb-2">VKLJUČUJE:</p>
          <p>CapnoGO Basic s</p>
          <p className="font-bold italic mt-1">Štirimi dodatnimi moduli</p>
          <ul className="space-y-1 mt-1">
            <li>Modul naprednih funkcij (brezplačen)</li>
            <li>Modul mobilnega telefona</li>
            <li>Modul Clients</li>
            <li>Modul Practicums</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: 1.745,00 $</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'Sistem CapnoGO™ Professional',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">za podjetja, ki ponujajo storitve učenja dihanja,<br />medtem ko upravljajo ljudi, dejavnosti in tehnologijo</p>
        <div>
          <p className="font-bold underline mb-2">VKLJUČUJE:</p>
          <p>CapnoGO Basic s</p>
          <p className="font-bold italic mt-1">SEDMIMI dodatnimi moduli z dodatnimi storitvami</p>
          <ul className="space-y-1 mt-1">
            <li>Modul naprednih funkcij (brezplačen)</li>
            <li>Modul mobilnega telefona</li>
            <li>Modul Clients</li>
            <li>Modul HRV</li>
            <li>Modul Practicums</li>
            <li>Modul Management (podatkovna baza)</li>
            <li>Modul Trainers</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Podaljšana garancija (dve leti, vključno z nenamerno škodo)</li>
            <li>Eno leto brezplačne Live Tech Support - štirje termini (195,00 $ nato)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: 2.495,00 $</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Kateri CapnoSystem™ — Advanced ali Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSystem™ Professional je namenjen terapevtom, trenerjem in svetovalcem, ki ponujajo storitve dihanja kot sestavni del svojega poslovanja, npr. svetovanje o uspešnosti. Če za vas velja <strong>katerokoli število</strong> naslednjih lastnosti/funkcij, priporočamo CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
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
    title: 'Sistem CapnoGO™ Group',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">za sočasno opazovanje fiziologije dihanja<br />pri več igralcih med skupinsko interakcijo</p>
        <div>
          <p className="font-bold underline mb-2">VKLJUČUJE:</p>
          <p>CapnoGO Basic s</p>
          <p className="font-bold italic mt-1">Štirimi dodatnimi moduli</p>
          <ul className="space-y-1 mt-1">
            <li>Modul naprednih funkcij (brezplačen)</li>
            <li>Modul Clients</li>
            <li>Modul Group</li>
            <li>Modul Management</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: 1.745,00 $, na CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">na CapnoGO™</p>
          <p className="text-gray-500 text-xs">2 do 6 instrumentov CapnoGO</p>
          <p className="text-gray-500 text-xs">2 do 6 senzorjev Bluetooth HRV (z modulom HRV)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'O CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSensor je mikrosenzor za enkratno uporabo. Če vaš instrument ni umerjen ali signal CO₂ ne bere pravilno, senzor zavrzite in ga zamenjajte z drugim.</p>
        <p><strong>Osebna uporaba:</strong> En senzor lahko uporabljate za nedoločen čas za osebno uporabo. Senzor lahko očistite s 70-odstotnim izopropilnim alkoholom. Za to uporabite razpršilno steklenico. Sledite navodilom, priloženim CapnoSensor™.</p>
        <p><strong>Poklicna uporaba:</strong> Dodelite CapnoSensor™ stranki. Prepričajte se, da razume, da je namenjen samo za njeno lastno uporabo. Vključite strošek v svoj honorar ali ga zaračunajte ločeno. Podarite ga ali prodajte svoji stranki. Napišite njeno ime na vrečko, priloženo CapnoSensor™. Uporabljate ga lahko za nedoločen čas z isto stranko. NE uporabljajte istega CapnoSensor™ z več strankami.</p>
        {/* <p className="font-semibold text-brand">Pakete petih CapnoSensor™ lahko kupite za 295,00 $.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Dodatni instrumenti',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Aplikacijski moduli so sestavni deli določenih instrumentov. Ob nakupu so dodeljeni določenim CapnoHeadset™. Vsak instrument zahteva lastno konfiguracijo modulov.</p>
        <p><em><strong>Če se odločite kupiti dodatne instrumente</strong></em>, se lahko odločite za vzpostavitev <strong>NEODVISNIH</strong> računov za vsakega od njih <strong>ALI</strong> jih vključite v <strong>ISTI</strong> račun. Če so na istem računu, se podatki vseh upravljajo skupaj z istimi podatki za prijavo. Za konfiguracijo več sistemov na istem računu vsak instrument CapnoGO konfigurirajte vsaj s temi tremi moduli: Napredne funkcije, Clients in Management.</p>
        <p>Če na primer dodate modul HRV enemu sistemu CapnoGO, ne pa drugemu, bo delo s HRV mogoče samo pri uporabi tega instrumenta. Na primer, povezovanje dveh instrumentov CapnoGO™, konfiguriranih kot sistema Advanced, zahteva nakup dveh modulov Management, po enega za vsak sistem Advanced.</p>
      </div>
    ),
  },
  33: {
    title: 'Letne naročnine',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Naročnina na programsko opremo in oblak: 60,00 $</p>
          <p className="italic mb-2">Vključuje naslednje storitve:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Podpora UI</li>
            <li>Posodobitve programske opreme</li>
            <li>Revizije programske opreme</li>
            <li>Račun podatkovne baze v oblaku</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Live Tech Support: 195,00 $</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Podpora za programsko opremo in aplikacijo v živo po dogovoru</li>
            <li>Vključuje štiri termine</li>
            <li className="text-red-600 font-medium">Ta storitev NE vključuje svetovanja o dihanju.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Podaljšana garancija',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">NADGRADNJE</p>
          <ul className="space-y-1">
            <li>Nadgradnja z Basic na Advanced: 750,00 $</li>
            <li>Nadgradnja z Basic na Professional: 1.500 $</li>
            <li>Nadgradnja z Advanced na Professional: 750,00 $</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Paket petih: 295,00 $ (59,00 $ na kos)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">PODALJŠANA GARANCIJA</p> */}
          <ul className="space-y-1">
            <li>Kupiti jo je treba skupaj s CapnoGO™</li>
            <li>Dve leti, 145,00 $</li>
            <li>Nenamerna škoda</li>
            <li>Ne vključuje CapnoSensor™ za enkratno uporabo</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default sl
