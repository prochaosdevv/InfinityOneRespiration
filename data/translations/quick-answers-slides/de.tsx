import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// TODO: translate. Only ids present here override the English base — see
// getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const de: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'Was ist CapnoLearning®?',
    paragraphs: [
      'CapnoLearning® ist ein Lernprogramm zur Verhaltensanalyse der Atmung, das Atemphysiologie, edukative Kapnographie und Verhaltenswissenschaft miteinander verbindet, um Atemverhalten und -gewohnheiten zu erlernen, die die Atmung optimieren.',
    ],
  },
  capnogo: {
    question: 'Was ist der CapnoGO™?',
    paragraphs: [
      'Der CapnoGO™ ist eine revolutionäre tragbare Technologie – Hardware und Software zugleich –, die CapnoLearning® in einer Vielzahl unterschiedlicher Lebensumstände und Aktivitäten, geistig wie körperlich, möglich macht. Er bietet ein einzigartig leistungsfähiges Werkzeug-Set, mit dem sich Atemgewohnheiten erkennen, anpassen, steuern und erlernen lassen – einschließlich des Ablegens schlechter Gewohnheiten, die die Atmung beeinträchtigen und unmittelbare, tiefgreifende, subtile, langfristige und oft schleichende Auswirkungen auf Gesundheit und Leistungsfähigkeit haben.',
      'Er besteht aus dem CapnoHeadset™ mit seinem elektronischen CapnoSensor, der CapnoSoftware™ (Computer, Mobiltelefone, Tablets) und der CapnoDatabase™ (in der Cloud). Er bietet weit mehr als nur interessante und wichtige Informationen zur Atmung – er liefert Echtzeit-Verhaltenslösungen zum Erlernen von Atemgewohnheiten und -verhalten, die die Atmung optimieren.',
    ],
  },
  'who-for': {
    question: 'Für wen ist der CapnoGO™ geeignet?',
    paragraphs: [
      'Der CapnoGO™ bietet persönliche, berufliche und organisatorische Anwendungen für ein breites, gebildetes Publikum mit ernsthaftem Interesse an der Wissenschaft der Atmung – sowohl für Fachkräfte ALS AUCH für deren Klienten, gemeinsam wie unabhängig voneinander: Sporttrainer, Unternehmenstrainer, Berater, Einsatzkräfte, Fitnesstrainer, Gesundheitspädagogen, medizinisches Fachpersonal, Anbieter sozialer Dienstleistungen, Fachkräfte für psychische Gesundheit, Leistungsberater, Personal Trainer, Selbsthilfe-Spezialisten (z. B. Yoga, Meditation) und Lehrkräfte.',
    ],
  },
  module: {
    question: 'Was ist ein CapnoGO™ Modul?',
    paragraphs: [
      'CapnoSoftware™ besteht zusammen mit der CapnoDatabase™ aus einer umfassenden und individuell anpassbaren Sammlung von 12 Software-Anwendungsmodulen für PC- und Apple-Computer, Tablets und Mobiltelefone, die gemeinsam zahlreiche weitreichende Möglichkeiten für die Verhaltensanalyse der Atmung und die CapnoLearning®-Ausbildung bieten.',
    ],
  },
  system: {
    question: 'Was ist ein CapnoSystem™?',
    paragraphs: [
      'Bestimmte CapnoSoftware™-Modulkonfigurationen sind CapnoSystems™. Systeme können von Kunden individuell zusammengestellt oder als vorkonfigurierte Systeme erworben werden, und zwar wie folgt:',
      'CapnoGO™ Basic: $995.00 — für alle, die sich für ihre eigene Atmung interessieren, einschließlich des Erlernens von Selbst-Wahrnehmung, Selbst-Erkundung und Selbst-Regulation der Atmung (AER)',
      'CapnoSystem™ Advanced: $1,745.00 — für Einzelpraktiker und Nutzer, die mehr Funktionsumfang wünschen, einschließlich der Erbringung von Atem-Lerndienstleistungen zur Unterstützung anderer',
      'CapnoSystem™ Professional System: $2,495.00 — für Organisationen, die Atem-Lerndienstleistungen anbieten, bei denen die Verwaltung von Personen, Aktivitäten und Technologie unerlässlich ist',
      'CapnoSystem™ Group (2 bis 6 Geräte): $1,745 pro Gerät — für die gleichzeitige Beobachtung von bis zu sechs Klienten während Trainings-, Lern- und Demonstrationssitzungen',
    ],
  },
  'right-system': {
    question: 'Welches CapnoSystem™ ist das richtige für mich?',
    paragraphs: [
      'Wenn eines oder mehrere der folgenden Merkmale bzw. Funktionen auf Sie zutreffen, empfehlen wir ein CapnoSystem™ Professional.',
      '• Ein umfassendes System zur Verwaltung von Atem-Dienstleistungen klingt ideal.',
      '• Wir planen, mehrere Geräte in unserem Unternehmen einzusetzen, z. B. in einem Fitnesscenter.',
      '• Mehr als eine Fachkraft wird den CapnoGO™ nutzen.',
      '• Wir planen, Daten im Feld zu erfassen, nicht nur vor Ort.',
      '• Klienten benötigen eigene Zugangsdaten, um ihre Daten und Berichte einzusehen.',
      '• Wir planen, CapnoGO™-Geräte an Klienten zu vermieten.',
      '• Die Anpassung und Automatisierung von Datenberichten ist uns wichtig.',
      '• Es ist für uns unerlässlich, Datenberichte auch offline erstellen zu können, nicht nur in der Cloud.',
      '• Integrierte Interviewformulare für Klienten und Trainer wären für uns hilfreich.',
      '• Wir werden den CapnoGO™ zu Forschungszwecken einsetzen.',
      '• Multimodale Arbeit, d. h. EMG und HRV, ist grundlegend für unsere Dienstleistungen.',
      '• Gruppenarbeit mit mehreren Klienten und Geräten passt zu unserem Dienstleistungsmodell.',
    ],
  },
  sensor: {
    question: 'Was ist der CapnoSensor™?',
    paragraphs: [
      'Der CapnoSensor ist ein Einweg-Mikrosensor. Dieser CapnoSensor™ wird über ein schmales, flexibles Flachkabel per Magnet mit dem CapnoHeadset™ verbunden und lässt sich bei Bedarf in Sekundenschnelle austauschen. Falls Ihr Gerät nicht mehr richtig kalibriert ist oder das CO₂-Signal fehlerhaft erscheint, entsorgen Sie den Sensor und ersetzen Sie ihn durch einen neuen.',
    ],
  },
  warranty: {
    question: 'Wie ist die Garantie für den CapnoGO™ geregelt?',
    paragraphs: [
      'Die Garantie gilt für das CapnoGO Headset™. Sie umfasst NICHT die CapnoSensors™, die als Verbrauchsmaterial gelten und nicht Teil des Geräts sind.',
      'Die Standardgarantie für den CapnoGO gilt für einen Zeitraum von einem Jahr und umfasst Teile, Arbeitszeit sowie den Rückversand, falls dieser vom Hersteller, Better Physiology Ltd, verlangt wird. Die Garantie beginnt mit dem Versanddatum des CapnoGO.',
      'Zusätzlich ist ein Programm für eine erweiterte Garantie für $145.00 erhältlich.',
    ],
  },
  'customer-help': {
    question: 'Wie erhalte ich als Kunde Unterstützung?',
    paragraphs: [
      'Wir stellen Ihnen eine Kundenservice-Website (www.capno.us) exklusiv zur Verfügung!',
      'Sie erhalten Zugang zu einer Reihe von Leistungen – von mehrsprachigen KI- und Nachrichtenberichten bis hin zu Schulungsprogrammen und persönlichen Beratungsgesprächen.',
    ],
  },
  'learn-capnolearning': {
    question: 'Wie kann ich CapnoLearning® erlernen?',
    paragraphs: [
      'Wenn Sie privater Anwender sind, erhalten Sie als Kunde eine PDF-Version des Buches CapnoLearning: An Introductory Guide.',
      'Wenn Sie als Fachkraft Atem-Dienstleistungen anbieten, besuchen Sie www.bp.edu oder klicken Sie hier, um eine Broschüre zu erhalten. Die Professional School of Behavioral Health Sciences bietet ein Zertifizierungsprogramm in CapnoLearning® an.',
    ],
  },
}

export default de
