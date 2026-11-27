import type { CapnoDataTranslation } from '@/lib/capno-data'

// Dutch translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const nl: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Geavanceerde Functies Module',
      tagline: 'Bevat veel nuttige functies, waaronder tethering met andere gebruikers.',
      paragraphs: [
        'Naast de standaardfuncties van de Computer Module biedt de Geavanceerde Functies Module talloze extra softwarefuncties, waaronder het toevoegen van bijbehorende historiekgrafieken aan live-signaalschermen (bijv. ademhalingen per minuut en capnia-index), het overlappen van meerdere signalen in dezelfde grafiek (bijv. PCO₂ met HRV), geschatte arteriële PetCO₂ (PaCO₂) biofeedback, alternatieve visuele biofeedbackopties (signaal- en achtergrondkleurwijzigingen), het maken/opslaan van geautomatiseerde taaksequenties (bijv. baseline, stressor, herstel), meerdere gemiddelde- of mediaan-digitale weergaven boven live-grafieken (de Naambalk), digitale weergave van gerelateerde signaalwaarden boven live-grafieken, bijv. ademhalingen per minuut (de Corollaire Balk), een "scherm wissen"-optie, alternatieve signaal-meeteenheden (mmHg, kPa, %), Y-as-positionering (links of rechts van een grafiek), rasterlijnweergave op grafieken (JA/NEE), signaalweergaveopties (bijv. lijnen, balken), signaalkleurtoewijzing, signaalverbergingsbesturing (AAN, UIT), drempelweergaveopties (bijv. kleuren en achtergrond), het opslaan van alternatieve standaard beginschermopties, en tethering met andere CapnoGO™-eigenaren, dat wil zeggen het opslaan van gegevens afkomstig van cliëntinstrumenten in de Cloud-accounts van de behandelaar.',
      ],
      requires: 'Tethering betekent het koppelen van uw CapnoGO™ aan de CapnoGO™ van iemand anders. Hiervoor is de Clients Module vereist.',
    },
    cellphone: {
      name: 'Mobiele Module',
      tagline: 'Beoefen CapnoLearning onderweg.',
      paragraphs: [
        'Veel gebruikers werken liever op tablets en mobiele telefoons dan op computers. Werken op een computer kan ook onhandig of zelfs onmogelijk zijn. De mobiele app werkt zowel met Android als iPhone en kan worden gedownload via de Apple App Store of de Play Store. Gegevens worden opgeslagen in de Reports Module of de Management Module.',
        'Realtime monitoring, biofeedback en gegevensregistratie van de Mobiele Module omvatten ruwe PCO₂ (capnogram), PetCO₂, capnia-index, ademhalingen per minuut, en SpO₂- en HRV-fysiologie van derden (§alleen met de HRV Module§).',
        'App-functies omvatten training met ademhalingssjablonen, testprotocollen (bijv. ademhalingsfrequenties), taakuitdagingsopties, het maken van tekst- en audionotities, schermopnames (snapshots), signaal- en drempelbesturingen (bijv. bevriesfunctie), instellingen voor verbale feedback, digitale uitlezingen (bijv. SpO₂), Client- en Trainer-selectie (alleen met de Clients- en Trainers Module), en de functie voor gegevensupload vanaf de CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Clients Module',
      tagline: 'Verzamel cliëntgegevens, tekstnotities, audionotities en schermafbeeldingen. Maak rapporten.',
      paragraphs: [
        'Behandelaars die ademhalingsbeoordelings- en leerdiensten aanbieden, willen doorgaans sessiegegevens verzamelen en sessierapporten genereren voor specifieke cliënten, of in het geval van andere gebruikers — familie, vrienden en collega\'s. Deze Module biedt deze mogelijkheid. Zonder deze module kunt u alleen gegevens registreren en informatie opslaan onder één naam (Self). U kunt Client-profielen aanmaken en bewerken en ruwe gegevens, sessienotities, schermafbeeldingen en audionotities opslaan in uw Reports Module van CapnoDatabase™. U kunt een bestaande Client selecteren of een nieuwe aanmaken voordat of nadat u naar de live-schermen gaat. U kunt uw Client ook een eigen database-login geven om hun eigen gegevens en rapporten te bekijken.',
      ],
    },
    basic: {
      name: 'Computer Module',
      tagline: 'Bevat PC- en Apple-software en wordt geleverd bij alle CapnoSystems.',
      paragraphs: [
        'De Computer Module omvat ademhalingstestprotocollen, taakuitdagingen, live-signaal- en historiekweergaven, weergavebeheertools, schermbeheertools, signaalbeheertools, training met ademhalingssjablonen, biofeedback-trainingsschermen, scherm- en grafiekafbeeldingopnames (snapshots), het maken van live-sessie-tekstnotities, het maken van live-sessie-audionotities, het opslaan van notities en snapshots in een bureaubladmap (onafhankelijk van gegevensregistratie), auditieve feedback, verbale feedback, achtergrondmonitoring (bijv. tijdens het werken op uw computer), signaaldrempelbeheer, live-grafiekannotatie, integratie van SpO₂-Bluetooth-sensoren van derden, het maken van meerdere gegevensrecords binnen opgenomen sessies, en talloze scherm- en weergavefuncties zoals signaal bevriezen, X-as absoluut vs. kloktijd, lettergrootte-aanpassing, en PetCO₂ - geschatte PaCO₂-omschakeling.',
      ],
    },
    esports: {
      name: 'E-sports Module',
      tagline: 'Volg de ademhaling (CO₂) tijdens momenten van falen en succes tijdens het gamen.\nRegistreer reactietijd, aandachtstijd en nauwkeurigheid.',
      paragraphs: [
        'De Module integreert CapnoLearning® met professionele E-sports-games, waaronder League of Legends, Counter-Strike 2 en Dota 2. De Module volgt CO₂ in realtime tijdens het spelen en identificeert ademhalingsgewoonten die worden veroorzaakt door specifieke gebeurtenissen (bijv. puntenverlies) die de ademhaling ernstig in gevaar brengen — dat wil zeggen overademing die leidt tot hypocapnie.',
        'Specifiek meet het de effecten van hypocapnie op reactietijd, aandachtstijd en nauwkeurigheid op kritieke momenten in de games. Vervolgens biedt het gamers hulpmiddelen en geautomatiseerde oefeningen om disfunctionele gewoonten af te leren, gewoontetriggers uit te schakelen en nieuwe gewoonten te ontwikkelen die de ademhaling optimaliseren en de prestaties verbeteren.',
        'Naast de hierboven genoemde prestatiemetingen kan het ook het kortetermijngeheugen en strategische besluitvorming verbeteren, en prestatieangst en andere belemmerende emoties verminderen, bijv. woede veroorzaakt door hypocapnie.',
      ],
      requires: 'LET OP: Het CapnoGO™ E-sports Systeem bevat ook een vergrendelde versie van de Computer Module; het gebruik van extra Modules vereist de aankoop van de ontgrendelde versie van de Computer Module ($250,00).',
    },
    groupwork: {
      name: 'Groupwork Module',
      tagline: 'Werk gelijktijdig met maximaal zes CapnoGO-instrumenten,\ninclusief HRV, in workshopomgevingen.',
      paragraphs: [
        'Veel behandelaars werken met cliënten in groepsverband. In sommige groepen delen leden hun persoonlijke ademhalingsfysiologie met elkaar en leren ze van elkaar onder begeleiding van een behandelaar, bijv. zwangere vrouwen. In andere groepen bewaken behandelaars de fysiologie van leden terwijl zij dezelfde uitdaging aangaan of dezelfde activiteit uitvoeren, bijv. hulpverleners en sporters. Deze module ondersteunt live-observatie van ademhalingsgedrag en HRV voor maximaal zes personen tegelijk. Unieke groepswerkrapporten, inclusief digitale en grafische rapporten, zijn dan beschikbaar in CapnoDatabase™ (Management Module).',
      ],
      requires: 'Deze Module vereist de Clients- en Management Module.',
    },
    hrv: {
      name: 'HRV Module',
      tagline: 'Koppel uw CapnoSoftware en Mobiele Module aan HRV-apparaten van derden.\nIntegreer live-HRV met live-ademhalingsfysiologie en gegevensrapporten.',
      paragraphs: [
        'Wereldwijd doen mensen aan HRV-training, waarvan ademhalingstraining een belangrijk onderdeel is, voor stress- en emotiebeheer. De HRV Module importeert ECG- of PPG-gegevens van Bluetooth-sensorfabrikanten van derden, bijv. de Polar-band (verkrijgbaar bij Amazon), en breidt de mogelijkheden van CapnoSoftware™ uit met uitgebreide HRV-biofeedbacktraining in combinatie met CapnoLearning®.',
        'Het integreert persoonlijke en professionele toepassingen van HRV-training met PCO₂-monitoring op computers, tablets en mobiele telefoons. Grafieken omvatten realtime hartslag van slag tot slag, amplitude van respiratoire sinusaritmie (RSA), signaalgeschiedenissen (live-streaming van gemiddelden of medianen), R-R-intervaltijden (tachogram), FFT-grafieken (spectrale analyse), individuele frequentiebanden (VLF, LF en HF), en indices van activatie, parasympathische tonus en parasympathische reserve.',
        'Schermen bevatten meerdere grafieken van diezelfde signalen samen met ademhalingsfysiologie, bijv. ruwe PCO₂ en PetCO₂. De app van de Mobiele Module biedt een vereenvoudigde versie van het bovenstaande.',
      ],
      requires: 'Deze Module vereist HRV-Bluetooth-apparaten van derden, bijv. de Polar-band (H9 en H10).',
    },
    management: {
      name: 'Management Module',
      tagline: 'Biedt uitgebreide praktijkbeheerfuncties\nvoor het aanbieden van ademhalingsdiensten.',
      paragraphs: [
        'De Management Module vervangt de Reports Module en biedt, in combinatie met de Clients-, Trainers- en Groupwork Module, uitgebreid beheer van mensen, activiteiten en gegevens, inclusief cliënten, sessies, meerdere trainers, meerdere instrumenten, groepswerk, veldtracking, instrumentverhuur, tethering met onafhankelijke instrumenten, formulieren en het invullen ervan, geautomatiseerde rapportsamenstelling en huiswerkopdrachten.',
        'Collega-trainers hebben hun eigen logins en kunnen hun eigen cliënten volgen, die ook kunnen inloggen om hun sessiegegevens, behandelaarrapporten en ingevulde formulieren te bekijken. ADMIN (eigenaar) kan alle trainers, instrumenten, cliënten en sessies volgen. Deze Module is toegankelijk vanuit zowel de computer-CapnoSoftware™ als de Mobiele App.',
        'Er zijn talloze voorgeconfigureerde sessierapporten beschikbaar, zowel individueel als in groep, die opnieuw geconfigureerd en opgeslagen kunnen worden. Behandelaars kunnen specifieke records selecteren en automatisch samenvoegen tot één uitgebreid rapport, bijv. sessie- en rapportnotities, sessie- en rapportopnames, ingevulde formulieren, numerieke gegevens, grafieken en annotaties. De rapportagetools van CapnoDatabase™ in de Cloud kunnen OOK worden gebruikt om dezelfde rapporten te maken met gegevens die offline op een computer staan in plaats van in het Cloud-account.',
      ],
    },
    muscles: {
      name: 'Spieren (EMG) Module',
      tagline: 'Integreer de CapnoSoftware met Bluetooth-EMG-sensoren van derden.\nObserveer live-spieractiviteit tijdens CapnoLearning.',
      paragraphs: [
        'De meeste biofeedback-behandelaars nemen spier- (EMG, elektromyografische) biofeedbacktraining op terwijl ze ademhalingsbiofeedback met hun cliënten doen. Deze Module importeert tot vier EMG-signalen tegelijk van EMG-Bluetooth-sensorfabrikanten van derden.',
        'Deze Module breidt de mogelijkheden van CapnoSoftware™ uit met multikanaals EMG-biofeedbacktraining, gecombineerd met ademhalingsfysiologie van CapnoGO™ en HRV-fysiologie van de HRV Module (indien aanwezig). Het biedt EMG-feedbackschermen met meerdere grafieken, EMG-historiekgrafieken en links-rechts EMG-trainingsgrafieken. De Module breidt ook CapnoDatabase™ uit met EMG-gegevensrapporten in combinatie met ademhalingsfysiologie (en HRV, indien aanwezig).',
      ],
      requires: 'De EMG-sensoren moeten rechtstreeks bij de fabrikant worden gekocht, bijv. ANR op www.anrcorp.com.',
    },
    practicums: {
      name: 'Practicums Module',
      tagline: 'De practica uit het boek CapnoLearning zijn geautomatiseerd\nvoor persoonlijk leren en huiswerkopdrachten voor cliënten.',
      paragraphs: [
        'Het boek CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) beschrijft 14 practica voor zowel zelf- als cliëntbeoordeling van ademhalingsgewoonten en voor CapnoLearning®. De Practicums Module brengt geautomatiseerde versies van alle 14 practica naar de CapnoSoftware™, samen met geautomatiseerde stapsgewijze instructies en vragenlijsten na afloop van het practicum. Doordat zowel practicum- als vragenlijstgegevens over herhaalde sessies worden verzameld, wordt de voortgang (of het ontbreken daarvan) zowel digitaal als grafisch weergegeven.',
        'Rapporten zijn toegankelijk zowel binnen de computersoftware zelf als in de Reports- en Management Module van CapnoDatabase™.',
      ],
    },
    reports: {
      name: 'Reports Module',
      tagline: 'Biedt PDF-rapporten voor alle CapnoSystems.\nIndien aanwezig, vervangt de Management Module de Reports Module.',
      paragraphs: [
        'De Reports Module bevat voorgeconfigureerde rapporten die kunnen worden aangepast, als PDF-bestanden opgeslagen en afgedrukt; toegang tot sessienotities, audionotities, snapshots en Zoom-opnames; talloze grafiekbedieningen (bijv. annoteren, scrollen, zoomen), weergave en afdrukken van numerieke gegevenstabellen, grafiekkoppeling, weergave van meerdere gegevensrecords binnen specifieke sessies en live-signaalweergave; en het maken van rapportnotities en opnames van opgenomen gegevens om op te nemen in PDF-rapporten. Deze Module is toegankelijk vanuit zowel de computer-CapnoSoftware™ als de mobiele app.',
      ],
    },
    trainers: {
      name: 'Trainers Module',
      tagline: 'Verbind behandelaars en hun cliënten,\ndie deel gaan uitmaken van uw CapnoSystem.',
      paragraphs: [
        'Veel behandelaars werken samen met collega\'s binnen dezelfde organisatie, die mogelijk hetzelfde CapnoGO™-instrument gebruiken of extra instrumenten die eigendom zijn van dezelfde organisatie.',
        'Deze Module biedt meerdere behandelaars (Trainers) hun eigen login op hetzelfde ADMIN-account (eigenaar) om met hun eigen cliënten te werken. Dit maakt het mogelijk om het werk van collega-behandelaars (trainers) met hun cliënten te volgen en te beoordelen, zoals vereist/gewenst door ADMIN.',
      ],
      requires: 'De Trainers Module vereist zowel de Clients Module als de Management Module.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Voor iedereen die geïnteresseerd is in de eigen ademhaling\nzelfbewustzijn, zelfonderzoek en zelfregulatie.',
      includes: [
        'CapnoHeadset™ met één CapnoSensor™',
        'CapnoSoftware™, Computer Module (Apple- en/of PC-software)',
        'CapnoDatabase™, Reports Module (met Cloud-account)',
        'Eén jaar gratis Software- en Cloud-abonnement ($60,00 daarna)',
      ],
      subscriptions: ['Jaarlijks Software- en Cloud-abonnement: $60,00 (eerste jaar gratis)'],
    },
    esports: {
      subtitle: 'Voor professionele en serieuze gamers\nPrestaties verbeteren - fysiek, cognitief en emotioneel.',
      includes: [
        'CapnoHeadset™ met één CapnoSensor™',
        'CapnoSoftware™, E-sports-toepassingsmodule (Apple- en/of PC-software)',
        'CapnoDatabase™, Reports Module (Cloud-account)',
        'Eén jaar gratis Software- en Cloud-abonnement ($60,00 daarna)',
      ],
      subscriptions: ['Jaarlijks Software- en Cloud-abonnement: $60,00 (eerste jaar gratis)'],
      note: 'LET OP: E-sports-klanten die extra modules aanschaffen, moeten ook de ontgrendelde Computer Module aanschaffen.',
    },
    advanced: {
      name: 'CapnoGO™ Advanced Systeem',
      subtitle: 'Voor zelfstandige behandelaars die \nademhalingsleerdiensten aan cliënten aanbieden.',
      includes: [
        'CapnoGO Basic met vier extra Modules:',
        '— Geavanceerde Functies Module (gratis)',
        '— Mobiele Module',
        '— Clients Module',
        '— Practicums Module',
      ],
      subscriptions: ['Jaarlijks Software- en Cloud-abonnement: $60,00 (eerste jaar gratis)'],
    },
    professional: {
      name: 'CapnoGO™ Professional Systeem',
      subtitle: 'Voor bedrijven die ademhalingsleerdiensten aanbieden, \nterwijl ze mensen, activiteiten en technologie beheren.',
      includes: [
        'CapnoGO Basic met zeven extra Modules en diensten:',
        '— Geavanceerde Functies Module (gratis)',
        '— Mobiele Module',
        '— Clients Module',
        '— HRV Module',
        '— Practicums Module',
        '— Management (Database) Module',
        '— Trainers Module',
        '— Uitgebreide Garantie (twee jaar en accidentele schade)',
      ],
      subscriptions: [
        'Jaarlijks Software- en Cloud-abonnement: $60,00 (eerste jaar gratis)',
        'Eén jaar gratis Live Tech Support — vier afspraken ($195,00 daarna)',
      ],
    },
    group: {
      name: 'CapnoGO™ Group Systeem',
      subtitle: 'Voor gelijktijdige observatie van ademhalingsfysiologie\nbij meerdere deelnemers tijdens groepsinteracties.',
      includes: [
        'Elk instrument bevat:',
        'CapnoHeadset™ met één CapnoSensor™',
        'CapnoSoftware™, Computer Module + CapnoDatabase™ Reports Module',
        'Vier extra Modules, één gratis:',
        '— Geavanceerde Functies Module (gratis)',
        '— Clients Module',
        '— Group Module',
        '— Management Module',
      ],
      subscriptions: [
        'Jaarlijks Software- en Cloud-abonnement: $60,00 per instrument (eerste jaar gratis)',
        '2 tot 6 CapnoGO-instrumenten',
        '2 tot 6 HRV-Bluetooth-sensoren (met de HRV Module)',
      ],
    },
  },
  professionalCriteria: [
    'Een uitgebreid systeem voor het beheren van ademhalingsdiensten lijkt ons ideaal.',
    'We zijn van plan meerdere instrumenten in ons bedrijf te gebruiken, bijv. in een fitnesscentrum.',
    'Meer dan één behandelaar zal de CapnoGO™ gebruiken.',
    'We zijn van plan gegevens in het veld te verzamelen, niet alleen ter plaatse.',
    'Cliënten hebben eigen logins nodig om hun gegevens en rapporten te bekijken.',
    'We zijn van plan CapnoGO™-instrumenten aan cliënten te verhuren.',
    'Het aanpassen en automatiseren van gegevensrapporten is belangrijk voor ons.',
    'Het is essentieel dat we gegevensrapporten offline kunnen maken, niet alleen in de Cloud.',
    'Ingebouwde interviewformulieren voor cliënten en trainers zouden nuttig voor ons zijn.',
    'We gaan de CapnoGO™ voor onderzoeksdoeleinden gebruiken.',
    'Multimodaal werk, d.w.z. EMG en HRV, is essentieel voor onze diensten.',
    'Groepswerk met meerdere cliënten en instrumenten past bij ons dienstverleningsmodel.',
  ],
}

export default nl
