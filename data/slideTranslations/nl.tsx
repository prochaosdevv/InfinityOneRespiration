import type { SlideData } from '../slides'

// Dutch slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const nl: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>De <strong className="text-brand">CapnoHeadset™</strong> ziet er cool uit. Het is een prestatie-leerapparaat dat er zo uitziet en zich ook zo gedraagt. Het is licht (28 g) en comfortabel. Het zit op de oren en loopt om de achterkant van het hoofd.</p>
        <p>Het verbindt met de eenvoudig aansluitbare <strong className="text-brand">CapnoSensor™</strong> (een micro-CO₂-sensor met microelektronica) die comfortabel op de neus klikt. Samen streamen ze real-time gegevens voor directe weergave en analyse op computers, tablets en mobiele telefoons, en <em><strong>verzamelen en bewaren ze ook gegevens onafhankelijk van externe apparaten om later te uploaden.</strong></em> Deze CapnoSensor™ wordt met een smalle, flexibele, doorschijnende platte draad via magneet aan de CapnoHeadset™ verbonden en is, indien nodig of gewenst, binnen enkele seconden te vervangen.</p>
        <p>Er zijn geen verbruiksartikelen (bijv. canules), hoewel u de CapnoSensor™ om welke reden dan ook op elk moment kunt vervangen, bijv. door ze aan specifieke personen toe te wijzen. Deze sensoren vereisen geen handmatige nulkalibratie. Water en deeltjes zijn nooit een probleem. CO₂-kalibratie is niet nodig; vervang bij twijfel gewoon de CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>De CapnoSoftware™ werkt op PC- en Apple-computers. De App-module werkt op mobiele telefoons (Android en iPhone) en tablets (inclusief iPads).</p>
        <p>Zoals elders beschreven, is CapnoSoftware modulair. Het bestaat uit software-toepassings-<strong className="text-brand">MODULES</strong> die ademhalingsleersystemen, de <strong className="text-brand">CapnoSystems</strong>, vormen, die gebruikers naar wens kunnen aanpassen of in aanbevolen configuraties kunnen aanschaffen.</p>
        <p>Het bevat talrijke feedbackschermen van directe ademhalingsfysiologie in realtime, waaronder ruwe PCO₂, capnogramgrafiek, eindexpiratoir CO₂ (PetCO₂), ademhalingsfrequentie, capnia-index (CO₂-tekortindex), hijgen, adem inhouden en afgebroken ademhalingen.</p>
        <p><em><strong>Het beheert tot zes onafhankelijke CapnoHeadset™- en HRV-apparaten tegelijk</strong></em> voor groepswerk (met de Groupwork-module).</p>
        <p><em><strong>Het verbindt automatisch met draagbare Bluetooth-apparaten van derden voor HRV, EMG en SpO₂</strong></em>, en toont, integreert en registreert vervolgens hun signaaluitgangen samen met live en opgenomen CapnoGO™-ademhalingsgegevens.</p>
        <p><strong>HULP:</strong> Lees <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), bekijk de talrijke videohandleidingen die beschikbaar zijn in de software, bestudeer de gedetailleerde handleiding, vraag onze AI om antwoorden over de werking en functies van de software, en abonneer u op onze live consultatiediensten voor softwareondersteuning.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>De CapnoDatabase™ bestaat uit twee (elkaar uitsluitende) uitgebreide, HIPAA-conforme, cloudgebaseerde databasesystemen:</p>
        <p><strong>(1) de standaard Report-module voor:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>het bekijken van gegevensrapporten</li>
          <li>het bewerken van gegevensrapporten</li>
          <li>het downloaden van rapporten</li>
          <li>het afdrukken van gegevensrapporten</li>
        </ul>
        <p><strong>(2) de uitgebreide Management-module voor:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>het maken, bekijken, downloaden, samenstellen en afdrukken van rapporten</li>
          <li>het beheren en volgen van meerdere Trainers en hun Clients</li>
          <li>het volgen van meerdere instrumenten en verhuurbedrijfsdetails</li>
          <li>groepswerk-gegevensrapporten</li>
          <li>het invullen, opslaan, uploaden, downloaden en afdrukken van sessieformulieren</li>
          <li>onafhankelijke CLIENT-login voor toegang tot gegevens, rapporten en formulieren</li>
          <li>onafhankelijke TRAINER-login voor toegang tot gegevens, rapporten en formulieren</li>
          <li>offline gegevensanalyse- en rapportagetools</li>
          <li>talrijke functies voor het bewerken van gegevensrapporten</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Basismodule',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Bevat software voor PC en Apple en wordt bij alle CapnoSystems geleverd.</p>
        <p>De Basismodule omvat ademhalingstestprotocollen, taakuitdagingen, live signaal- en geschiedenisweergaven, weergavebeheertools, schermbeheertools, signaalbeheertools, ademhalingstemplate-training, biofeedback-trainingsschermen, het vastleggen van scherm- en grafiekbeelden (snapshots), tekstnotities tijdens live sessies, audionotities tijdens live sessies, het opslaan van notities en snapshots in een bureaubladmap (onafhankelijk van gegevensregistratie), auditieve feedback, verbale feedback, achtergrondbewaking (bijv. terwijl u op uw computer werkt), signaaldrempelbeheer, live grafiekannotatie, integratie van Bluetooth SpO₂-sensoren van derden, het maken van meerdere gegevensrecords binnen opgenomen sessies, en talrijke scherm- en weergavefuncties zoals signaal bevriezen, X-as in absolute tijd vs. kloktijd, lettergrootte-aanpassing en het wisselen tussen PetCO₂ en geschatte PaCO₂.</p>
      </div>
    ),
  },
  13: {
    title: 'Module Geavanceerde Functies',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Bevat veel nuttige functies, waaronder tethering met andere gebruikers.</p>
        <p>Naast de standaardfuncties van de Basismodule biedt de Module Geavanceerde Functies talrijke extra softwarefuncties, waaronder het toevoegen van bijbehorende geschiedenisgrafieken aan live signaalschermen (bijv. ademhalingen per minuut en capnia-index), het superponeren van meerdere signalen op dezelfde grafiek (bijv. PCO₂ met HRV), geschatte arteriële PetCO₂ (PaCO₂)-biofeedback, alternatieve visuele biofeedback-opties (signaal- en achtergrondkleurwijzigingen), het maken/opslaan van geautomatiseerde taaksequenties (bijv. baseline, stressor, herstel), meerdere gemiddelde- of mediaan-digitale weergaven boven live grafieken (de Naambalk), digitale presentatie van gerelateerde signaalwaarden boven live grafieken, bijv. ademhalingen per minuut (de Corollariumbalk), een "scherm wissen"-optie, alternatieve signaal-meeteenheden (mmHg, kPa, %), Y-as-positionering (links of rechts van een grafiek), rasterlijnweergave op grafieken (JA/NEE), signaalweergaveopties (bijv. lijnen, balken), signaalkleurtoewijzing, signaal-verbergbesturing (AAN, UIT), drempelweergaveopties (bijv. kleuren en achtergrond), het opslaan van alternatieve standaard beginschermopties, <strong>en tethering met andere CapnoGO™-eigenaren</strong>, dat wil zeggen het opslaan van gegevens afkomstig van clientinstrumenten in de cloudaccounts van de behandelaar.</p>
        <p className="italic font-semibold">Tethering betekent het koppelen van uw CapnoGO™ aan de CapnoGO™ van een andere persoon. Hiervoor is de Clients-module vereist.</p>
      </div>
    ),
  },
  14: {
    title: 'Mobiele Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Beoefen CapnoLearning onderweg.</p>
        <p>Er zijn veel gebruikers die liever op hun tablets en mobiele telefoons werken dan op hun computers. Werken op een computer kan ook onhandig of zelfs onmogelijk zijn. De mobiele app werkt zowel op Android als iPhone en kan worden gedownload uit de Apple App Store of Play Store. Gegevens worden opgeslagen in de Report-module of de Management-module.</p>
        <p>Realtime bewaking, biofeedback en gegevensregistratie van de Mobiele Module omvatten ruwe PCO₂ (capnogram), PetCO₂, capnia-index, ademhalingen per minuut, en SpO₂- en HRV-fysiologie van derden <b>(alleen met de HRV-module)</b>.
        </p>
        <p>
           App-functies omvatten ademhalingstemplate-training, testprotocollen (bijv. ademhalingsfrequenties), taakuitdagingsopties, tekst- en audionotities, schermopname (snapshots), signaal- en drempelbesturingen (bijv. bevriesfunctie), instellingen voor verbale feedback, digitale uitlezingen (bijv. SpO₂), Client- en Trainer-selectie (alleen met Client- en Trainer-modules), en gegevens-uploadfunctie vanaf de CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Clients-module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Verzamel clientgegevens, tekstnotities, audionotities en snapshots. Maak rapporten.</p>
        <p>Behandelaars die ademhalingsbeoordeling en -leerdiensten aanbieden, zullen noodzakelijkerwijs sessiegegevens willen verzamelen en sessierapporten willen genereren voor specifieke clients, of in het geval van andere gebruikers — familie, vrienden en collega's. Deze module biedt deze mogelijkheid. Zonder deze module kunt u alleen gegevens registreren en informatie opslaan onder één naam (Self).</p>
        <p>U kunt Client-profielen maken en bewerken en ruwe gegevens, sessienotities, schermafbeeldingen en audionotities opslaan in uw CapnoDatabase™ Report-module. U kunt een bestaande Client selecteren of een nieuwe aanmaken, vóór of na het openen van live schermen. U kunt uw Client ook een eigen unieke database-login geven om hun eigen gegevens en rapporten te bekijken.</p>
      </div>
    ),
  },
  16: {
    title: 'E-sports-module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Volg de ademhaling (CO₂) op momenten van falen en succes tijdens het gamen. Registreer reactietijd, aandachtstijd en nauwkeurigheid.</p>
        <p>De module integreert CapnoLearning® met professionele E-sports-gaming, waaronder <em>League of Legends</em>, <em>Counter-Strike 2</em> en <em>Dota 2</em>. De module volgt CO₂ in realtime tijdens het spelen en identificeert ademhalingsgewoonten die worden veroorzaakt door specifieke gebeurtenissen (bijv. puntenverlies) die de ademhaling ernstig verstoren — dat wil zeggen hyperventilatie die resulteert in hypocapnie.</p>
        <p>Concreet meet het de effecten van hypocapnie op reactietijd, aandachtstijd en nauwkeurigheid op kritieke momenten in de games. Vervolgens biedt het gamers tools en geautomatiseerde oefeningen om disfunctionele gewoonten los te laten, de triggers van de gewoonte uit te schakelen, en nieuwe gewoonten te vestigen die de ademhaling optimaliseren en de prestaties verbeteren.</p>
        <p>Naast de hierboven genoemde prestatiemetingen kan het ook het kortetermijngeheugen en strategische besluitvorming verbeteren, evenals prestatieangst en andere belastende emoties verminderen, bijv. woede veroorzaakt door hypocapnie.</p>
        <p className="font-semibold italic text-gray-600">OPMERKING: Het CapnoGO™ E-sports-systeem bevat ook een vergrendelde versie van de Basismodule; voor het gebruik van extra modules moet de ontgrendelde versie van de Basismodule worden gekocht ($250,00).</p>
      </div>
    ),
  },
  17: {
    title: 'Groupwork-module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Werk gelijktijdig met tot zes CapnoGO-instrumenten, inclusief HRV, in workshopomgevingen.</p>
        <p>Veel behandelaars werken met clients in groepsverband. In sommige groepen delen leden hun persoonlijke ademhalingsfysiologie met elkaar en leren ze onder begeleiding van een behandelaar van elkaar, bijv. zwangere vrouwen. In andere groepen bewaken behandelaars de fysiologie van hun leden terwijl zij dezelfde uitdaging aangaan of dezelfde activiteit uitvoeren, bijv. hulpverleners en sporters. Deze module biedt live observatie van ademhalingsgedrag en HRV van maximaal zes personen tegelijk. Unieke groepswerkrapporten, zowel digitaal als grafisch, zijn dan beschikbaar in de CapnoDatabase™ (Management-module).</p>
        <p className="italic font-semibold">Deze module vereist de Clients- en Management-modules.</p>
      </div>
    ),
  },
  18: {
    title: 'HRV-module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Verbind uw CapnoSoftware en Mobiele Module met HRV-apparaten van derden. Integreer live HRV met live ademhalingsfysiologie en gegevensrapporten.</p>
        <p>Mensen wereldwijd doen aan HRV-training, waarvan ademhalingstraining een belangrijk onderdeel is, voor stress- en emotiebeheersing. De HRV-module importeert ECG- of PPG-gegevens van Bluetooth-sensorfabrikanten van derden, bijv. de Polar-band (verkrijgbaar bij Amazon), en breidt de mogelijkheden van de CapnoSoftware™ uit met uitgebreide HRV-biofeedbacktraining in combinatie met CapnoLearning®.</p>
        <p>Het integreert persoonlijke en professionele toepassingen van HRV-training met PCO₂-bewaking op computers, tablets en mobiele telefoons. Grafieken omvatten realtime hartslag van slag tot slag, amplitude van respiratoire sinusaritmie (RSA), signaalgeschiedenissen (livestreaming van gemiddelden of medianen), R-R-intervaltijden (tachogram), FFT-grafieken (spectraalanalyse), individuele frequentiebanden (VLF, LF en HF), en indices van activatie, parasympathische tonus en parasympathische reserve.</p>
        <p>Schermen omvatten meerdere grafieken van deze signalen samen met ademhalingsfysiologie, bijv. ruwe PCO₂ en PetCO₂. De app van de Mobiele Module biedt een vereenvoudigde versie van het bovenstaande.</p>
        <p className="italic font-semibold">Deze module vereist HRV-Bluetooth-apparaten van derden, bijv. de Polar-band (H9 en H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Management-module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Biedt uitgebreide praktijkbeheerfuncties voor het aanbieden van ademhalingsdiensten.</p>
        <p>De Management-module vervangt de Reports-module en biedt, in combinatie met de Client-, Trainer- en Groupwork-modules, uitgebreid beheer van personen, activiteiten en gegevens, waaronder clients, sessies, meerdere trainers, meerdere instrumenten, groepswerk, veldregistratie, instrumentverhuur, tethering aan onafhankelijke instrumenten, formulieren en het invullen ervan, geautomatiseerde rapportsamenstelling en huiswerktoewijzingen.</p>
        <p>Collega-trainers hebben hun eigen logins en kunnen hun eigen clients volgen, die ook kunnen inloggen om hun eigen sessiegegevens, rapporten van de behandelaar en ingevulde formulieren te bekijken. ADMIN (eigenaar) kan alle trainers, instrumenten, clients en sessies volgen. Deze module is toegankelijk vanuit zowel de computer-CapnoSoftware™ als de Mobiele App.</p>
        <p>Er zijn talrijke vooraf geconfigureerde sessierapporten om uit te kiezen, zowel individueel als groep, die opnieuw geconfigureerd en opgeslagen kunnen worden. Behandelaars kunnen specifieke records kiezen en deze automatisch samenstellen tot één uitgebreid rapport, bijv. sessie- en rapportnotities, sessie- en rapportsnapshots, ingevulde formulieren, numerieke gegevens, grafieken en annotaties.</p>
        <p>De CapnoDatabase™-rapportagetools in de cloud <strong>kunnen OOK worden gebruikt om dezelfde rapporten te maken met gegevens die offline op een computer staan</strong>, in plaats van in het cloudaccount.</p>
      </div>
    ),
  },
  20: {
    title: 'Spiermodule (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Integreer de CapnoSoftware met EMG-Bluetooth-sensoren van derden. Observeer live spieractiviteit tijdens CapnoLearning.</p>
        <p>De meeste biofeedback-behandelaars integreren spier- (EMG, elektromyografische) biofeedbacktraining tijdens ademhalingsbiofeedback met hun clients. Deze module importeert tot vier EMG-signalen tegelijk van EMG-Bluetooth-sensorfabrikanten van derden.</p>
        <p>Deze module breidt de mogelijkheden van de CapnoSoftware™ uit met multichannel EMG-biofeedbacktraining, gecombineerd met de ademhalingsfysiologie van de CapnoGO™ en de HRV-fysiologie van de HRV-module (indien aanwezig). Het biedt multigrafische EMG-feedbackschermen, EMG-geschiedenisgrafieken en links-rechts EMG-trainingsgrafieken. De module breidt ook de CapnoDatabase™ uit met EMG-gegevensrapporten in combinatie met ademhalingsfysiologie (en HRV, indien aanwezig).</p>
        <p className="italic font-semibold">De EMG-sensoren moeten rechtstreeks bij de fabrikant worden aangeschaft, bijv. ANR op <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Practicums-module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">De practicums uit het CapnoLearning-boek zijn geautomatiseerd voor persoonlijk leren en huiswerk voor clients.</p>
        <p>Het boek <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) beschrijft 14 practicums voor zowel zelf- als clientbeoordeling van ademhalingsgewoonten en voor CapnoLearning®. De Practicums-module brengt geautomatiseerde versies van alle 14 practicums naar de CapnoSoftware™, samen met geautomatiseerde stap-voor-stap-instructies en vragenlijsten na afloop van het practicum. Naarmate zowel practicum- als vragenlijstgegevens over herhaalde sessies worden verzameld, wordt de voortgang (of het ontbreken daarvan) zowel digitaal als grafisch weergegeven.</p>
        <p>Rapporten zijn zowel toegankelijk binnen de computersoftware zelf als in de Report- en Management-modules van de CapnoDatabase™.</p>
      </div>
    ),
  },
  22: {
    title: 'Reports-module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Levert PDF-rapporten voor alle CapnoSystems. Indien aanwezig, vervangt de Management-module de Reports-module.</p>
        <p>De Reports-module omvat vooraf geconfigureerde rapporten die kunnen worden aangepast, opgeslagen als PDF-bestanden en afgedrukt; toegang tot sessienotities, audionotities, snapshots en Zoom-opnames; talrijke grafiekbedieningen (bijv. annoteren, scrollen, zoomen), het bekijken en afdrukken van numerieke gegevenstabellen, het koppelen van grafieken, het bekijken van meerdere gegevensrecords binnen specifieke sessies en live signaal-weergave; en het maken van rapportnotities en snapshots van opgenomen gegevens om op te nemen in PDF-rapporten. Deze module is toegankelijk vanuit zowel de computer-CapnoSoftware™ als de mobiele app.</p>
      </div>
    ),
  },
  23: {
    title: 'Trainers-module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Verbindt behandelaars en hun clients, die deel worden van uw CapnoSystem.</p>
        <p>Veel behandelaars werken samen met collega's binnen dezelfde organisatie die mogelijk hetzelfde CapnoGO™-instrument gebruiken of extra instrumenten die eigendom zijn van dezelfde organisatie.</p>
        <p>Deze module biedt meerdere behandelaars (Trainers) hun eigen login binnen hetzelfde ADMIN-account (eigenaar) om met hun eigen clients te werken. Dit maakt het mogelijk om het werk van collega-behandelaars (trainers) met hun clients te volgen en te beoordelen, zoals door ADMIN vereist/gewenst kan zijn.</p>
        <p className="italic font-semibold">De Trainers-module vereist zowel de Clients-module als de Management-module.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">voor iedereen die geïnteresseerd is in zijn/haar eigen ademhaling<br />zelfbewustzijn, zelfonderzoek en zelfregulatie van de ademhaling</p>
        <div>
          <p className="font-bold underline mb-2">BEVAT:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ met één CapnoSensor™</li>
            <li>CapnoSoftware™, Computer-module (Apple- en/of pc-software)</li>
            <li>CapnoDatabase™, Report-module (met cloudaccount)</li>
            <li>Eén jaar gratis Software- &amp; Cloudabonnement</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Prijs: $995,00</p> */}
          <p className="text-gray-500 text-xs">Jaarlijks Software- &amp; Cloudabonnement: $60,00 (eerste jaar gratis)</p>
          <p className="text-gray-500 text-xs">(revisies, updates, cloudaccount)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sports',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">voor professionele en serieuze gamers<br />Prestatieverbetering - fysiek, cognitief en emotioneel</p>
        <div>
          <p className="font-bold underline mb-2">BEVAT:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ met één CapnoSensor™</li>
            <li>CapnoSoftware™, E-sports-toepassingsmodule (Apple- en/of pc-software)</li>
            <li>CapnoDatabase™, Report-module (cloudaccount)</li>
            <li>Eén jaar gratis Software- &amp; Cloudabonnement</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">OPMERKING: E-sports-klanten die extra modules aanschaffen, moeten ook de ontgrendelde Basismodule kopen.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Prijs: $995,00</p> */}
          <p className="text-gray-500 text-xs">Jaarlijks Software- &amp; Cloudabonnement: $60,00 (eerste jaar gratis)</p>
          <p className="text-gray-500 text-xs">(revisies, updates, cloudaccount)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ Advanced-systeem',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">voor zelfstandige behandelaars die<br />ademhalingsleerdiensten aan hun clients aanbieden</p>
        <div>
          <p className="font-bold underline mb-2">BEVAT:</p>
          <p>CapnoGO Basic met</p>
          <p className="font-bold italic mt-1">Vier extra modules</p>
          <ul className="space-y-1 mt-1">
            <li>Module Geavanceerde Functies (gratis)</li>
            <li>Mobiele Module</li>
            <li>Clients-module</li>
            <li>Practicums-module</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Prijs: $1.745,00</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ Professional-systeem',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">voor bedrijven die ademhalingsleerdiensten aanbieden,<br />en daarbij mensen, activiteiten en technologie beheren</p>
        <div>
          <p className="font-bold underline mb-2">BEVAT:</p>
          <p>CapnoGO Basic met</p>
          <p className="font-bold italic mt-1">ZEVEN extra modules met extra diensten</p>
          <ul className="space-y-1 mt-1">
            <li>Module Geavanceerde Functies (gratis)</li>
            <li>Mobiele Module</li>
            <li>Clients-module</li>
            <li>HRV-module</li>
            <li>Practicums-module</li>
            <li>Management-module (Database)</li>
            <li>Trainers-module</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Verlengde Garantie (twee jaar en accidentele schade)</li>
            <li>Eén jaar gratis Live Support - vier afspraken (daarna $195,00)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Prijs: $2.495,00</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Welk CapnoSystem™ — Advanced of Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>De CapnoSystem™ Professional is voor behandelaars, trainers en consultants die ademhalingsdiensten aanbieden als integraal onderdeel van hun bedrijf, bijv. prestatieadvies. Als <strong>een willekeurig aantal</strong> van de volgende kenmerken/functies op u van toepassing is, raden wij een CapnoSystem™ Professional aan.</p>
        <ul className="space-y-2">
          {[
            'Een uitgebreid systeem voor het beheren van ademhalingsdiensten lijkt ons ideaal.',
            'Wij zijn van plan meerdere instrumenten in ons bedrijf te gebruiken, bijv. in een fitnesscentrum.',
            'Meer dan één behandelaar zal de CapnoGO™ gebruiken.',
            'Wij zijn van plan gegevens in het veld te verzamelen, niet alleen ter plaatse.',
            'Clients hebben eigen logins nodig om hun gegevens en rapporten te bekijken.',
            'Wij zijn van plan CapnoGO™-instrumenten aan clients te verhuren.',
            'Het personaliseren en automatiseren van gegevensrapporten is belangrijk voor ons.',
            'Het is essentieel dat wij gegevensrapporten offline kunnen maken, niet alleen in de cloud.',
            'Ingebouwde interviewformulieren voor clients en trainers zouden nuttig voor ons zijn.',
            'Wij zullen de CapnoGO™ voor onderzoeksdoeleinden gebruiken.',
            'Multimodaal werk, d.w.z. EMG en HRV, is essentieel voor onze diensten.',
            'Groepswerk met meerdere clients en instrumenten past bij ons servicemodel.',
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
    title: 'CapnoGO™ Groepssysteem',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">voor gelijktijdige observatie van ademhalingsfysiologie<br />bij meerdere spelers tijdens groepsinteracties</p>
        <div>
          <p className="font-bold underline mb-2">BEVAT:</p>
          <p>CapnoGO Basic met</p>
          <p className="font-bold italic mt-1">Vier extra modules</p>
          <ul className="space-y-1 mt-1">
            <li>Module Geavanceerde Functies (gratis)</li>
            <li>Clients-module</li>
            <li>Group-module</li>
            <li>Management-module</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Prijs: $1.745,00, per CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">per CapnoGO™</p>
          <p className="text-gray-500 text-xs">2 tot 6 CapnoGO-instrumenten</p>
          <p className="text-gray-500 text-xs">2 tot 6 HRV-Bluetooth-sensoren (met de HRV-module)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'De CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>De CapnoSensor is een wegwerpbare microsensor. Als uw instrument niet gekalibreerd is of het CO₂-signaal niet correct wordt gelezen, gooi de sensor dan weg en vervang deze door een andere.</p>
        <p><strong>Persoonlijk gebruik:</strong> U kunt één sensor voor onbepaalde tijd voor persoonlijk gebruik gebruiken. U kunt de sensor reinigen met 70% isopropylalcohol. Gebruik hiervoor een spuitfles. Volg de instructies die bij de CapnoSensor™ worden geleverd.</p>
        <p><strong>Professioneel gebruik:</strong> Wijs een CapnoSensor™ toe aan een client. Zorg ervoor dat deze begrijpt dat het uitsluitend voor eigen gebruik is. Neem de kosten op in uw tarief, of breng deze apart in rekening. Geef of verkoop deze aan uw client. Schrijf hun naam op het zakje dat bij de CapnoSensor™ wordt geleverd. U kunt deze voor onbepaalde tijd met dezelfde client gebruiken. Gebruik NIET dezelfde CapnoSensor™ met meerdere clients.</p>
        {/* <p className="font-semibold text-brand">U kunt pakketten van vijf CapnoSensor™ kopen voor $295,00.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Meerdere Instrumenten',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Toepassingsmodules zijn onderdelen van specifieke instrumenten. Bij aankoop worden ze toegewezen aan specifieke CapnoHeadset™. Elk instrument vereist zijn eigen moduleconfiguratie.</p>
        <p><em><strong>Als u besluit extra instrumenten aan te schaffen</strong></em>, kunt u ervoor kiezen om <strong>ONAFHANKELIJKE</strong> accounts voor elk van hen op te zetten <strong>OF</strong> ze op te nemen in hetzelfde account. Als u ze in hetzelfde account opneemt, worden de gegevens van allemaal samen beheerd met dezelfde inloggegevens. Om meerdere systemen binnen hetzelfde account te configureren, configureert u elk CapnoGO-instrument met ten minste de volgende drie modules: Geavanceerde Functies, Clients en Management.</p>
        <p>Als u bijvoorbeeld een HRV-module aan één CapnoGO-systeem toevoegt, maar niet aan de andere, is HRV-werk alleen mogelijk met dat instrument. Het koppelen van twee CapnoGO™-instrumenten die zijn geconfigureerd als Advanced-systemen vereist bijvoorbeeld de aankoop van twee Management-modules, één voor elk Advanced-systeem.</p>
      </div>
    ),
  },
  33: {
    title: 'Jaarabonnementen',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Software- &amp; Cloudabonnement: $60,00</p>
          <p className="italic mb-2">Bevat de volgende diensten:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>AI-ondersteuning</li>
            <li>Software-updates</li>
            <li>Software-revisies</li>
            <li>Database-cloudaccount</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Live Support: $195,00</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Live software- en app-ondersteuning op afspraak</li>
            <li>Inclusief vier afspraken</li>
            <li className="text-red-600 font-medium">Deze dienst omvat GEEN ademhalingsconsultatie.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Verlengde Garantie',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">UPGRADES</p>
          <ul className="space-y-1">
            <li>Upgrade van Basic naar Advanced: $750,00</li>
            <li>Upgrade van Basic naar Professional: $1.500</li>
            <li>Upgrade van Advanced naar Professional: $750,00</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Pakket van vijf: $295,00 ($59,00 per stuk)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">VERLENGDE GARANTIE</p> */}
          <ul className="space-y-1">
            <li>Moet samen met de CapnoGO™ worden aangeschaft</li>
            <li>Twee jaar, $145,00</li>
            <li>Accidentele schade</li>
            <li>Exclusief de wegwerpbare CapnoSensor™</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default nl
