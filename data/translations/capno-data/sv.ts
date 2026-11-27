import type { CapnoDataTranslation } from '@/lib/capno-data'

// Swedish translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const sv: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Avancerade funktioner-modulen',
      tagline: 'Innehåller många användbara funktioner, inklusive tethering med andra användare.',
      paragraphs: [
        'Utöver standardfunktionerna i Basic-modulen erbjuder Avancerade funktioner-modulen många ytterligare programvarufunktioner, inklusive tillägg av historikgrafer till liveskärmar för signaler (t.ex. andetag per minut och kapniaindex), överlagring av flera signaler i samma diagram (t.ex. PCO₂ med HRV), biofeedback för uppskattad arteriell PetCO₂ (PaCO₂), alternativa visuella biofeedback-alternativ (ändringar av signal- och bakgrundsfärg), skapande/sparande av automatiserade uppgiftssekvenser (t.ex. baslinje, stressfaktor, återhämtning), flera digitala visningar av medelvärden eller medianer ovanför livediagram (Namnraden), digital presentation av relaterade signalvärden ovanför livediagram, t.ex. andetag per minut (Tilläggsraden), ett alternativ för att "rensa skärmen", alternativa mätenheter för signaler (mmHg, kPa, %), positionering av Y-axeln (till vänster eller höger om ett diagram), visning av rutnätslinjer i diagram (JA/NEJ), alternativ för signalvisning (t.ex. linjer, staplar), tilldelning av signalfärg, kontroll för att dölja signal (PÅ, AV), alternativ för tröskelvisning (t.ex. färger och bakgrund), sparande av alternativa standardinställningar för startskärm samt tethering med andra CapnoGO™-ägare, det vill säga att spara data från klientinstrument i utövarens Cloud-konton.',
      ],
      requires: 'Tethering innebär att koppla din CapnoGO™ till en annan persons CapnoGO™. Det kräver Clients-modulen.',
    },
    cellphone: {
      name: 'Mobilmodulen',
      tagline: 'Öva CapnoLearning var du än är.',
      paragraphs: [
        'Många användare föredrar att arbeta på surfplattor och mobiltelefoner snarare än datorer. Att arbeta på en dator kan också vara obekvämt eller till och med omöjligt. Mobilappen fungerar med både Android och iPhone och kan laddas ner från Apple App Store eller Play Store. Data lagras antingen i Reports-modulen eller Management-modulen.',
        'Realtidsövervakning, biofeedback och dataregistrering i Mobilmodulen inkluderar rå PCO₂ (kapnogram), PetCO₂, kapniaindex, andetag per minut samt tredjeparts SpO₂- och HRV-fysiologi (§endast med HRV-modulen§).',
        'Appfunktioner inkluderar andningsmallsträning, testprotokoll (t.ex. andningsfrekvenser), utmaningsalternativ för uppgifter, text- och ljudanteckningar, skärmdumpar, signal- och tröskelkontroller (t.ex. frysfunktion), inställningar för verbal återkoppling, digitala avläsningar (t.ex. SpO₂), val av Client och Trainer (endast med Clients- och Trainers-modulerna) samt funktionen för att ladda upp data från CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Clients-modulen',
      tagline: 'Samla klientdata, textanteckningar, ljudanteckningar och skärmdumpar. Skapa rapporter.',
      paragraphs: [
        'Utövare som erbjuder andningsbedömning och inlärningstjänster kommer nödvändigtvis att vilja samla in sessionsdata och generera sessionsrapporter för specifika klienter, eller för andra användare — familj, vänner och kollegor. Denna modul ger den möjligheten. Utan den kan du bara registrera data och spara information under ett enda namn (Self). Du kan skapa och redigera Client-profiler och spara rådata, sessionsanteckningar, skärmdumpar och ljudanteckningar i din CapnoDatabase™ Reports-modul. Du kan välja en befintlig Client eller skapa en ny innan eller efter att du gått in i liveskärmarna. Du kan även ge din Client en unik databasinloggning för att se sina egna data och rapporter.',
      ],
    },
    basic: {
      name: 'Datormodulen',
      tagline: 'Innehåller PC- och Apple-programvara och medföljer alla CapnoSystem.',
      paragraphs: [
        'Basic-modulen innehåller andningstestprotokoll, uppgiftsutmaningar, live signal- och historikvisningar, verktyg för visningshantering, verktyg för skärmhantering, verktyg för signalhantering, andningsmallsträning, biofeedback-träningsskärmar, skärm- och diagrambildinsamling (skärmdumpar), textanteckningar under livesessioner, ljudanteckningar under livesessioner, sparande av anteckningar och skärmdumpar i en mapp på skrivbordet (oberoende av dataregistrering), auditiv återkoppling, verbal återkoppling, bakgrundsövervakning (t.ex. medan du arbetar på din dator), signaltröskelhantering, live diagramanteckningar, integration med tredjeparts Bluetooth SpO₂-sensorer, skapande av flera dataposter inom inspelade sessioner samt många skärm- och visningsfunktioner som att frysa signal, X-axel absolut tid vs. klocktid, justering av teckenstorlek och växling mellan PetCO₂ och uppskattad PaCO₂.',
      ],
    },
    esports: {
      name: 'E-sport-modulen',
      tagline: 'Spåra andningen (CO₂) vid ögonblick av misslyckande och framgång under spel.\nRegistrera reaktionstid, uppmärksamhetstid och precision.',
      paragraphs: [
        'Modulen integrerar CapnoLearning® med professionellt E-sport-spelande, inklusive League of Legends, Counter-Strike 2 och Dota 2. Modulen spårar CO₂ i realtid under spelande och identifierar andningsvanor som utlöses av specifika händelser (t.ex. förlorade poäng) som allvarligt äventyrar andningen — det vill säga överandning som resulterar i hypokapni.',
        'Mer specifikt mäter den effekterna av hypokapni på reaktionstid, uppmärksamhetstid och precision vid kritiska tidpunkter i spelen. Den ger sedan gamers verktyg och automatiserade övningar för att lära sig koppla bort dysfunktionella vanor, inaktivera vanetriggers och etablera nya vanor som optimerar andningen och förbättrar prestandan.',
        'Utöver de prestandamätningar som listas ovan kan den även förbättra korttidsminne och strategiskt beslutsfattande, samt minska prestationsångest och andra äventyrande känslor, t.ex. ilska utlöst av hypokapni.',
      ],
      requires: 'OBS: CapnoGO™ E-sport-systemet innehåller även en låst version av Basic-modulen; användning av ytterligare moduler kräver köp av den upplåsta versionen av Basic-modulen ($250,00).',
    },
    groupwork: {
      name: 'Groupwork-modulen',
      tagline: 'Arbeta samtidigt med upp till sex CapnoGO-instrument,\ninklusive HRV, i workshopmiljöer.',
      paragraphs: [
        'Många utövare arbetar med klienter i gruppmiljöer. I vissa grupper delar medlemmarna sin personliga andningsfysiologi med varandra och lär sig av varandra under ledning av en utövare, t.ex. gravida kvinnor. I andra grupper övervakar utövare medlemmarnas fysiologi när de möter samma utmaning eller utför samma aktivitet, t.ex. räddningspersonal och idrottare. Denna modul stöder liveobservation av andningsbeteende och HRV för upp till sex försökspersoner åt gången. Unika grupparbetsrapporter, inklusive digitala och grafiska rapporter, blir sedan tillgängliga i CapnoDatabase™ (Management-modulen).',
      ],
      requires: 'Denna modul kräver Clients- och Management-modulerna.',
    },
    hrv: {
      name: 'HRV-modulen',
      tagline: 'Koppla din CapnoSoftware och Mobilmodul till tredjeparts HRV-enheter.\nIntegrera live-HRV med live andningsfysiologi och datarapporter.',
      paragraphs: [
        'Människor världen över genomför HRV-träning, där andningsträning är en viktig del, för stress- och känslohantering. HRV-modulen importerar EKG- eller PPG-data från tredjeparts Bluetooth-sensortillverkare, t.ex. Polar-bältet (tillgängligt på Amazon), och utökar CapnoSoftware™s kapacitet till att inkludera omfattande HRV-biofeedbackträning i kombination med CapnoLearning®.',
        'Den integrerar personliga och professionella tillämpningar av HRV-träning med PCO₂-övervakning på datorer, surfplattor och mobiltelefoner. Diagrammen inkluderar realtids hjärtfrekvens slag för slag, amplitud av respiratorisk sinusarytmi (RSA), signalhistorik (liveströmning av medelvärden eller medianer), R-R-intervalltider (takogram), FFT-grafik (spektralanalys), individuella frekvensband (VLF, LF och HF) samt index för aktivering, parasympatisk tonus och parasympatisk reserv.',
        'Skärmar inkluderar flera diagram av dessa samma signaler tillsammans med andningsfysiologi, t.ex. rå PCO₂ och PetCO₂. Mobilmodulens app erbjuder en förenklad version av ovanstående.',
      ],
      requires: 'Denna modul kräver tredjeparts Bluetooth HRV-enheter, t.ex. Polar-bältet (H9 och H10).',
    },
    management: {
      name: 'Management-modulen',
      tagline: 'Ger omfattande funktioner för praktikhantering\nför att erbjuda andningstjänster.',
      paragraphs: [
        'Management-modulen ersätter Reports-modulen och möjliggör, i kombination med Clients-, Trainers- och Groupwork-modulerna, en omfattande hantering av personer, aktiviteter och data, inklusive klienter, sessioner, flera trainers, flera instrument, grupparbete, fältspårning, instrumentuthyrning, tethering till oberoende instrument, formulär och deras ifyllande, automatiserad rapportsammanställning och läxor.',
        'Kollega-trainers har egna inloggningar och kan följa sina egna klienter, som även kan logga in för att se sina sessionsdata, utövarrapporter och ifyllda formulär. ADMIN (ägaren) kan följa alla trainers, instrument, klienter och sessioner. Denna modul är tillgänglig både från dator-CapnoSoftware™ och Mobilappen.',
        'Det finns många förkonfigurerade sessionsrapporter att välja mellan, både individuella och gruppbaserade, som kan omkonfigureras och sparas. Utövare kan välja specifika poster och automatiskt sammanställa dem till en enda omfattande rapport, t.ex. sessions- och rapportanteckningar, sessions- och rapportskärmdumpar, ifyllda formulär, numeriska data, diagram och kommentarer. Verktygen för rapportskapande i CapnoDatabase™ i Cloud kan ÄVEN användas för att skapa samma rapporter med data som finns offline på en dator istället för i Cloud-kontot.',
      ],
    },
    muscles: {
      name: 'Muskel (EMG)-modulen',
      tagline: 'Integrera CapnoSoftware med tredjeparts Bluetooth EMG-sensorer.\nObservera live muskelaktivitet under CapnoLearning.',
      paragraphs: [
        'De flesta biofeedback-utövare inkluderar muskel- (EMG, elektromyografisk) biofeedbackträning samtidigt som de utför andningsbiofeedback med sina klienter. Denna modul importerar upp till fyra EMG-signaler samtidigt från tredjeparts Bluetooth EMG-sensortillverkare.',
        'Denna modul utökar CapnoSoftware™s kapacitet till att inkludera flerkanalig EMG-biofeedbackträning, kombinerad med andningsfysiologi från CapnoGO™ och HRV-fysiologi från HRV-modulen (om den finns). Den erbjuder EMG-återkopplingsskärmar med flera diagram, EMG-historikdiagram och vänster-höger EMG-träningsdiagram. Modulen utökar även CapnoDatabase™ till att inkludera EMG-datarapporter i kombination med andningsfysiologi (och HRV, om den finns).',
      ],
      requires: 'EMG-sensorerna måste köpas direkt från tillverkaren, t.ex. ANR på www.anrcorp.com.',
    },
    practicums: {
      name: 'Practicums-modulen',
      tagline: 'De praktiska övningarna som presenteras i CapnoLearning-boken är automatiserade\nför personligt lärande och läxor till klienter.',
      paragraphs: [
        'Boken CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) beskriver 14 praktiska övningar för både självutvärdering och klientutvärdering av andningsvanor, samt för CapnoLearning®. Practicums-modulen för in automatiserade versioner av alla 14 praktiska övningar i CapnoSoftware™, tillsammans med automatiserade steg-för-steg-instruktioner och frågeformulär efter övningarna. Eftersom både övnings- och frågeformulärsdata samlas in över upprepade sessioner presenteras framstegen (eller avsaknaden av dem) i både digitalt och grafiskt format.',
        'Rapporter kan nås både i själva datorprogramvaran och i CapnoDatabase™s Reports- och Management-moduler.',
      ],
    },
    reports: {
      name: 'Reports-modulen',
      tagline: 'Ger PDF-rapporter för alla CapnoSystem.\nOm den finns ersätter Management-modulen Reports-modulen.',
      paragraphs: [
        'Reports-modulen innehåller förkonfigurerade rapporter som kan anpassas, sparas som PDF-filer och skrivas ut; tillgång till sessionsanteckningar, ljudanteckningar, skärmdumpar och Zoom-inspelningar; många diagramkontroller (t.ex. kommentarer, rullning, zoom), visning och utskrift av numeriska datatabeller, diagramkoppling, visning av flera dataposter inom specifika sessioner och liveuppspelning av signal; samt att ta rapportanteckningar och skärmdumpar av registrerad data för att inkludera i PDF-rapporter. Denna modul är tillgänglig både från dator-CapnoSoftware™ och mobilappen.',
      ],
    },
    trainers: {
      name: 'Trainers-modulen',
      tagline: 'Koppla samman utövare och deras klienter,\nsom blir en del av ditt CapnoSystem.',
      paragraphs: [
        'Många utövare arbetar med kollegor inom samma organisation som kan använda samma CapnoGO™-instrument eller ytterligare instrument som ägs av samma organisation.',
        'Denna modul ger flera utövare (Trainers) egna inloggningar till samma ADMIN-konto (ägare) för att arbeta med sina egna klienter. Detta gör det möjligt att spåra och granska kollega-utövares (trainers) arbete med sina klienter efter behov/önskemål från ADMIN.',
      ],
      requires: 'Trainers-modulen kräver både Clients-modulen och Management-modulen.',
    },
  },
  systems: {
    basic: {
      subtitle: 'För alla som är intresserade av sin egen andning\nandningsmedvetenhet, självutforskning och självreglering.',
      includes: [
        'CapnoHeadset™ med en CapnoSensor™',
        'CapnoSoftware™, Datormodul (Apple- och/eller PC-programvara)',
        'CapnoDatabase™, Reports-modul (med Cloud-konto)',
        'Ett år gratis Programvaru- och Cloud-abonnemang ($60,00 därefter)',
      ],
      subscriptions: ['Årligt Programvaru- och Cloud-abonnemang: $60,00 (första året gratis)'],
    },
    esports: {
      subtitle: 'För professionella och seriösa gamers\nFörbättra prestanda - fysiskt, kognitivt och emotionellt.',
      includes: [
        'CapnoHeadset™ med en CapnoSensor™',
        'CapnoSoftware™, E-sport-applikationsmodul (Apple- och/eller PC-programvara)',
        'CapnoDatabase™, Reports-modul (Cloud-konto)',
        'Ett år gratis Programvaru- och Cloud-abonnemang ($60,00 därefter)',
      ],
      subscriptions: ['Årligt Programvaru- och Cloud-abonnemang: $60,00 (första året gratis)'],
      note: 'OBS: E-sport-kunder som köper ytterligare moduler måste även köpa den upplåsta Basic-modulen.',
    },
    advanced: {
      name: 'CapnoGO™ Advanced-system',
      subtitle: 'För enskilda utövare som erbjuder \nandningsinlärningstjänster till klienter.',
      includes: [
        'CapnoGO Basic med fyra ytterligare moduler:',
        '— Avancerade funktioner-modulen (gratis)',
        '— Mobilmodulen',
        '— Clients-modulen',
        '— Practicums-modulen',
      ],
      subscriptions: ['Årligt Programvaru- och Cloud-abonnemang: $60,00 (första året gratis)'],
    },
    professional: {
      name: 'CapnoGO™ Professional-system',
      subtitle: 'För företag som erbjuder andningsinlärningstjänster, \nsamtidigt som de hanterar personer, aktiviteter och teknik.',
      includes: [
        'CapnoGO Basic med sju ytterligare moduler och tjänster:',
        '— Avancerade funktioner-modulen (gratis)',
        '— Mobilmodulen',
        '— Clients-modulen',
        '— HRV-modulen',
        '— Practicums-modulen',
        '— Management (Databas)-modulen',
        '— Trainers-modulen',
        '— Utökad garanti (två år och oavsiktlig skada)',
      ],
      subscriptions: [
        'Årligt Programvaru- och Cloud-abonnemang: $60,00 (första året gratis)',
        'Ett år gratis Live Tech Support — fyra bokningar ($195,00 därefter)',
      ],
    },
    group: {
      name: 'CapnoGO™ Group-system',
      subtitle: 'För samtidig observation av andningsfysiologi\nhos flera deltagare under gruppinteraktioner.',
      includes: [
        'Varje instrument innehåller:',
        'CapnoHeadset™ med en CapnoSensor™',
        'CapnoSoftware™, Datormodul + CapnoDatabase™ Reports-modul',
        'Fyra ytterligare moduler, en gratis:',
        '— Avancerade funktioner-modulen (gratis)',
        '— Clients-modulen',
        '— Group-modulen',
        '— Management-modulen',
      ],
      subscriptions: [
        'Årligt Programvaru- och Cloud-abonnemang: $60,00 per instrument (första året gratis)',
        '2 till 6 CapnoGO-instrument',
        '2 till 6 HRV Bluetooth-sensorer (med HRV-modulen)',
      ],
    },
  },
  professionalCriteria: [
    'Ett omfattande system för att hantera andningstjänster verkar idealiskt för oss.',
    'Vi planerar att använda flera instrument i vår verksamhet, t.ex. på ett gym.',
    'Fler än en utövare kommer att använda CapnoGO™.',
    'Vi planerar att samla in data i fält, inte bara på plats.',
    'Klienter kommer att behöva egna inloggningar för att se sina data och rapporter.',
    'Vi planerar att hyra ut CapnoGO™-instrument till klienter.',
    'Att anpassa och automatisera datarapporter är viktigt för oss.',
    'Det är väsentligt att vi kan skapa datarapporter offline, inte bara i Cloud.',
    'Inbyggda intervjuformulär för klienter och trainers skulle vara till hjälp för oss.',
    'Vi kommer att använda CapnoGO™ för forskningssyften.',
    'Multimodalt arbete, dvs. EMG och HRV, är grundläggande för våra tjänster.',
    'Grupparbete med flera klienter och instrument passar vår tjänstemodell.',
  ],
}

export default sv
