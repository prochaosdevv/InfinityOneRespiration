import type { AboutCompanyContent } from '@/components/about-company-slides'

// TODO: translate. Only ids present here override the English base — see
// getAboutCompanySlides() in components/about-company-slides.tsx.
const fr: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: "Mission de l'entreprise",
    answer:
      "Notre mission est de réunir la physiologie, la psychologie et la technologie afin de créer des outils d'apprentissage puissants permettant d'identifier les bonnes et les mauvaises habitudes respiratoires, d'apprendre à se défaire des habitudes néfastes qui compromettent les capacités physiques et mentales, et d'en acquérir de nouvelles qui favorisent la santé et la performance.",
  },
  founded: {
    question: 'Quand notre entreprise a-t-elle été créée ?',
    answer:
      "Better Physiology, Ltd. a été constituée en mai 2000, dans le Colorado. Il s'agit aujourd'hui d'une société privée du Wyoming, détenue par 52 actionnaires du monde entier, tous attachés à l'importante mission de la Société.",
  },
  why: {
    question: 'Pourquoi avons-nous créé notre entreprise ?',
    answer:
      "La Société a été fondée sur la base de statistiques suggérant que des millions de personnes dans le monde souffrent des symptômes et des déficits profonds et mal compris liés à des habitudes respiratoires dysfonctionnelles acquises. Malheureusement, ces habitudes sont rarement identifiées par les praticiens, leurs effets sont à tort attribués à d'autres causes, et les solutions proposées restent de nature prescriptive, centrées sur les symptômes plutôt que sur les causes.",
  },
  product: {
    question: 'Quel est notre produit ?',
    answer:
      "Nous avons créé le CapnoTrainer®, puis sa dernière version, le CapnoGO, afin d'identifier, d'explorer et de désapprendre les habitudes respiratoires dysfonctionnelles, et d'en apprendre de nouvelles qui optimisent la respiration en s'appuyant sur les principes de l'analyse comportementale.",
  },
  customers: {
    question: 'Qui sont nos clients ?',
    answer:
      "Nos utilisateurs comprennent (1) des personnes désireuses de mieux connaître leurs propres habitudes respiratoires et leurs effets sur la santé et la performance personnelles ; (2) des praticiens issus d'un large éventail de professions de la santé, des services à la personne et de l'entraînement à la performance ; et (3) des organisations telles que des clubs sportifs, des cliniques, des cabinets de conseil, de grandes entreprises, des services de premiers secours (par exemple la police), des salles de sport, des administrations publiques, des hôpitaux, des institutions militaires, des cabinets privés, des écoles, des universités et des centres de yoga.",
  },
  'customer-locations': {
    question: 'Où se trouvent nos clients ?',
    answer:
      "Nos clients viennent de plus de 60 pays, présents sur tous les continents de la planète (y compris l'Antarctique), et exercent dans un large éventail de professions de la santé, des services à la personne et de l'entraînement à la performance.",
  },
  distributors: {
    question: 'Où se trouvent nos distributeurs ?',
    answer:
      "Nos distributeurs sont présents en Asie, en Australie, en Europe, en Amérique du Nord et en Amérique du Sud ; certains d'entre eux proposent également des formations et une expertise en analyse comportementale de la respiration et en CapnoLearning®.",
  },
}

export default fr
