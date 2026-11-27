import type { AboutCompanyContent } from '@/components/about-company-slides'

// TODO: translate. Only ids present here override the English base — see
// getAboutCompanySlides() in components/about-company-slides.tsx.
const da: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Virksomhedens mission',
    answer:
      'Vores mission er at forene fysiologi, psykologi og teknologi for at skabe kraftfulde læringsværktøjer til at identificere gode og dårlige åndedrætsvaner, til at lære at aflægge dårlige vaner, der hæmmer den fysiske og mentale formåen, og til at lære nye vaner, der fremmer sundhed og præstation.',
  },
  founded: {
    question: 'Hvornår blev vores virksomhed grundlagt?',
    answer:
      'Better Physiology, Ltd. blev stiftet i maj 2000 i Colorado. Virksomheden er i dag et privatejet selskab registreret i Wyoming med 52 aktionærer fra hele verden, som alle bakker op om virksomhedens vigtige mission.',
  },
  why: {
    question: 'Hvorfor grundlagde vi vores virksomhed?',
    answer:
      'Virksomheden blev grundlagt på baggrund af statistikker, der tyder på, at millioner af mennesker verden over lider af de dybtgående og misforståede symptomer og mangler, der følger af tillærte dysfunktionelle åndedrætsvaner. Desværre bliver disse vaner sjældent identificeret af behandlere, deres effekter tilskrives fejlagtigt andre årsager, og løsningerne er ofte symptombehandlende frem for at gå til roden af problemet.',
  },
  product: {
    question: 'Hvad er vores produkt?',
    answer:
      'Vi skabte CapnoTrainer® og dens nyeste version, CapnoGO, til at identificere, udforske og aflære dysfunktionelle åndedrætsvaner samt til at lære nye vaner, der optimerer respirationen ud fra principperne inden for adfærdsanalyse.',
  },
  customers: {
    question: 'Hvem er vores kunder?',
    answer:
      'Brugerne omfatter (1) personer, der er interesserede i at lære om deres egne åndedrætsvaner og disses betydning for personlig sundhed og præstation; (2) behandlere fra en bred vifte af sundheds-, socialfaglige og præstationsrelaterede professioner; og (3) organisationer såsom sportsklubber, klinikker, konsulentvirksomheder, store virksomheder, beredskabsorganisationer (f.eks. politiet), fitnesscentre, offentlige myndigheder, hospitaler, militære institutioner, private praksisser, skoler, universiteter og yogacentre.',
  },
  'customer-locations': {
    question: 'Hvor befinder vores kunder sig?',
    answer:
      'Vores kunder findes i mere end 60 lande, herunder på alle kontinenter på kloden (selv Antarktis), og repræsenterer en bred vifte af sundheds-, socialfaglige og præstationsrelaterede professioner.',
  },
  distributors: {
    question: 'Hvor befinder vores distributører sig?',
    answer:
      'Vores distributører findes i Asien, Australien, Europa, Nordamerika og Sydamerika, og nogle af dem tilbyder desuden undervisning og ekspertise inden for åndedrætsadfærdsanalyse og CapnoLearning®.',
  },
}

export default da
