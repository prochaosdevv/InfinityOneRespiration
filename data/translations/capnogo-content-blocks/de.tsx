import type { ContentBlocksData } from './types'

// German translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/de.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const de: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">Das CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Patent angemeldet</p>
      </div>
      <p>
        <strong className="text-gray-900">Das CapnoGO™</strong> ist ein Wellness-Gerät zum
        Lehren, Lernen, Anleiten und Erforschen des Atemverhaltens aus atemphysiologischer und
        verhaltensbezogener Perspektive.
      </p>
      <p>
        Das CapnoGO vereint Atemphysiologie, CO₂-Technologie und Verhaltenswissenschaft, um
        Nutzern zu helfen, Atemverhalten und -gewohnheiten zu erlernen, die die Atmung und die
        Leistung optimieren.
      </p>
      <p>
        <strong className="text-gray-900">Das CapnoGO</strong> ist Technologie zum Erkennen,
        Verändern, Ablegen und Erlernen von Atemgewohnheiten, die die Regulation von Kohlendioxid
        (CO₂) direkt beeinflussen; das heißt,{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">Das CapnoGO</strong> ist ein elektronisches
        Wellness-Headset, das zusammen mit dem CapnoSensor™, der CapnoSoftware™ und der
        CapnoDatabase™ Echtzeit-Feedback bietet, um die Selbstregulation von CO₂ zu erlernen und
        die Atmung zu optimieren.
      </p>
      <p>
        Das <strong className="italic text-gray-900">CapnoGO™</strong> bietet weit mehr als nur
        interessante und wichtige Informationen über Ihre Atmung; es liefert
        Verhaltenslösungen in Echtzeit zur Optimierung der Atmung.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Anwendungen</h2>
      <p>
        <strong className="italic text-gray-900">Das CapnoGO kann jedem helfen</strong>, der
        ernsthaftes Interesse an der Wissenschaft der Atmung aus physiologischer und
        leistungsbezogener Sicht hat, ob als professioneller oder persönlicher Nutzer. Das
        CapnoGO™ wurde entwickelt, um Menschen mit Defiziten und Symptomen aufgrund
        verhaltensbedingt beeinträchtigter Atmung zu helfen, Atemgewohnheiten zu erlernen, die
        die Gesundheit verbessern und die Leistung optimieren.
      </p>
      <p>
        <strong className="italic text-gray-900">Professionelle Anwendungen des CapnoGO</strong>,
        bei denen Fachkräfte ihre Klienten beraten, sind relevant für Sporttrainer,
        Unternehmenscoaches, Berater, Ersthelfer, Fitnesstrainer, Gesundheitspädagogen,
        Gesundheitsfachkräfte, Sozialdienstleister, Fachkräfte für psychische Gesundheit,
        Leistungsberater, Personal Trainer, Selbsthilfe-Spezialisten (z. B. Yoga, Meditation) und
        Lehrkräfte.
      </p>
      <p>
        <strong className="italic text-gray-900">Persönliche Anwendungen des CapnoGO</strong>, bei
        denen Nutzer ihre eigene Atmung erforschen, sind relevant für jeden, der daran
        interessiert ist, Atemverhalten, -gewohnheiten und -muster zu identifizieren und zu
        verstehen, die die persönliche Gesundheit und Leistung beeinflussen, einschließlich
        spezifischer Defizite und Symptome (z. B. Aufmerksamkeitsdefizite während Prüfungen).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystems™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong> sind
        Atemlernsysteme. Sie bestehen aus einem CapnoHeadset™, einem CapnoSensor™, der
        CapnoSoftware™ und der CapnoDatabase™, die zusammen umfassende CapnoLearning-Curricula
        bieten, um die Selbstregulation von CO₂ zur Optimierung von Atmung und Leistung zu
        erlernen.
      </p>
      <p>
        Das <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong> bietet zusammen
        mit dem elektronischen{' '}
        <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>{' '}
        <span className="text-red-600">eine</span> innovative bahnbrechende Technologie (Patent
        angemeldet), die überall und jederzeit tragbar ist, um respiratorische
        Selbstregulation zu erlernen, einschließlich CO₂-Beobachtung, Biofeedback und
        Datenaufzeichnung (z. B. während sportlicher Aktivität).
      </p>
      <p>
        Die <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> ist modular
        aufgebaut. Sie besteht aus 10 spezifischen Anwendungsmodulen, den CapnoModules™, für PC-
        und Apple-Computer, Tablets und Mobiltelefone. Nutzer können individuelle CapnoSystems
        nach ihren Anforderungen konfigurieren oder empfohlene Systems erwerben:{' '}
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (private Nutzer),{' '}
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (Gamer),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (Einzelpraktiker),
        Professional (Unternehmen) und{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (Workshop-Leiter).
      </p>
      <p>
        Die <strong className="text-gray-900">CapnoDatabase™</strong> besteht mit ihren zwei
        Cloud-basierten Modulen aus zwei HIPAA-konformen Datenanalyse-Anwendungen (den Modulen
        Reports und Management) zum Erstellen, Bearbeiten und Verwalten von Berichten zu Atmung
        und verwandter Physiologie.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        Das <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> sieht cool aus.
        Es ist ein Lerngerät für die Leistungsoptimierung, das so aussieht und funktioniert. Es
        ist leicht (28 g) und bequem. Es sitzt auf den Ohren und legt sich um den Hinterkopf.
      </p>
      <p>
        Es verbindet sich mit seinem unkompliziert abnehmbaren{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (einem
        Mikro-CO₂-Sensor mit Mikroelektronik), der bequem an der Nase klippt. Zusammen übertragen
        sie Echtzeitdaten zur sofortigen Anzeige und Analyse auf Computern, Tablets und
        Mobiltelefonen, und sie erfassen und speichern die Daten auch unabhängig von externen
        Geräten für das spätere Hochladen. Dieser CapnoSensor™ verbindet sich mit dem
        CapnoHeadset™ über ein schmales, flexibles, durchscheinendes Flachkabel per Magnet und
        ist bei Bedarf oder Wunsch in Sekunden auswechselbar.
      </p>
      <p>
        Es gibt keine Verbrauchsmaterialien (z. B. Kanülen), obwohl Sie CapnoSensor™ aus
        beliebigem Grund jederzeit austauschen können, z. B. um sie bestimmten Personen
        zuzuweisen. Diese Sensoren erfordern keine manuelle Nullpunktkalibrierung. Wasser und
        Partikel sind nie ein Problem. Eine CO₂-Kalibrierung ist nicht erforderlich; im Zweifel
        einfach den CapnoSensor™ austauschen.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Der CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        Der CapnoSensor ist ein Einweg-Mikrosensor. Wenn Ihr Instrument nicht korrekt kalibriert
        ist oder das CO₂-Signal nicht richtig gelesen wird, entsorgen Sie den Sensor und ersetzen
        Sie ihn durch einen anderen.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Persönliche Nutzung</h4>
          <p className="text-sm text-gray-700">
            Sie können einen einzelnen Sensor unbegrenzt für den persönlichen Gebrauch verwenden.
            Sie können den Sensor mit 70%igem Isopropylalkohol reinigen. Verwenden Sie dazu eine
            Sprühflasche. Befolgen Sie die mit dem CapnoSensor™ gelieferten Anweisungen.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Berufliche Nutzung</h4>
          <p className="text-sm text-gray-700">
            Weisen Sie einem Klienten einen CapnoSensor™ zu. Stellen Sie sicher, dass er versteht,
            dass dieser nur für seinen Gebrauch bestimmt ist. Beziehen Sie die Kosten in Ihr
            Honorar ein oder berechnen Sie sie separat. Geben oder verkaufen Sie ihn Ihrem
            Klienten. Schreiben Sie dessen Namen auf den Beutel, der mit dem CapnoSensor™
            geliefert wird. Sie können ihn unbegrenzt mit demselben Klienten verwenden. Verwenden
            Sie NICHT denselben CapnoSensor™ mit mehreren Klienten.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Sie können Fünferpackungen CapnoSensor™ für 295,00 $ kaufen.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> läuft auf PC- und
          Apple-Computern. Ihr App-Modul läuft auf Mobiltelefonen (Android und iPhone) und
          Tablets (einschließlich iPad).
        </p>
        <p>
          Wie an anderer Stelle beschrieben, ist die CapnoSoftware modular aufgebaut. Sie besteht
          aus Software-Anwendungs-<strong className="italic text-[rgb(77,0,77)]">Modulen</strong>,
          die Atemlernsysteme, die{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong>, bilden, die
          Benutzer nach ihren Vorlieben anpassen oder in empfohlenen Konfigurationen erwerben
          können.
        </p>
        <p>
          Sie umfasst zahlreiche Feedback-Bildschirme der Atemphysiologie in unmittelbarer
          Echtzeit, einschließlich Roh-PCO₂, Kapnogramm-Grafik, endexspiratorisches CO₂ (PetCO₂),
          Atemfrequenz, Kapnie-Index (CO₂-Defizitindex), Keuchen, Luftanhalten und abgebrochene
          Atemzüge.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Sie verwaltet gleichzeitig bis zu sechs unabhängige CapnoHeadsets™- und HRV-Geräte
          </strong>{' '}
          für Gruppenarbeit (mit dem Groupwork-Modul).{' '}
          <strong className="italic text-gray-900">
            Sie verbindet sich automatisch mit tragbaren Bluetooth-Geräten von Drittanbietern für
            HRV, EMG und SpO₂,
          </strong>{' '}
          zeigt sie an, integriert und zeichnet deren Signalausgaben zusammen mit Live- und
          aufgezeichneten CapnoGO™-Atemdaten auf.
        </p>
        <p>
          <strong className="text-gray-900">HILFE:</strong> Lesen Sie{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), sehen Sie
          sich die zahlreichen im Software verfügbaren Video-Tutorials an, studieren Sie das
          ausführliche Handbuch, lassen Sie sich von unserer KI Antworten zu Bedienung und
          Funktionen der Software geben, und abonnieren Sie unsere Live-Beratungsdienste für
          Software-Support.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        Die <strong className="text-gray-900">CapnoDatabase™</strong> besteht aus zwei (sich
        gegenseitig ausschließenden) umfassenden, HIPAA-konformen Cloud-basierten
        Datenbanksystemen:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Das grundlegende <span className="text-[rgb(77,0,77)]">Report-Modul</span> für:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• Anzeigen von Datenberichten;</li>
            <li>• Bearbeiten von Datenberichten;</li>
            <li>• Herunterladen von Berichten; und</li>
            <li>• Drucken von Datenberichten.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Das umfassende <span className="text-[rgb(77,0,77)]">Management-Modul</span> für:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• Erstellen, Anzeigen, Herunterladen, Zusammenstellen und Drucken von Berichten;</li>
            <li>• Verwalten und Nachverfolgen mehrerer Trainer und ihrer Clients;</li>
            <li>• Nachverfolgen mehrerer Instrumente und Details des Vermietungsgeschäfts;</li>
            <li>• Datenberichte zur Gruppenarbeit;</li>
            <li>• Ausfüllen, Speichern, Hochladen, Herunterladen und Drucken von Sitzungsformularen;</li>
            <li>• unabhängiger CLIENT-Login für den Zugriff auf Daten, Berichte und Formulare;</li>
            <li>• unabhängiger TRAINER-Login für den Zugriff auf Daten, Berichte und Formulare;</li>
            <li>• Offline-Datenanalyse- und Berichtserstellungstools; und</li>
            <li>• zahlreiche Funktionen zur Bearbeitung von Datenberichten.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem-Optionen</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Basiskonfigurationen</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              für jeden, der an seiner eigenen Atmung interessiert ist — Selbstwahrnehmung,
              Selbsterkundung und Selbstregulation der Atmung
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-Sports</p>
            <p className="text-sm">
              für professionelle und ambitionierte Gamer — Leistungsverbesserung: physisch,
              kognitiv und emotional
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Empfohlene CapnoSystems</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Advanced-System</p>
            <p className="text-sm">für Einzelpraktiker, die Atem-Lerndienste für Klienten anbieten</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Professional-System</p>
            <p className="text-sm">
              für Unternehmen, die Atem-Lerndienste anbieten und dabei Personen, Aktivitäten und
              Technologie verwalten
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Group-System (2 bis 6 Instrumente)</p>
            <p className="text-sm">
              für die gleichzeitige Beobachtung der Atemphysiologie bei mehreren Spielern während
              Gruppeninteraktionen
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Hinweis:</strong> Sie können jederzeit Module zu einem dieser Systeme hinzufügen,
        z. B. das Muskelmodul (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced oder Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        Das CapnoSystem™ Professional ist für Fachkräfte, Trainer und Berater gedacht, die
        Atemdienste als integralen Bestandteil ihres Geschäfts anbieten, z. B.
        Leistungsberatung. Wenn eine beliebige Anzahl der folgenden Merkmale/Funktionen auf Sie
        zutrifft, empfehlen wir ein CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          <div key={item} className="flex items-start">
            <span className="text-black font-bold mr-3">→</span>
            <span className="text-gray-700">{item}</span>
          </div>
        ))}
      </div>
    </div>
  ),

  instruments: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Mehrere Instrumente</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Anwendungsmodule sind Komponenten bestimmter Instrumente. Beim Kauf werden sie
        bestimmten CapnoHeadsets™ zugewiesen. Jedes Instrument erfordert seine eigene
        Modulkonfiguration.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Wenn Sie sich entscheiden, zusätzliche Instrumente zu erwerben</strong>,
        können Sie für jedes davon <strong>UNABHÄNGIGE</strong> Konten einrichten{' '}
        <strong>ODER</strong> sie in dasselbe Konto einbeziehen. Wenn Sie sie in dasselbe Konto
        einbeziehen, werden die Daten aller zusammen mit denselben Anmeldedaten verwaltet. Um
        mehrere Systeme innerhalb desselben Kontos zu konfigurieren, statten Sie jedes
        CapnoGO-Instrument mit mindestens den folgenden drei Modulen aus:{' '}
        <strong className="italic">Erweiterte Funktionen, Clients und Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Wenn Sie beispielsweise einem CapnoGO-System ein HRV-Modul hinzufügen, den anderen jedoch
        nicht, ist HRV-Arbeit nur bei Verwendung dieses Instruments möglich. Die Verknüpfung von
        zwei als Advanced-Systeme konfigurierten CapnoGO™-Instrumenten erfordert beispielsweise
        den Kauf von zwei Management-Modulen, eines für jedes Advanced-System.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Produkte</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-Sports:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>

      <p className="font-bold italic mt-6">Empfohlene vorkonfigurierte CapnoSystems™:</p>
      <p>Der Kauf eines Systems beinhaltet das Modul Erweiterte Funktionen kostenlos.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Advanced-System:{' '}
          <strong className="text-black">1.745,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Professional-System:{' '}
          <strong className="text-black">2.495,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Group-System (2 bis 6 Instrumente):{' '}
          <strong className="text-black">je 1.745 $</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Einzelne Module:</span> <strong className="text-black">je 250,00 $</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">295,00 $</strong> pro Fünferpackung
        </p>
      </div>

      <div className="mt-6">
        <p>
          Erweiterte Garantie: <strong className="text-black">145,00 $</strong>
        </p>
        <p>Muss zusammen mit dem CapnoGO™ erworben werden</p>
        <p>Zwei Jahre, Unfallschäden</p>
        <p>Ohne den Einweg-CapnoSensor™</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Jahresabonnements</h2>

      <p className="font-bold">
        Software- &amp; Cloud-Abonnement: <strong className="text-black">60,00 $</strong>
      </p>
      <p className="italic mt-4">Umfasst die folgenden Dienste:</p>
      <p>KI-Support</p>
      <p>Software-Updates</p>
      <p>Software-Überarbeitungen</p>
      <p>Datenbank-Cloud-Konto</p>

      <p className="font-bold mt-6">
        Live-Support: <strong className="text-black">195,00 $</strong>
      </p>
      <p className="mt-2">Live-Software- und App-Support nach Terminvereinbarung</p>
      <p>Umfasst vier Termine</p>
      <p>Dieser Dienst umfasst KEINE Atemberatung.</p>
    </div>
  ),

  'system-detail': {
    price: 'Preis',
    includes: 'Enthält',
  },

  'products-label': 'Produkte',
  'annual-subscriptions-label': 'Jahresabonnements',
}

export default de
