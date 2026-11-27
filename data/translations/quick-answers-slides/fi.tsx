import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// Finnish translations. Only ids present here override the English base —
// see getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const fi: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'Mikä on CapnoLearning®?',
    paragraphs: [
      'CapnoLearning® on hengityskäyttäytymisen analysointiin perustuva oppimisohjelma, joka yhdistää hengitysfysiologian, opetuksellisen kapnografian ja käyttäytymistieteen hengitystapojen ja -käyttäytymisen oppimiseen hengityksen optimoimiseksi.',
    ],
  },
  capnogo: {
    question: 'Mikä on CapnoGO™?',
    paragraphs: [
      'CapnoGO™ on mullistava puettava teknologia — laitteisto ja ohjelmisto yhdessä — joka mahdollistaa CapnoLearning®in laajassa kirjossa erilaisia elämäntilanteita ja toimintoja, sekä henkisiä että fyysisiä. Se tarjoaa ainutlaatuisen tehokkaan työkalupakin hengitystapojen tunnistamiseen, muokkaamiseen, hallintaan ja oppimiseen, mukaan lukien hengitystä heikentävien huonojen tapojen poisoppiminen, joilla on välittömiä, syvällisiä, hienovaraisia, pitkäaikaisia ja usein salakavalia vaikutuksia terveyteen ja suorituskykyyn.',
      'Se koostuu CapnoHeadset™ista sen elektronisen CapnoSensorin kanssa, CapnoSoftware™ista (tietokoneet, matkapuhelimet, tabletit) ja CapnoDatabase™ista (pilvipalvelussa). Se tekee paljon enemmän kuin tarjoaa vain mielenkiintoista ja tärkeää tietoa hengityksestä; se tarjoaa reaaliaikaisia käyttäytymisratkaisuja hengitystapojen ja -käyttäytymisen oppimiseen hengityksen optimoimiseksi.',
    ],
  },
  'who-for': {
    question: 'Kenelle CapnoGO™ on tarkoitettu?',
    paragraphs: [
      'CapnoGO™ sisältää henkilökohtaisia, ammatillisia ja organisatorisia sovelluksia laajalle joukolle koulutettuja yleisöjä, joilla on vakava kiinnostus hengitystieteeseen, mukaan lukien sekä ammattilaiset ETTÄ heidän asiakkaansa, yhdessä ja itsenäisesti: urheiluvalmentajat, yritysvalmentajat, neuvonantajat, ensiauttajat, personal trainerit, terveyskasvattajat, terveydenhuollon ammattilaiset, sosiaalipalvelujen tarjoajat, mielenterveysalan ammattilaiset, suorituskykykonsultit, itseapuun erikoistuneet (esim. jooga, meditaatio) ja opettajat.',
    ],
  },
  module: {
    question: 'Mikä on CapnoGO™-moduuli?',
    paragraphs: [
      'CapnoSoftware™ yhdessä CapnoDatabase™in kanssa koostuu kattavasta ja mukautettavasta kokoelmasta 12 ohjelmistosovellusmoduulia käytettäväksi PC- ja Apple-tietokoneilla, tableteilla ja matkapuhelimilla, jotka yhdessä tarjoavat lukuisia laajoja ominaisuuksia hengityskäyttäytymisen analysointiin ja CapnoLearning®-koulutukseen.',
    ],
  },
  system: {
    question: 'Mikä on CapnoSystem™?',
    paragraphs: [
      'Tietyt CapnoSoftware™-moduulikokoonpanot ovat CapnoSystems™. Järjestelmät voidaan räätälöidä asiakkaiden toimesta tai ostaa valmiiksi konfiguroituina järjestelminä seuraavasti:',
      'CapnoGO™ Basic: $995.00 — kaikille, jotka ovat kiinnostuneita omasta hengityksestään, mukaan lukien hengitykseen liittyvän itsetietoisuuden, itsetutkiskelun ja itsesäätelyn (AER) oppiminen',
      'CapnoSystem™ Advanced: $1 745,00 — itsenäisille ammatinharjoittajille ja käyttäjille, jotka haluavat enemmän hyötyä, mukaan lukien hengitysoppimispalvelujen tarjoaminen muiden auttamiseksi',
      'CapnoSystem™ Professional System: $2 495,00 — organisaatioille, jotka tarjoavat hengitysoppimispalveluja ja joille ihmisten, toimintojen ja teknologian hallinta on olennaista',
      'CapnoSystem™ Group (2–6 laitetta): $1 745 kappale — jopa kuuden asiakkaan samanaikaiseen tarkkailuun koulutus-, oppimis- ja esittelytilaisuuksissa',
    ],
  },
  'right-system': {
    question: 'Mikä CapnoSystem™ sopii minulle?',
    paragraphs: [
      'Jos jokin seuraavista ominaisuuksista/toiminnoista tuntuu sinusta tutulta, suosittelemme CapnoSystem™ Professionalia.',
      '• Kattava järjestelmä hengityspalvelujen hallintaan kuulostaa ihanteelliselta.',
      '• Aiomme käyttää useita laitteita liiketoiminnassamme, esim. kuntokeskuksessa.',
      '• Useampi kuin yksi ammatinharjoittaja käyttää CapnoGO™-laitetta.',
      '• Aiomme kerätä tietoa kentällä, emme vain paikan päällä.',
      '• Asiakkaat tarvitsevat omat kirjautumistietonsa tietojensa ja raporttiensa katseluun.',
      '• Aiomme vuokrata CapnoGO™-laitteita asiakkaille.',
      '• Datan raportoinnin räätälöinti ja automatisointi on meille tärkeää.',
      '• On olennaista, että voimme luoda dataraportteja offline-tilassa, emme vain pilvipalvelussa.',
      '• Sisäänrakennetut haastattelulomakkeet asiakkaille ja valmentajille olisivat meille hyödyllisiä.',
      '• Aiomme käyttää CapnoGO™-laitetta tutkimustarkoituksiin.',
      '• Monimodaalinen työ, eli EMG ja HRV, on palveluillemme perustavanlaatuista.',
      '• Ryhmätyö, jossa on useita asiakkaita ja laitteita, sopii palvelumalliimme.',
    ],
  },
  sensor: {
    question: 'Mikä on CapnoSensor™?',
    paragraphs: [
      'CapnoSensor on kertakäyttöinen mikroanturi. Tämä CapnoSensor™ liitetään CapnoHeadset™iin kapealla, joustavalla, litteällä johdolla magneetin avulla, ja se voidaan vaihtaa sekunneissa tarvittaessa tai haluttaessa. Jos laitteesi on epäkalibroitu tai CO₂-signaali näyttää lukevan väärin, hävitä anturi ja vaihda se uuteen.',
    ],
  },
  warranty: {
    question: 'Mikä on CapnoGO™-takuu?',
    paragraphs: [
      'Takuut koskevat CapnoGO Headset™iä. Takuut EIVÄT kata CapnoSensors™eja, joita pidetään kulutustarvikkeina eikä osana laitetta.',
      'CapnoGO:n vakiotakuu on voimassa yhden vuoden ajan ja kattaa osat, työn ja palautuslähetyksen, jos valmistaja, Better Physiology Ltd, sitä vaatii. Takuu aktivoituu CapnoGO:n toimituspäivänä.',
      'Saatavilla on myös laajennettu takuuohjelma hintaan $145.00.',
    ],
  },
  'customer-help': {
    question: 'Kuinka saan apua asiakkaana?',
    paragraphs: [
      'Tarjoamme asiakaspalvelusivuston (www.capno.us) juuri sinua varten!',
      'Tarjoamme sinulle pääsyn palveluihin, jotka vaihtelevat monikielisestä tekoälystä ja uutiskatsauksista koulutusohjelmiin ja henkilökohtaisiin konsultaatioihin.',
    ],
  },
  'learn-capnolearning': {
    question: 'Miten opin harjoittamaan CapnoLearning®ia?',
    paragraphs: [
      'Jos olet yksityiskäyttäjä, kaikille asiakkaille toimitetaan PDF-versio kirjasta CapnoLearning: An Introductory Guide.',
      'Jos olet ammatinharjoittaja, joka tarjoaa hengityspalveluja, käy osoitteessa www.bp.edu tai klikkaa tästä saadaksesi esitteen. Professional School of Behavioral Health Sciences tarjoaa sertifiointiohjelman CapnoLearning®issa.',
    ],
  },
}

export default fi
