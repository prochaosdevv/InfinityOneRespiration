import type { AboutCompanyContent } from '@/components/about-company-slides'

// Norwegian translations. Only ids present here override the English base —
// see getAboutCompanySlides() in components/about-company-slides.tsx.
const no: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Selskapets misjon',
    answer:
      'Vårt oppdrag er å forene fysiologi, psykologi og teknologi for å skape kraftfulle læringsverktøy for å identifisere gode og dårlige pustevaner, for å lære å koble fra dårlige vaner som svekker fysisk og mental kompetanse, og for å lære nye vaner som fremmer helse og prestasjon.',
  },
  founded: {
    question: 'Når ble selskapet vårt grunnlagt?',
    answer:
      'Better Physiology, Ltd. ble stiftet i mai 2000 i Colorado. Det er for tiden et privateid selskap i Wyoming, eid av 52 aksjonærer fra hele verden, som alle støtter selskapets viktige oppdrag.',
  },
  why: {
    question: 'Hvorfor opprettet vi selskapet vårt?',
    answer:
      'Selskapet ble grunnlagt basert på statistikk som tyder på at millioner av mennesker verden over lider av de dyptgripende og misforståtte symptomene og manglene som følger av innlærte dysfunksjonelle pustevaner. Dessverre blir disse vanene sjelden identifisert av behandlere, effektene deres blir feilaktig tilskrevet andre årsaker, og løsningene er av foreskrivende karakter, med fokus på symptomer fremfor årsaker.',
  },
  product: {
    question: 'Hva er vårt produkt?',
    answer:
      'Vi skapte CapnoTrainer® og den nyeste versjonen, CapnoGO, for å identifisere, utforske og avlære dysfunksjonelle pustevaner og lære nye som optimaliserer pusten basert på prinsippene for atferdsanalyse.',
  },
  customers: {
    question: 'Hvem er våre kunder?',
    answer:
      'Våre brukere inkluderer (1) personer som er interessert i å lære om sine egne pustevaner og deres effekter på personlig helse og prestasjon; (2) fagpersoner fra et bredt spekter av helse-, omsorgs- og prestasjonstreningsyrker; og (3) organisasjoner som idrettsklubber, klinikker, konsulentselskaper, store bedrifter, nødetater (f.eks. politi), treningssentre, offentlige etater, sykehus, militære institusjoner, private praksiser, skoler, universiteter og yogasentre.',
  },
  'customer-locations': {
    question: 'Hvor befinner våre kunder seg?',
    answer:
      'Våre kunder kommer fra over 60 land, inkludert alle kontinenter på jorden (til og med Antarktis), og representerer et bredt spekter av helse-, omsorgs- og prestasjonstreningsyrker.',
  },
  distributors: {
    question: 'Hvor befinner våre distributører seg?',
    answer:
      'Våre distributører befinner seg i Asia, Australia, Europa, Nord-Amerika og Sør-Amerika, og noen av dem tilbyr også opplæring og ekspertise innen pusteatferdsanalyse og CapnoLearning®.',
  },
}

export default no
