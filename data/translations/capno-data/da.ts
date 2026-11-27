import type { CapnoDataTranslation } from '@/lib/capno-data'

// Danish translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const da: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Avancerede funktioner-modulet',
      tagline: 'Indeholder mange nyttige funktioner, herunder tethering med andre brugere.',
      paragraphs: [
        'Ud over standardfunktionerne i Basic-modulet tilbyder Avancerede funktioner-modulet en lang række yderligere softwarefunktioner, herunder tilføjelse af tilhørende historikgrafer til liveskærme for signaler (f.eks. vejrtrækninger pr. minut og kapniaindeks), overlejring af flere signaler på samme graf (f.eks. PCO₂ med HRV), biofeedback for estimeret arteriel PetCO₂ (PaCO₂), alternative visuelle biofeedback-muligheder (ændringer af signal- og baggrundsfarve), oprettelse/lagring af automatiserede opgavesekvenser (f.eks. baseline, stressfaktor, restitution), flere digitale visninger af gennemsnit eller medianer over livegrafer (Navnelinjen), digital præsentation af relaterede signalværdier over livegrafer, f.eks. vejrtrækninger pr. minut (Tillægslinjen), en "ryd skærm"-mulighed, alternative måleenheder for signal (mmHg, kPa, %), placering af Y-aksen (venstre eller højre side af en graf), visning af gitterlinjer på grafer (JA/NEJ), muligheder for signalvisning (f.eks. linjer, søjler), tildeling af signalfarve, kontrol af skjult signal (TIL, FRA), muligheder for tærskelvisning (f.eks. farver og baggrund), lagring af alternative standardindstillinger for startskærm samt tethering med andre CapnoGO™-ejere, det vil sige at gemme data fra klientinstrumenter i behandlerens Cloud-konti.',
      ],
      requires: 'Tethering betyder at forbinde din CapnoGO™ med en anden persons CapnoGO™. Det kræver Clients-modulet.',
    },
    cellphone: {
      name: 'Mobilmodulet',
      tagline: 'Øv CapnoLearning, hvor du end er.',
      paragraphs: [
        'Mange brugere foretrækker at arbejde på tablets og mobiltelefoner frem for computere. Det kan også være ubelejligt eller endda umuligt at arbejde på en computer. Mobilappen fungerer med både Android og iPhone og kan downloades fra Apple App Store eller Play Store. Data gemmes enten i Reports-modulet eller Management-modulet.',
        'Realtidsovervågning, biofeedback og dataregistrering i Mobilmodulet omfatter rå PCO₂ (kapnogram), PetCO₂, kapniaindeks, vejrtrækninger pr. minut samt tredjeparts SpO₂- og HRV-fysiologi (§kun med HRV-modulet§).',
        'App-funktioner omfatter træning med vejrtrækningsskabeloner, testprotokoller (f.eks. vejrtrækningsfrekvenser), opgaveudfordringsmuligheder, tekst- og lydnotater, skærmoptagelse (øjebliksbilleder), signal- og tærskelkontroller (f.eks. frysefunktion), indstillinger for verbal feedback, digitale aflæsninger (f.eks. SpO₂), valg af Client og Trainer (kun med Clients- og Trainers-modulerne) samt funktionen til dataupload fra CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Clients-modulet',
      tagline: 'Indsaml klientdata, tekstnoter, lydnoter og skærmbilleder. Opret rapporter.',
      paragraphs: [
        'Behandlere, der tilbyder vejrtrækningsvurdering og læringstjenester, vil naturligvis gerne indsamle sessiondata og generere sessionrapporter for specifikke klienter eller for andre brugere — familie, venner og kolleger. Dette modul giver denne mulighed. Uden det kan du kun registrere data og gemme oplysninger under ét navn (Self). Du kan oprette og redigere Client-profiler og gemme rådata, sessionnoter, skærmbilleder og lydnoter i dit CapnoDatabase™ Reports-modul. Du kan vælge en eksisterende Client eller oprette en ny, før eller efter du går ind i liveskærmene. Du kan også give din Client et unikt databaselogin, så de kan se deres egne data og rapporter.',
      ],
    },
    basic: {
      name: 'Computermodulet',
      tagline: 'Indeholder PC- og Apple-software og følger med alle CapnoSystem.',
      paragraphs: [
        'Basic-modulet omfatter protokoller til vejrtrækningstest, opgaveudfordringer, live signal- og historikvisninger, værktøjer til visningsstyring, værktøjer til skærmstyring, værktøjer til signalstyring, træning med vejrtrækningsskabeloner, biofeedback-træningsskærme, optagelse af skærm- og grafbilleder (øjebliksbilleder), tekstnoter under livesessioner, lydnoter under livesessioner, lagring af noter og øjebliksbilleder i en mappe på skrivebordet (uafhængigt af dataregistrering), auditiv feedback, verbal feedback, baggrundsovervågning (f.eks. mens du arbejder på din computer), styring af signaltærskler, live grafannotering, integration med tredjeparts Bluetooth SpO₂-sensorer, oprettelse af flere dataposter inden for optagede sessioner samt en lang række skærm- og visningsfunktioner som frysning af signal, X-akse i absolut tid vs. urtid, justering af skriftstørrelse og skift mellem PetCO₂ og estimeret PaCO₂.',
      ],
    },
    esports: {
      name: 'E-sport-modulet',
      tagline: 'Spor vejrtrækningen (CO₂) i øjeblikke med nederlag og succes under spil.\nRegistrer reaktionstid, opmærksomhedstid og præcision.',
      paragraphs: [
        'Modulet integrerer CapnoLearning® med professionel E-sport-gaming, herunder League of Legends, Counter-Strike 2 og Dota 2. Modulet sporer CO₂ i realtid under spil og identificerer vejrtrækningsvaner, der udløses af specifikke begivenheder (f.eks. tab af point), som alvorligt kompromitterer vejrtrækningen — det vil sige overvejrtrækning, der resulterer i hypokapni.',
        'Mere specifikt måler det effekterne af hypokapni på reaktionstid, opmærksomhedstid og præcision på kritiske tidspunkter i spillene. Det giver derefter spillere værktøjer og automatiserede øvelser til at lære at afkoble dysfunktionelle vaner, deaktivere vaneudløsere og etablere nye vaner, der optimerer vejrtrækningen og forbedrer præstationen.',
        'Ud over de ovenfor nævnte præstationsmålinger kan det også forbedre korttidshukommelse og strategisk beslutningstagning samt reducere præstationsangst og andre skadelige følelser, f.eks. vrede udløst af hypokapni.',
      ],
      requires: 'BEMÆRK: CapnoGO™ E-sport-systemet indeholder også en låst version af Basic-modulet; brug af yderligere moduler kræver køb af den ulåste version af Basic-modulet ($250,00).',
    },
    groupwork: {
      name: 'Groupwork-modulet',
      tagline: 'Arbejd samtidigt med op til seks CapnoGO-instrumenter,\nherunder HRV, i workshopmiljøer.',
      paragraphs: [
        'Mange behandlere arbejder med klienter i gruppesammenhænge. I nogle grupper deler medlemmerne deres personlige vejrtrækningsfysiologi med hinanden og lærer af hinanden under vejledning af en behandler, f.eks. gravide kvinder. I andre grupper overvåger behandlere medlemmernes fysiologi, mens de står over for den samme udfordring eller udfører den samme aktivitet, f.eks. redningsmandskab og atleter. Dette modul understøtter liveobservation af vejrtrækningsadfærd og HRV for op til seks personer ad gangen. Unikke gruppearbejdsrapporter, herunder digitale og grafiske rapporter, bliver derefter tilgængelige i CapnoDatabase™ (Management-modulet).',
      ],
      requires: 'Dette modul kræver Clients- og Management-modulerne.',
    },
    hrv: {
      name: 'HRV-modulet',
      tagline: 'Forbind din CapnoSoftware og Mobilmodul med tredjeparts HRV-enheder.\nIntegrer live HRV med live vejrtrækningsfysiologi og datarapporter.',
      paragraphs: [
        'Mennesker verden over dyrker HRV-træning, hvor vejrtrækningstræning er en vigtig del, til stress- og følelsesmæssig håndtering. HRV-modulet importerer EKG- eller PPG-data fra tredjeparts Bluetooth-sensorproducenter, f.eks. Polar-bæltet (fås på Amazon), og udvider CapnoSoftware™s kapacitet til at omfatte omfattende HRV-biofeedbacktræning i kombination med CapnoLearning®.',
        'Det integrerer personlige og professionelle anvendelser af HRV-træning med PCO₂-overvågning på computere, tablets og mobiltelefoner. Graferne omfatter realtids hjertefrekvens slag for slag, amplitude af respiratorisk sinusarytmi (RSA), signalhistorik (livestreaming af gennemsnit eller medianer), R-R-intervaltider (takogram), FFT-grafik (spektralanalyse), individuelle frekvensbånd (VLF, LF og HF) samt indekser for aktivering, parasympatisk tonus og parasympatisk reserve.',
        'Skærme omfatter flere grafer af de samme signaler sammen med vejrtrækningsfysiologi, f.eks. rå PCO₂ og PetCO₂. Mobilmodul-appen tilbyder en forenklet version af ovenstående.',
      ],
      requires: 'Dette modul kræver tredjeparts Bluetooth HRV-enheder, f.eks. Polar-bæltet (H9 og H10).',
    },
    management: {
      name: 'Management-modulet',
      tagline: 'Giver omfattende funktioner til praksisadministration\ntil at tilbyde vejrtrækningstjenester.',
      paragraphs: [
        'Management-modulet erstatter Reports-modulet og giver, i kombination med Clients-, Trainers- og Groupwork-modulerne, omfattende styring af personer, aktiviteter og data, herunder klienter, sessioner, flere trainers, flere instrumenter, gruppearbejde, feltsporing, instrumentudlejning, tethering til uafhængige instrumenter, formularer og deres udfyldelse, automatiseret rapportsammenstilling og lektieopgaver.',
        'Kollega-trainers har deres egne logins og kan følge deres egne klienter, som også kan logge ind for at se deres sessiondata, behandlerrapporter og udfyldte formularer. ADMIN (ejer) kan følge alle trainers, instrumenter, klienter og sessioner. Dette modul er tilgængeligt fra både computer-CapnoSoftware™ og Mobilappen.',
        'Der findes mange forudkonfigurerede sessionrapporter at vælge imellem, både individuelle og gruppebaserede, som kan omkonfigureres og gemmes. Behandlere kan vælge specifikke poster og automatisk samle dem i en enkelt omfattende rapport, f.eks. session- og rapportnoter, session- og rapportbilleder, udfyldte formularer, numeriske data, grafer og kommentarer. CapnoDatabase™s rapportværktøjer i Cloud kan OGSÅ bruges til at oprette de samme rapporter med data, der ligger offline på en computer i stedet for i Cloud-kontoen.',
      ],
    },
    muscles: {
      name: 'Muskel (EMG)-modulet',
      tagline: 'Integrer CapnoSoftware med tredjeparts Bluetooth EMG-sensorer.\nObserver live muskelaktivitet under CapnoLearning.',
      paragraphs: [
        'De fleste biofeedback-behandlere inkluderer muskel- (EMG, elektromyografisk) biofeedbacktræning, mens de udfører vejrtrækningsbiofeedback med deres klienter. Dette modul importerer op til fire EMG-signaler samtidigt fra tredjeparts Bluetooth EMG-sensorproducenter.',
        'Dette modul udvider CapnoSoftware™s kapacitet til at omfatte flerkanals EMG-biofeedbacktræning, kombineret med vejrtrækningsfysiologi fra CapnoGO™ og HRV-fysiologi fra HRV-modulet (hvis til stede). Det giver EMG-feedbackskærme med flere grafer, EMG-historikgrafer og venstre-højre EMG-træningsgrafer. Modulet udvider også CapnoDatabase™ til at omfatte EMG-datarapporter i kombination med vejrtrækningsfysiologi (og HRV, hvis til stede).',
      ],
      requires: 'EMG-sensorerne skal købes direkte fra producenten, f.eks. ANR på www.anrcorp.com.',
    },
    practicums: {
      name: 'Practicums-modulet',
      tagline: 'De praktiske øvelser, der præsenteres i CapnoLearning-bogen, er automatiseret\ntil personlig læring og lektieopgaver til klienter.',
      paragraphs: [
        'Bogen CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) beskriver 14 praktiske øvelser til både selv- og klientvurdering af vejrtrækningsvaner samt til CapnoLearning®. Practicums-modulet bringer automatiserede versioner af alle 14 praktiske øvelser til CapnoSoftware™, sammen med automatiserede trin-for-trin-instruktioner og spørgeskemaer efter øvelsen. Da både øvelses- og spørgeskemadata indsamles over gentagne sessioner, præsenteres fremskridt (eller mangel på samme) i både digitalt og grafisk format.',
        'Rapporter kan tilgås både i selve computersoftwaren og i CapnoDatabase™s Reports- og Management-moduler.',
      ],
    },
    reports: {
      name: 'Reports-modulet',
      tagline: 'Giver PDF-rapporter for alle CapnoSystem.\nHvis til stede, erstatter Management-modulet Reports-modulet.',
      paragraphs: [
        'Reports-modulet omfatter forudkonfigurerede rapporter, der kan tilpasses, gemmes som PDF-filer og udskrives; adgang til sessionnoter, lydnoter, øjebliksbilleder og Zoom-optagelser; en lang række grafkontroller (f.eks. annotering, scrolling, zoom), visning og udskrivning af numeriske datatabeller, graflinking, visning af flere dataposter inden for specifikke sessioner og live signalafspilning; samt at tage rapportnoter og øjebliksbilleder af registrerede data til at inkludere i PDF-rapporter. Dette modul er tilgængeligt fra både computer-CapnoSoftware™ og mobilappen.',
      ],
    },
    trainers: {
      name: 'Trainers-modulet',
      tagline: 'Sammenkobl behandlere og deres klienter,\nsom bliver en del af dit CapnoSystem.',
      paragraphs: [
        'Mange behandlere arbejder med kolleger i samme organisation, som muligvis bruger det samme CapnoGO™-instrument eller ekstra instrumenter, der ejes af den samme organisation.',
        'Dette modul giver flere behandlere (Trainers) deres egen login til den samme ADMIN-konto (ejer) for at arbejde med deres egne klienter. Dette gør det muligt at spore og gennemgå kollega-behandleres (trainers) arbejde med deres klienter, som krævet/ønsket af ADMIN.',
      ],
      requires: 'Trainers-modulet kræver både Clients-modulet og Management-modulet.',
    },
  },
  systems: {
    basic: {
      subtitle: 'For alle, der er interesseret i deres egen vejrtrækning\nvejrtrækningsbevidsthed, selvudforskning og selvregulering.',
      includes: [
        'CapnoHeadset™ med én CapnoSensor™',
        'CapnoSoftware™, Computermodul (Apple- og/eller PC-software)',
        'CapnoDatabase™, Reports-modul (med Cloud-konto)',
        'Et år gratis Software- og Cloud-abonnement ($60,00 derefter)',
      ],
      subscriptions: ['Årligt Software- og Cloud-abonnement: $60,00 (første år gratis)'],
    },
    esports: {
      subtitle: 'For professionelle og seriøse gamere\nForbedret præstation - fysisk, kognitivt og følelsesmæssigt.',
      includes: [
        'CapnoHeadset™ med én CapnoSensor™',
        'CapnoSoftware™, E-sport-applikationsmodul (Apple- og/eller PC-software)',
        'CapnoDatabase™, Reports-modul (Cloud-konto)',
        'Et år gratis Software- og Cloud-abonnement ($60,00 derefter)',
      ],
      subscriptions: ['Årligt Software- og Cloud-abonnement: $60,00 (første år gratis)'],
      note: 'BEMÆRK: E-sport-kunder, der køber yderligere moduler, skal også købe det ulåste Basic-modul.',
    },
    advanced: {
      name: 'CapnoGO™ Advanced-system',
      subtitle: 'For selvstændige behandlere, der tilbyder \nvejrtrækningslæringstjenester til klienter.',
      includes: [
        'CapnoGO Basic med fire yderligere moduler:',
        '— Avancerede funktioner-modulet (gratis)',
        '— Mobilmodulet',
        '— Clients-modulet',
        '— Practicums-modulet',
      ],
      subscriptions: ['Årligt Software- og Cloud-abonnement: $60,00 (første år gratis)'],
    },
    professional: {
      name: 'CapnoGO™ Professional-system',
      subtitle: 'For virksomheder, der tilbyder vejrtrækningslæringstjenester, \nmens de administrerer personer, aktiviteter og teknologi.',
      includes: [
        'CapnoGO Basic med syv yderligere moduler og tjenester:',
        '— Avancerede funktioner-modulet (gratis)',
        '— Mobilmodulet',
        '— Clients-modulet',
        '— HRV-modulet',
        '— Practicums-modulet',
        '— Management (Database)-modulet',
        '— Trainers-modulet',
        '— Udvidet garanti (to år og utilsigtet skade)',
      ],
      subscriptions: [
        'Årligt Software- og Cloud-abonnement: $60,00 (første år gratis)',
        'Et år gratis Live Tech Support — fire aftaler ($195,00 derefter)',
      ],
    },
    group: {
      name: 'CapnoGO™ Group-system',
      subtitle: 'Til samtidig observation af vejrtrækningsfysiologi\nhos flere deltagere under gruppeinteraktioner.',
      includes: [
        'Hvert instrument omfatter:',
        'CapnoHeadset™ med én CapnoSensor™',
        'CapnoSoftware™, Computermodul + CapnoDatabase™ Reports-modul',
        'Fire yderligere moduler, ét gratis:',
        '— Avancerede funktioner-modulet (gratis)',
        '— Clients-modulet',
        '— Group-modulet',
        '— Management-modulet',
      ],
      subscriptions: [
        'Årligt Software- og Cloud-abonnement: $60,00 pr. instrument (første år gratis)',
        '2 til 6 CapnoGO-instrumenter',
        '2 til 6 HRV Bluetooth-sensorer (med HRV-modulet)',
      ],
    },
  },
  professionalCriteria: [
    'Et omfattende system til at administrere vejrtrækningstjenester lyder ideelt for os.',
    'Vi planlægger at bruge flere instrumenter i vores virksomhed, f.eks. i et fitnesscenter.',
    'Mere end én behandler vil bruge CapnoGO™.',
    'Vi planlægger at indsamle data i felten, ikke kun på stedet.',
    'Klienter vil have brug for deres egne logins for at se deres data og rapporter.',
    'Vi planlægger at udleje CapnoGO™-instrumenter til klienter.',
    'At tilpasse og automatisere datarapporter er vigtigt for os.',
    'Det er afgørende, at vi kan oprette datarapporter offline, ikke kun i Cloud.',
    'Indbyggede interviewformularer til klienter og trainers ville være nyttige for os.',
    'Vi vil bruge CapnoGO™ til forskningsformål.',
    'Multimodalt arbejde, dvs. EMG og HRV, er grundlæggende for vores tjenester.',
    'Gruppearbejde med flere klienter og instrumenter passer til vores servicemodel.',
  ],
}

export default da
