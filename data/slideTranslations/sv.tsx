import type { SlideData } from '../slides'

// Swedish slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const sv: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p><strong className="text-brand">CapnoHeadset™</strong> ser snygg ut. Det är en prestandahöjande inlärningsenhet som ser ut och fungerar därefter. Den är lätt (28 g) och bekväm. Den sitter över öronen och löper runt bakhuvudet.</p>
        <p>Den ansluts till sin enkelt avtagbara <strong className="text-brand">CapnoSensor™</strong> (en mikro-CO₂-sensor med mikroelektronik) som sitter bekvämt fastklämd på näsan. Tillsammans strömmar de inte bara realtidsdata för omedelbar visning och analys på datorer, surfplattor och mobiltelefoner, utan <em><strong>samlar och sparar även data oberoende av externa enheter för uppladdning senare.</strong></em> Denna CapnoSensor™ ansluts till CapnoHeadset™ med en smal, flexibel och något genomskinlig platt kabel via magnet och kan bytas ut på några sekunder vid behov eller önskemål.</p>
        <p>Det finns inga förbrukningsartiklar (t.ex. kanyler), även om du kan byta CapnoSensor™ av vilken anledning som helst när som helst, t.ex. för att tilldela den till en specifik person. Denna sensor kräver ingen manuell nollkalibrering. Vatten och partiklar är aldrig ett problem. CO₂-kalibrering är inte nödvändig; om du är osäker, byt bara ut CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™ fungerar på PC- och Apple-datorer. Dess App-modul fungerar på mobiltelefoner (Android och iPhone) och surfplattor (inklusive iPad).</p>
        <p>Som beskrivs på andra ställen är CapnoSoftware modulär. Den består av programvarumoduler för <strong className="text-brand">MODUL</strong>-applikationer som utgör andningsinlärningssystemet, <strong className="text-brand">CapnoSystem</strong>, som kan anpassas eller köpas av användaren i rekommenderade konfigurationer efter deras preferens.</p>
        <p>Den innehåller många skärmar med återkoppling i realtid om andningsfysiologi, inklusive rå PCO₂, kapnogramgrafik, koldioxid vid slutet av utandningen (PetCO₂), andningsfrekvens, kapniaindex (CO₂-underskottsindex), flämtning, andhållning och avbrutna andetag.</p>
        <p><em><strong>Den hanterar upp till sex oberoende CapnoHeadset™- och HRV-enheter samtidigt</strong></em> för grupparbete (med Groupwork-modulen).</p>
        <p><em><strong>Den ansluter automatiskt till bärbara Bluetooth-enheter från tredje part</strong></em> för HRV, EMG och SpO₂, och visar, integrerar och registrerar sedan deras signalutdata tillsammans med live- och inspelad CapnoGO™-andningsdata.</p>
        <p><strong>HJÄLP:</strong> Läs boken <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), titta på de många videohandledningar som finns tillgängliga i programvaran, studera den detaljerade manualen, be vår AI om svar om programvarans funktion och funktioner, och prenumerera på vår livekonsultation för programvarusupport.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoDatabase™ består av två omfattande HIPAA-kompatibla molnbaserade databassystem (ömsesidigt uteslutande):</p>
        <p><strong>(1) den grundläggande Report-modulen, för:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>visning av datarapporter</li>
          <li>redigering av datarapporter</li>
          <li>nedladdning av rapporter</li>
          <li>utskrift av datarapporter</li>
        </ul>
        <p><strong>(2) den omfattande Management-modulen, för:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>att skapa, visa, ladda ner, sammanställa och skriva ut rapporter</li>
          <li>hantera och spåra flera Trainer och deras Client</li>
          <li>spåra flera instrument och detaljer om uthyrningsverksamhet</li>
          <li>datarapporter för grupparbete</li>
          <li>fylla i, spara, ladda upp, ladda ner och skriva ut sessionsformulär</li>
          <li>oberoende CLIENT-inloggning för åtkomst till data, rapporter och formulär</li>
          <li>oberoende TRAINER-inloggning för åtkomst till data, rapporter och formulär</li>
          <li>verktyg för offline dataanalys och rapportskapande</li>
          <li>många funktioner för redigering av datarapporter</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Grundmodul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Innehåller programvara för PC och Apple och ingår redan i alla CapnoSystem.</p>
        <p>Grundmodulen inkluderar andningstestprotokoll, uppgiftsutmaningar, live signal- och historikvisning, verktyg för visningshantering, verktyg för skärmhantering, verktyg för signalhantering, andningsmallträning, biofeedback-träningsskärmar, skärm- och grafbildinfångning (ögonblicksbilder), textanteckningar under livesession, ljudanteckningar under livesession, spara anteckningar och ögonblicksbilder till en skrivbordsmapp (oberoende av datainspelning), auditiv återkoppling, verbal återkoppling, bakgrundsövervakning (t.ex. medan du arbetar på din dator), hantering av signaltrösklar, live-grafannotering, integration av SpO₂-sensorer via Bluetooth från tredje part, skapande av flera dataposter inom inspelade sessioner, samt många skärm- och visningsfunktioner som att frysa signalen, X-axel i absolut tid kontra klocktid, justering av teckenstorlek och växling mellan PetCO₂ och uppskattat PaCO₂.</p>
      </div>
    ),
  },
  13: {
    title: 'Modul för avancerade funktioner',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Innehåller många användbara funktioner, inklusive tethering med andra användare.</p>
        <p>Utöver standardfunktionerna i Grundmodulen erbjuder Modulen för avancerade funktioner många ytterligare programvarufunktioner, inklusive tillägg av tillhörande historikgrafer till liveskärmar (t.ex. andetag per minut och kapniaindex), överlagring av flera signaler på samma graf (t.ex. PCO₂ med HRV), biofeedback för uppskattat arteriellt PetCO₂ (PaCO₂), alternativa visuella biofeedback-alternativ (signal- och bakgrundsfärgändringar), skapande/sparande av automatiserade uppgiftssekvenser (t.ex. baslinje, stressor, återhämtning), flera digitala visningar av medelvärden eller medianer ovanför livegrafer (Namnfältet), digital presentation av relaterade signalvärden ovanför livegrafer (Korollarfältet), ett alternativ för att "rensa skärmen", alternativa signalmåttenheter (mmHg, kPa, %), Y-axelpositionering (vänster eller höger sida av grafen), rutnätslinjepresentation på grafen (JA/NEJ), signalvisningsalternativ (t.ex. linjer, staplar), signalfärgtilldelning, kontroll av signaldöljning (PÅ, AV), tröskelvisningsalternativ (t.ex. färg och bakgrund), sparande av alternativa standardalternativ för startskärmen, <strong>samt tethering med andra CapnoGO™-ägare</strong>, det vill säga att spara data som kommer från klientinstrument i utövarens molnkonton.</p>
        <p className="italic font-semibold">Tethering innebär att koppla din CapnoGO™ till en annan persons CapnoGO™. Kräver Clients-modulen.</p>
      </div>
    ),
  },
  14: {
    title: 'Mobiltelefonmodul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Utöva CapnoLearning på språng.</p>
        <p>Det finns många användare som föredrar att arbeta på sina surfplattor och mobiltelefoner snarare än på sina datorer. Att arbeta på en dator kan också vara opraktiskt eller till och med omöjligt. Mobiltelefonappen fungerar med både Android och iPhone och kan laddas ner från Apple App Store eller Play Store. Data lagras i Report-modulen eller Management-modulen.</p>
        <p>Realtidsövervakning, biofeedback och datainspelning i Mobiltelefonmodulen inkluderar rå PCO₂ (kapnogram), PetCO₂, kapniaindex, andetag per minut, samt SpO₂- och HRV-fysiologi från tredje part <b>(endast med HRV-modulen)</b>.
        </p>
        <p>
           Appfunktioner inkluderar andningsmallträning, testprotokoll (t.ex. andningsfrekvenser), uppgiftsutmaningsalternativ, text- och ljudanteckningar, skärminfångning (ögonblicksbilder), signal- och tröskelkontroller (t.ex. frysfunktion), inställningar för verbal återkoppling, digitala avläsningar (t.ex. SpO₂), val av Client och Trainer (endast med Clients- och Trainers-modulerna), och funktion för dataöverföring från CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Clients-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Samla in klientdata, textanteckningar, ljudanteckningar och ögonblicksbilder. Skapa rapporter.</p>
        <p>Utövare som tillhandahåller andningsbedömnings- och inlärningstjänster kommer nödvändigtvis att vilja samla in sessionsdata och generera sessionsrapporter för specifika klienter, eller för andra användare — familj, vänner och kollegor. Denna modul ger denna möjlighet. Utan den kan du bara registrera data och spara information under ett namn (Self).</p>
        <p>Du kan skapa och redigera Client-profiler och spara rådata, sessionsanteckningar, skärmögonblicksbilder och ljudanteckningar i din CapnoDatabase™ Report-modul. Du kan välja en befintlig Client eller skapa en ny både före och efter att du gått in i liveskärmar. Du kan också välja att ge din Client en egen unik databasinloggning för att visa sina egna data och rapporter.</p>
      </div>
    ),
  },
  16: {
    title: 'E-sportmodul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Spåra andning (CO₂) vid ögonblick av misslyckande och framgång under spelande. Registrera reaktionstid, uppmärksamhetstid och noggrannhet.</p>
        <p>Modulen integrerar CapnoLearning® med professionellt e-sportspelande, inklusive <em>League of Legends</em>, <em>Counter-Strike 2</em> och <em>Dota 2</em>. Modulen spårar CO₂ i realtid under spelandet och identifierar andningsvanor som utlöses av specifika händelser, t.ex. förlust av poäng, som allvarligt äventyrar andningen — överandning som resulterar i hypokapni.</p>
        <p>Specifikt mäter den effekterna av hypokapni på reaktionstid, uppmärksamhetstid och noggrannhet vid kritiska punkter i spelen. Den ger sedan spelare verktyg och automatiserade övningar för att lära sig koppla bort dysfunktionella vanor, inaktivera vanetriggers och etablera nya vanor som optimerar andningen och förbättrar prestandan.</p>
        <p>Förutom de prestandamätningar som listas ovan kan den också förbättra korttidsminne och strategiskt beslutsfattande samt minska prestationsångest och andra äventyrande känslor, t.ex. ilska utlöst av hypokapni.</p>
        <p className="font-semibold italic text-gray-600">OBS: CapnoGO™ E-sport-systemet innehåller också en låst version av Grundmodulen; att använda ytterligare moduler kräver köp av den upplåsta versionen av Grundmodulen ($250,00).</p>
      </div>
    ),
  },
  17: {
    title: 'Groupwork-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Arbeta samtidigt med upp till sex CapnoGO-instrument, inklusive HRV, i en workshopmiljö.</p>
        <p>Många utövare arbetar med klienter i grupper. I vissa grupper delar medlemmarna sin personliga andningsfysiologi med varandra, där de kan lära av varandra under ledning av en utövare, t.ex. gravida kvinnor. I andra grupper övervakar utövare fysiologin hos sina medlemmar när de möter samma utmaning eller utför samma aktivitet, t.ex. räddningspersonal och idrottare. Denna modul möjliggör live-observation av andningsbeteende och HRV hos upp till sex personer åt gången. Unika grupparbetsrapporter, både digitala och grafiska, blir sedan tillgängliga i CapnoDatabase™ (Management-modulen).</p>
        <p className="italic font-semibold">Denna modul kräver Clients- och Management-modulerna.</p>
      </div>
    ),
  },
  18: {
    title: 'HRV-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Anslut din CapnoSoftware och Mobiltelefonmodul till en tredjeparts HRV-enhet. Integrera live HRV med live andningsfysiologi och datarapporter.</p>
        <p>Människor världen över utövar HRV-träning, där andningsträning är en viktig del, för stress- och känslohantering. HRV-modulen importerar EKG- eller PPG-data från tredjeparts Bluetooth-sensortillverkare, t.ex. Polar-bältet (tillgängligt på Amazon), och utökar CapnoSoftware™s kapacitet till att inkludera omfattande HRV-biofeedbackträning i kombination med CapnoLearning®.</p>
        <p>Den integrerar personliga och professionella tillämpningar av HRV-träning med PCO₂-övervakning på datorer, surfplattor och mobiltelefoner. Grafer inkluderar realtids hjärtfrekvens från slag till slag, amplitud av respiratorisk sinusarytmi (RSA), signalhistorik (livestreaming av medelvärden eller medianer), R-R-intervalltider (takogram), FFT-grafik (spektralanalys), enskilda frekvensband (VLF, LF och HF), samt index för aktivering, parasympatisk tonus och parasympatisk reserv.</p>
        <p>Skärmar inkluderar flera grafer av dessa samma signaler tillsammans med andningsfysiologi, t.ex. rå PCO₂ och PetCO₂. Mobiltelefonmodulens app erbjuder en förenklad version av ovanstående.</p>
        <p className="italic font-semibold">Denna modul kräver tredjeparts Bluetooth HRV-enheter, t.ex. Polar-bältet (H9 och H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Management-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Tillhandahåller omfattande verksamhetshanteringsfunktioner för att leverera andningstjänster.</p>
        <p>Management-modulen ersätter Reports-modulen och ger, i kombination med Client-, Trainer- och Groupwork-modulerna, omfattande hantering av personer, aktiviteter och data, inklusive klienter, sessioner, flera trainers, flera instrument, grupparbete, fältspårning, uthyrning av instrument, tethering till oberoende instrument, formulär och deras ifyllande, automatiserad rapportsammanställning och läxuppgifter.</p>
        <p>Kollegatrainers har sina egna inloggningar och kan spåra sina egna klienter som också kan logga in och se sina egna sessionsdata, utövarrapporter och ifyllda formulär. ADMIN (ägaren) kan spåra alla trainers, instrument, klienter och sessioner. Denna modul är tillgänglig från både dator-CapnoSoftware™ och mobiltelefonappen.</p>
        <p>Det finns många förkonfigurerade sessionsrapporter att välja mellan, både individuella och gruppbaserade, som kan konfigureras om och sparas. Utövare kan välja specifika poster och automatiskt sammanställa dem till en enda omfattande rapport, t.ex. sessionsanteckningar och rapport, sessionsögonblicksbilder och rapport, ifyllda formulär, numerisk data, grafer och annoteringar.</p>
        <p>CapnoDatabase™s rapportskapandeverktyg i molnet <strong>kan ÄVEN användas för att skapa samma typ av rapporter med data som finns offline på en dator</strong> snarare än i ditt molnkonto.</p>
      </div>
    ),
  },
  20: {
    title: 'Muskelmodul (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Integrera CapnoSoftware med en tredjeparts Bluetooth EMG-sensor. Observera live muskelaktivitet under CapnoLearning.</p>
        <p>De flesta biofeedback-utövare inkluderar muskel- (EMG, elektromyografisk) biofeedbackträning samtidigt som de utför andningsbiofeedback med sina klienter. Denna modul importerar upp till fyra EMG-signaler samtidigt från tredjeparts EMG Bluetooth-sensortillverkare.</p>
        <p>Modulen utökar CapnoSoftware™s kapacitet till att inkludera flerkanalig EMG-biofeedbackträning i kombination med andningsfysiologin som tillhandahålls av CapnoGO™ och HRV-fysiologin som tillhandahålls av HRV-modulen (om sådan finns). Den erbjuder multigrafiska EMG-återkopplingsskärmar, EMG-historikgrafer och vänster-höger EMG-träningsgrafer. Modulen utökar också CapnoDatabase™ till att inkludera EMG-datarapporter i kombination med andningsfysiologi (och HRV, om sådan finns).</p>
        <p className="italic font-semibold">EMG-sensorer måste köpas direkt från tillverkaren, t.ex. ANR på <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Practicums-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Praktiska övningar från boken CapnoLearning automatiseras för personlig inlärning och klientläxuppgifter.</p>
        <p>Boken <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) beskriver 14 praktiska övningar (practicums) för både själv- och klientbedömning av andningsvanor, samt för CapnoLearning®. Practicums-modulen tar automatiserade versioner av alla 14 övningar till CapnoSoftware™ tillsammans med automatiserade steg-för-steg-instruktioner och frågeformulär efter övningen. Eftersom både övnings- och frågeformulärsdata samlas in under upprepade sessioner presenteras framsteg (eller brist därav) i både digitala och grafiska format.</p>
        <p>Rapporter kan nås både inom själva datorprogramvaran och i CapnoDatabase™s Report- och Management-moduler.</p>
      </div>
    ),
  },
  22: {
    title: 'Reports-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Tillhandahåller PDF-rapporter för alla CapnoSystem. Om den finns, ersätter Management-modulen Reports-modulen.</p>
        <p>Reports-modulen inkluderar förkonfigurerade rapporter som kan anpassas, sparas som PDF-filer och skrivas ut; åtkomst till sessionsanteckningar, ljudanteckningar, ögonblicksbilder och Zoom-inspelningar; många grafkontroller (t.ex. annotering, rullning, zoomning), visning och utskrift av numeriska datatabeller, länkning av grafer, visning av flera dataposter inom specifika sessioner och live-signaluppspelning; samt att göra rapportanteckningar och ögonblicksbilder av inspelad data att inkludera i PDF-rapporter. Denna modul är tillgänglig från både dator-CapnoSoftware™ och mobiltelefonappen.</p>
      </div>
    ),
  },
  23: {
    title: 'Trainers-modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Kopplar samman utövare och deras klienter, som blir en del av ditt CapnoSystem.</p>
        <p>Många utövare arbetar med kollegor inom samma organisation som kan använda samma CapnoGO™-instrument eller ytterligare instrument som ägs av samma organisation.</p>
        <p>Denna modul ger flera utövare (Trainers) sina egna inloggningar till samma ADMIN (ägar)-konto för att arbeta med sina egna klienter. Detta gör det möjligt att spåra och granska arbetet hos kollegautövare (trainers) med deras klienter, vilket kan krävas/önskas av ADMIN.</p>
        <p className="italic font-semibold">Trainers-modulen kräver både Clients-modulen och Management-modulen.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">för alla som är intresserade av sin egen andning<br />andnings-självmedvetenhet, självutforskning och självreglering</p>
        <div>
          <p className="font-bold underline mb-2">INKLUDERAR:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ med en CapnoSensor™</li>
            <li>CapnoSoftware™, Datormodul (Apple- och/eller PC-programvara)</li>
            <li>CapnoDatabase™, Report-modul (med molnkonto)</li>
            <li>Ett år kostnadsfri programvaru- och molnprenumeration</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Pris: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Årlig programvaru- och molnprenumeration: 60,00 $ (första året kostnadsfritt)</p>
          <p className="text-gray-500 text-xs">(revisioner, uppdateringar, molnkonto)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sport',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">för professionella och seriösa spelare<br />Förbättrad prestanda — fysiskt, kognitivt och känslomässigt</p>
        <div>
          <p className="font-bold underline mb-2">INKLUDERAR:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ med en CapnoSensor™</li>
            <li>CapnoSoftware™, E-sport-applikationsmodul (Apple- och/eller PC-programvara)</li>
            <li>CapnoDatabase™, Report-modul (molnkonto)</li>
            <li>Ett år kostnadsfri programvaru- och molnprenumeration</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">OBS: CapnoGO™ E-sport-kunder som köper ytterligare moduler måste också köpa den upplåsta Grundmodulen.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Pris: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Årlig programvaru- och molnprenumeration: 60,00 $ (första året kostnadsfritt)</p>
          <p className="text-gray-500 text-xs">(revisioner, uppdateringar, molnkonto)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ Advanced-system',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">för självständiga utövare som tillhandahåller<br />andningsinlärningstjänster för sina klienter</p>
        <div>
          <p className="font-bold underline mb-2">INKLUDERAR:</p>
          <p>CapnoGO Basic med</p>
          <p className="font-bold italic mt-1">Fyra ytterligare moduler</p>
          <ul className="space-y-1 mt-1">
            <li>Modul för avancerade funktioner (kostnadsfri)</li>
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
        <p className="italic font-semibold text-center">för verksamheter som erbjuder andningsinlärningstjänster,<br />samtidigt som de hanterar personer, aktiviteter och teknik</p>
        <div>
          <p className="font-bold underline mb-2">INKLUDERAR:</p>
          <p>CapnoGO Basic med</p>
          <p className="font-bold italic mt-1">SJU ytterligare moduler med ytterligare tjänster</p>
          <ul className="space-y-1 mt-1">
            <li>Modul för avancerade funktioner (kostnadsfri)</li>
            <li>Mobiltelefonmodul</li>
            <li>Clients-modul</li>
            <li>HRV-modul</li>
            <li>Practicums-modul</li>
            <li>Management-modul (databas)</li>
            <li>Trainers-modul</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Förlängd garanti (två år, inklusive oavsiktlig skada)</li>
            <li>Ett år kostnadsfri Live Tech Support - fyra bokade tillfällen (195,00 $ därefter)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Pris: 2 495,00 $</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Vilket CapnoSystem™ — Advanced eller Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSystem™ Professional är för utövare, trainers och konsulter som tillhandahåller andningstjänster som en integrerad del av sin verksamhet, t.ex. prestandarådgivning. Om <strong>något antal</strong> av följande egenskaper/funktioner stämmer in på dig, rekommenderar vi CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
          {[
            'Ett omfattande system för att hantera andningstjänster låter idealiskt för oss.',
            'Vi planerar att använda flera instrument i vår verksamhet, t.ex. på ett gym.',
            'Fler än en utövare kommer att använda CapnoGO™.',
            'Vi planerar att samla in data i fält, inte bara på plats.',
            'Klienter kommer att behöva egna inloggningar för att se sina data och rapporter.',
            'Vi planerar att hyra ut CapnoGO™-instrument till klienter.',
            'Att anpassa och automatisera datarapporter är viktigt för oss.',
            'Det är viktigt för oss att kunna skapa datarapporter offline, inte bara i molnet.',
            'Ett inbyggt intervjuformulär för klienter och trainers skulle vara användbart för oss.',
            'Vi kommer att använda CapnoGO™ för forskningsändamål.',
            'Multimodalt arbete, dvs. EMG och HRV, är grundläggande för vår tjänst.',
            'Grupparbete med flera klienter och instrument passar vår servicemodell.',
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
        <p className="italic font-semibold text-center">för samtidig observation av andningsfysiologi<br />hos flera spelare under gruppinteraktion</p>
        <div>
          <p className="font-bold underline mb-2">INKLUDERAR:</p>
          <p>CapnoGO Basic med</p>
          <p className="font-bold italic mt-1">Fyra ytterligare moduler</p>
          <ul className="space-y-1 mt-1">
            <li>Modul för avancerade funktioner (kostnadsfri)</li>
            <li>Clients-modul</li>
            <li>Group-modul</li>
            <li>Management-modul</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Pris: 1 745,00 $, per CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">per CapnoGO™</p>
          <p className="text-gray-500 text-xs">2 till 6 CapnoGO-instrument</p>
          <p className="text-gray-500 text-xs">2 till 6 Bluetooth HRV-sensorer (med HRV-modulen)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'Om CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSensor är en engångsmikrosensor. Om ditt instrument är okalibrerat eller CO₂-signalen inte läses av korrekt, kasta sensorn och byt ut den mot en annan.</p>
        <p><strong>Personligt bruk:</strong> Du kan använda en enda sensor på obestämd tid för personligt bruk. Du kan rengöra sensorn med 70 % isopropylalkohol. Använd en sprayflaska för att göra detta. Följ instruktionerna som medföljer CapnoSensor™.</p>
        <p><strong>Professionellt bruk:</strong> Tilldela en CapnoSensor™ till en klient. Se till att de förstår att den endast är för deras eget bruk. Inkludera kostnaden i ditt arvode, eller debitera den separat. Ge eller sälj den till din klient. Skriv deras namn på påsen som medföljer CapnoSensor™. Du kan använda den på obestämd tid med samma klient. Använd INTE samma CapnoSensor™ med flera klienter.</p>
        {/* <p className="font-semibold text-brand">Du kan köpa förpackningar med fem CapnoSensor™ för 295,00 $.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Flera instrument',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Applikationsmoduler är komponenter i specifika instrument. När de köps tilldelas de specifika CapnoHeadset™. Varje instrument kräver sin egen modulkonfiguration.</p>
        <p><em><strong>Om du bestämmer dig för att köpa ytterligare instrument</strong></em>, kan du välja att ställa in <strong>OBEROENDE</strong> konton för vart och ett av dem <strong>ELLER</strong> inkludera dem i <strong>SAMMA</strong> konto. Om de är i samma konto hanteras data för alla dem tillsammans med samma inloggningsuppgifter. För att konfigurera flera system i samma konto, konfigurera varje CapnoGO-instrument med minst dessa tre moduler: Avancerade funktioner, Clients och Management.</p>
        <p>Om du lägger till HRV-modulen i ett CapnoGO-system, till exempel, men inte i ett annat, kommer HRV-arbete endast att vara möjligt när det instrumentet används. Att till exempel länka två CapnoGO™-instrument konfigurerade som Advanced-system kräver köp av två Management-moduler, en för varje Advanced-system.</p>
      </div>
    ),
  },
  33: {
    title: 'Årliga prenumerationer',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Programvaru- och molnprenumeration: 60,00 $</p>
          <p className="italic mb-2">Inkluderar följande tjänster:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>AI-support</li>
            <li>Programvaruuppdateringar</li>
            <li>Programvarurevisioner</li>
            <li>Molnkonto för databas</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Live Tech Support: 195,00 $</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Live programvaru- och appsupport enligt tidsbokning</li>
            <li>Inkluderar fyra bokade tillfällen</li>
            <li className="text-red-600 font-medium">Denna tjänst inkluderar INTE andningskonsultation.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Förlängd garanti',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">UPPGRADERINGAR</p>
          <ul className="space-y-1">
            <li>Uppgradering från Basic till Advanced: 750,00 $</li>
            <li>Uppgradering från Basic till Professional: 1 500 $</li>
            <li>Uppgradering från Advanced till Professional: 750,00 $</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Förpackning med fem: 295,00 $ (59,00 $ styck)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">FÖRLÄNGD GARANTI</p> */}
          <ul className="space-y-1">
            <li>Måste köpas tillsammans med CapnoGO™</li>
            <li>Två år, 145,00 $</li>
            <li>Oavsiktlig skada</li>
            <li>Inkluderar inte den engångs CapnoSensor™</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default sv
