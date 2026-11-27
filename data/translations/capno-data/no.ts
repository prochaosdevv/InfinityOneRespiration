import type { CapnoDataTranslation } from '@/lib/capno-data'

// Norwegian translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const no: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Avanserte funksjoner-modulen',
      tagline: 'Inneholder mange nyttige funksjoner, inkludert tethering med andre brukere.',
      paragraphs: [
        'I tillegg til standardfunksjonene i Basic-modulen tilbyr Avanserte funksjoner-modulen en rekke ekstra programvarefunksjoner, inkludert tillegg av tilhørende historikkgrafer til direktesignalskjermer (f.eks. pust per minutt og kapniaindeks), overlapping av flere signaler i samme diagram (f.eks. PCO₂ med HRV), biofeedback for estimert arteriell PetCO₂ (PaCO₂), alternative visuelle biofeedback-alternativer (endringer i signal- og bakgrunnsfarge), opprettelse/lagring av automatiserte oppgavesekvenser (f.eks. baseline, stressfaktor, gjenoppretting), flere digitale visninger av gjennomsnitt eller median over direktegrafer (Navnelinjen), digital presentasjon av relaterte signalverdier over direktegrafer, f.eks. pust per minutt (Tilleggslinjen), et alternativ for å "tømme skjermen", alternative signalmåleenheter (mmHg, kPa, %), Y-akse-plassering (venstre eller høyre side av et diagram), visning av rutenettlinjer på grafer (JA/NEI), alternativer for signalvisning (f.eks. linjer, stolper), tildeling av signalfarge, kontroll for å skjule signal (PÅ, AV), alternativer for terskelvisning (f.eks. farger og bakgrunn), lagring av alternative standardinnstillinger for startskjerm, samt tethering med andre CapnoGO™-eiere, det vil si å lagre data fra klientinstrumenter i utøverens Cloud-kontoer.',
      ],
      requires: 'Tethering betyr å koble din CapnoGO™ til en annen persons CapnoGO™. Dette krever Clients-modulen.',
    },
    cellphone: {
      name: 'Mobilmodulen',
      tagline: 'Øv på CapnoLearning hvor som helst.',
      paragraphs: [
        'Mange brukere foretrekker å jobbe på nettbrett og mobiltelefoner fremfor datamaskiner. Å jobbe på en datamaskin kan også være upraktisk eller til og med umulig. Mobilappen fungerer med både Android og iPhone, og kan lastes ned fra Apple App Store eller Play Store. Data lagres enten i Reports-modulen eller Management-modulen.',
        'Sanntidsovervåking, biofeedback og dataregistrering i Mobilmodulen inkluderer rå PCO₂ (kapnogram), PetCO₂, kapniaindeks, pust per minutt, samt tredjeparts SpO₂- og HRV-fysiologi (§kun med HRV-modulen§).',
        'Appfunksjoner inkluderer pustemønstertrening, testprotokoller (f.eks. pustefrekvenser), utfordringsalternativer for oppgaver, tekst- og lydnotater, skjermopptak (øyeblikksbilder), signal- og terskelkontroller (f.eks. frysfunksjon), innstillinger for verbal tilbakemelding, digitale avlesninger (f.eks. SpO₂), valg av Client og Trainer (kun med Clients- og Trainers-modulene), og funksjonen for å laste opp data fra CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Clients-modulen',
      tagline: 'Samle klientdata, tekstnotater, lydnotater og skjermbilder. Lag rapporter.',
      paragraphs: [
        'Utøvere som tilbyr pustevurdering og læringstjenester vil nødvendigvis ønske å samle inn øktdata og generere øktrapporter for spesifikke klienter, eller for andre brukere — familie, venner og kolleger. Denne modulen gir denne muligheten. Uten den kan du bare registrere data og lagre informasjon under ett navn (Self). Du kan opprette og redigere Client-profiler og lagre rådata, øktnotater, skjermbilder og lydnotater i din CapnoDatabase™ Reports-modul. Du kan velge en eksisterende Client eller opprette en ny før eller etter at du går inn i direkteskjermene. Du kan også gi din Client en unik databaseinnlogging for å se sine egne data og rapporter.',
      ],
    },
    basic: {
      name: 'Datamaskinmodulen',
      tagline: 'Inkluderer PC- og Apple-programvare og følger med alle CapnoSystem.',
      paragraphs: [
        'Basic-modulen inkluderer pustetestprotokoller, oppgaveutfordringer, direktesignal- og historikkvisninger, verktøy for visningsadministrasjon, verktøy for skjermadministrasjon, verktøy for signaladministrasjon, pustemønstertrening, biofeedback-treningsskjermer, skjerm- og grafbildeopptak (øyeblikksbilder), tekstnotater under direkteøkter, lydnotater under direkteøkter, lagring av notater og øyeblikksbilder i en mappe på skrivebordet (uavhengig av dataregistrering), auditiv tilbakemelding, verbal tilbakemelding, bakgrunnsovervåking (f.eks. mens du jobber på datamaskinen), signaltersklerhåndtering, direktegrafannotering, integrasjon med tredjeparts Bluetooth SpO₂-sensorer, opprettelse av flere dataposter innenfor registrerte økter, og mange skjerm- og visningsfunksjoner som å fryse signal, X-akse i absolutt tid vs. klokketid, justering av skriftstørrelse, og veksling mellom PetCO₂ og estimert PaCO₂.',
      ],
    },
    esports: {
      name: 'E-sport-modulen',
      tagline: 'Spor pusten (CO₂) i øyeblikk av nederlag og suksess under spilling.\nRegistrer reaksjonstid, oppmerksomhetstid og nøyaktighet.',
      paragraphs: [
        'Modulen integrerer CapnoLearning® med profesjonell E-sport-gaming, inkludert League of Legends, Counter-Strike 2 og Dota 2. Modulen sporer CO₂ i sanntid under spilling og identifiserer pustevaner utløst av spesifikke hendelser (f.eks. tap av poeng) som alvorlig svekker pusten — det vil si overpusting som resulterer i hypokapni.',
        'Nærmere bestemt måler den effektene av hypokapni på reaksjonstid, oppmerksomhetstid og nøyaktighet på kritiske punkter i spillene. Den gir deretter spillere verktøy og automatiserte øvelser for å lære å koble fra dysfunksjonelle vaner, deaktivere vaneutløsere, og etablere nye vaner som optimaliserer pusten og forbedrer prestasjonen.',
        'I tillegg til prestasjonsmålingene som er oppført ovenfor, kan den også forbedre korttidshukommelse og strategisk beslutningstaking, samt redusere prestasjonsangst og andre skadelige følelser, f.eks. sinne utløst av hypokapni.',
      ],
      requires: 'MERK: CapnoGO™ E-sport-systemet inkluderer også en låst versjon av Basic-modulen; bruk av tilleggsmoduler krever kjøp av den opplåste versjonen av Basic-modulen ($250,00).',
    },
    groupwork: {
      name: 'Groupwork-modulen',
      tagline: 'Arbeid samtidig med opptil seks CapnoGO-instrumenter,\ninkludert HRV, i workshop-miljøer.',
      paragraphs: [
        'Mange utøvere jobber med klienter i gruppesammenhenger. I noen grupper deler medlemmene sin personlige pustefysiologi med hverandre og lærer av hverandre under veiledning av en utøver, f.eks. gravide kvinner. I andre grupper overvåker utøvere medlemmenes fysiologi mens de møter samme utfordring eller utfører samme aktivitet, f.eks. redningsmannskaper og idrettsutøvere. Denne modulen støtter direkteobservasjon av pusteatferd og HRV for opptil seks personer om gangen. Unike gruppearbeidsrapporter, inkludert digitale og grafiske rapporter, blir deretter tilgjengelige i CapnoDatabase™ (Management-modulen).',
      ],
      requires: 'Denne modulen krever Clients- og Management-modulene.',
    },
    hrv: {
      name: 'HRV-modulen',
      tagline: 'Koble din CapnoSoftware og Mobilmodul til tredjeparts HRV-enheter.\nIntegrer direkte HRV med direkte pustefysiologi og datarapporter.',
      paragraphs: [
        'Mennesker over hele verden driver med HRV-trening, der pustetrening er en viktig del, for stress- og følelseshåndtering. HRV-modulen importerer EKG- eller PPG-data fra tredjeparts Bluetooth-sensorprodusenter, f.eks. Polar-beltet (tilgjengelig på Amazon), og utvider kapasiteten til CapnoSoftware™ til å inkludere omfattende HRV-biofeedbacktrening i kombinasjon med CapnoLearning®.',
        'Den integrerer personlige og profesjonelle anvendelser av HRV-trening med PCO₂-overvåking på datamaskiner, nettbrett og mobiltelefoner. Grafene inkluderer sanntids hjerterytme slag for slag, amplitude av respiratorisk sinusarytmi (RSA), signalhistorikk (direktestrømming av gjennomsnitt eller medianer), R-R-intervalltider (takogram), FFT-grafikk (spektralanalyse), individuelle frekvensbånd (VLF, LF og HF), samt indekser for aktivering, parasympatisk tonus og parasympatisk reserve.',
        'Skjermer inkluderer flere grafer av disse samme signalene sammen med pustefysiologi, f.eks. rå PCO₂ og PetCO₂. Mobilmodul-appen gir en forenklet versjon av det ovennevnte.',
      ],
      requires: 'Denne modulen krever tredjeparts Bluetooth HRV-enheter, f.eks. Polar-beltet (H9 og H10).',
    },
    management: {
      name: 'Management-modulen',
      tagline: 'Gir omfattende praksisadministrasjonsfunksjoner\nfor å tilby pustetjenester.',
      paragraphs: [
        'Management-modulen erstatter Reports-modulen og gir, i kombinasjon med Clients-, Trainers- og Groupwork-modulene, omfattende administrasjon av personer, aktiviteter og data, inkludert klienter, økter, flere trainers, flere instrumenter, gruppearbeid, feltsporing, instrumentutleie, tethering til uavhengige instrumenter, skjemaer og utfylling av dem, automatisert rapportsammenstilling og lekseoppgaver.',
        'Kollega-trainers har egne innlogginger og kan spore sine egne klienter, som også kan logge inn for å se sine øktdata, utøverrapporter og utfylte skjemaer. ADMIN (eier) kan spore alle trainers, instrumenter, klienter og økter. Denne modulen er tilgjengelig både fra datamaskin-CapnoSoftware™ og Mobilappen.',
        'Det finnes mange forhåndskonfigurerte øktrapporter å velge mellom, både individuelle og gruppebaserte, som kan rekonfigureres og lagres. Utøvere kan velge spesifikke poster og automatisk sette dem sammen til én omfattende rapport, f.eks. økt- og rapportnotater, økt- og rapportbilder, utfylte skjemaer, numeriske data, grafer og merknader. Verktøyene for rapportoppretting i CapnoDatabase™ i Cloud kan OGSÅ brukes til å lage de samme rapportene med data som ligger offline på en datamaskin i stedet for i Cloud-kontoen.',
      ],
    },
    muscles: {
      name: 'Muskel (EMG)-modulen',
      tagline: 'Integrer CapnoSoftware med tredjeparts Bluetooth EMG-sensorer.\nObserver direkte muskelaktivitet under CapnoLearning.',
      paragraphs: [
        'De fleste biofeedback-utøvere inkluderer muskel- (EMG, elektromyografisk) biofeedbacktrening samtidig som de utfører pustebiofeedback med sine klienter. Denne modulen importerer opptil fire EMG-signaler samtidig fra tredjeparts Bluetooth EMG-sensorprodusenter.',
        'Denne modulen utvider kapasiteten til CapnoSoftware™ til å inkludere flerkanals EMG-biofeedbacktrening, kombinert med pustefysiologi fra CapnoGO™ og HRV-fysiologi fra HRV-modulen (hvis tilstede). Den gir EMG-tilbakemeldingsskjermer med flere grafer, EMG-historikkgrafer og venstre-høyre EMG-treningsgrafer. Modulen utvider også CapnoDatabase™ til å inkludere EMG-datarapporter i kombinasjon med pustefysiologi (og HRV, hvis tilstede).',
      ],
      requires: 'EMG-sensorene må kjøpes direkte fra produsenten, f.eks. ANR på www.anrcorp.com.',
    },
    practicums: {
      name: 'Practicums-modulen',
      tagline: 'De praktiske øvelsene presentert i CapnoLearning-boken er automatisert\nfor personlig læring og lekseoppgaver til klienter.',
      paragraphs: [
        'Boken CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) beskriver 14 praktiske øvelser for både selv- og klientvurdering av pustevaner, samt for CapnoLearning®. Practicums-modulen bringer automatiserte versjoner av alle 14 praktiske øvelser til CapnoSoftware™, sammen med automatiserte trinnvise instruksjoner og spørreskjemaer etter øvelsen. Ettersom både øvelses- og spørreskjemadata samles inn over gjentatte økter, presenteres fremgangen (eller mangel på fremgang) i både digitalt og grafisk format.',
        'Rapporter kan nås både i selve datamaskinprogramvaren og i CapnoDatabase™s Reports- og Management-moduler.',
      ],
    },
    reports: {
      name: 'Reports-modulen',
      tagline: 'Gir PDF-rapporter for alle CapnoSystem.\nHvis den finnes, erstatter Management-modulen Reports-modulen.',
      paragraphs: [
        'Reports-modulen inkluderer forhåndskonfigurerte rapporter som kan tilpasses, lagres som PDF-filer og skrives ut; tilgang til øktnotater, lydnotater, øyeblikksbilder og Zoom-opptak; mange grafkontroller (f.eks. merknader, rulling, zooming), visning og utskrift av numeriske datatabeller, graflenking, visning av flere dataposter innenfor bestemte økter, og direkte signalavspilling; samt å ta rapportnotater og øyeblikksbilder av registrerte data for å inkludere i PDF-rapporter. Denne modulen er tilgjengelig både fra datamaskin-CapnoSoftware™ og mobilappen.',
      ],
    },
    trainers: {
      name: 'Trainers-modulen',
      tagline: 'Knytt sammen utøvere og deres klienter,\nsom blir en del av ditt CapnoSystem.',
      paragraphs: [
        'Mange utøvere jobber med kolleger i samme organisasjon som kan bruke samme CapnoGO™-instrument eller ekstra instrumenter eid av samme organisasjon.',
        'Denne modulen gir flere utøvere (Trainers) egne innlogginger til samme ADMIN-konto (eier) for å jobbe med sine egne klienter. Dette gjør det mulig å spore og gjennomgå arbeidet til kollega-utøvere (trainers) med sine klienter etter behov/ønske fra ADMIN.',
      ],
      requires: 'Trainers-modulen krever både Clients-modulen og Management-modulen.',
    },
  },
  systems: {
    basic: {
      subtitle: 'For alle som er interessert i sin egen pust\npustebevissthet, selvutforskning og selvregulering.',
      includes: [
        'CapnoHeadset™ med én CapnoSensor™',
        'CapnoSoftware™, Datamaskinmodul (Apple- og/eller PC-programvare)',
        'CapnoDatabase™, Reports-modul (med Cloud-konto)',
        'Ett år gratis Programvare- og Cloud-abonnement ($60,00 deretter)',
      ],
      subscriptions: ['Årlig Programvare- og Cloud-abonnement: $60,00 (første år gratis)'],
    },
    esports: {
      subtitle: 'For profesjonelle og seriøse gamere\nForbedret prestasjon - fysisk, kognitivt og emosjonelt.',
      includes: [
        'CapnoHeadset™ med én CapnoSensor™',
        'CapnoSoftware™, E-sport-applikasjonsmodul (Apple- og/eller PC-programvare)',
        'CapnoDatabase™, Reports-modul (Cloud-konto)',
        'Ett år gratis Programvare- og Cloud-abonnement ($60,00 deretter)',
      ],
      subscriptions: ['Årlig Programvare- og Cloud-abonnement: $60,00 (første år gratis)'],
      note: 'MERK: E-sport-kunder som kjøper tilleggsmoduler må også kjøpe den opplåste Basic-modulen.',
    },
    advanced: {
      name: 'CapnoGO™ Advanced-system',
      subtitle: 'For selvstendige utøvere som tilbyr \npustelæringstjenester til klienter.',
      includes: [
        'CapnoGO Basic med fire tilleggsmoduler:',
        '— Avanserte funksjoner-modulen (gratis)',
        '— Mobilmodulen',
        '— Clients-modulen',
        '— Practicums-modulen',
      ],
      subscriptions: ['Årlig Programvare- og Cloud-abonnement: $60,00 (første år gratis)'],
    },
    professional: {
      name: 'CapnoGO™ Professional-system',
      subtitle: 'For bedrifter som tilbyr pustelæringstjenester, \nsamtidig som de administrerer personer, aktiviteter og teknologi.',
      includes: [
        'CapnoGO Basic med syv tilleggsmoduler og tjenester:',
        '— Avanserte funksjoner-modulen (gratis)',
        '— Mobilmodulen',
        '— Clients-modulen',
        '— HRV-modulen',
        '— Practicums-modulen',
        '— Management (Database)-modulen',
        '— Trainers-modulen',
        '— Utvidet garanti (to år og utilsiktet skade)',
      ],
      subscriptions: [
        'Årlig Programvare- og Cloud-abonnement: $60,00 (første år gratis)',
        'Ett år gratis Live Tech Support — fire avtaler ($195,00 deretter)',
      ],
    },
    group: {
      name: 'CapnoGO™ Group-system',
      subtitle: 'For samtidig observasjon av pustefysiologi\nhos flere deltakere under gruppeinteraksjoner.',
      includes: [
        'Hvert instrument inkluderer:',
        'CapnoHeadset™ med én CapnoSensor™',
        'CapnoSoftware™, Datamaskinmodul + CapnoDatabase™ Reports-modul',
        'Fire tilleggsmoduler, én gratis:',
        '— Avanserte funksjoner-modulen (gratis)',
        '— Clients-modulen',
        '— Group-modulen',
        '— Management-modulen',
      ],
      subscriptions: [
        'Årlig Programvare- og Cloud-abonnement: $60,00 per instrument (første år gratis)',
        '2 til 6 CapnoGO-instrumenter',
        '2 til 6 HRV Bluetooth-sensorer (med HRV-modulen)',
      ],
    },
  },
  professionalCriteria: [
    'Et omfattende system for å administrere pustetjenester virker ideelt for oss.',
    'Vi planlegger å bruke flere instrumenter i vår virksomhet, f.eks. på et treningssenter.',
    'Mer enn én utøver vil bruke CapnoGO™.',
    'Vi planlegger å samle inn data i felt, ikke bare på stedet.',
    'Klienter vil trenge egne innlogginger for å se sine data og rapporter.',
    'Vi planlegger å leie ut CapnoGO™-instrumenter til klienter.',
    'Å tilpasse og automatisere datarapporter er viktig for oss.',
    'Det er avgjørende at vi kan lage datarapporter offline, ikke bare i Cloud.',
    'Innebygde intervjuskjemaer for klienter og trainers ville vært nyttig for oss.',
    'Vi kommer til å bruke CapnoGO™ til forskningsformål.',
    'Multimodalt arbeid, dvs. EMG og HRV, er grunnleggende for våre tjenester.',
    'Gruppearbeid med flere klienter og instrumenter passer vår tjenestemodell.',
  ],
}

export default no
