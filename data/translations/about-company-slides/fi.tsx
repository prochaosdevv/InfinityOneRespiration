import type { AboutCompanyContent } from '@/components/about-company-slides'

// Finnish translations. Only ids present here override the English base —
// see getAboutCompanySlides() in components/about-company-slides.tsx.
const fi: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Yrityksen missio',
    answer:
      'Missiomme on yhdistää fysiologia, psykologia ja teknologia luodaksemme tehokkaita oppimistyökaluja hyvien ja huonojen hengitystapojen tunnistamiseen, huonojen, fyysistä ja henkistä suorituskykyä heikentävien tapojen poisoppimiseen sekä uusien, terveyttä ja suorituskykyä edistävien tapojen oppimiseen.',
  },
  founded: {
    question: 'Milloin yrityksemme perustettiin?',
    answer:
      'Better Physiology, Ltd. perustettiin toukokuussa 2000 Coloradossa. Se on nykyisin yksityisesti omistettu Wyomingin yhtiö, jonka omistaa 52 osakkeenomistajaa ympäri maailmaa, ja kaikki heistä ovat sitoutuneet yhtiön tärkeään missioon.',
  },
  why: {
    question: 'Miksi perustimme yrityksemme?',
    answer:
      'Yritys perustettiin tilastojen pohjalta, jotka viittaavat siihen, että miljoonat ihmiset maailmanlaajuisesti kärsivät opittujen toimintahäiriöisten hengitystapojen syvällisistä ja väärinymmärretyistä oireista ja puutteista. Valitettavasti terveydenhuollon ammattilaiset tunnistavat nämä tavat harvoin, niiden vaikutukset yhdistetään virheellisesti muihin syihin, ja niiden ratkaisut ovat luonteeltaan oireenmukaisia keskittyen oireisiin syiden sijaan.',
  },
  product: {
    question: 'Mikä on tuotteemme?',
    answer:
      'Loimme CapnoTrainer®in ja sen uusimman version, CapnoGO:n, tunnistamaan, tutkimaan ja poisoppimaan toimintahäiriöisiä hengitystapoja sekä oppimaan uusia, hengitystä optimoivia tapoja käyttäytymisanalyysin periaatteiden pohjalta.',
  },
  customers: {
    question: 'Keitä ovat asiakkaamme?',
    answer:
      'Käyttäjiimme kuuluvat (1) henkilöt, jotka ovat kiinnostuneita oppimaan omista hengitystavoistaan ja niiden vaikutuksista henkilökohtaiseen terveyteen ja suorituskykyyn; (2) ammattilaiset laajalta terveys-, sosiaalipalvelu- ja suorituskykyvalmennusalalta; ja (3) organisaatiot, kuten urheiluseurat, klinikat, konsulttiyritykset, suuryritykset, ensiapuorganisaatiot (esim. poliisi), kuntokeskukset, viranomaiset, sairaalat, sotilaslaitokset, yksityisvastaanotot, koulut, yliopistot ja joogakeskukset.',
  },
  'customer-locations': {
    question: 'Missä asiakkaamme sijaitsevat?',
    answer:
      'Asiakkaamme tulevat yli 60 maasta, kaikilta maanosista mukaan lukien (jopa Etelämantereelta), ja he edustavat laajaa kirjoa terveys-, sosiaalipalvelu- ja suorituskykyvalmennusalan ammatteja.',
  },
  distributors: {
    question: 'Missä jälleenmyyjämme sijaitsevat?',
    answer:
      'Jälleenmyyjämme sijaitsevat Aasiassa, Australiassa, Euroopassa, Pohjois-Amerikassa ja Etelä-Amerikassa, ja osa heistä tarjoaa myös koulutusta ja asiantuntemusta hengityskäyttäytymisen analysoinnissa ja CapnoLearning®issa.',
  },
}

export default fi
