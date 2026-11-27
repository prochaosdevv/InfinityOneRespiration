import type { AboutCompanyContent } from '@/components/about-company-slides'

// TODO: translate. Only ids present here override the English base — see
// getAboutCompanySlides() in components/about-company-slides.tsx.
const nl: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Missie van het bedrijf',
    answer:
      'Onze missie is om fysiologie, psychologie en technologie samen te brengen tot krachtige leermiddelen waarmee mensen goede en slechte ademhalingsgewoonten kunnen herkennen, ongezonde gewoonten die de fysieke en mentale prestaties belemmeren kunnen afleren, en nieuwe gewoonten kunnen aanleren die gezondheid en prestaties bevorderen.',
  },
  founded: {
    question: 'Wanneer is ons bedrijf opgericht?',
    answer:
      "Better Physiology, Ltd. werd in mei 2000 opgericht in Colorado. Het is momenteel een besloten vennootschap naar Wyomings recht, in handen van 52 aandeelhouders van over de hele wereld, die allen achter de belangrijke missie van het bedrijf staan.",
  },
  why: {
    question: 'Waarom hebben wij ons bedrijf opgericht?',
    answer:
      'Het bedrijf is opgericht op basis van statistieken die aantonen dat miljoenen mensen wereldwijd last hebben van de ingrijpende en vaak onbegrepen symptomen en tekortkomingen die voortkomen uit aangeleerde disfunctionele ademhalingsgewoonten. Helaas worden deze gewoonten door behandelaars zelden herkend, worden de effecten ervan ten onrechte aan andere oorzaken toegeschreven, en richten de voorgestelde oplossingen zich vooral op de symptomen in plaats van op de onderliggende oorzaken.',
  },
  product: {
    question: 'Wat is ons product?',
    answer:
      'Wij hebben de CapnoTrainer® en de nieuwste versie ervan, de CapnoGO, ontwikkeld om disfunctionele ademhalingsgewoonten te herkennen, te onderzoeken en af te leren, en om nieuwe gewoonten aan te leren die de ademhaling optimaliseren op basis van de principes van gedragsanalyse.',
  },
  customers: {
    question: 'Wie zijn onze klanten?',
    answer:
      'Onze gebruikers omvatten (1) mensen die geïnteresseerd zijn in hun eigen ademhalingsgewoonten en de invloed daarvan op hun persoonlijke gezondheid en prestaties; (2) behandelaars uit een breed scala aan gezondheidszorg-, hulpverlenings- en prestatietrainingsberoepen; en (3) organisaties zoals sportclubs, klinieken, adviesbureaus, grote ondernemingen, hulpdiensten (bijvoorbeeld de politie), fitnesscentra, overheidsinstanties, ziekenhuizen, militaire instellingen, privépraktijken, scholen, universiteiten en yogacentra.',
  },
  'customer-locations': {
    question: 'Waar bevinden onze klanten zich?',
    answer:
      'Onze klanten komen uit meer dan 60 landen, verspreid over elk continent ter wereld (zelfs Antarctica), en zijn werkzaam in uiteenlopende beroepen binnen de gezondheidszorg, hulpverlening en prestatietraining.',
  },
  distributors: {
    question: 'Waar bevinden onze distributeurs zich?',
    answer:
      'Onze distributeurs zijn gevestigd in Azië, Australië, Europa, Noord-Amerika en Zuid-Amerika. Sommigen van hen bieden ook training en expertise op het gebied van ademhalingsgedragsanalyse en CapnoLearning® aan.',
  },
}

export default nl
