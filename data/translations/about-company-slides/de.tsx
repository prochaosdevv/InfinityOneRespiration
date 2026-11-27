import type { AboutCompanyContent } from '@/components/about-company-slides'

// TODO: translate. Only ids present here override the English base — see
// getAboutCompanySlides() in components/about-company-slides.tsx.
const de: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Unternehmensmission',
    answer:
      'Unsere Mission ist es, Physiologie, Psychologie und Technologie zusammenzuführen, um leistungsstarke Lernwerkzeuge zu schaffen, mit denen sich gute und schlechte Atemgewohnheiten erkennen lassen, schlechte Gewohnheiten, die die körperliche und geistige Leistungsfähigkeit beeinträchtigen, abgelegt werden können und neue Gewohnheiten erlernt werden, die Gesundheit und Leistung fördern.',
  },
  founded: {
    question: 'Wann wurde unser Unternehmen gegründet?',
    answer:
      'Better Physiology, Ltd. wurde im Mai 2000 in Colorado gegründet. Heute handelt es sich um eine private Kapitalgesellschaft mit Sitz in Wyoming, die 52 Aktionären aus aller Welt gehört, die sich alle der wichtigen Mission des Unternehmens verschrieben haben.',
  },
  why: {
    question: 'Warum haben wir unser Unternehmen gegründet?',
    answer:
      'Das Unternehmen wurde auf Grundlage von Statistiken gegründet, die darauf hindeuten, dass weltweit Millionen von Menschen unter den tiefgreifenden und oft missverstandenen Symptomen und Defiziten erlernter dysfunktionaler Atemgewohnheiten leiden. Leider werden diese Gewohnheiten von Praktikern nur selten erkannt, ihre Auswirkungen fälschlicherweise anderen Ursachen zugeschrieben, und die angebotenen Lösungen sind rein verordnend, sie konzentrieren sich auf die Symptome statt auf die Ursachen.',
  },
  product: {
    question: 'Was ist unser Produkt?',
    answer:
      'Wir haben den CapnoTrainer® und seine neueste Version, den CapnoGO, entwickelt, um dysfunktionale Atemgewohnheiten zu erkennen, zu erforschen und abzulegen und neue Gewohnheiten zu erlernen, die die Atmung auf Grundlage der Prinzipien der Verhaltensanalyse optimieren.',
  },
  customers: {
    question: 'Wer sind unsere Kunden?',
    answer:
      'Zu unseren Nutzern zählen (1) Menschen, die sich für ihre eigenen Atemgewohnheiten und deren Auswirkungen auf ihre persönliche Gesundheit und Leistungsfähigkeit interessieren; (2) Fachkräfte aus einer Vielzahl von Berufen im Gesundheitswesen, im Sozialwesen und im Leistungstraining; und (3) Organisationen wie Sportvereine, Kliniken, Beratungsunternehmen, Großunternehmen, Einsatzkräfte (z. B. die Polizei), Fitnesscenter, Behörden, Krankenhäuser, militärische Einrichtungen, Privatpraxen, Schulen, Universitäten und Yogazentren.',
  },
  'customer-locations': {
    question: 'Wo befinden sich unsere Kunden?',
    answer:
      'Unsere Kunden kommen aus mehr als 60 Ländern auf allen Kontinenten der Erde (sogar der Antarktis) und decken ein breites Spektrum an Berufen im Gesundheitswesen, im Sozialwesen und im Leistungstraining ab.',
  },
  distributors: {
    question: 'Wo befinden sich unsere Vertriebspartner?',
    answer:
      'Unsere Vertriebspartner sind in Asien, Australien, Europa, Nordamerika und Südamerika ansässig; einige von ihnen bieten außerdem Schulungen und Fachwissen im Bereich der Verhaltensanalyse der Atmung und CapnoLearning® an.',
  },
}

export default de
