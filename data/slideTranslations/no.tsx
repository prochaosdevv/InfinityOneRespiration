import type { SlideData } from '../slides'

// Norwegian slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const no: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p><strong className="text-brand">CapnoHeadset™</strong> ser kul ut. Det er en prestasjonshevende læringsenhet som både ser slik ut og fungerer slik. Den er lett (28 g) og komfortabel. Den sitter over ørene og går rundt bakhodet.</p>
        <p>Den kobles til sin enkelt avtakbare <strong className="text-brand">CapnoSensor™</strong> (en mikro-CO₂-sensor med mikroelektronikk) som sitter komfortabelt klemt på nesen. Sammen strømmer de ikke bare sanntidsdata for umiddelbar visning og analyse på datamaskiner, nettbrett og mobiltelefoner, men <em><strong>samler og lagrer også data uavhengig av eksterne enheter for opplasting senere.</strong></em> Denne CapnoSensor™ kobles til CapnoHeadset™ med en smal, fleksibel og noe gjennomsiktig flat ledning via magnet, og kan byttes ut i løpet av sekunder ved behov eller ønske.</p>
        <p>Det finnes ingen forbruksvarer (f.eks. kanyler), selv om du kan bytte CapnoSensor™ av hvilken som helst grunn når som helst, f.eks. for å tildele den til en bestemt person. Denne sensoren krever ikke manuell nullkalibrering. Vann og partikler er aldri et problem. CO₂-kalibrering er ikke nødvendig; hvis du er i tvil, bytt bare ut CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™ fungerer på PC- og Apple-datamaskiner. App-modulen fungerer på mobiltelefoner (Android og iPhone) og nettbrett (inkludert iPad).</p>
        <p>Som beskrevet andre steder, er CapnoSoftware modulær. Den består av programvare<strong className="text-brand">MODULER</strong> som utgjør pustelæringssystemet, <strong className="text-brand">CapnoSystem</strong>, som kan tilpasses eller kjøpes av brukeren i anbefalte konfigurasjoner etter deres preferanse.</p>
        <p>Den inkluderer mange tilbakemeldingsskjermer i sanntid for pustefysiologi, inkludert rå PCO₂, kapnogramgrafikk, endeekspiratorisk CO₂ (PetCO₂), pustefrekvens, kapniaindeks (CO₂-underskuddsindeks), gisping, pustestopp og avbrutte pust.</p>
        <p><em><strong>Den administrerer opptil seks uavhengige CapnoHeadset™- og HRV-enheter samtidig</strong></em> for gruppearbeid (med Groupwork-modulen).</p>
        <p><em><strong>Den kobler seg automatisk til bærbare Bluetooth-enheter fra tredjeparter</strong></em> for HRV, EMG og SpO₂, og viser, integrerer og registrerer deretter signalene deres sammen med live og innspilt CapnoGO™-pustedata.</p>
        <p><strong>HJELP:</strong> Les boken <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), se de mange videoopplæringene som er tilgjengelige i programvaren, studer den detaljerte manualen, be vår AI om svar om programvarens drift og funksjoner, og abonner på vår live konsultasjonstjeneste for programvarestøtte.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoDatabase™ består av to omfattende HIPAA-kompatible skybaserte databasesystemer (gjensidig utelukkende):</p>
        <p><strong>(1) den grunnleggende Report-modulen, for:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>visning av datarapporter</li>
          <li>redigering av datarapporter</li>
          <li>nedlasting av rapporter</li>
          <li>utskrift av datarapporter</li>
        </ul>
        <p><strong>(2) den omfattende Management-modulen, for:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>å opprette, vise, laste ned, sette sammen og skrive ut rapporter</li>
          <li>administrere og spore flere Trainer og deres Client</li>
          <li>spore flere instrumenter og detaljer om utleievirksomhet</li>
          <li>datarapporter for gruppearbeid</li>
          <li>fylle ut, lagre, laste opp, laste ned og skrive ut øktskjemaer</li>
          <li>uavhengig CLIENT-innlogging for tilgang til data, rapporter og skjemaer</li>
          <li>uavhengig TRAINER-innlogging for tilgang til data, rapporter og skjemaer</li>
          <li>verktøy for offline dataanalyse og rapportlaging</li>
          <li>mange funksjoner for redigering av datarapporter</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Grunnmodul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Inkluderer programvare for PC og Apple og følger allerede med alle CapnoSystem.</p>
        <p>Grunnmodulen inkluderer pustetestprotokoller, oppgaveutfordringer, live signal- og historikkvisning, verktøy for visningsadministrasjon, verktøy for skjermadministrasjon, verktøy for signaladministrasjon, pustemønstertrening, biofeedback-treningsskjermer, skjerm- og grafbildeopptak (øyeblikksbilder), tekstnotater under live økt, lydnotater under live økt, lagring av notater og øyeblikksbilder til en skrivebordsmappe (uavhengig av dataregistrering), auditiv tilbakemelding, verbal tilbakemelding, bakgrunnsovervåking (f.eks. mens du jobber på datamaskinen), administrasjon av signalterskler, live grafannotering, integrasjon av tredjeparts Bluetooth SpO₂-sensorer, opprettelse av flere dataposter innenfor innspilte økter, og mange skjerm- og visningsfunksjoner som å fryse signalet, X-akse i absolutt tid vs. klokketid, justering av skriftstørrelse, og veksling mellom PetCO₂ og estimert PaCO₂.</p>
      </div>
    ),
  },
  13: {
    title: 'Modul for avanserte funksjoner',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Inkluderer mange nyttige funksjoner, inkludert tethering med andre brukere.</p>
        <p>I tillegg til standardfunksjonene i Grunnmodulen tilbyr Modulen for avanserte funksjoner mange ekstra programvarefunksjoner, inkludert å legge til tilhørende historikkgrafer til live signalskjermer (f.eks. pust per minutt og kapniaindeks), overlegging av flere signaler på samme graf (f.eks. PCO₂ med HRV), estimert arteriell PetCO₂ (PaCO₂) biofeedback, alternative visuelle biofeedback-alternativer (endringer i signal- og bakgrunnsfarge), opprettelse/lagring av automatiserte oppgavesekvenser (f.eks. grunnlinje, stressfaktor, gjenoppretting), flere digitale visninger av gjennomsnitt eller medianer over live grafer (Navnelinjen), digital presentasjon av relaterte signalverdier over live grafer (Korollarlinjen), et "tøm skjerm"-alternativ, alternative signalmåleenheter (mmHg, kPa, %), Y-akseposisjonering (venstre eller høyre side av grafen), rutenettlinjepresentasjon på grafen (JA/NEI), signalvisningsalternativer (f.eks. linjer, søyler), signalfargetildeling, kontroll for skjuling av signal (PÅ, AV), terskelvisningsalternativer (f.eks. farge og bakgrunn), lagring av alternative standardalternativer for startskjermen, <strong>og tethering med andre CapnoGO™-eiere</strong>, det vil si å lagre data som kommer fra klientinstrumenter i utøverens skykontoer.</p>
        <p className="italic font-semibold">Tethering betyr å koble din CapnoGO™ til en annen persons CapnoGO™. Krever Clients-modulen.</p>
      </div>
    ),
  },
  14: {
    title: 'Mobiltelefonmodul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Praktiser CapnoLearning på farten.</p>
        <p>Det er mange brukere som foretrekker å jobbe på nettbrettene og mobiltelefonene sine fremfor på datamaskinene sine. Å jobbe på en datamaskin kan også være upraktisk eller til og med umulig. Mobiltelefonappen fungerer med både Android og iPhone og kan lastes ned fra Apple App Store eller Play Store. Data lagres i Report-modulen eller Management-modulen.</p>
        <p>Sanntidsovervåking, biofeedback og dataregistrering i Mobiltelefonmodulen inkluderer rå PCO₂ (kapnogram), PetCO₂, kapniaindeks, pust per minutt, og tredjeparts SpO₂- og HRV-fysiologi <b>(kun med HRV-modulen)</b>.
        </p>
        <p>
           Appfunksjoner inkluderer pustemønstertrening, testprotokoller (f.eks. pustefrekvenser), oppgaveutfordringsalternativer, tekst- og lydnotater, skjermopptak (øyeblikksbilder), signal- og terskelkontroller (f.eks. frysefunksjon), innstillinger for verbal tilbakemelding, digitale avlesninger (f.eks. SpO₂), valg av Client og Trainer (kun med Clients- og Trainers-modulene), og funksjon for dataopplasting fra CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Clients-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Samle inn klientdata, tekstnotater, lydnotater og øyeblikksbilder. Lag rapporter.</p>
        <p>Utøvere som tilbyr pustevurderings- og læringstjenester vil nødvendigvis ønske å samle øktdata og generere øktrapporter for bestemte klienter, eller for andre brukere — familie, venner og kolleger. Denne modulen gir denne muligheten. Uten den kan du kun registrere data og lagre informasjon under ett navn (Self).</p>
        <p>Du kan opprette og redigere Client-profiler og lagre rådata, øktnotater, skjermbilder og lydnotater i din CapnoDatabase™ Report-modul. Du kan velge en eksisterende Client eller opprette en ny, både før og etter at du går inn i live skjermer. Du kan også velge å gi din Client sin egen unike databaseinnlogging for å se sine egne data og rapporter.</p>
      </div>
    ),
  },
  16: {
    title: 'E-sport-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Spor pusting (CO₂) ved øyeblikk av mislykkethet og suksess under spilling. Registrer reaksjonstid, oppmerksomhetstid og nøyaktighet.</p>
        <p>Modulen integrerer CapnoLearning® med profesjonell e-sport-gaming, inkludert <em>League of Legends</em>, <em>Counter-Strike 2</em> og <em>Dota 2</em>. Modulen sporer CO₂ i sanntid mens du spiller og identifiserer pustevaner utløst av spesifikke hendelser, f.eks. tap av poeng, som alvorlig kompromitterer pustingen — overpusting som resulterer i hypokapni.</p>
        <p>Spesifikt måler den effektene av hypokapni på reaksjonstid, oppmerksomhetstid og nøyaktighet på kritiske punkter i spillene. Den gir deretter spillere verktøy og automatiserte øvelser for å lære å koble fra dysfunksjonelle vaner, deaktivere vaneutløsere, og etablere nye vaner som optimaliserer pusting og forbedrer prestasjon.</p>
        <p>I tillegg til prestasjonsmålingene oppført ovenfor, kan den også forbedre korttidshukommelse og strategisk beslutningstaking, samt redusere prestasjonsangst og andre kompromitterende følelser, f.eks. sinne utløst av hypokapni.</p>
        <p className="font-semibold italic text-gray-600">MERK: CapnoGO™ E-sport-systemet inkluderer også en låst versjon av Grunnmodulen; bruk av tilleggsmoduler krever kjøp av den låste opp versjonen av Grunnmodulen ($250,00).</p>
      </div>
    ),
  },
  17: {
    title: 'Groupwork-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Arbeid samtidig med opptil seks CapnoGO-instrumenter, inkludert HRV, i et workshopmiljø.</p>
        <p>Mange utøvere jobber med klienter i gruppeomgivelser. I noen grupper deler medlemmene sin personlige pustefysiologi med hverandre, hvor de kan lære av hverandre under veiledning av en utøver, f.eks. gravide kvinner. I andre grupper overvåker utøvere fysiologien til medlemmene mens de møter samme utfordring eller utfører samme aktivitet, f.eks. førstehjelpere og idrettsutøvere. Denne modulen muliggjør live observasjon av pusteatferd og HRV for opptil seks personer om gangen. Unike gruppearbeidsrapporter, både digitale og grafiske, er da tilgjengelige i CapnoDatabase™ (Management-modulen).</p>
        <p className="italic font-semibold">Denne modulen krever Clients- og Management-modulene.</p>
      </div>
    ),
  },
  18: {
    title: 'HRV-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Koble CapnoSoftware og Mobiltelefonmodulen til en tredjeparts HRV-enhet. Integrer live HRV med live pustefysiologi og datarapporter.</p>
        <p>Mennesker over hele verden driver HRV-trening, der pustetrening er en viktig del, for stress- og følelseshåndtering. HRV-modulen importerer EKG- eller PPG-data fra tredjeparts Bluetooth-sensorprodusenter, f.eks. Polar-beltet (tilgjengelig på Amazon), og utvider CapnoSoftware™s kapasitet til å inkludere omfattende HRV-biofeedback-trening i kombinasjon med CapnoLearning®.</p>
        <p>Den integrerer personlige og profesjonelle anvendelser av HRV-trening med PCO₂-overvåking på datamaskiner, nettbrett og mobiltelefoner. Grafer inkluderer sanntids hjertefrekvens fra slag til slag, amplitude av respiratorisk sinusarytmi (RSA), signalhistorikk (livestrømming av gjennomsnitt eller medianer), R-R-intervalltider (takogram), FFT-grafikk (spektralanalyse), individuelle frekvensbånd (VLF, LF og HF), og indekser for aktivering, parasympatisk tonus og parasympatisk reserve.</p>
        <p>Skjermer inkluderer flere grafer av disse samme signalene sammen med pustefysiologi, f.eks. rå PCO₂ og PetCO₂. Mobiltelefonmodulens app tilbyr en forenklet versjon av det ovennevnte.</p>
        <p className="italic font-semibold">Denne modulen krever tredjeparts Bluetooth HRV-enheter, f.eks. Polar-beltet (H9 og H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Management-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Gir omfattende praksisadministrasjonsfunksjoner for å levere pustetjenester.</p>
        <p>Management-modulen erstatter Reports-modulen og gir, i kombinasjon med Client-, Trainer- og Groupwork-modulene, omfattende administrasjon av personer, aktiviteter og data, inkludert klienter, økter, flere trainere, flere instrumenter, gruppearbeid, feltsporing, utleie av instrumenter, tethering til uavhengige instrumenter, skjemaer og fullføring av disse, automatisert rapportsammenstilling og lekseoppgaver.</p>
        <p>Kollega-trainere har sine egne innlogginger og kan spore sine egne klienter, som også kan logge inn og se sine egne øktdata, utøverrapporter og fullførte skjemaer. ADMIN (eieren) kan spore alle trainere, instrumenter, klienter og økter. Denne modulen er tilgjengelig både fra datamaskin-CapnoSoftware™ og mobiltelefonappen.</p>
        <p>Det finnes mange forhåndskonfigurerte øktrapporter å velge mellom, både individuelle og gruppebaserte, som kan konfigureres på nytt og lagres. Utøvere kan velge spesifikke poster og automatisk sette dem sammen til én omfattende rapport, f.eks. øktnotater og rapport, øktøyeblikksbilder og rapport, fullførte skjemaer, numeriske data, grafer og annoteringer.</p>
        <p>CapnoDatabase™s rapportlagingsverktøy i skyen <strong>kan OGSÅ brukes til å lage samme type rapporter med data som befinner seg offline på en datamaskin</strong> i stedet for i skykontoen din.</p>
      </div>
    ),
  },
  20: {
    title: 'Muskelmodul (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Integrer CapnoSoftware med en tredjeparts Bluetooth EMG-sensor. Observer live muskelaktivitet under CapnoLearning.</p>
        <p>De fleste biofeedback-utøvere inkluderer muskel- (EMG, elektromyografisk) biofeedback-trening mens de utfører pustebiofeedback med klientene sine. Denne modulen importerer opptil fire EMG-signaler samtidig fra tredjeparts EMG Bluetooth-sensorprodusenter.</p>
        <p>Modulen utvider CapnoSoftware™s kapasitet til å inkludere flerkanals EMG-biofeedback-trening i kombinasjon med pustefysiologien som gis av CapnoGO™ og HRV-fysiologien som gis av HRV-modulen (hvis tilstede). Den gir multigrafiske EMG-tilbakemeldingsskjermer, EMG-historikkgrafer, og venstre-høyre EMG-treningsgrafer. Modulen utvider også CapnoDatabase™ til å inkludere EMG-datarapporter i kombinasjon med pustefysiologi (og HRV, hvis tilstede).</p>
        <p className="italic font-semibold">EMG-sensorer må kjøpes direkte fra produsenten, f.eks. ANR på <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Practicums-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Praktiske øvelser fra boken CapnoLearning automatiseres for personlig læring og klienteleksoppgaver.</p>
        <p>Boken <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) beskriver 14 praktiske øvelser (practicums) for både selv- og klientvurdering av pustevaner, og for CapnoLearning®. Practicums-modulen bringer automatiserte versjoner av alle 14 praktiske øvelser til CapnoSoftware™ sammen med automatiserte trinn-for-trinn-instruksjoner og spørreskjemaer etter øvelsen. Ettersom både øvelses- og spørreskjemadata samles inn over gjentatte økter, presenteres fremgang (eller mangel på fremgang) i både digitale og grafiske formater.</p>
        <p>Rapporter kan nås både i selve datamaskinprogramvaren og i CapnoDatabase™s Report- og Management-moduler.</p>
      </div>
    ),
  },
  22: {
    title: 'Reports-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Gir PDF-rapporter for alle CapnoSystem. Hvis den finnes, erstatter Management-modulen Reports-modulen.</p>
        <p>Reports-modulen inkluderer forhåndskonfigurerte rapporter som kan tilpasses, lagres som PDF-filer og skrives ut; tilgang til øktnotater, lydnotater, øyeblikksbilder og Zoom-opptak; mange grafkontroller (f.eks. annotering, rulling, zooming), visning og utskrift av numeriske datatabeller, kobling av grafer, visning av flere dataposter innenfor bestemte økter, og live signalavspilling; og å ta rapportnotater og øyeblikksbilder av innspilte data for å inkludere i PDF-rapporter. Denne modulen er tilgjengelig både fra datamaskin-CapnoSoftware™ og mobiltelefonappen.</p>
      </div>
    ),
  },
  23: {
    title: 'Trainers-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Kobler sammen utøvere og deres klienter, som blir en del av ditt CapnoSystem.</p>
        <p>Mange utøvere jobber med kolleger i samme organisasjon som kan bruke samme CapnoGO™-instrument eller ekstra instrumenter eid av samme organisasjon.</p>
        <p>Denne modulen gir flere utøvere (Trainer) sin egen innlogging til samme ADMIN (eier)-konto for å jobbe med sine egne klienter. Dette gjør det mulig å spore og gjennomgå arbeidet til kollegautøvere (trainere) med deres klienter, slik det kan kreves/ønskes av ADMIN.</p>
        <p className="italic font-semibold">Trainers-modulen krever både Clients-modulen og Management-modulen.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">for alle som er interessert i sin egen pusting<br />puste-selvbevissthet, selvutforskning og selvregulering</p>
        <div>
          <p className="font-bold underline mb-2">INKLUDERER:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ med én CapnoSensor™</li>
            <li>CapnoSoftware™, Datamaskinmodul (Apple- og/eller PC-programvare)</li>
            <li>CapnoDatabase™, Report-modul (med skykonto)</li>
            <li>Ett år gratis programvare- og skyabonnement</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Pris: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Årlig programvare- og skyabonnement: 60,00 $ (første år gratis)</p>
          <p className="text-gray-500 text-xs">(revisjoner, oppdateringer, skykonto)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sport',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">for profesjonelle og seriøse gamere<br />Forbedring av prestasjon — fysisk, kognitivt og emosjonelt</p>
        <div>
          <p className="font-bold underline mb-2">INKLUDERER:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ med én CapnoSensor™</li>
            <li>CapnoSoftware™, E-sport-applikasjonsmodul (Apple- og/eller PC-programvare)</li>
            <li>CapnoDatabase™, Report-modul (skykonto)</li>
            <li>Ett år gratis programvare- og skyabonnement</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">MERK: CapnoGO™ E-sport-kunder som kjøper ekstra moduler må også kjøpe den låste opp Grunnmodulen.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Pris: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Årlig programvare- og skyabonnement: 60,00 $ (første år gratis)</p>
          <p className="text-gray-500 text-xs">(revisjoner, oppdateringer, skykonto)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ Advanced-system',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">for selvstendige utøvere som tilbyr<br />pustelæringstjenester til sine klienter</p>
        <div>
          <p className="font-bold underline mb-2">INKLUDERER:</p>
          <p>CapnoGO Basic med</p>
          <p className="font-bold italic mt-1">Fire ekstra moduler</p>
          <ul className="space-y-1 mt-1">
            <li>Modul for avanserte funksjoner (gratis)</li>
            <li>Mobiltelefonmodul</li>
            <li>Clients-modul</li>
            <li>Practicums-modul</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Pris: 1 745,00 $</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ Professional-system',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">for virksomheter som tilbyr pustelæringstjenester,<br />samtidig som de administrerer mennesker, aktiviteter og teknologi</p>
        <div>
          <p className="font-bold underline mb-2">INKLUDERER:</p>
          <p>CapnoGO Basic med</p>
          <p className="font-bold italic mt-1">SJU ekstra moduler med ekstra tjenester</p>
          <ul className="space-y-1 mt-1">
            <li>Modul for avanserte funksjoner (gratis)</li>
            <li>Mobiltelefonmodul</li>
            <li>Clients-modul</li>
            <li>HRV-modul</li>
            <li>Practicums-modul</li>
            <li>Management-modul (database)</li>
            <li>Trainers-modul</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Utvidet garanti (to år, inkludert utilsiktet skade)</li>
            <li>Ett år gratis Live Tech Support - fire avtaler (195,00 $ deretter)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Pris: 2 495,00 $</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Hvilken CapnoSystem™ — Advanced eller Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSystem™ Professional er for utøvere, trainere og konsulenter som tilbyr pustetjenester som en integrert del av virksomheten sin, f.eks. prestasjonsrådgivning. Hvis <strong>et hvilket som helst antall</strong> av følgende egenskaper/funksjoner er sanne for deg, anbefaler vi CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
          {[
            'Et omfattende system for å administrere pustetjenester høres ideelt ut for oss.',
            'Vi planlegger å bruke flere instrumenter i virksomheten vår, f.eks. på et treningssenter.',
            'Mer enn én utøver vil bruke CapnoGO™.',
            'Vi planlegger å samle inn data i felt, ikke bare på stedet.',
            'Klienter vil trenge sine egne innlogginger for å se sine data og rapporter.',
            'Vi planlegger å leie ut CapnoGO™-instrumenter til klienter.',
            'Å tilpasse og automatisere datarapporter er viktig for oss.',
            'Det er viktig for oss å kunne lage datarapporter offline, ikke bare i skyen.',
            'Et innebygd intervjuskjema for klienter og trainere ville vært nyttig for oss.',
            'Vi vil bruke CapnoGO™ til forskningsformål.',
            'Multimodalt arbeid, dvs. EMG og HRV, er grunnleggende for tjenesten vår.',
            'Gruppearbeid med flere klienter og instrumenter passer vår servicemodell.',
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
        <p className="italic font-semibold text-center">for samtidig observasjon av pustefysiologi<br />hos flere spillere under gruppeinteraksjon</p>
        <div>
          <p className="font-bold underline mb-2">INKLUDERER:</p>
          <p>CapnoGO Basic med</p>
          <p className="font-bold italic mt-1">Fire ekstra moduler</p>
          <ul className="space-y-1 mt-1">
            <li>Modul for avanserte funksjoner (gratis)</li>
            <li>Clients-modul</li>
            <li>Group-modul</li>
            <li>Management-modul</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Pris: 1 745,00 $, per CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">per CapnoGO™</p>
          <p className="text-gray-500 text-xs">2 til 6 CapnoGO-instrumenter</p>
          <p className="text-gray-500 text-xs">2 til 6 Bluetooth HRV-sensorer (med HRV-modulen)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'Om CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSensor er en engangs mikrosensor. Hvis instrumentet ditt er ukalibrert eller CO₂-signalet ikke leses riktig, kast sensoren og bytt den ut med en annen.</p>
        <p><strong>Personlig bruk:</strong> Du kan bruke én sensor på ubestemt tid for personlig bruk. Du kan rengjøre sensoren med 70 % isopropylalkohol. Bruk en sprayflaske for å gjøre dette. Følg instruksjonene som følger med CapnoSensor™.</p>
        <p><strong>Profesjonell bruk:</strong> Tildel en CapnoSensor™ til en klient. Sørg for at de forstår at den kun er til deres eget bruk. Inkluder kostnaden i honoraret ditt, eller belast den separat. Gi eller selg den til klienten din. Skriv navnet deres på posen som følger med CapnoSensor™. Du kan bruke den på ubestemt tid med samme klient. IKKE bruk samme CapnoSensor™ med flere klienter.</p>
        {/* <p className="font-semibold text-brand">Du kan kjøpe pakker med fem CapnoSensor™ for 295,00 $.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Flere instrumenter',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Applikasjonsmoduler er komponenter i spesifikke instrumenter. Når de kjøpes, tildeles de spesifikke CapnoHeadset™. Hvert instrument krever sin egen modulkonfigurasjon.</p>
        <p><em><strong>Hvis du bestemmer deg for å kjøpe ekstra instrumenter</strong></em>, kan du velge å sette opp <strong>UAVHENGIGE</strong> kontoer for hver av dem <strong>ELLER</strong> inkludere dem i <strong>SAMME</strong> konto. Hvis de er på samme konto, administreres dataene til alle sammen med de samme påloggingsopplysningene. For å konfigurere flere systemer i samme konto, konfigurer hvert CapnoGO-instrument med minst disse tre modulene: Avanserte funksjoner, Clients og Management.</p>
        <p>Hvis du legger til HRV-modulen i ett CapnoGO-system, for eksempel, men ikke i et annet, vil HRV-arbeid kun være mulig når det instrumentet brukes. For eksempel krever kobling av to CapnoGO™-instrumenter konfigurert som Advanced-systemer kjøp av to Management-moduler, én for hvert Advanced-system.</p>
      </div>
    ),
  },
  33: {
    title: 'Årlige abonnementer',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Programvare- og skyabonnement: 60,00 $</p>
          <p className="italic mb-2">Inkluderer følgende tjenester:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>AI-støtte</li>
            <li>Programvareoppdateringer</li>
            <li>Programvarerevisjoner</li>
            <li>Skykonto for database</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Live Tech Support: 195,00 $</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Live programvare- og appstøtte etter avtale</li>
            <li>Inkluderer fire avtaler</li>
            <li className="text-red-600 font-medium">Denne tjenesten inkluderer IKKE pustekonsultasjon.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Utvidet garanti',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">OPPGRADERINGER</p>
          <ul className="space-y-1">
            <li>Oppgradering fra Basic til Advanced: 750,00 $</li>
            <li>Oppgradering fra Basic til Professional: 1 500 $</li>
            <li>Oppgradering fra Advanced til Professional: 750,00 $</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Pakke med fem: 295,00 $ (59,00 $ per stk)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">UTVIDET GARANTI</p> */}
          <ul className="space-y-1">
            <li>Må kjøpes sammen med CapnoGO™</li>
            <li>To år, 145,00 $</li>
            <li>Utilsiktet skade</li>
            <li>Inkluderer ikke engangs-CapnoSensor™</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default no
