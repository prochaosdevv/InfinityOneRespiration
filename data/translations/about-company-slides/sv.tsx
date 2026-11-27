import type { AboutCompanyContent } from '@/components/about-company-slides'

// Swedish translations. Only ids present here override the English base —
// see getAboutCompanySlides() in components/about-company-slides.tsx.
const sv: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Företagets uppdrag',
    answer:
      'Vårt uppdrag är att förena fysiologi, psykologi och teknik för att skapa kraftfulla inlärningsverktyg för att identifiera goda och dåliga andningsvanor, för att lära sig koppla bort dåliga vanor som äventyrar fysisk och mental förmåga, och för att lära sig nya vanor som främjar hälsa och prestation.',
  },
  founded: {
    question: 'När grundades vårt företag?',
    answer:
      'Better Physiology, Ltd. registrerades i maj 2000 i Colorado. Det är för närvarande ett privatägt bolag i Wyoming, ägt av 52 aktieägare från hela världen, som alla står bakom företagets viktiga uppdrag.',
  },
  why: {
    question: 'Varför skapade vi vårt företag?',
    answer:
      'Företaget grundades utifrån statistik som tyder på att miljontals människor världen över lider av de djupgående och missförstådda symtomen och bristerna som inlärda dysfunktionella andningsvanor orsakar. Tyvärr identifieras dessa vanor sällan av vårdgivare, deras effekter tillskrivs ofta felaktigt andra orsaker, och lösningarna är av receptbelagd karaktär, med fokus på symtom snarare än orsaker.',
  },
  product: {
    question: 'Vad är vår produkt?',
    answer:
      'Vi skapade CapnoTrainer® och dess senaste version, CapnoGO, för att identifiera, utforska och avlära dysfunktionella andningsvanor och lära sig nya som optimerar andningen baserat på principerna för beteendeanalys.',
  },
  customers: {
    question: 'Vilka är våra kunder?',
    answer:
      'Våra användare inkluderar (1) personer som är intresserade av att lära sig om sina egna andningsvanor och deras effekter på personlig hälsa och prestation; (2) yrkesverksamma inom ett brett spektrum av hälso-, mänskliga tjänste- och prestationsträningsyrken; och (3) organisationer som idrottsklubbar, kliniker, konsultföretag, stora företag, räddningstjänstorganisationer (t.ex. polis), gym, myndigheter, sjukhus, militära institutioner, privatpraktiker, skolor, universitet och yogacenter.',
  },
  'customer-locations': {
    question: 'Var finns våra kunder?',
    answer:
      'Våra kunder finns i över 60 länder, inklusive varje kontinent på jorden (till och med Antarktis), och representerar ett brett spektrum av hälso-, mänskliga tjänste- och prestationsträningsyrken.',
  },
  distributors: {
    question: 'Var finns våra distributörer?',
    answer:
      'Våra distributörer finns i Asien, Australien, Europa, Nordamerika och Sydamerika, och några av dem erbjuder även utbildning och expertis inom andningsbeteendeanalys och CapnoLearning®.',
  },
}

export default sv
