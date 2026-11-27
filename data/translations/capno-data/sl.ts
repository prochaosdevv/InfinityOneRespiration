import type { CapnoDataTranslation } from '@/lib/capno-data'

// Slovenian translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const sl: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Modul Napredne funkcije',
      tagline: 'Vsebuje veliko koristnih funkcij, vključno s tetheringom z drugimi uporabniki.',
      paragraphs: [
        'Poleg standardnih funkcij modula Basic modul Napredne funkcije ponuja številne dodatne programske funkcije, vključno z dodajanjem spremljajočih zgodovinskih grafov na zaslone signala v živo (npr. vdihi na minuto in indeks kapnije), prekrivanjem več signalov na istem grafu (npr. PCO₂ s HRV), biofeedback ocenjenega arterijskega PetCO₂ (PaCO₂), alternativnimi možnostmi vizualnega biofeedbacka (spremembe barve signala in ozadja), ustvarjanjem/shranjevanjem avtomatiziranih zaporedij nalog (npr. izhodišče, stresor, okrevanje), več digitalnimi prikazi povprečij ali median nad grafi v živo (Vrstica imena), digitalno predstavitvijo povezanih vrednosti signala nad grafi v živo, npr. vdihi na minuto (Dodatna vrstica), možnostjo "počisti zaslon", alternativnimi merskimi enotami signala (mmHg, kPa, %), postavitvijo osi Y (levo ali desno od grafa), prikazom mrežnih črt na grafih (DA/NE), možnostmi prikaza signala (npr. črte, stolpci), dodelitvijo barve signala, nadzorom skrivanja signala (VKLOP, IZKLOP), možnostmi prikaza pragov (npr. barve in ozadje), shranjevanjem alternativnih privzetih možnosti začetnega zaslona ter tetheringom z drugimi lastniki CapnoGO™, torej shranjevanjem podatkov, ki izhajajo iz naprav strank, v Cloud račune strokovnjaka.',
      ],
      requires: 'Tethering pomeni povezavo vaše naprave CapnoGO™ z napravo CapnoGO™ druge osebe. Za to je potreben modul Clients.',
    },
    cellphone: {
      name: 'Modul za mobilni telefon',
      tagline: 'Vadite CapnoLearning kjer koli.',
      paragraphs: [
        'Veliko uporabnikov raje dela na tabličnih in mobilnih telefonih kot na računalnikih. Delo na računalniku je lahko tudi nepraktično ali celo nemogoče. Mobilna aplikacija deluje tako z Androidom kot z iPhoneom in jo je mogoče prenesti iz trgovine Apple App Store ali Play Store. Podatki se shranjujejo bodisi v modulu Reports bodisi v modulu Management.',
        'Spremljanje v realnem času, biofeedback in beleženje podatkov modula za mobilni telefon vključujejo surov PCO₂ (kapnogram), PetCO₂, indeks kapnije, vdihe na minuto ter fiziologijo SpO₂ in HRV tretjih oseb (§samo z modulom HRV§).',
        'Funkcije aplikacije vključujejo urjenje po vzorcih dihanja, testne protokole (npr. frekvence dihanja), možnosti izzivov nalog, beleženje besedilnih in zvočnih zapiskov, zajemanje zaslona (posnetki), nadzor signala in praga (npr. funkcijo zamrznitve), nastavitve besedne povratne informacije, digitalne prikaze (npr. SpO₂), izbiro Client in Trainer (samo z moduloma Clients in Trainers) ter funkcijo nalaganja podatkov iz CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Modul Clients',
      tagline: 'Zbirajte podatke o strankah, besedilne zapiske, zvočne zapiske in posnetke zaslona. Ustvarjajte poročila.',
      paragraphs: [
        'Strokovnjaki, ki nudijo storitve ocenjevanja in učenja dihanja, bodo nujno želeli zbirati podatke o sejah in ustvarjati poročila o sejah za določene stranke ali za druge uporabnike — družino, prijatelje in sodelavce. Ta modul zagotavlja to zmožnost. Brez njega lahko beležite podatke in shranjujete informacije samo pod enim imenom (Self). Lahko ustvarite in urejate profile Client ter shranjujete surove podatke, zapiske o sejah, posnetke zaslona in zvočne zapiske v modul Reports vaše CapnoDatabase™. Lahko izberete obstoječega Client ali ustvarite novega pred vstopom v zaslone v živo ali po njem. Svojemu Client lahko tudi zagotovite lastno prijavo v podatkovno bazo, da si lahko ogleda svoje podatke in poročila.',
      ],
    },
    basic: {
      name: 'Modul Računalnik',
      tagline: 'Vključuje programsko opremo za PC in Apple ter je priložen vsem sistemom CapnoSystem.',
      paragraphs: [
        'Modul Basic vključuje protokole testiranja dihanja, izzive nalog, prikaze signala in zgodovine v živo, orodja za upravljanje prikaza, orodja za upravljanje zaslona, orodja za upravljanje signala, urjenje po vzorcih dihanja, zaslone za urjenje biofeedbacka, zajemanje slik zaslona in grafov (posnetki), beleženje besedilnih zapiskov med sejo v živo, beleženje zvočnih zapiskov med sejo v živo, shranjevanje zapiskov in posnetkov v mapo na namizju (neodvisno od beleženja podatkov), slušno povratno informacijo, besedno povratno informacijo, spremljanje v ozadju (npr. med delom na računalniku), upravljanje pragov signala, opombe grafov v živo, integracijo s senzorji SpO₂ Bluetooth tretjih oseb, ustvarjanje več podatkovnih zapisov znotraj posnetih sej ter številne funkcije zaslona in prikaza, kot so zamrznitev signala, os X v absolutnem času proti uri, prilagoditev velikosti pisave in preklapljanje med PetCO₂ in ocenjenim PaCO₂.',
      ],
    },
    esports: {
      name: 'Modul E-šport',
      tagline: 'Spremljajte dihanje (CO₂) v trenutkih neuspeha in uspeha med igranjem.\nZabeležite reakcijski čas, čas pozornosti in natančnost.',
      paragraphs: [
        'Modul povezuje CapnoLearning® s profesionalnim igranjem E-športa, vključno z League of Legends, Counter-Strike 2 in Dota 2. Modul spremlja CO₂ v realnem času med igranjem in prepoznava dihalne navade, ki jih sprožijo določeni dogodki (npr. izguba točk) in resno ogrožajo dihanje — torej hiperventilacijo, ki vodi do hipokapnije.',
        'Natančneje, meri učinke hipokapnije na reakcijski čas, čas pozornosti in natančnost v kritičnih trenutkih iger. Nato igralcem zagotovi orodja in avtomatizirane vaje za učenje odklopa od disfunkcionalnih navad, izklop sprožilcev navad in vzpostavitev novih navad, ki optimizirajo dihanje in izboljšujejo uspešnost.',
        'Poleg zgoraj navedenih meritev uspešnosti lahko izboljša tudi kratkoročni spomin in strateško odločanje ter zmanjša tesnobo zaradi uspešnosti in druga ogrožujoča čustva, npr. jezo, sproženo s hipokapnijo.',
      ],
      requires: 'OPOMBA: Sistem CapnoGO™ E-šport vključuje tudi zaklenjeno različico modula Basic; uporaba dodatnih modulov zahteva nakup odklenjene različice modula Basic (250,00 USD).',
    },
    groupwork: {
      name: 'Modul Groupwork',
      tagline: 'Delajte hkrati z do šestimi napravami CapnoGO,\nvključno s HRV, v delavniških okoljih.',
      paragraphs: [
        'Veliko strokovnjakov dela s strankami v skupinskih okoljih. V nekaterih skupinah člani med seboj delijo svojo osebno fiziologijo dihanja in se učijo drug od drugega pod vodstvom strokovnjaka, npr. nosečnice. V drugih skupinah strokovnjaki spremljajo fiziologijo članov, medtem ko se soočajo z istim izzivom ali izvajajo isto dejavnost, npr. reševalci in športniki. Ta modul podpira opazovanje dihalnega vedenja in HRV v živo za do šest oseb hkrati. Edinstvena poročila skupinskega dela, vključno z digitalnimi in grafičnimi poročili, so nato na voljo v CapnoDatabase™ (modul Management).',
      ],
      requires: 'Ta modul zahteva modula Clients in Management.',
    },
    hrv: {
      name: 'Modul HRV',
      tagline: 'Povežite svoj CapnoSoftware in Modul za mobilni telefon z napravami HRV tretjih oseb.\nZdružite HRV v živo s fiziologijo dihanja v živo in poročili o podatkih.',
      paragraphs: [
        'Ljudje po vsem svetu izvajajo urjenje HRV, katerega pomemben del je urjenje dihanja, za obvladovanje stresa in čustev. Modul HRV uvaža podatke EKG ali PPG od proizvajalcev senzorjev Bluetooth tretjih oseb, npr. pasu Polar (na voljo na Amazonu), in razširja zmogljivosti CapnoSoftware™ z vključitvijo celovitega urjenja biofeedbacka HRV v kombinaciji s CapnoLearning®.',
        'Združuje osebne in profesionalne aplikacije urjenja HRV s spremljanjem PCO₂ na računalnikih, tabličnih in mobilnih telefonih. Grafi vključujejo srčni utrip v realnem času od udarca do udarca, amplitudo dihalne sinusne aritmije (RSA), zgodovine signalov (pretakanje povprečij ali median v živo), čase intervalov R-R (takogram), grafiko FFT (spektralna analiza), posamezne frekvenčne pasove (VLF, LF in HF) ter indekse aktivacije, parasimpatičnega tonusa in parasimpatične rezerve.',
        'Zasloni vključujejo več grafov istih signalov skupaj s fiziologijo dihanja, npr. surov PCO₂ in PetCO₂. Aplikacija modula za mobilni telefon ponuja poenostavljeno različico zgoraj navedenega.',
      ],
      requires: 'Ta modul zahteva naprave Bluetooth HRV tretjih oseb, npr. pas Polar (H9 in H10).',
    },
    management: {
      name: 'Modul Management',
      tagline: 'Zagotavlja celovite funkcije upravljanja prakse\nza ponujanje storitev dihanja.',
      paragraphs: [
        'Modul Management nadomešča modul Reports in v kombinaciji z moduli Clients, Trainers in Groupwork omogoča celovito upravljanje ljudi, dejavnosti in podatkov, vključno s strankami, sejami, več trainerji, več napravami, skupinskim delom, terenskim sledenjem, najemom naprav, tetheringom z neodvisnimi napravami, obrazci in njihovim izpolnjevanjem, avtomatiziranim sestavljanjem poročil in dodeljevanjem domačih nalog.',
        'Sodelavci trainer imajo lastne prijave in lahko sledijo svojim lastnim strankam, ki se lahko tudi prijavijo in si ogledajo svoje podatke o seji, poročila strokovnjaka in izpolnjene obrazce. ADMIN (lastnik) lahko sledi vsem trainerjem, napravam, strankam in sejam. Ta modul je dostopen tako iz računalniškega CapnoSoftware™ kot iz aplikacije za mobilni telefon.',
        'Na voljo je veliko vnaprej konfiguriranih poročil o sejah za izbiro, tako individualnih kot skupinskih, ki jih je mogoče ponovno konfigurirati in shraniti. Strokovnjaki lahko izberejo določene zapise in jih samodejno sestavijo v eno celovito poročilo, npr. zapiske o sejah in poročilih, posnetke sej in poročil, izpolnjene obrazce, številčne podatke, grafe in opombe. Orodja za ustvarjanje poročil CapnoDatabase™ v oblaku je mogoče TUDI uporabiti za ustvarjanje istih poročil s podatki, ki so brez povezave na računalniku, namesto v Cloud računu.',
      ],
    },
    muscles: {
      name: 'Modul Mišice (EMG)',
      tagline: 'Povežite CapnoSoftware s senzorji EMG Bluetooth tretjih oseb.\nOpazujte mišično aktivnost v živo med CapnoLearning.',
      paragraphs: [
        'Večina strokovnjakov za biofeedback vključuje urjenje mišičnega (EMG, elektromiografskega) biofeedbacka, medtem ko izvajajo dihalni biofeedback s svojimi strankami. Ta modul hkrati uvozi do štiri signale EMG od proizvajalcev senzorjev EMG Bluetooth tretjih oseb.',
        'Ta modul razširja zmogljivosti CapnoSoftware™ z vključitvijo večkanalnega urjenja biofeedbacka EMG, kombiniranega s fiziologijo dihanja iz CapnoGO™ in fiziologijo HRV iz modula HRV (če je prisoten). Zagotavlja zaslone za povratne informacije EMG z več grafi, zgodovinske grafe EMG in leve-desne grafe urjenja EMG. Modul razširja tudi CapnoDatabase™ z vključitvijo poročil o podatkih EMG v kombinaciji s fiziologijo dihanja (in HRV, če je prisoten).',
      ],
      requires: 'Senzorje EMG je treba kupiti neposredno pri proizvajalcu, npr. ANR na www.anrcorp.com.',
    },
    practicums: {
      name: 'Modul Practicums',
      tagline: 'Praktikumi, predstavljeni v knjigi CapnoLearning, so avtomatizirani\nza osebno učenje in domače naloge strank.',
      paragraphs: [
        'Knjiga CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) opisuje 14 praktikumov za ocenjevanje lastnih in strankinih dihalnih navad ter za CapnoLearning®. Modul Practicums prinaša avtomatizirane različice vseh 14 praktikumov v CapnoSoftware™, skupaj z avtomatiziranimi navodili po korakih in vprašalniki po praktikumu. Ker se podatki tako praktikuma kot vprašalnika zbirajo skozi ponavljajoče se seje, je napredek (ali njegovo pomanjkanje) predstavljen tako v digitalni kot v grafični obliki.',
        'Poročila so dostopna tako znotraj samega računalniškega programa kot v modulih Reports in Management CapnoDatabase™.',
      ],
    },
    reports: {
      name: 'Modul Reports',
      tagline: 'Zagotavlja poročila PDF za vse sisteme CapnoSystem.\nČe je prisoten, modul Management nadomešča modul Reports.',
      paragraphs: [
        'Modul Reports vključuje vnaprej konfigurirana poročila, ki jih je mogoče prilagoditi, shraniti kot datoteke PDF in natisniti; dostop do zapiskov o sejah, zvočnih zapiskov, posnetkov zaslona in posnetkov Zoom; številne kontrole grafov (npr. opombe, drsenje, povečava), ogled in tiskanje tabel številčnih podatkov, povezovanje grafov, ogled več podatkovnih zapisov znotraj določenih sej in predvajanje signala v živo; ter beleženje zapiskov poročila in posnetkov zabeleženih podatkov za vključitev v poročila PDF. Ta modul je dostopen tako iz računalniškega CapnoSoftware™ kot iz mobilne aplikacije.',
      ],
    },
    trainers: {
      name: 'Modul Trainers',
      tagline: 'Povežite strokovnjake in njihove stranke,\nki postanejo del vašega CapnoSystem.',
      paragraphs: [
        'Veliko strokovnjakov dela s sodelavci znotraj iste organizacije, ki lahko uporabljajo isto napravo CapnoGO™ ali dodatne naprave v lasti iste organizacije.',
        'Ta modul zagotavlja več strokovnjakom (Trainer) lastno prijavo v isti račun ADMIN (lastnika) za delo z lastnimi strankami. To omogoča sledenje in pregledovanje dela sodelavcev strokovnjakov (trainer) z njihovimi strankami, kot to zahteva/želi ADMIN.',
      ],
      requires: 'Modul Trainers zahteva tako modul Clients kot modul Management.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Za vsakogar, ki ga zanima lastno dihanje\nzavedanje dihanja, samoraziskovanje in samoregulacija.',
      includes: [
        'CapnoHeadset™ z enim CapnoSensor™',
        'CapnoSoftware™, Modul Računalnik (programska oprema Apple in/ali PC)',
        'CapnoDatabase™, Modul Reports (s Cloud računom)',
        'Eno leto brezplačne naročnine na programsko opremo in Cloud (60,00 USD po tem)',
      ],
      subscriptions: ['Letna naročnina na programsko opremo in Cloud: 60,00 USD (prvo leto brezplačno)'],
    },
    esports: {
      subtitle: 'Za profesionalne in resne igralce\nIzboljšanje uspešnosti - fizične, kognitivne in čustvene.',
      includes: [
        'CapnoHeadset™ z enim CapnoSensor™',
        'CapnoSoftware™, Modul aplikacije E-šport (programska oprema Apple in/ali PC)',
        'CapnoDatabase™, Modul Reports (Cloud račun)',
        'Eno leto brezplačne naročnine na programsko opremo in Cloud (60,00 USD po tem)',
      ],
      subscriptions: ['Letna naročnina na programsko opremo in Cloud: 60,00 USD (prvo leto brezplačno)'],
      note: 'OPOMBA: stranke E-športa, ki kupujejo dodatne module, morajo kupiti tudi odklenjen modul Basic.',
    },
    advanced: {
      name: 'Sistem CapnoGO™ Advanced',
      subtitle: 'Za samostojne strokovnjake, ki nudijo \nstoritve učenja dihanja strankam.',
      includes: [
        'CapnoGO Basic s štirimi dodatnimi moduli:',
        '— Modul Napredne funkcije (brezplačno)',
        '— Modul za mobilni telefon',
        '— Modul Clients',
        '— Modul Practicums',
      ],
      subscriptions: ['Letna naročnina na programsko opremo in Cloud: 60,00 USD (prvo leto brezplačno)'],
    },
    professional: {
      name: 'Sistem CapnoGO™ Professional',
      subtitle: 'Za podjetja, ki ponujajo storitve učenja dihanja, \nob hkratnem upravljanju ljudi, dejavnosti in tehnologije.',
      includes: [
        'CapnoGO Basic s sedmimi dodatnimi moduli in storitvami:',
        '— Modul Napredne funkcije (brezplačno)',
        '— Modul za mobilni telefon',
        '— Modul Clients',
        '— Modul HRV',
        '— Modul Practicums',
        '— Modul Management (Podatkovna baza)',
        '— Modul Trainers',
        '— Podaljšana garancija (dve leti in nenamerna škoda)',
      ],
      subscriptions: [
        'Letna naročnina na programsko opremo in Cloud: 60,00 USD (prvo leto brezplačno)',
        'Eno leto brezplačne žive tehnične podpore — štirje termini (195,00 USD po tem)',
      ],
    },
    group: {
      name: 'Sistem CapnoGO™ Group',
      subtitle: 'Za sočasno opazovanje fiziologije dihanja\nvečjega števila udeležencev med skupinskimi interakcijami.',
      includes: [
        'Vsaka naprava vključuje:',
        'CapnoHeadset™ z enim CapnoSensor™',
        'CapnoSoftware™, Modul Računalnik + CapnoDatabase™ Modul Reports',
        'Štirje dodatni moduli, eden brezplačen:',
        '— Modul Napredne funkcije (brezplačno)',
        '— Modul Clients',
        '— Modul Group',
        '— Modul Management',
      ],
      subscriptions: [
        'Letna naročnina na programsko opremo in Cloud: 60,00 USD na napravo (prvo leto brezplačno)',
        '2 do 6 naprav CapnoGO',
        '2 do 6 senzorjev Bluetooth HRV (z modulom HRV)',
      ],
    },
  },
  professionalCriteria: [
    'Celovit sistem za upravljanje storitev dihanja se nam zdi idealen.',
    'Načrtujemo uporabo več naprav v našem podjetju, npr. v fitnes centru.',
    'CapnoGO™ bo uporabljal več kot en strokovnjak.',
    'Načrtujemo zbiranje podatkov na terenu, ne le na kraju samem.',
    'Stranke bodo potrebovale lastne prijave za ogled svojih podatkov in poročil.',
    'Načrtujemo dajanje naprav CapnoGO™ v najem strankam.',
    'Prilagajanje in avtomatizacija poročil o podatkih sta za nas pomembna.',
    'Bistveno je, da lahko ustvarjamo poročila o podatkih brez povezave, ne le v Cloud.',
    'Vgrajeni obrazci za razgovore za stranke in trainerje bi nam koristili.',
    'CapnoGO™ bomo uporabljali v raziskovalne namene.',
    'Multimodalno delo, torej EMG in HRV, je temeljno za naše storitve.',
    'Skupinsko delo z več strankami in napravami ustreza našemu modelu storitev.',
  ],
}

export default sl
