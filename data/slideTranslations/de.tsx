import type { SlideData } from '../slides'

// German slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const de: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Das <strong className="text-brand">CapnoHeadset™</strong> sieht cool aus. Es ist ein Lerngerät für die Leistungsoptimierung, das so aussieht und funktioniert. Es ist leicht (28 g) und bequem. Es sitzt auf den Ohren und legt sich um den Hinterkopf.</p>
        <p>Es verbindet sich mit seinem unkompliziert abnehmbaren <strong className="text-brand">CapnoSensor™</strong> (einem Mikro-CO₂-Sensor mit Mikroelektronik), der bequem an der Nase klippt. Zusammen übertragen sie Echtzeitdaten zur sofortigen Anzeige und Analyse auf Computern, Tablets und Mobiltelefonen, und <em><strong>sie erfassen und speichern die Daten auch unabhängig von externen Geräten für das spätere Hochladen.</strong></em> Dieser CapnoSensor™ verbindet sich mit dem CapnoHeadset™ über ein schmales, flexibles, durchscheinendes Flachkabel per Magnet und ist bei Bedarf oder Wunsch in Sekunden auswechselbar.</p>
        <p>Es gibt keine Verbrauchsmaterialien (z. B. Kanülen), obwohl Sie CapnoSensor™ aus beliebigem Grund jederzeit austauschen können, z. B. um sie bestimmten Personen zuzuweisen. Diese Sensoren erfordern keine manuelle Nullpunktkalibrierung. Wasser und Partikel sind nie ein Problem. Eine CO₂-Kalibrierung ist nicht erforderlich; im Zweifel einfach den CapnoSensor™ austauschen.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Die CapnoSoftware™ läuft auf PC- und Apple-Computern. Ihr App-Modul läuft auf Mobiltelefonen (Android und iPhone) und Tablets (einschließlich iPad).</p>
        <p>Wie an anderer Stelle beschrieben, ist die CapnoSoftware modular aufgebaut. Sie besteht aus Software-Anwendungs-<strong className="text-brand">MODULEN</strong>, die Atemlernsysteme, die <strong className="text-brand">CapnoSystems</strong>, bilden, die Benutzer nach ihren Vorlieben anpassen oder in empfohlenen Konfigurationen erwerben können.</p>
        <p>Sie umfasst zahlreiche Feedback-Bildschirme der Atemphysiologie in unmittelbarer Echtzeit, einschließlich Roh-PCO₂, Kapnogramm-Grafik, endexspiratorisches CO₂ (PetCO₂), Atemfrequenz, Kapnie-Index (CO₂-Defizitindex), Keuchen, Luftanhalten und abgebrochene Atemzüge.</p>
        <p><em><strong>Sie verwaltet gleichzeitig bis zu sechs unabhängige CapnoHeadset™- und HRV-Geräte</strong></em> für Gruppenarbeit (mit dem Groupwork-Modul).</p>
        <p><em><strong>Sie verbindet sich automatisch mit tragbaren Bluetooth-Geräten von Drittanbietern für HRV, EMG und SpO₂</strong></em>, zeigt sie an, integriert und zeichnet deren Signalausgaben zusammen mit Live- und aufgezeichneten CapnoGO™-Atemdaten auf.</p>
        <p><strong>HILFE:</strong> Lesen Sie <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), sehen Sie sich die zahlreichen im Software verfügbaren Video-Tutorials an, studieren Sie das ausführliche Handbuch, lassen Sie sich von unserer KI Antworten zu Bedienung und Funktionen der Software geben, und abonnieren Sie unsere Live-Beratungsdienste für Software-Support.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Die CapnoDatabase™ besteht aus zwei (sich gegenseitig ausschließenden) umfassenden, HIPAA-konformen Cloud-basierten Datenbanksystemen:</p>
        <p><strong>(1) das grundlegende Report-Modul für:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Anzeigen von Datenberichten</li>
          <li>Bearbeiten von Datenberichten</li>
          <li>Herunterladen von Berichten</li>
          <li>Drucken von Datenberichten</li>
        </ul>
        <p><strong>(2) das umfassende Management-Modul für:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Erstellen, Anzeigen, Herunterladen, Zusammenstellen und Drucken von Berichten</li>
          <li>Verwalten und Nachverfolgen mehrerer Trainer und ihrer Clients</li>
          <li>Nachverfolgen mehrerer Instrumente und Details des Vermietungsgeschäfts</li>
          <li>Datenberichte zur Gruppenarbeit</li>
          <li>Ausfüllen, Speichern, Hochladen, Herunterladen und Drucken von Sitzungsformularen</li>
          <li>unabhängiger CLIENT-Login für den Zugriff auf Daten, Berichte und Formulare</li>
          <li>unabhängiger TRAINER-Login für den Zugriff auf Daten, Berichte und Formulare</li>
          <li>Offline-Datenanalyse- und Berichtserstellungstools</li>
          <li>zahlreiche Funktionen zur Bearbeitung von Datenberichten</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Basismodul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Enthält Software für PC und Apple und ist in allen CapnoSystems enthalten.</p>
        <p>Das Basismodul umfasst Atemtestprotokolle, Aufgabenherausforderungen, Live-Signal- und Verlaufsanzeigen, Anzeigeverwaltungstools, Bildschirmverwaltungstools, Signalverwaltungstools, Atemvorlagentraining, Biofeedback-Trainingsbildschirme, Bildschirm- und Diagrammbilderfassung (Schnappschüsse), Text-Notizen während Live-Sitzungen, Audio-Notizen während Live-Sitzungen, Speichern von Notizen und Schnappschüssen in einem Desktop-Ordner (unabhängig von der Datenaufzeichnung), akustisches Feedback, verbales Feedback, Hintergrundüberwachung (z. B. während der Arbeit am Computer), Signal-Schwellenwertverwaltung, Live-Grafikannotation, Integration von Bluetooth-SpO₂-Sensoren von Drittanbietern, Erstellung mehrerer Datensätze innerhalb aufgezeichneter Sitzungen sowie zahlreiche Bildschirm- und Anzeigefunktionen wie Signal einfrieren, X-Achse in absoluter Zeit vs. Uhrzeit, Schriftgrößenanpassung und Umschaltung zwischen PetCO₂ und geschätztem PaCO₂.</p>
      </div>
    ),
  },
  13: {
    title: 'Modul Erweiterte Funktionen',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Enthält viele nützliche Funktionen, einschließlich Tethering mit anderen Nutzern.</p>
        <p>Zusätzlich zu den Standardfunktionen des Basismoduls bietet das Modul Erweiterte Funktionen zahlreiche zusätzliche Softwarefunktionen, darunter das Hinzufügen begleitender Verlaufsdiagramme zu Live-Signalbildschirmen (z. B. Atemzüge pro Minute und Kapnie-Index), die Überlagerung mehrerer Signale im selben Diagramm (z. B. PCO₂ mit HRV), geschätztes arterielles PetCO₂ (PaCO₂)-Biofeedback, alternative visuelle Biofeedback-Optionen (Signal- und Hintergrundfarbwechsel), das Erstellen/Speichern automatisierter Aufgabensequenzen (z. B. Baseline, Stressor, Erholung), mehrere Mittelwert- oder Median-Digitalanzeigen über Live-Diagrammen (die Namensleiste), digitale Darstellung verwandter Signalwerte über Live-Diagrammen, z. B. Atemzüge pro Minute (die Korollarleiste), eine „Bildschirm löschen"-Option, alternative Signal-Maßeinheiten (mmHg, kPa, %), Y-Achsen-Positionierung (links oder rechts im Diagramm), Gitternetzliniendarstellung in Diagrammen (JA/NEIN), Signal-Anzeigeoptionen (z. B. Linien, Balken), Signalfarbenzuordnung, Signalausblendungssteuerung (EIN, AUS), Schwellenwert-Anzeigeoptionen (z. B. Farben und Hintergrund), das Speichern alternativer Standard-Startbildschirmoptionen <strong>und Tethering mit anderen CapnoGO™-Besitzern</strong>, d. h. das Speichern von Daten aus den Instrumenten der Clients in den Cloud-Konten der Fachkraft.</p>
        <p className="italic font-semibold">Tethering bedeutet, Ihr CapnoGO™ mit dem CapnoGO™ einer anderen Person zu verknüpfen. Es erfordert das Clients-Modul.</p>
      </div>
    ),
  },
  14: {
    title: 'Mobilfunkmodul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Betreiben Sie CapnoLearning unterwegs.</p>
        <p>Viele Benutzer arbeiten lieber auf ihren Tablets und Mobiltelefonen als auf ihren Computern. Die Arbeit an einem Computer kann auch unpraktisch oder sogar unmöglich sein. Die Mobil-App funktioniert sowohl mit Android als auch mit iPhone und kann aus dem Apple App Store oder dem Play Store heruntergeladen werden. Daten werden entweder im Report-Modul oder im Management-Modul gespeichert.</p>
        <p>Die Echtzeitüberwachung, das Biofeedback und die Datenaufzeichnung des Mobilfunkmoduls umfassen Roh-PCO₂ (Kapnogramm), PetCO₂, Kapnie-Index, Atemzüge pro Minute sowie SpO₂- und HRV-Physiologie von Drittanbietern <b>(nur mit HRV-Modul)</b>.
        </p>
        <p>
           Zu den App-Funktionen gehören Atemvorlagentraining, Testprotokolle (z. B. Atemfrequenzen), Aufgabenherausforderungsoptionen, Text- und Audio-Notizen, Bildschirmerfassung (Schnappschüsse), Signal- und Schwellenwertsteuerungen (z. B. Einfrierfunktion), verbale Feedback-Einstellungen, digitale Anzeigen (z. B. SpO₂), Client- und Trainer-Auswahl (nur mit Client- und Trainer-Modulen) sowie die Funktion zum Hochladen von Daten vom CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Clients-Modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Sammeln Sie Client-Daten, Text-Notizen, Audio-Notizen und Schnappschüsse. Erstellen Sie Berichte.</p>
        <p>Fachkräfte, die Atembewertungs- und Lerndienste anbieten, möchten zwangsläufig Sitzungsdaten sammeln und Sitzungsberichte für bestimmte Clients erstellen, oder im Falle anderer Benutzer — Familie, Freunde und Kollegen. Dieses Modul bietet diese Möglichkeit. Ohne es können Sie Daten nur unter einem Namen (Self) aufzeichnen und Informationen speichern.</p>
        <p>Sie können Client-Profile erstellen und bearbeiten und Rohdaten, Sitzungsnotizen, Bildschirmschnappschüsse und Audio-Notizen in Ihrem CapnoDatabase™-Report-Modul speichern. Sie können einen vorhandenen Client auswählen oder vor oder nach dem Betreten von Live-Bildschirmen einen neuen erstellen. Sie können Ihrem Client auch einen eigenen, individuellen Datenbank-Login geben, um seine eigenen Daten und Berichte einzusehen.</p>
      </div>
    ),
  },
  16: {
    title: 'E-Sports-Modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Verfolgen Sie die Atmung (CO₂) in Momenten des Scheiterns und Erfolgs beim Spielen. Erfassen Sie Reaktionszeit, Aufmerksamkeitszeit und Genauigkeit.</p>
        <p>Das Modul integriert CapnoLearning® mit professionellem E-Sports-Gaming, einschließlich <em>League of Legends</em>, <em>Counter-Strike 2</em> und <em>Dota 2</em>. Das Modul verfolgt CO₂ in Echtzeit während des Spielens und identifiziert Atemgewohnheiten, die durch bestimmte Ereignisse ausgelöst werden (z. B. Punkteverlust), die die Atmung ernsthaft beeinträchtigen — also Überatmung, die zu Hypokapnie führt.</p>
        <p>Konkret misst es die Auswirkungen der Hypokapnie auf Reaktionszeit, Aufmerksamkeitszeit und Genauigkeit an kritischen Punkten der Spiele. Anschließend stellt es Spielern Werkzeuge und automatisierte Übungen zur Verfügung, um dysfunktionale Gewohnheiten abzubauen, die Auslöser der Gewohnheit zu deaktivieren und neue Gewohnheiten zu etablieren, die die Atmung optimieren und die Leistung verbessern.</p>
        <p>Neben den oben genannten Leistungsmessungen kann es auch das Kurzzeitgedächtnis und die strategische Entscheidungsfindung verbessern sowie Leistungsangst und andere beeinträchtigende Emotionen reduzieren, z. B. durch Hypokapnie ausgelöste Wut.</p>
        <p className="font-semibold italic text-gray-600">HINWEIS: Das CapnoGO™ E-Sports-System enthält auch eine gesperrte Version des Basismoduls; die Nutzung zusätzlicher Module erfordert den Kauf der entsperrten Version des Basismoduls (250,00 $).</p>
      </div>
    ),
  },
  17: {
    title: 'Groupwork-Modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Arbeiten Sie gleichzeitig mit bis zu sechs CapnoGO-Instrumenten, einschließlich HRV, in Workshop-Umgebungen.</p>
        <p>Viele Fachkräfte arbeiten mit Clients in Gruppensettings. In manchen Gruppen teilen die Mitglieder ihre persönliche Atemphysiologie miteinander und lernen unter Anleitung einer Fachkraft voneinander, z. B. schwangere Frauen. In anderen Gruppen überwachen Fachkräfte die Physiologie ihrer Mitglieder, während diese dieselbe Herausforderung bewältigen oder dieselbe Aktivität ausführen, z. B. Ersthelfer und Sportler. Dieses Modul ermöglicht die Live-Beobachtung des Atemverhaltens und der HRV von bis zu sechs Personen gleichzeitig. Einzigartige Gruppenarbeitsberichte, sowohl digital als auch grafisch, sind dann in der CapnoDatabase™ (Management-Modul) verfügbar.</p>
        <p className="italic font-semibold">Dieses Modul erfordert die Module Clients und Management.</p>
      </div>
    ),
  },
  18: {
    title: 'HRV-Modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Verbinden Sie Ihre CapnoSoftware und Ihr Mobilfunkmodul mit HRV-Geräten von Drittanbietern. Integrieren Sie live HRV mit live Atemphysiologie und Datenberichten.</p>
        <p>Menschen weltweit betreiben HRV-Training, bei dem Atemtraining ein wichtiger Bestandteil ist, zur Stress- und Emotionsbewältigung. Das HRV-Modul importiert EKG- oder PPG-Daten von Bluetooth-Sensorherstellern von Drittanbietern, z. B. dem Polar-Brustgurt (erhältlich bei Amazon), und erweitert die Fähigkeiten der CapnoSoftware™ um umfassendes HRV-Biofeedback-Training in Kombination mit CapnoLearning®.</p>
        <p>Es integriert persönliche und berufliche Anwendungen des HRV-Trainings mit PCO₂-Überwachung auf Computern, Tablets und Mobiltelefonen. Zu den Diagrammen gehören die Herzfrequenz in Echtzeit von Schlag zu Schlag, die Amplitude der respiratorischen Sinusarrhythmie (RSA), Signalverläufe (Live-Streaming von Mittelwerten oder Medianen), R-R-Intervallzeiten (Tachogramm), FFT-Grafiken (Spektralanalyse), einzelne Frequenzbänder (VLF, LF und HF) sowie Indizes für Aktivierung, parasympathischen Tonus und parasympathische Reserve.</p>
        <p>Die Bildschirme enthalten mehrere Diagramme dieser Signale zusammen mit der Atemphysiologie, z. B. Roh-PCO₂ und PetCO₂. Die App des Mobilfunkmoduls bietet eine vereinfachte Version des oben Genannten.</p>
        <p className="italic font-semibold">Dieses Modul erfordert HRV-Bluetooth-Geräte von Drittanbietern, z. B. den Polar-Brustgurt (H9 und H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Management-Modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Bietet umfassende Praxisverwaltungsfunktionen für die Bereitstellung von Atemdiensten.</p>
        <p>Das Management-Modul ersetzt das Reports-Modul und bietet in Kombination mit den Modulen Client, Trainer und Groupwork eine umfassende Verwaltung von Personen, Aktivitäten und Daten, einschließlich Clients, Sitzungen, mehreren Trainern, mehreren Instrumenten, Gruppenarbeit, Verfolgung im Feld, Instrumentenvermietung, Tethering an unabhängige Instrumente, Formulare und deren Ausfüllung, automatisierte Berichtszusammenstellung und Hausaufgabenzuweisungen.</p>
        <p>Kollegen-Trainer haben ihre eigenen Logins und können ihre eigenen Clients verfolgen, die sich ebenfalls einloggen können, um ihre eigenen Sitzungsdaten, Berichte der Fachkraft und ausgefüllten Formulare einzusehen. ADMIN (Inhaber) kann alle Trainer, Instrumente, Clients und Sitzungen verfolgen. Dieses Modul ist sowohl über die Computer-CapnoSoftware™ als auch über die Mobil-App zugänglich.</p>
        <p>Es gibt zahlreiche vorkonfigurierte Sitzungsberichte zur Auswahl, sowohl individuell als auch für Gruppen, die neu konfiguriert und gespeichert werden können. Fachkräfte können bestimmte Datensätze auswählen und automatisch zu einem einzigen umfassenden Bericht zusammenstellen, z. B. Sitzungs- und Berichtsnotizen, Sitzungs- und Berichtsschnappschüsse, ausgefüllte Formulare, numerische Daten, Diagramme und Anmerkungen.</p>
        <p>Die CapnoDatabase™-Berichtserstellungstools in der Cloud <strong>können AUCH verwendet werden, um dieselben Berichte mit offline auf einem Computer befindlichen Daten zu erstellen</strong>, anstatt im Cloud-Konto.</p>
      </div>
    ),
  },
  20: {
    title: 'Muskelmodul (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Integrieren Sie die CapnoSoftware mit Bluetooth-EMG-Sensoren von Drittanbietern. Beobachten Sie die Muskelaktivität live während des CapnoLearning.</p>
        <p>Die meisten Biofeedback-Fachkräfte integrieren Muskel-Biofeedback-Training (EMG, elektromyografisch) während des Atem-Biofeedbacks mit ihren Clients. Dieses Modul importiert gleichzeitig bis zu vier EMG-Signale von Bluetooth-EMG-Sensorherstellern von Drittanbietern.</p>
        <p>Dieses Modul erweitert die Fähigkeiten der CapnoSoftware™ um mehrkanaliges EMG-Biofeedback-Training, kombiniert mit der Atemphysiologie des CapnoGO™ und der HRV-Physiologie des HRV-Moduls (falls vorhanden). Es bietet Multigrafik-EMG-Feedback-Bildschirme, EMG-Verlaufsdiagramme und Links-Rechts-EMG-Trainingsdiagramme. Das Modul erweitert außerdem die CapnoDatabase™ um EMG-Datenberichte in Kombination mit der Atemphysiologie (und HRV, falls vorhanden).</p>
        <p className="italic font-semibold">Die EMG-Sensoren müssen direkt beim Hersteller erworben werden, z. B. ANR unter <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Practicums-Modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Die im CapnoLearning-Buch vorgestellten Übungen sind für das persönliche Lernen und Hausaufgaben für Clients automatisiert.</p>
        <p>Das Buch <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) beschreibt 14 Übungen (Practicums) sowohl zur Selbst- als auch zur Client-Bewertung von Atemgewohnheiten und für CapnoLearning®. Das Practicums-Modul bringt automatisierte Versionen aller 14 Practicums in die CapnoSoftware™, zusammen mit automatisierten Schritt-für-Schritt-Anleitungen und Fragebögen nach dem Practicum. Da sowohl Practicum- als auch Fragebogendaten über wiederholte Sitzungen hinweg gesammelt werden, wird der Fortschritt (oder das Fehlen davon) sowohl digital als auch grafisch dargestellt.</p>
        <p>Berichte sind sowohl in der Computersoftware selbst als auch in den Report- und Management-Modulen der CapnoDatabase™ zugänglich.</p>
      </div>
    ),
  },
  22: {
    title: 'Reports-Modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Es liefert PDF-Berichte für alle CapnoSystems. Falls vorhanden, ersetzt das Management-Modul das Reports-Modul.</p>
        <p>Das Reports-Modul umfasst vorkonfigurierte Berichte, die angepasst, als PDF-Dateien gespeichert und gedruckt werden können; Zugriff auf Sitzungsnotizen, Audio-Notizen, Schnappschüsse und Zoom-Aufzeichnungen; zahlreiche Diagrammsteuerungen (z. B. Annotieren, Scrollen, Zoomen), Anzeigen und Drucken numerischer Datentabellen, Verknüpfen von Diagrammen, Anzeigen mehrerer Datensätze innerhalb bestimmter Sitzungen und Live-Signal-Wiedergabe; sowie das Anlegen von Berichtsnotizen und Schnappschüssen aufgezeichneter Daten zur Aufnahme in PDF-Berichte. Dieses Modul ist sowohl über die Computer-CapnoSoftware™ als auch über die Mobil-App zugänglich.</p>
      </div>
    ),
  },
  23: {
    title: 'Trainer-Modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Verbindet Fachkräfte und ihre Clients, die Teil Ihres CapnoSystems werden.</p>
        <p>Viele Fachkräfte arbeiten mit Kollegen derselben Organisation zusammen, die möglicherweise dasselbe CapnoGO™-Instrument oder zusätzliche Instrumente derselben Organisation nutzen.</p>
        <p>Dieses Modul bietet mehreren Fachkräften (Trainern) ihren eigenen Login zum selben ADMIN-Konto (Inhaber), um mit ihren eigenen Clients zu arbeiten. Dies ermöglicht es, die Arbeit von Kollegen-Fachkräften (Trainern) mit ihren Clients zu verfolgen und zu überprüfen, wie es vom ADMIN gefordert/gewünscht sein kann.</p>
        <p className="italic font-semibold">Das Trainer-Modul erfordert sowohl das Clients-Modul als auch das Management-Modul.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">für jeden, der an seiner eigenen Atmung interessiert ist<br />Selbstwahrnehmung, Selbsterkundung und Selbstregulation der Atmung</p>
        <div>
          <p className="font-bold underline mb-2">ENTHÄLT:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ mit einem CapnoSensor™</li>
            <li>CapnoSoftware™, Computer-Modul (Apple- und/oder PC-Software)</li>
            <li>CapnoDatabase™, Report-Modul (mit Cloud-Konto)</li>
            <li>Ein Jahr kostenloses Software- &amp; Cloud-Abonnement</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preis: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Jährliches Software- &amp; Cloud-Abonnement: 60,00 $ (erstes Jahr kostenlos)</p>
          <p className="text-gray-500 text-xs">(Überarbeitungen, Aktualisierungen, Cloud-Konto)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-Sports',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">für professionelle und ambitionierte Gamer<br />Leistungsverbesserung - physisch, kognitiv und emotional</p>
        <div>
          <p className="font-bold underline mb-2">ENTHÄLT:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ mit einem CapnoSensor™</li>
            <li>CapnoSoftware™, E-Sports-Anwendungsmodul (Apple- und/oder PC-Software)</li>
            <li>CapnoDatabase™, Report-Modul (Cloud-Konto)</li>
            <li>Ein Jahr kostenloses Software- &amp; Cloud-Abonnement</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">HINWEIS: E-Sports-Kunden, die zusätzliche Module erwerben, müssen auch das entsperrte Basismodul kaufen.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preis: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Jährliches Software- &amp; Cloud-Abonnement: 60,00 $ (erstes Jahr kostenlos)</p>
          <p className="text-gray-500 text-xs">(Überarbeitungen, Aktualisierungen, Cloud-Konto)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ Advanced-System',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">für Einzelpraktiker, die<br />Atem-Lerndienste für Clients anbieten</p>
        <div>
          <p className="font-bold underline mb-2">ENTHÄLT:</p>
          <p>CapnoGO Basic mit</p>
          <p className="font-bold italic mt-1">Vier zusätzlichen Modulen</p>
          <ul className="space-y-1 mt-1">
            <li>Modul Erweiterte Funktionen (kostenlos)</li>
            <li>Mobilfunkmodul</li>
            <li>Clients-Modul</li>
            <li>Practicums-Modul</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preis: 1.745,00 $</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ Professional-System',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">für Unternehmen, die Atem-Lerndienste anbieten,<br />und dabei Personen, Aktivitäten und Technologie verwalten</p>
        <div>
          <p className="font-bold underline mb-2">ENTHÄLT:</p>
          <p>CapnoGO Basic mit</p>
          <p className="font-bold italic mt-1">SIEBEN zusätzlichen Modulen mit zusätzlichen Diensten</p>
          <ul className="space-y-1 mt-1">
            <li>Modul Erweiterte Funktionen (kostenlos)</li>
            <li>Mobilfunkmodul</li>
            <li>Clients-Modul</li>
            <li>HRV-Modul</li>
            <li>Practicums-Modul</li>
            <li>Management-Modul (Datenbank)</li>
            <li>Trainer-Modul</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Erweiterte Garantie (zwei Jahre und Unfallschäden)</li>
            <li>Ein Jahr kostenloser Live-Support - vier Termine (danach 195,00 $)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preis: 2.495,00 $</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Welches CapnoSystem™ — Advanced oder Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Das CapnoSystem™ Professional ist für Fachkräfte, Trainer und Berater gedacht, die Atemdienste als integralen Bestandteil ihres Geschäfts anbieten, z. B. Leistungsberatung. Wenn <strong>eine beliebige Anzahl</strong> der folgenden Merkmale/Funktionen auf Sie zutrifft, empfehlen wir ein CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
          {[
            'Ein umfassendes System zur Verwaltung von Atemdiensten klingt ideal für uns.',
            'Wir planen, mehrere Instrumente in unserem Geschäft einzusetzen, z. B. in einem Fitnessstudio.',
            'Mehr als eine Fachkraft wird das CapnoGO™ nutzen.',
            'Wir planen, Daten im Feld zu sammeln, nicht nur vor Ort.',
            'Clients benötigen eigene Logins, um ihre Daten und Berichte einzusehen.',
            'Wir planen, CapnoGO™-Instrumente an Clients zu vermieten.',
            'Datenberichte anzupassen und zu automatisieren ist uns wichtig.',
            'Es ist wichtig, dass wir Datenberichte offline erstellen können, nicht nur in der Cloud.',
            'Integrierte Interviewformulare für Clients und Trainer wären für uns hilfreich.',
            'Wir werden das CapnoGO™ zu Forschungszwecken nutzen.',
            'Multimodale Arbeit, d. h. EMG und HRV, ist grundlegend für unsere Dienste.',
            'Gruppenarbeit mit mehreren Clients und Instrumenten passt zu unserem Servicemodell.',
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
    title: 'CapnoGO™ Group-System',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">für die gleichzeitige Beobachtung der Atemphysiologie<br />bei mehreren Spielern während Gruppeninteraktionen</p>
        <div>
          <p className="font-bold underline mb-2">ENTHÄLT:</p>
          <p>CapnoGO Basic mit</p>
          <p className="font-bold italic mt-1">Vier zusätzlichen Modulen</p>
          <ul className="space-y-1 mt-1">
            <li>Modul Erweiterte Funktionen (kostenlos)</li>
            <li>Clients-Modul</li>
            <li>Group-Modul</li>
            <li>Management-Modul</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preis: 1.745,00 $, pro CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">pro CapnoGO™</p>
          <p className="text-gray-500 text-xs">2 bis 6 CapnoGO-Instrumente</p>
          <p className="text-gray-500 text-xs">2 bis 6 HRV-Bluetooth-Sensoren (mit HRV-Modul)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'Der CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Der CapnoSensor ist ein Einweg-Mikrosensor. Wenn Ihr Instrument nicht korrekt kalibriert ist oder das CO₂-Signal nicht richtig gelesen wird, entsorgen Sie den Sensor und ersetzen Sie ihn durch einen anderen.</p>
        <p><strong>Persönliche Nutzung:</strong> Sie können einen einzelnen Sensor unbegrenzt für den persönlichen Gebrauch verwenden. Sie können den Sensor mit 70%igem Isopropylalkohol reinigen. Verwenden Sie dazu eine Sprühflasche. Befolgen Sie die mit dem CapnoSensor™ gelieferten Anweisungen.</p>
        <p><strong>Berufliche Nutzung:</strong> Weisen Sie einem Client einen CapnoSensor™ zu. Stellen Sie sicher, dass er versteht, dass dieser nur für seinen Gebrauch bestimmt ist. Beziehen Sie die Kosten in Ihr Honorar ein oder berechnen Sie sie separat. Geben oder verkaufen Sie ihn Ihrem Client. Schreiben Sie dessen Namen auf den Beutel, der mit dem CapnoSensor™ geliefert wird. Sie können ihn unbegrenzt mit demselben Client verwenden. Verwenden Sie NICHT denselben CapnoSensor™ mit mehreren Clients.</p>
        {/* <p className="font-semibold text-brand">Sie können Fünferpackungen CapnoSensor™ für 295,00 $ kaufen.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Mehrere Instrumente',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Anwendungsmodule sind Komponenten bestimmter Instrumente. Beim Kauf werden sie bestimmten CapnoHeadset™ zugewiesen. Jedes Instrument erfordert seine eigene Modulkonfiguration.</p>
        <p><em><strong>Wenn Sie sich entscheiden, zusätzliche Instrumente zu erwerben</strong></em>, können Sie für jedes davon <strong>UNABHÄNGIGE</strong> Konten einrichten <strong>ODER</strong> sie in dasselbe Konto einbeziehen. Wenn Sie sie in dasselbe Konto einbeziehen, werden die Daten aller zusammen mit denselben Anmeldedaten verwaltet. Um mehrere Systeme innerhalb desselben Kontos zu konfigurieren, statten Sie jedes CapnoGO-Instrument mit mindestens den folgenden drei Modulen aus: Erweiterte Funktionen, Clients und Management.</p>
        <p>Wenn Sie beispielsweise einem CapnoGO-System ein HRV-Modul hinzufügen, den anderen jedoch nicht, ist HRV-Arbeit nur bei Verwendung dieses Instruments möglich. Die Verknüpfung von zwei als Advanced-Systeme konfigurierten CapnoGO™-Instrumenten erfordert beispielsweise den Kauf von zwei Management-Modulen, eines für jedes Advanced-System.</p>
      </div>
    ),
  },
  33: {
    title: 'Jahresabonnements',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Software- &amp; Cloud-Abonnement: 60,00 $</p>
          <p className="italic mb-2">Umfasst die folgenden Dienste:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>KI-Support</li>
            <li>Software-Updates</li>
            <li>Software-Überarbeitungen</li>
            <li>Datenbank-Cloud-Konto</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Live-Support: 195,00 $</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Live-Software- und App-Support nach Terminvereinbarung</li>
            <li>Umfasst vier Termine</li>
            <li className="text-red-600 font-medium">Dieser Dienst umfasst KEINE Atemberatung.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Erweiterte Garantie',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">UPGRADES</p>
          <ul className="space-y-1">
            <li>Upgrade von Basic auf Advanced: 750,00 $</li>
            <li>Upgrade von Basic auf Professional: 1.500 $</li>
            <li>Upgrade von Advanced auf Professional: 750,00 $</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Fünferpackung: 295,00 $ (59,00 $ pro Stück)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">ERWEITERTE GARANTIE</p> */}
          <ul className="space-y-1">
            <li>Muss zusammen mit dem CapnoGO™ erworben werden</li>
            <li>Zwei Jahre, 145,00 $</li>
            <li>Unfallschäden</li>
            <li>Ohne den Einweg-CapnoSensor™</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default de
