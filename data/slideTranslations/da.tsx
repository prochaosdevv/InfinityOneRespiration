import type { SlideData } from '../slides'

// Danish slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const da: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p><strong className="text-brand">CapnoHeadset™</strong> ser sej ud. Det er en præstationsforbedrende læringsenhed, der både ser sådan ud og fungerer sådan. Den er let (28 g) og komfortabel. Den sidder over ørerne og går rundt om baghovedet.</p>
        <p>Den forbinder til sin nemme aftagelige <strong className="text-brand">CapnoSensor™</strong> (en mikro-CO₂-sensor med mikroelektronik), som sidder komfortabelt klemt på næsen. De to sammen streamer ikke kun realtidsdata til øjeblikkelig visning og analyse på computere, tablets og mobiltelefoner, men <em><strong>indsamler og gemmer også data uafhængigt af eksterne enheder til senere upload.</strong></em> Denne CapnoSensor™ forbinder til CapnoHeadset™ med en smal, fleksibel og lidt gennemsigtig flad ledning via magnet og kan udskiftes på få sekunder, hvis det er nødvendigt eller ønsket.</p>
        <p>Der er ingen forbrugsvarer (f.eks. kanyler), selvom du kan udskifte CapnoSensor™ af enhver grund når som helst, f.eks. for at tildele den til en bestemt person. Denne sensor kræver ikke manuel nulkalibrering. Vand og partikler er aldrig et problem. CO₂-kalibrering er ikke nødvendig; hvis du er i tvivl, så udskift blot CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™ fungerer på PC- og Apple-computere. Dets App-modul fungerer på mobiltelefoner (Android og iPhone) og tablets (inklusive iPad).</p>
        <p>Som beskrevet andetsteds er CapnoSoftware modulært. Det består af software<strong className="text-brand">MODULER</strong>, der udgør åndedrætsindlæringssystemet, <strong className="text-brand">CapnoSystem</strong>, som brugeren kan tilpasse eller købe i anbefalede konfigurationer efter eget ønske.</p>
        <p>Det inkluderer mange realtids-feedbackskærme for åndedrætsfysiologi, herunder rå PCO₂, kapnogramgrafik, endeekspiratorisk CO₂ (PetCO₂), åndedrætsfrekvens, kapniaindeks (CO₂-underskudsindeks), gisp, vejrtrækningspauser og afbrudte vejrtrækninger.</p>
        <p><em><strong>Det administrerer op til seks uafhængige CapnoHeadset™- og HRV-enheder samtidigt</strong></em> til gruppearbejde (med Groupwork-modulet).</p>
        <p><em><strong>Det forbinder automatisk til tredjeparts bærbare Bluetooth-enheder</strong></em> til HRV, EMG og SpO₂, og viser, integrerer og registrerer derefter deres signaler sammen med live og optaget CapnoGO™-åndedrætsdata.</p>
        <p><strong>HJÆLP:</strong> Læs bogen <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), se de mange videovejledninger, der er tilgængelige i softwaren, studer den detaljerede manual, spørg vores AI om svar om softwarens funktion og funktioner, og abonner på vores live konsultationstjeneste for softwaresupport.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoDatabase™ består af to omfattende HIPAA-kompatible skybaserede databasesystemer (gensidigt udelukkende):</p>
        <p><strong>(1) det grundlæggende Report-modul, til:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>visning af datarapporter</li>
          <li>redigering af datarapporter</li>
          <li>download af rapporter</li>
          <li>udskrivning af datarapporter</li>
        </ul>
        <p><strong>(2) det omfattende Management-modul, til:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>oprettelse, visning, download, sammensætning og udskrivning af rapporter</li>
          <li>administration og sporing af flere Trainer og deres Client</li>
          <li>sporing af flere instrumenter og udlejningsdetaljer</li>
          <li>datarapporter for gruppearbejde</li>
          <li>udfyldning, gemning, upload, download og udskrivning af sessionsskemaer</li>
          <li>uafhængig CLIENT-login til adgang til data, rapporter og skemaer</li>
          <li>uafhængig TRAINER-login til adgang til data, rapporter og skemaer</li>
          <li>værktøjer til offline dataanalyse og rapportoprettelse</li>
          <li>mange funktioner til redigering af datarapporter</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Basismodul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Inkluderer software til PC og Apple og følger allerede med alle CapnoSystem.</p>
        <p>Basismodulet inkluderer åndedrætstestprotokoller, opgaveudfordringer, live signal- og historikvisning, værktøjer til visningsadministration, værktøjer til skærmadministration, værktøjer til signaladministration, åndedrætsmønstertræning, biofeedback-træningsskærme, skærm- og grafbilledoptagelse (snapshots), tekstnotater under live session, lydnotater under live session, lagring af notater og snapshots i en skrivebordsmappe (uafhængigt af dataregistrering), auditiv feedback, verbal feedback, baggrundsovervågning (f.eks. mens du arbejder på computeren), administration af signaltærskler, live grafannotering, integration af tredjeparts Bluetooth SpO₂-sensorer, oprettelse af flere dataposter inden for optagede sessioner, og mange skærm- og visningsfunktioner såsom at fryse signalet, X-akse i absolut tid vs. urtid, justering af skriftstørrelse, og skift mellem PetCO₂ og estimeret PaCO₂.</p>
      </div>
    ),
  },
  13: {
    title: 'Avanceret funktionsmodul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Inkluderer mange nyttige funktioner, herunder tethering med andre brugere.</p>
        <p>Udover Basismodulets standardfunktioner tilbyder Avanceret funktionsmodul mange ekstra softwarefunktioner, herunder tilføjelse af tilhørende historikgrafer til live signalskærme (f.eks. vejrtrækninger pr. minut og kapniaindeks), overlejring af flere signaler på samme graf (f.eks. PCO₂ med HRV), estimeret arteriel PetCO₂ (PaCO₂) biofeedback, alternative visuelle biofeedback-muligheder (ændringer i signal- og baggrundsfarve), oprettelse/gemning af automatiserede opgavesekvenser (f.eks. baseline, stressor, genopretning), flere digitale visninger af gennemsnit eller medianer over live grafer (Navnelinjen), digital præsentation af relaterede signalværdier over live grafer (Korollarlinjen), en "ryd skærm"-mulighed, alternative signalmåleenheder (mmHg, kPa, %), Y-akse-positionering (venstre eller højre side af grafen), gitterlinjepræsentation på grafen (JA/NEJ), signalvisningsmuligheder (f.eks. linjer, søjler), signalfarvetildeling, kontrol til skjulning af signal (TIL, FRA), tærskelvisningsmuligheder (f.eks. farve og baggrund), gemning af alternative standardvalgmuligheder for opstartsskærmen, <strong>og tethering med andre CapnoGO™-ejere</strong>, dvs. gemning af data, der kommer fra klientinstrumenter, i behandlerens cloud-konti.</p>
        <p className="italic font-semibold">Tethering betyder at forbinde din CapnoGO™ til en anden persons CapnoGO™. Kræver Clients-modulet.</p>
      </div>
    ),
  },
  14: {
    title: 'Mobiltelefonmodul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Udøv CapnoLearning på farten.</p>
        <p>Der er mange brugere, der foretrækker at arbejde på deres tablets og mobiltelefoner frem for deres computere. At arbejde på en computer kan også være upraktisk eller endda umuligt. Mobiltelefon-appen fungerer med både Android og iPhone og kan downloades fra Apple App Store eller Play Store. Data gemmes i Report-modulet eller Management-modulet.</p>
        <p>Realtidsovervågning, biofeedback og dataregistrering i Mobiltelefonmodulet inkluderer rå PCO₂ (kapnogram), PetCO₂, kapniaindeks, vejrtrækninger pr. minut, og tredjeparts SpO₂- og HRV-fysiologi <b>(kun med HRV-modulet)</b>.
        </p>
        <p>
           App-funktioner inkluderer åndedrætsmønstertræning, testprotokoller (f.eks. åndedrætsfrekvenser), opgaveudfordringsmuligheder, tekst- og lydnotater, skærmoptagelse (snapshots), signal- og tærskelkontroller (f.eks. frysefunktion), indstillinger for verbal feedback, digitale aflæsninger (f.eks. SpO₂), valg af Client og Trainer (kun med Clients- og Trainers-modulerne), og funktion til dataupload fra CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Clients-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Indsaml klientdata, tekstnotater, lydnotater og snapshots. Opret rapporter.</p>
        <p>Behandlere, der tilbyder åndedrætsvurderings- og læringstjenester, vil nødvendigvis ønske at indsamle sessionsdata og generere sessionsrapporter for bestemte klienter, eller for andre brugere — familie, venner og kolleger. Dette modul giver denne mulighed. Uden det kan du kun registrere data og gemme oplysninger under ét navn (Self).</p>
        <p>Du kan oprette og redigere Client-profiler og gemme rådata, sessionsnotater, skærmbilleder og lydnotater i din CapnoDatabase™ Report-modul. Du kan vælge en eksisterende Client eller oprette en ny, både før og efter du går ind i live skærme. Du kan også vælge at give din Client sit eget unikke database-login til at se sine egne data og rapporter.</p>
      </div>
    ),
  },
  16: {
    title: 'E-sportsmodul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Spor vejrtrækning (CO₂) i øjeblikke med fiasko og succes under spil. Registrer reaktionstid, opmærksomhedstid og nøjagtighed.</p>
        <p>Modulet integrerer CapnoLearning® med professionel e-sportsgaming, herunder <em>League of Legends</em>, <em>Counter-Strike 2</em> og <em>Dota 2</em>. Modulet sporer CO₂ i realtid, mens du spiller, og identificerer åndedrætsvaner udløst af specifikke begivenheder, f.eks. tab af point, der alvorligt kompromitterer vejrtrækningen — overåndedræt, der resulterer i hypokapni.</p>
        <p>Specifikt måler det effekterne af hypokapni på reaktionstid, opmærksomhedstid og nøjagtighed på kritiske punkter i spillene. Det giver derefter spillere værktøjer og automatiserede øvelser til at lære at afkoble dysfunktionelle vaner, deaktivere vaneudløsere og etablere nye vaner, der optimerer vejrtrækning og forbedrer præstation.</p>
        <p>Udover de præstationsmålinger, der er anført ovenfor, kan det også forbedre korttidshukommelse og strategisk beslutningstagning samt reducere præstationsangst og andre kompromitterende følelser, f.eks. vrede udløst af hypokapni.</p>
        <p className="font-semibold italic text-gray-600">BEMÆRK: CapnoGO™ E-sports-systemet inkluderer også en låst version af Basismodulet; brug af ekstra moduler kræver køb af den oplåste version af Basismodulet ($250,00).</p>
      </div>
    ),
  },
  17: {
    title: 'Groupwork-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Arbejd samtidigt med op til seks CapnoGO-instrumenter, herunder HRV, i et workshopmiljø.</p>
        <p>Mange behandlere arbejder med klienter i gruppeindstillinger. I nogle grupper deler medlemmerne deres personlige åndedrætsfysiologi med hinanden, hvor de kan lære af hinanden under vejledning af en behandler, f.eks. gravide kvinder. I andre grupper overvåger behandlere medlemmernes fysiologi, mens de står over for den samme udfordring eller udfører den samme aktivitet, f.eks. førstehjælpere og atleter. Dette modul muliggør live observation af åndedrætsadfærd og HRV for op til seks personer ad gangen. Unikke gruppearbejdsrapporter, både digitale og grafiske, er derefter tilgængelige i CapnoDatabase™ (Management-modulet).</p>
        <p className="italic font-semibold">Dette modul kræver Clients- og Management-modulerne.</p>
      </div>
    ),
  },
  18: {
    title: 'HRV-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Forbind din CapnoSoftware og Mobiltelefonmodul til en tredjeparts HRV-enhed. Integrer live HRV med live åndedrætsfysiologi og datarapporter.</p>
        <p>Mennesker over hele verden udøver HRV-træning, hvor åndedrætstræning er en vigtig del, til stress- og følelseshåndtering. HRV-modulet importerer EKG- eller PPG-data fra tredjeparts Bluetooth-sensorproducenter, f.eks. Polar-bæltet (tilgængeligt på Amazon), og udvider CapnoSoftware™s kapacitet til at inkludere omfattende HRV-biofeedback-træning i kombination med CapnoLearning®.</p>
        <p>Det integrerer personlige og professionelle anvendelser af HRV-træning med PCO₂-overvågning på computere, tablets og mobiltelefoner. Grafer inkluderer realtids hjertefrekvens fra slag til slag, amplitude af respiratorisk sinusarytmi (RSA), signalhistorik (livestreaming af gennemsnit eller medianer), R-R-intervaltider (takogram), FFT-grafik (spektralanalyse), individuelle frekvensbånd (VLF, LF og HF), og indekser for aktivering, parasympatisk tonus og parasympatisk reserve.</p>
        <p>Skærme inkluderer flere grafer af disse samme signaler sammen med åndedrætsfysiologi, f.eks. rå PCO₂ og PetCO₂. Mobiltelefonmodulets app tilbyder en forenklet version af ovenstående.</p>
        <p className="italic font-semibold">Dette modul kræver tredjeparts Bluetooth HRV-enheder, f.eks. Polar-bæltet (H9 og H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Management-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Giver omfattende praksisadministrationsfunktioner til levering af åndedrætstjenester.</p>
        <p>Management-modulet erstatter Reports-modulet og giver, i kombination med Client-, Trainer- og Groupwork-modulerne, omfattende administration af mennesker, aktiviteter og data, herunder klienter, sessioner, flere trainere, flere instrumenter, gruppearbejde, feltsporing, instrumentudlejning, tethering til uafhængige instrumenter, skemaer og deres udfyldning, automatiseret rapportsammensætning og lektieopgaver.</p>
        <p>Kollega-trainere har deres egne logins og kan spore deres egne klienter, som også kan logge ind og se deres egne sessionsdata, behandlerrapporter og udfyldte skemaer. ADMIN (ejeren) kan spore alle trainere, instrumenter, klienter og sessioner. Dette modul er tilgængeligt både fra computer-CapnoSoftware™ og mobiltelefon-appen.</p>
        <p>Der er mange forudkonfigurerede sessionsrapporter at vælge imellem, både individuelle og gruppebaserede, som kan genkonfigureres og gemmes. Behandlere kan vælge specifikke poster og automatisk samle dem til én omfattende rapport, f.eks. sessionsnotater og rapport, sessionsnapshots og rapport, udfyldte skemaer, numeriske data, grafer og annoteringer.</p>
        <p>CapnoDatabase™s cloud-rapportoprettelsesværktøjer <strong>kan OGSÅ bruges til at oprette samme type rapporter med data, der befinder sig offline på en computer</strong> i stedet for i din cloud-konto.</p>
      </div>
    ),
  },
  20: {
    title: 'Musklemodul (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Integrer CapnoSoftware med en tredjeparts Bluetooth EMG-sensor. Observer live muskelaktivitet under CapnoLearning.</p>
        <p>De fleste biofeedback-behandlere inkluderer muskel- (EMG, elektromyografisk) biofeedback-træning, mens de udfører åndedrætsbiofeedback med deres klienter. Dette modul importerer op til fire EMG-signaler samtidigt fra tredjeparts EMG Bluetooth-sensorproducenter.</p>
        <p>Modulet udvider CapnoSoftware™s kapacitet til at inkludere flerkanals EMG-biofeedback-træning i kombination med den åndedrætsfysiologi, der leveres af CapnoGO™, og HRV-fysiologien, der leveres af HRV-modulet (hvis til stede). Det giver multigrafiske EMG-feedbackskærme, EMG-historikgrafer og venstre-højre EMG-træningsgrafer. Modulet udvider også CapnoDatabase™ til at inkludere EMG-datarapporter i kombination med åndedrætsfysiologi (og HRV, hvis til stede).</p>
        <p className="italic font-semibold">EMG-sensorer skal købes direkte fra producenten, f.eks. ANR på <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Practicums-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Praktiske øvelser fra bogen CapnoLearning automatiseres til personlig læring og klientlektieopgaver.</p>
        <p>Bogen <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) beskriver 14 praktiske øvelser (practicums) til både selv- og klientvurdering af åndedrætsvaner og til CapnoLearning®. Practicums-modulet bringer automatiserede versioner af alle 14 praktiske øvelser til CapnoSoftware™ sammen med automatiserede trin-for-trin-instruktioner og spørgeskemaer efter øvelsen. Efterhånden som både øvelses- og spørgeskemadata indsamles over gentagne sessioner, præsenteres fremskridt (eller mangel på fremskridt) i både digitale og grafiske formater.</p>
        <p>Rapporter kan tilgås både i selve computersoftwaren og i CapnoDatabase™s Report- og Management-moduler.</p>
      </div>
    ),
  },
  22: {
    title: 'Reports-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Giver PDF-rapporter for alle CapnoSystem. Hvis det findes, erstatter Management-modulet Reports-modulet.</p>
        <p>Reports-modulet inkluderer forudkonfigurerede rapporter, der kan tilpasses, gemmes som PDF-filer og udskrives; adgang til sessionsnotater, lydnotater, snapshots og Zoom-optagelser; mange grafkontroller (f.eks. annotering, scrolling, zoom), visning og udskrivning af numeriske datatabeller, sammenkobling af grafer, visning af flere dataposter inden for bestemte sessioner, og live signalafspilning; og at tage rapportnotater og snapshots af optagede data til inkludering i PDF-rapporter. Dette modul er tilgængeligt både fra computer-CapnoSoftware™ og mobiltelefon-appen.</p>
      </div>
    ),
  },
  23: {
    title: 'Trainers-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Forbinder behandlere og deres klienter, som bliver en del af dit CapnoSystem.</p>
        <p>Mange behandlere arbejder med kolleger i samme organisation, som kan bruge det samme CapnoGO™-instrument eller ekstra instrumenter ejet af samme organisation.</p>
        <p>Dette modul giver flere behandlere (Trainer) deres eget login til den samme ADMIN (ejer)-konto for at arbejde med deres egne klienter. Dette gør det muligt at spore og gennemgå kollega-behandleres (trainere) arbejde med deres klienter, som det måtte kræves/ønskes af ADMIN.</p>
        <p className="italic font-semibold">Trainers-modulet kræver både Clients-modulet og Management-modulet.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">for alle, der er interesseret i deres egen vejrtrækning<br />åndedrætsselvbevidsthed, selvudforskning og selvregulering</p>
        <div>
          <p className="font-bold underline mb-2">INKLUDERER:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ med én CapnoSensor™</li>
            <li>CapnoSoftware™, Computermodul (Apple- og/eller PC-software)</li>
            <li>CapnoDatabase™, Report-modul (med cloud-konto)</li>
            <li>Et år gratis software- og cloud-abonnement</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Pris: $995,00</p> */}
          <p className="text-gray-500 text-xs">Årligt software- og cloud-abonnement: $60,00 (første år gratis)</p>
          <p className="text-gray-500 text-xs">(revisioner, opdateringer, cloud-konto)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sport',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">til professionelle og seriøse gamere<br />Forbedring af præstation — fysisk, kognitivt og følelsesmæssigt</p>
        <div>
          <p className="font-bold underline mb-2">INKLUDERER:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ med én CapnoSensor™</li>
            <li>CapnoSoftware™, E-sports-applikationsmodul (Apple- og/eller PC-software)</li>
            <li>CapnoDatabase™, Report-modul (cloud-konto)</li>
            <li>Et år gratis software- og cloud-abonnement</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">BEMÆRK: CapnoGO™ E-sports-kunder, der køber ekstra moduler, skal også købe det oplåste Basismodul.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Pris: $995,00</p> */}
          <p className="text-gray-500 text-xs">Årligt software- og cloud-abonnement: $60,00 (første år gratis)</p>
          <p className="text-gray-500 text-xs">(revisioner, opdateringer, cloud-konto)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ Advanced-system',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">til selvstændige behandlere, der tilbyder<br />åndedrætslæringstjenester til deres klienter</p>
        <div>
          <p className="font-bold underline mb-2">INKLUDERER:</p>
          <p>CapnoGO Basic med</p>
          <p className="font-bold italic mt-1">Fire ekstra moduler</p>
          <ul className="space-y-1 mt-1">
            <li>Avanceret funktionsmodul (gratis)</li>
            <li>Mobiltelefonmodul</li>
            <li>Clients-modul</li>
            <li>Practicums-modul</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Pris: $1.745,00</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ Professional-system',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">til virksomheder, der tilbyder åndedrætslæringstjenester,<br />mens de administrerer mennesker, aktiviteter og teknologi</p>
        <div>
          <p className="font-bold underline mb-2">INKLUDERER:</p>
          <p>CapnoGO Basic med</p>
          <p className="font-bold italic mt-1">SYV ekstra moduler med ekstra tjenester</p>
          <ul className="space-y-1 mt-1">
            <li>Avanceret funktionsmodul (gratis)</li>
            <li>Mobiltelefonmodul</li>
            <li>Clients-modul</li>
            <li>HRV-modul</li>
            <li>Practicums-modul</li>
            <li>Management-modul (database)</li>
            <li>Trainers-modul</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Udvidet garanti (to år, inklusive utilsigtet skade)</li>
            <li>Et år gratis Live Tech Support - fire aftaler ($195,00 derefter)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Pris: $2.495,00</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Hvilket CapnoSystem™ — Advanced eller Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSystem™ Professional er til behandlere, trainere og konsulenter, der tilbyder åndedrætstjenester som en integreret del af deres virksomhed, f.eks. præstationsrådgivning. Hvis <strong>et hvilket som helst antal</strong> af følgende egenskaber/funktioner gælder for dig, anbefaler vi CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
          {[
            'Et omfattende system til at administrere åndedrætstjenester lyder ideelt for os.',
            'Vi planlægger at bruge flere instrumenter i vores virksomhed, f.eks. i et fitnesscenter.',
            'Mere end én behandler vil bruge CapnoGO™.',
            'Vi planlægger at indsamle data i felten, ikke kun på stedet.',
            'Klienter vil have brug for deres eget login for at se deres data og rapporter.',
            'Vi planlægger at udleje CapnoGO™-instrumenter til klienter.',
            'At tilpasse og automatisere datarapporter er vigtigt for os.',
            'Det er vigtigt for os at kunne oprette datarapporter offline, ikke kun i skyen.',
            'Et indbygget interviewskema til klienter og trainere ville være nyttigt for os.',
            'Vi vil bruge CapnoGO™ til forskningsformål.',
            'Multimodalt arbejde, dvs. EMG og HRV, er grundlæggende for vores tjeneste.',
            'Gruppearbejde med flere klienter og instrumenter passer til vores servicemodel.',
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
    title: 'CapnoGO™ Group-system',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">til samtidig observation af åndedrætsfysiologi<br />hos flere spillere under gruppeinteraktion</p>
        <div>
          <p className="font-bold underline mb-2">INKLUDERER:</p>
          <p>CapnoGO Basic med</p>
          <p className="font-bold italic mt-1">Fire ekstra moduler</p>
          <ul className="space-y-1 mt-1">
            <li>Avanceret funktionsmodul (gratis)</li>
            <li>Clients-modul</li>
            <li>Group-modul</li>
            <li>Management-modul</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Pris: $1.745,00, pr. CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">pr. CapnoGO™</p>
          <p className="text-gray-500 text-xs">2 til 6 CapnoGO-instrumenter</p>
          <p className="text-gray-500 text-xs">2 til 6 Bluetooth HRV-sensorer (med HRV-modulet)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'Om CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSensor er en engangsmikrosensor. Hvis dit instrument er ukalibreret, eller CO₂-signalet ikke aflæses korrekt, så smid sensoren ud og udskift den med en anden.</p>
        <p><strong>Personlig brug:</strong> Du kan bruge én sensor på ubestemt tid til personlig brug. Du kan rengøre sensoren med 70 % isopropylalkohol. Brug en sprayflaske til dette. Følg de instruktioner, der følger med CapnoSensor™.</p>
        <p><strong>Professionel brug:</strong> Tildel en CapnoSensor™ til en klient. Sørg for, at de forstår, at den kun er til deres eget brug. Inkluder omkostningen i dit honorar, eller opkræv den separat. Giv eller sælg den til din klient. Skriv deres navn på posen, der følger med CapnoSensor™. Du kan bruge den på ubestemt tid med samme klient. Brug IKKE den samme CapnoSensor™ med flere klienter.</p>
        {/* <p className="font-semibold text-brand">Du kan købe pakker med fem CapnoSensor™ for $295,00.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Flere instrumenter',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Applikationsmoduler er komponenter i specifikke instrumenter. Når de købes, tildeles de specifikke CapnoHeadset™. Hvert instrument kræver sin egen modulkonfiguration.</p>
        <p><em><strong>Hvis du beslutter dig for at købe ekstra instrumenter</strong></em>, kan du vælge at oprette <strong>UAFHÆNGIGE</strong> konti for hver af dem <strong>ELLER</strong> inkludere dem i <strong>SAMME</strong> konto. Hvis de er på samme konto, administreres alles data sammen med de samme loginoplysninger. For at konfigurere flere systemer i samme konto skal hvert CapnoGO-instrument konfigureres med mindst disse tre moduler: Avancerede funktioner, Clients og Management.</p>
        <p>Hvis du tilføjer HRV-modulet til ét CapnoGO-system, men ikke et andet, vil HRV-arbejde f.eks. kun være muligt, når det instrument bruges. For eksempel kræver sammenkobling af to CapnoGO™-instrumenter konfigureret som Advanced-systemer køb af to Management-moduler, ét for hvert Advanced-system.</p>
      </div>
    ),
  },
  33: {
    title: 'Årlige abonnementer',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Software- og cloud-abonnement: $60,00</p>
          <p className="italic mb-2">Inkluderer følgende tjenester:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>AI-support</li>
            <li>Softwareopdateringer</li>
            <li>Softwarerevisioner</li>
            <li>Cloud-databasekonto</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Live Tech Support: $195,00</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Live software- og appsupport efter aftale</li>
            <li>Inkluderer fire aftaler</li>
            <li className="text-red-600 font-medium">Denne tjeneste inkluderer IKKE åndedrætskonsultation.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Udvidet garanti',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">OPGRADERINGER</p>
          <ul className="space-y-1">
            <li>Opgradering fra Basic til Advanced: $750,00</li>
            <li>Opgradering fra Basic til Professional: $1.500</li>
            <li>Opgradering fra Advanced til Professional: $750,00</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Pakke med fem: $295,00 ($59,00 pr. stk.)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">UDVIDET GARANTI</p> */}
          <ul className="space-y-1">
            <li>Skal købes sammen med CapnoGO™</li>
            <li>To år, $145,00</li>
            <li>Utilsigtet skade</li>
            <li>Inkluderer ikke engangs-CapnoSensor™</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default da
