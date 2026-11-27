import type { CapnoDataTranslation } from '@/lib/capno-data'

// German translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const de: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Erweiterte-Funktionen-Modul',
      tagline: 'Enthält viele nützliche Funktionen, einschließlich Tethering mit anderen Nutzern.',
      paragraphs: [
        'Zusätzlich zu den Standardfunktionen des Basic-Moduls bietet das Erweiterte-Funktionen-Modul zahlreiche zusätzliche Softwarefunktionen, darunter das Hinzufügen begleitender Verlaufsgraphen zu Live-Signalbildschirmen (z. B. Atemzüge pro Minute und Kapnie-Index), die Überlagerung mehrerer Signale im selben Diagramm (z. B. PCO₂ mit HRV), geschätztes arterielles PetCO₂ (PaCO₂) Biofeedback, alternative visuelle Biofeedback-Optionen (Signal- und Hintergrundfarbänderungen), das Erstellen/Speichern automatisierter Aufgabensequenzen (z. B. Baseline, Stressor, Erholung), mehrere Mittelwert- oder Median-Digitalanzeigen über Live-Graphen (die Namensleiste), digitale Darstellung zugehöriger Signalwerte über Live-Graphen, z. B. Atemzüge pro Minute (die Zusatzleiste), eine „Bildschirm löschen"-Option, alternative Signal-Maßeinheiten (mmHg, kPa, %), Y-Achsen-Positionierung (links oder rechts eines Diagramms), Gitterlinienanzeige auf Diagrammen (JA/NEIN), Signalanzeigeoptionen (z. B. Linien, Balken), Signalfarbzuweisung, Signal-Ausblendsteuerung (EIN, AUS), Schwellenwertanzeigeoptionen (z. B. Farben und Hintergrund), das Speichern alternativer Standard-Startbildschirmoptionen sowie Tethering mit anderen CapnoGO™-Besitzern, das heißt das Speichern von Daten aus Kundeninstrumenten in den Cloud-Konten des Anwenders.',
      ],
      requires: 'Tethering bedeutet, Ihr CapnoGO™ mit dem CapnoGO™ einer anderen Person zu verbinden. Es erfordert das Clients-Modul.',
    },
    cellphone: {
      name: 'Mobiltelefon-Modul',
      tagline: 'Üben Sie CapnoLearning unterwegs.',
      paragraphs: [
        'Viele Nutzer arbeiten lieber auf Tablets und Mobiltelefonen als auf Computern. Die Arbeit an einem Computer kann zudem unpraktisch oder sogar unmöglich sein. Die Mobilapp funktioniert sowohl mit Android als auch mit iPhone und kann aus dem Apple App Store oder dem Play Store heruntergeladen werden. Daten werden entweder im Reports-Modul oder im Management-Modul gespeichert.',
        'Echtzeitüberwachung, Biofeedback und Datenerfassung des Mobiltelefon-Moduls umfassen rohes PCO₂ (Kapnogramm), PetCO₂, Kapnie-Index, Atemzüge pro Minute sowie SpO₂- und HRV-Physiologie von Drittanbietern (§nur mit HRV-Modul§).',
        'Zu den App-Funktionen gehören Atemvorlagentraining, Testprotokolle (z. B. Atemfrequenzen), Aufgaben-Challenge-Optionen, Text- und Audionotizen, Bildschirmaufnahmen (Snapshots), Signal- und Schwellenwertsteuerungen (z. B. Einfrierfunktion), Einstellungen für verbales Feedback, digitale Anzeigen (z. B. SpO₂), Client- und Trainer-Auswahl (nur mit Clients- und Trainers-Modul) sowie die Datenupload-Funktion vom CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Clients-Modul',
      tagline: 'Erfassen Sie Kundendaten, Textnotizen, Audionotizen und Screenshots. Erstellen Sie Berichte.',
      paragraphs: [
        'Anwender, die Atemanalysen und Lerndienste anbieten, möchten zwangsläufig Sitzungsdaten erfassen und Sitzungsberichte für bestimmte Kunden erstellen – oder im Fall anderer Nutzer für Familie, Freunde und Kollegen. Dieses Modul bietet genau diese Möglichkeit. Ohne es können Sie Daten nur unter einem einzigen Namen (Self) erfassen und speichern. Sie können Client-Profile erstellen und bearbeiten sowie Rohdaten, Sitzungsnotizen, Bildschirmaufnahmen und Audionotizen in Ihrem CapnoDatabase™-Reports-Modul speichern. Sie können einen bestehenden Client auswählen oder vor bzw. nach dem Aufrufen der Live-Bildschirme einen neuen Client anlegen. Sie können Ihrem Client auch einen eigenen Datenbankzugang geben, um eigene Daten und Berichte einzusehen.',
      ],
    },
    basic: {
      name: 'Computer-Modul',
      tagline: 'Enthält PC- und Apple-Software und ist bei allen CapnoSystem inbegriffen.',
      paragraphs: [
        'Das Basic-Modul umfasst Atemtestprotokolle, Aufgaben-Challenges, Live-Signal- und Verlaufsanzeigen, Anzeigeverwaltungstools, Bildschirmverwaltungstools, Signalverwaltungstools, Atemvorlagentraining, Biofeedback-Trainingsbildschirme, Bildschirm- und Diagrammaufnahmen (Snapshots), Live-Text-Notizen, Live-Audio-Notizen, das Speichern von Notizen und Snapshots in einem Desktop-Ordner (unabhängig von der Datenaufzeichnung), auditives Feedback, verbales Feedback, Hintergrundüberwachung (z. B. während der Computerarbeit), Signal-Schwellenwertverwaltung, Live-Diagrammannotation, Integration von Bluetooth-SpO₂-Sensoren von Drittanbietern, das Erstellen mehrerer Datensätze innerhalb aufgezeichneter Sitzungen sowie zahlreiche Bildschirm- und Anzeigefunktionen wie Signal einfrieren, X-Achse absolut vs. Uhrzeit, Schriftgrößenanpassung und PetCO₂-geschätztes-PaCO₂-Umschalten.',
      ],
    },
    esports: {
      name: 'E-Sports-Modul',
      tagline: 'Verfolgen Sie die Atmung (CO₂) in Momenten von Misserfolg und Erfolg beim Spielen.\nErfassen Sie Reaktionszeit, Aufmerksamkeitszeit und Genauigkeit.',
      paragraphs: [
        'Das Modul integriert CapnoLearning® mit professionellem E-Sports-Gaming, darunter League of Legends, Counter-Strike 2 und Dota 2. Das Modul verfolgt CO₂ in Echtzeit während des Spielens und identifiziert Atemgewohnheiten, die durch bestimmte Ereignisse ausgelöst werden (z. B. Punkteverlust) und die Atmung ernsthaft beeinträchtigen – also Überatmung, die zu Hypokapnie führt.',
        'Konkret misst es die Auswirkungen der Hypokapnie auf Reaktionszeit, Aufmerksamkeitszeit und Genauigkeit an kritischen Punkten im Spiel. Anschließend erhalten Gamer Werkzeuge und automatisierte Übungen, um dysfunktionale Gewohnheiten abzulegen, Auslöser zu deaktivieren und neue Gewohnheiten zu etablieren, die die Atmung optimieren und die Leistung verbessern.',
        'Neben den oben genannten Leistungsmessungen kann es auch das Kurzzeitgedächtnis und strategische Entscheidungsfindung verbessern sowie Leistungsangst und andere beeinträchtigende Emotionen reduzieren, z. B. durch Hypokapnie ausgelösten Ärger.',
      ],
      requires: 'HINWEIS: Das CapnoGO™ E-Sports-System enthält außerdem eine gesperrte Version des Basic-Moduls; die Nutzung zusätzlicher Module erfordert den Kauf der freigeschalteten Version des Basic-Moduls (250,00 $).',
    },
    groupwork: {
      name: 'Groupwork-Modul',
      tagline: 'Arbeiten Sie gleichzeitig mit bis zu sechs CapnoGO-Instrumenten,\neinschließlich HRV, in Workshop-Umgebungen.',
      paragraphs: [
        'Viele Anwender arbeiten mit Kunden in Gruppensettings. In manchen Gruppen teilen die Mitglieder ihre persönliche Atemphysiologie untereinander und lernen unter Anleitung eines Anwenders voneinander, z. B. Schwangere. In anderen Gruppen überwachen Anwender die Physiologie der Mitglieder, während diese sich derselben Herausforderung stellen oder dieselbe Aktivität ausführen, z. B. Ersthelfer und Sportler. Dieses Modul unterstützt die Live-Beobachtung von Atemverhalten und HRV für bis zu sechs Personen gleichzeitig. Einzigartige Gruppenarbeitsberichte, einschließlich digitaler und grafischer Berichte, stehen dann im CapnoDatabase™ (Management-Modul) zur Verfügung.',
      ],
      requires: 'Dieses Modul erfordert das Clients- und das Management-Modul.',
    },
    hrv: {
      name: 'HRV-Modul',
      tagline: 'Verbinden Sie Ihr CapnoSoftware und Mobiltelefon-Modul mit HRV-Geräten von Drittanbietern.\nIntegrieren Sie Live-HRV mit Live-Atemphysiologie und Datenberichten.',
      paragraphs: [
        'Weltweit betreiben Menschen HRV-Training, bei dem Atemtraining ein wichtiger Bestandteil ist, zur Stress- und Emotionsregulation. Das HRV-Modul importiert EKG- oder PPG-Daten von Bluetooth-Sensorherstellern Dritter, z. B. dem Polar-Gurt (erhältlich bei Amazon), und erweitert die Fähigkeiten von CapnoSoftware™ um umfassendes HRV-Biofeedback-Training in Kombination mit CapnoLearning®.',
        'Es integriert persönliche und professionelle Anwendungen des HRV-Trainings mit der PCO₂-Überwachung auf Computern, Tablets und Mobiltelefonen. Diagramme umfassen die Echtzeit-Herzfrequenz Schlag für Schlag, die Amplitude der respiratorischen Sinusarrhythmie (RSA), Signalverläufe (Live-Streaming von Mittelwerten oder Medianen), R-R-Intervallzeiten (Tachogramm), FFT-Grafiken (Spektralanalyse), einzelne Frequenzbänder (VLF, LF und HF) sowie Indizes für Aktivierung, parasympathischen Tonus und parasympathische Reserve.',
        'Bildschirme enthalten mehrere Diagramme dieser gleichen Signale zusammen mit der Atemphysiologie, z. B. rohes PCO₂ und PetCO₂. Die Mobiltelefon-Modul-App bietet eine vereinfachte Version des Obigen.',
      ],
      requires: 'Dieses Modul erfordert HRV-Bluetooth-Geräte von Drittanbietern, z. B. den Polar-Gurt (H9 und H10).',
    },
    management: {
      name: 'Management-Modul',
      tagline: 'Bietet umfassende Praxisverwaltungsfunktionen\nfür das Angebot von Atemdienstleistungen.',
      paragraphs: [
        'Das Management-Modul ersetzt das Reports-Modul und ermöglicht in Kombination mit dem Clients-, Trainers- und Groupwork-Modul eine umfassende Verwaltung von Personen, Aktivitäten und Daten, einschließlich Kunden, Sitzungen, mehrerer Trainer, mehrerer Instrumente, Gruppenarbeit, Feldverfolgung, Instrumentenvermietung, Tethering mit unabhängigen Instrumenten, Formularen und deren Ausfüllung, automatisierter Berichtserstellung und Hausaufgaben.',
        'Kollegiale Trainer verfügen über eigene Logins und können ihre eigenen Kunden verwalten, die sich ebenfalls einloggen können, um ihre Sitzungsdaten, Anwenderberichte und ausgefüllten Formulare einzusehen. ADMIN (Inhaber) kann alle Trainer, Instrumente, Kunden und Sitzungen verfolgen. Dieses Modul ist sowohl über die Computer-CapnoSoftware™ als auch über die Mobiltelefon-App zugänglich.',
        'Es stehen zahlreiche vorkonfigurierte Sitzungsberichte zur Auswahl, sowohl individuell als auch in Gruppen, die neu konfiguriert und gespeichert werden können. Anwender können bestimmte Datensätze auswählen und automatisch zu einem einzigen umfassenden Bericht zusammenstellen, z. B. Sitzungs- und Berichtsnotizen, Sitzungs- und Berichtsaufnahmen, ausgefüllte Formulare, numerische Daten, Diagramme und Anmerkungen. Die CapnoDatabase™-Berichtserstellungstools in der Cloud können AUCH verwendet werden, um dieselben Berichte mit Daten zu erstellen, die offline auf einem Computer statt im Cloud-Konto liegen.',
      ],
    },
    muscles: {
      name: 'Muskeln (EMG)-Modul',
      tagline: 'Integrieren Sie CapnoSoftware mit Bluetooth-EMG-Sensoren von Drittanbietern.\nBeobachten Sie Live-Muskelaktivität während des CapnoLearning.',
      paragraphs: [
        'Die meisten Biofeedback-Anwender integrieren Muskel- (EMG, elektromyographisches) Biofeedback-Training, während sie mit ihren Kunden Atem-Biofeedback durchführen. Dieses Modul importiert bis zu vier EMG-Signale gleichzeitig von Bluetooth-EMG-Sensorherstellern Dritter.',
        'Dieses Modul erweitert die Fähigkeiten von CapnoSoftware™ um mehrkanaliges EMG-Biofeedback-Training, kombiniert mit der Atemphysiologie von CapnoGO™ und der HRV-Physiologie des HRV-Moduls (falls vorhanden). Es bietet Multi-Diagramm-EMG-Feedback-Bildschirme, EMG-Verlaufsdiagramme und Links-Rechts-EMG-Trainingsdiagramme. Das Modul erweitert außerdem CapnoDatabase™ um EMG-Datenberichte in Kombination mit Atemphysiologie (und HRV, falls vorhanden).',
      ],
      requires: 'Die EMG-Sensoren müssen direkt beim Hersteller erworben werden, z. B. ANR unter www.anrcorp.com.',
    },
    practicums: {
      name: 'Practicums-Modul',
      tagline: 'Die im CapnoLearning-Buch vorgestellten Praktika sind automatisiert\nfür persönliches Lernen und Hausaufgaben für Kunden.',
      paragraphs: [
        'Das Buch CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) beschreibt 14 Praktika sowohl zur Selbst- als auch zur Kunden-Atemgewohnheitsbewertung und zum CapnoLearning®. Das Practicums-Modul bringt automatisierte Versionen aller 14 Praktika in die CapnoSoftware™, zusammen mit automatisierten Schritt-für-Schritt-Anleitungen und Fragebögen nach dem Praktikum. Da sowohl Praktikums- als auch Fragebogendaten über wiederholte Sitzungen hinweg erfasst werden, wird der Fortschritt (oder dessen Fehlen) sowohl digital als auch grafisch dargestellt.',
        'Berichte sind sowohl in der Computersoftware selbst als auch in den CapnoDatabase™ Reports- und Management-Modulen zugänglich.',
      ],
    },
    reports: {
      name: 'Reports-Modul',
      tagline: 'Bietet PDF-Berichte für alle CapnoSystem.\nFalls vorhanden, ersetzt das Management-Modul das Reports-Modul.',
      paragraphs: [
        'Das Reports-Modul umfasst vorkonfigurierte Berichte, die angepasst, als PDF-Dateien gespeichert und gedruckt werden können; Zugriff auf Sitzungsnotizen, Audionotizen, Snapshots und Zoom-Aufnahmen; zahlreiche Diagrammsteuerungen (z. B. Annotation, Scrollen, Zoomen), Anzeige und Druck numerischer Datentabellen, Diagrammverknüpfung, Anzeige mehrerer Datensätze innerhalb bestimmter Sitzungen sowie Live-Signal-Wiedergabe; sowie das Erstellen von Berichtsnotizen und Aufnahmen aufgezeichneter Daten zur Aufnahme in PDF-Berichte. Dieses Modul ist sowohl über die Computer-CapnoSoftware™ als auch über die Mobiltelefon-App zugänglich.',
      ],
    },
    trainers: {
      name: 'Trainers-Modul',
      tagline: 'Verbinden Sie Anwender und deren Kunden,\ndie Teil Ihres CapnoSystem werden.',
      paragraphs: [
        'Viele Anwender arbeiten mit Kollegen derselben Organisation, die möglicherweise dasselbe CapnoGO™-Instrument oder weitere, der gleichen Organisation gehörende Instrumente nutzen.',
        'Dieses Modul bietet mehreren Anwendern (Trainern) einen eigenen Login zum selben ADMIN-Konto (Inhaber), um mit ihren eigenen Kunden zu arbeiten. Dies ermöglicht es, die Arbeit von Kollegen-Anwendern (Trainern) mit ihren Kunden zu verfolgen und zu überprüfen, wie vom ADMIN gewünscht/gefordert.',
      ],
      requires: 'Das Trainers-Modul erfordert sowohl das Clients-Modul als auch das Management-Modul.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Für alle, die an ihrer eigenen Atmung interessiert sind –\nAtem-Selbstwahrnehmung, Selbsterkundung und Selbstregulation.',
      includes: [
        'CapnoHeadset™ mit einem CapnoSensor™',
        'CapnoSoftware™, Computer-Modul (Apple- und/oder PC-Software)',
        'CapnoDatabase™, Reports-Modul (mit Cloud-Konto)',
        'Ein Jahr kostenloses Software- & Cloud-Abonnement (danach 60,00 $)',
      ],
      subscriptions: ['Jährliches Software- & Cloud-Abonnement: 60,00 $ (erstes Jahr kostenlos)'],
    },
    esports: {
      subtitle: 'Für professionelle und ambitionierte Gamer\nLeistungsverbesserung – körperlich, kognitiv und emotional.',
      includes: [
        'CapnoHeadset™ mit einem CapnoSensor™',
        'CapnoSoftware™, E-Sports-Anwendungsmodul (Apple- und/oder PC-Software)',
        'CapnoDatabase™, Reports-Modul (Cloud-Konto)',
        'Ein Jahr kostenloses Software- & Cloud-Abonnement (danach 60,00 $)',
      ],
      subscriptions: ['Jährliches Software- & Cloud-Abonnement: 60,00 $ (erstes Jahr kostenlos)'],
      note: 'HINWEIS: E-Sports-Kunden, die zusätzliche Module kaufen, müssen auch das freigeschaltete Basic-Modul erwerben.',
    },
    advanced: {
      name: 'CapnoGO™ Advanced-System',
      subtitle: 'Für Einzelanwender, die \nAtemlerndienste für Kunden anbieten.',
      includes: [
        'CapnoGO Basic mit vier zusätzlichen Modulen:',
        '— Erweiterte-Funktionen-Modul (kostenlos)',
        '— Mobiltelefon-Modul',
        '— Clients-Modul',
        '— Practicums-Modul',
      ],
      subscriptions: ['Jährliches Software- & Cloud-Abonnement: 60,00 $ (erstes Jahr kostenlos)'],
    },
    professional: {
      name: 'CapnoGO™ Professional-System',
      subtitle: 'Für Unternehmen, die Atemlerndienste anbieten \nund dabei Personen, Aktivitäten und Technologie verwalten.',
      includes: [
        'CapnoGO Basic mit sieben zusätzlichen Modulen und Dienstleistungen:',
        '— Erweiterte-Funktionen-Modul (kostenlos)',
        '— Mobiltelefon-Modul',
        '— Clients-Modul',
        '— HRV-Modul',
        '— Practicums-Modul',
        '— Management-Modul (Datenbank)',
        '— Trainers-Modul',
        '— Erweiterte Garantie (zwei Jahre und Unfallschäden)',
      ],
      subscriptions: [
        'Jährliches Software- & Cloud-Abonnement: 60,00 $ (erstes Jahr kostenlos)',
        'Ein Jahr kostenloser Live-Tech-Support — vier Termine (danach 195,00 $)',
      ],
    },
    group: {
      name: 'CapnoGO™ Group-System',
      subtitle: 'Für die gleichzeitige Beobachtung der Atemphysiologie\nmehrerer Teilnehmer bei Gruppeninteraktionen.',
      includes: [
        'Jedes Instrument enthält:',
        'CapnoHeadset™ mit einem CapnoSensor™',
        'CapnoSoftware™, Computer-Modul + CapnoDatabase™ Reports-Modul',
        'Vier zusätzliche Module, eines davon kostenlos:',
        '— Erweiterte-Funktionen-Modul (kostenlos)',
        '— Clients-Modul',
        '— Group-Modul',
        '— Management-Modul',
      ],
      subscriptions: [
        'Jährliches Software- & Cloud-Abonnement: 60,00 $ pro Instrument (erstes Jahr kostenlos)',
        '2 bis 6 CapnoGO-Instrumente',
        '2 bis 6 HRV-Bluetooth-Sensoren (mit HRV-Modul)',
      ],
    },
  },
  professionalCriteria: [
    'Ein umfassendes System zur Verwaltung von Atemdienstleistungen klingt ideal für uns.',
    'Wir planen, mehrere Instrumente in unserem Unternehmen einzusetzen, z. B. in einem Fitnessstudio.',
    'Mehr als ein Anwender wird das CapnoGO™ nutzen.',
    'Wir planen, Daten im Feld zu erfassen, nicht nur vor Ort.',
    'Kunden benötigen eigene Logins, um ihre Daten und Berichte einzusehen.',
    'Wir planen, CapnoGO™-Instrumente an Kunden zu vermieten.',
    'Die Anpassung und Automatisierung von Datenberichten ist uns wichtig.',
    'Es ist entscheidend, dass wir Datenberichte offline erstellen können, nicht nur in der Cloud.',
    'Integrierte Interviewformulare für Kunden und Trainer wären für uns hilfreich.',
    'Wir werden das CapnoGO™ für Forschungszwecke nutzen.',
    'Multimodale Arbeit, d. h. EMG und HRV, ist für unsere Dienstleistungen grundlegend.',
    'Gruppenarbeit mit mehreren Kunden und Instrumenten passt zu unserem Dienstleistungsmodell.',
  ],
}

export default de
