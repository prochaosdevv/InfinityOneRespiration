import type { CapnoDataTranslation } from '@/lib/capno-data'

// Finnish translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const fi: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Lisäominaisuudet-moduuli',
      tagline: 'Sisältää monia hyödyllisiä ominaisuuksia, mukaan lukien tethering muiden käyttäjien kanssa.',
      paragraphs: [
        'Basic-moduulin vakio-ominaisuuksien lisäksi Lisäominaisuudet-moduuli tarjoaa lukuisia lisäohjelmisto-ominaisuuksia, kuten historiakäyrien lisäämisen reaaliaikaisiin signaalinäyttöihin (esim. hengitykset minuutissa ja kapniaindeksi), useiden signaalien päällekkäin asettelun samaan kaavioon (esim. PCO₂ ja HRV), arvioidun valtimon PetCO₂:n (PaCO₂) biopalautteen, vaihtoehtoiset visuaaliset biopalautevaihtoehdot (signaalin ja taustan värimuutokset), automatisoitujen tehtäväsarjojen luomisen/tallentamisen (esim. lähtötaso, stressitekijä, palautuminen), useita digitaalisia keski- tai mediaaniarvoja reaaliaikaisten kaavioiden yläpuolella (Nimipalkki), digitaalisen esityksen liittyvistä signaaliarvoista reaaliaikaisten kaavioiden yläpuolella, esim. hengitykset minuutissa (Lisätietopalkki), "tyhjennä näyttö" -vaihtoehdon, vaihtoehtoiset signaalin mittayksiköt (mmHg, kPa, %), Y-akselin sijoittelun (kaavion vasemmalle tai oikealle puolelle), ruudukkoviivojen näytön kaavioissa (KYLLÄ/EI), signaalin näyttövaihtoehdot (esim. viivat, palkit), signaalin värin määrittämisen, signaalin piilotuksen hallinnan (PÄÄLLÄ, POIS), kynnysarvon näyttövaihtoehdot (esim. värit ja tausta), vaihtoehtoisten oletusaloitusnäyttöasetusten tallentamisen sekä tetheringin muiden CapnoGO™-omistajien kanssa, eli asiakkaiden laitteista tulevan datan tallentamisen ammatinharjoittajan Cloud-tileille.',
      ],
      requires: 'Tethering tarkoittaa CapnoGO™-laitteesi yhdistämistä toisen henkilön CapnoGO™-laitteeseen. Tämä edellyttää Clients-moduulia.',
    },
    cellphone: {
      name: 'Matkapuhelinmoduuli',
      tagline: 'Harjoita CapnoLearningia missä tahansa.',
      paragraphs: [
        'Monet käyttäjät suosivat työskentelyä tableteilla ja matkapuhelimilla tietokoneiden sijaan. Tietokoneella työskentely voi myös olla epäkäytännöllistä tai jopa mahdotonta. Matkapuhelinsovellus toimii sekä Androidilla että iPhonella, ja sen voi ladata Apple App Storesta tai Play Storesta. Data tallentuu joko Reports-moduuliin tai Management-moduuliin.',
        'Matkapuhelinmoduulin reaaliaikainen seuranta, biopalaute ja datan tallennus sisältävät raakaa PCO₂:ta (kapnogrammi), PetCO₂:n, kapniaindeksin, hengitykset minuutissa sekä kolmansien osapuolten SpO₂- ja HRV-fysiologian (§vain HRV-moduulin kanssa§).',
        'Sovelluksen ominaisuuksiin kuuluvat hengitysmallien harjoittelu, testiprotokollat (esim. hengitystiheydet), tehtävähaastevaihtoehdot, teksti- ja äänimuistiinpanojen tekeminen, näytön kaappaus (kuvakaappaukset), signaali- ja kynnysarvon hallinta (esim. jäädytystoiminto), verbaalisen palautteen asetukset, digitaaliset lukemat (esim. SpO₂), Client- ja Trainer-valinta (vain Clients- ja Trainers-moduulien kanssa) sekä datan lataustoiminto CapnoHeadset™-laitteesta.',
      ],
    },
    clients: {
      name: 'Clients-moduuli',
      tagline: 'Kerää asiakastietoja, tekstimuistiinpanoja, äänimuistiinpanoja ja kuvakaappauksia. Luo raportteja.',
      paragraphs: [
        'Ammatinharjoittajat, jotka tarjoavat hengitysarviointi- ja oppimispalveluita, haluavat väistämättä kerätä istuntodataa ja luoda istuntoraportteja tietyille asiakkaille tai muille käyttäjille — perheenjäsenille, ystäville ja kollegoille. Tämä moduuli tarjoaa tämän ominaisuuden. Ilman sitä voit tallentaa dataa ja tietoja vain yhden nimen (Self) alle. Voit luoda ja muokata Client-profiileja sekä tallentaa raakadataa, istuntomuistiinpanoja, kuvakaappauksia ja äänimuistiinpanoja CapnoDatabase™:n Reports-moduuliin. Voit valita olemassa olevan Clientin tai luoda uuden ennen reaaliaikaisiin näyttöihin siirtymistä tai sen jälkeen. Voit myös antaa Clientillesi oman tietokantakirjautumisen, jotta hän voi tarkastella omia tietojaan ja raporttejaan.',
      ],
    },
    basic: {
      name: 'Tietokonemoduuli',
      tagline: 'Sisältää PC- ja Apple-ohjelmiston ja tulee kaikkien CapnoSystem-järjestelmien mukana.',
      paragraphs: [
        'Basic-moduuli sisältää hengitystestiprotokollat, tehtävähaasteet, reaaliaikaiset signaali- ja historianäytöt, näytönhallintatyökalut, ruudunhallintatyökalut, signaalinhallintatyökalut, hengitysmallien harjoittelun, biopalautteen harjoittelunäytöt, näytön ja kaavion kuvakaappaukset, tekstimuistiinpanojen tekemisen reaaliaikaisen istunnon aikana, äänimuistiinpanojen tekemisen reaaliaikaisen istunnon aikana, muistiinpanojen ja kuvakaappausten tallentamisen työpöytäkansioon (riippumatta datan tallennuksesta), kuulopalautteen, verbaalisen palautteen, taustaseurannan (esim. tietokoneella työskennellessä), signaalin kynnysarvojen hallinnan, reaaliaikaisen kaavion merkinnät, kolmansien osapuolten Bluetooth SpO₂-antureiden integroinnin, useiden datatietueiden luomisen tallennettujen istuntojen sisällä sekä lukuisia näyttö- ja esitystoimintoja, kuten signaalin jäädyttämisen, X-akselin absoluuttisen ajan vs. kellonajan, fonttikoon säädön ja PetCO₂:n ja arvioidun PaCO₂:n välisen vaihtamisen.',
      ],
    },
    esports: {
      name: 'E-urheilu-moduuli',
      tagline: 'Seuraa hengitystä (CO₂) epäonnistumisen ja onnistumisen hetkillä pelatessa.\nTallenna reaktioaika, keskittymisaika ja tarkkuus.',
      paragraphs: [
        'Moduuli yhdistää CapnoLearning®:n ammattimaiseen E-urheilupelaamiseen, mukaan lukien League of Legends, Counter-Strike 2 ja Dota 2. Moduuli seuraa CO₂-tasoa reaaliajassa pelatessa ja tunnistaa tiettyjen tapahtumien (esim. pisteiden menetys) laukaisemat hengitystottumukset, jotka vaarantavat hengityksen vakavasti — eli ylihengityksen, joka johtaa hypokapniaan.',
        'Erityisesti se mittaa hypokapnian vaikutuksia reaktioaikaan, keskittymisaikaan ja tarkkuuteen pelien kriittisissä kohdissa. Se tarjoaa sitten pelaajille työkaluja ja automatisoituja harjoituksia oppiakseen irrottautumaan toimimattomista tavoista, poistamaan tapojen laukaisijoita ja luomaan uusia tapoja, jotka optimoivat hengityksen ja parantavat suorituskykyä.',
        'Yllä lueteltujen suorituskykymittausten lisäksi se voi myös parantaa lyhytkestoista muistia ja strategista päätöksentekoa sekä vähentää suoritusahdistusta ja muita haitallisia tunteita, esim. hypokapnian laukaisemaa vihaa.',
      ],
      requires: 'HUOMAA: CapnoGO™ E-urheilujärjestelmä sisältää myös lukitun version Basic-moduulista; lisämoduulien käyttö edellyttää Basic-moduulin lukituksesta vapautetun version (250,00 $) ostamista.',
    },
    groupwork: {
      name: 'Groupwork-moduuli',
      tagline: 'Työskentele samanaikaisesti jopa kuuden CapnoGO-laitteen kanssa,\nmukaan lukien HRV, työpajaympäristöissä.',
      paragraphs: [
        'Monet ammatinharjoittajat työskentelevät asiakkaiden kanssa ryhmäympäristöissä. Joissakin ryhmissä jäsenet jakavat henkilökohtaista hengitysfysiologiaansa toistensa kanssa ja oppivat toisiltaan ammatinharjoittajan ohjauksessa, esim. raskaana olevat naiset. Toisissa ryhmissä ammatinharjoittajat seuraavat jäsenten fysiologiaa, kun he kohtaavat saman haasteen tai suorittavat saman toiminnan, esim. ensiapuhenkilöstö ja urheilijat. Tämä moduuli tukee hengityskäyttäytymisen ja HRV:n reaaliaikaista havainnointia jopa kuudelle kohteelle kerrallaan. Ainutlaatuiset ryhmätyöraportit, mukaan lukien digitaaliset ja graafiset raportit, ovat sitten saatavilla CapnoDatabase™:ssa (Management-moduuli).',
      ],
      requires: 'Tämä moduuli edellyttää Clients- ja Management-moduuleja.',
    },
    hrv: {
      name: 'HRV-moduuli',
      tagline: 'Yhdistä CapnoSoftware ja Matkapuhelinmoduuli kolmansien osapuolten HRV-laitteisiin.\nYhdistä reaaliaikainen HRV reaaliaikaiseen hengitysfysiologiaan ja dataraportteihin.',
      paragraphs: [
        'Ihmiset ympäri maailmaa harjoittavat HRV-harjoittelua, jonka tärkeä osa on hengitysharjoittelu, stressin ja tunteiden hallintaan. HRV-moduuli tuo EKG- tai PPG-dataa kolmansien osapuolten Bluetooth-anturivalmistajilta, esim. Polar-vyöltä (saatavilla Amazonista), ja laajentaa CapnoSoftware™:n kapasiteettia sisältämään kattavan HRV-biopalauteharjoittelun yhdistettynä CapnoLearning®:iin.',
        'Se yhdistää HRV-harjoittelun henkilökohtaiset ja ammatilliset sovellukset PCO₂-seurantaan tietokoneilla, tableteilla ja matkapuhelimilla. Kaaviot sisältävät reaaliaikaisen sydämen sykkeen lyönti lyönniltä, hengitykseen liittyvän sinusrytmihäiriön (RSA) amplitudin, signaalihistoriat (keski- tai mediaaniarvojen reaaliaikainen suoratoisto), R-R-välien ajat (takogrammi), FFT-grafiikat (spektrianalyysi), yksittäiset taajuuskaistat (VLF, LF ja HF) sekä aktivaatio-, parasympaattisen sävyn ja parasympaattisen reservin indeksit.',
        'Näyttöihin sisältyy useita kaavioita näistä samoista signaaleista yhdessä hengitysfysiologian kanssa, esim. raaka PCO₂ ja PetCO₂. Matkapuhelinmoduulin sovellus tarjoaa yksinkertaistetun version yllä mainitusta.',
      ],
      requires: 'Tämä moduuli edellyttää kolmansien osapuolten Bluetooth HRV -laitteita, esim. Polar-vyötä (H9 ja H10).',
    },
    management: {
      name: 'Management-moduuli',
      tagline: 'Tarjoaa kattavat käytännönhallintatoiminnot\nhengityspalveluiden tarjoamiseen.',
      paragraphs: [
        'Management-moduuli korvaa Reports-moduulin ja tarjoaa yhdistettynä Clients-, Trainers- ja Groupwork-moduuleihin kattavan ihmisten, toimintojen ja datan hallinnan, mukaan lukien asiakkaat, istunnot, useat trainerit, useat laitteet, ryhmätyön, kenttäseurannan, laitteiden vuokrauksen, tetheringin itsenäisiin laitteisiin, lomakkeet ja niiden täyttämisen, automatisoidun raporttien kokoamisen sekä kotitehtävien antamisen.',
        'Kollega-trainereilla on omat kirjautumisensa, ja he voivat seurata omia asiakkaitaan, jotka voivat myös kirjautua sisään tarkastellakseen istuntodataansa, ammatinharjoittajan raportteja ja täytettyjä lomakkeita. ADMIN (omistaja) voi seurata kaikkia trainereita, laitteita, asiakkaita ja istuntoja. Tämä moduuli on käytettävissä sekä tietokoneen CapnoSoftware™:sta että Matkapuhelinsovelluksesta.',
        'Valittavana on lukuisia esikonfiguroituja istuntoraportteja, sekä yksilö- että ryhmäraportteja, joita voidaan uudelleenkonfiguroida ja tallentaa. Ammatinharjoittajat voivat valita tiettyjä tietueita ja koota ne automaattisesti yhdeksi kattavaksi raportiksi, esim. istunto- ja raporttimuistiinpanot, istunto- ja raporttikuvakaappaukset, täytetyt lomakkeet, numeerinen data, kaaviot ja merkinnät. CapnoDatabase™:n raportinluontityökaluja Cloud-palvelussa voidaan MYÖS käyttää samojen raporttien luomiseen datalla, joka sijaitsee offline-tilassa tietokoneella eikä Cloud-tilillä.',
      ],
    },
    muscles: {
      name: 'Lihakset (EMG) -moduuli',
      tagline: 'Yhdistä CapnoSoftware kolmansien osapuolten Bluetooth EMG-antureihin.\nHavainnoi reaaliaikaista lihasaktiivisuutta CapnoLearningin aikana.',
      paragraphs: [
        'Useimmat biopalauteammattilaiset sisällyttävät lihas- (EMG, elektromyografia) biopalauteharjoittelun suorittaessaan hengitysbiopalautetta asiakkaidensa kanssa. Tämä moduuli tuo jopa neljä EMG-signaalia samanaikaisesti kolmansien osapuolten Bluetooth EMG-anturivalmistajilta.',
        'Tämä moduuli laajentaa CapnoSoftware™:n kapasiteettia sisältämään monikanavaisen EMG-biopalauteharjoittelun, yhdistettynä CapnoGO™:n hengitysfysiologiaan ja HRV-moduulin HRV-fysiologiaan (jos käytössä). Se tarjoaa monigraafiset EMG-palautenäytöt, EMG-historiakaaviot sekä vasen-oikea EMG-harjoituskaaviot. Moduuli laajentaa myös CapnoDatabase™:a sisältämään EMG-dataraportteja yhdistettynä hengitysfysiologiaan (ja HRV:hen, jos käytössä).',
      ],
      requires: 'EMG-anturit on ostettava suoraan valmistajalta, esim. ANR osoitteesta www.anrcorp.com.',
    },
    practicums: {
      name: 'Practicums-moduuli',
      tagline: 'CapnoLearning-kirjassa esitellyt käytännön harjoitukset on automatisoitu\nhenkilökohtaista oppimista ja asiakkaiden kotitehtäviä varten.',
      paragraphs: [
        'Kirja CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) kuvaa 14 käytännön harjoitusta sekä oman että asiakkaan hengitystottumusten arviointiin, samoin kuin CapnoLearning®:iin. Practicums-moduuli tuo automatisoidut versiot kaikista 14 käytännön harjoituksesta CapnoSoftware™:aan, yhdessä automatisoitujen vaiheittaisten ohjeiden ja harjoituksen jälkeisten kyselylomakkeiden kanssa. Koska sekä harjoitus- että kyselydataa kerätään toistuvien istuntojen aikana, edistyminen (tai sen puute) esitetään sekä digitaalisessa että graafisessa muodossa.',
        'Raportteja voi tarkastella sekä itse tietokoneohjelmistossa että CapnoDatabase™:n Reports- ja Management-moduuleissa.',
      ],
    },
    reports: {
      name: 'Reports-moduuli',
      tagline: 'Tarjoaa PDF-raportit kaikille CapnoSystem-järjestelmille.\nJos käytössä, Management-moduuli korvaa Reports-moduulin.',
      paragraphs: [
        'Reports-moduuli sisältää esikonfiguroituja raportteja, joita voidaan muokata, tallentaa PDF-tiedostoina ja tulostaa; pääsyn istuntomuistiinpanoihin, äänimuistiinpanoihin, kuvakaappauksiin ja Zoom-tallenteisiin; lukuisia kaavion hallintatoimintoja (esim. merkinnät, vieritys, zoomaus), numeeristen datataulukoiden tarkastelun ja tulostuksen, kaavioiden linkittämisen, useiden datatietueiden tarkastelun tiettyjen istuntojen sisällä ja reaaliaikaisen signaalin toiston; sekä raporttimuistiinpanojen ja tallennetun datan kuvakaappausten ottamisen sisällytettäväksi PDF-raportteihin. Tämä moduuli on käytettävissä sekä tietokoneen CapnoSoftware™:sta että matkapuhelinsovelluksesta.',
      ],
    },
    trainers: {
      name: 'Trainers-moduuli',
      tagline: 'Yhdistä ammatinharjoittajat ja heidän asiakkaansa,\njotka tulevat osaksi CapnoSystemiäsi.',
      paragraphs: [
        'Monet ammatinharjoittajat työskentelevät saman organisaation kollegojen kanssa, jotka saattavat käyttää samaa CapnoGO™-laitetta tai lisälaitteita, jotka ovat saman organisaation omistuksessa.',
        'Tämä moduuli tarjoaa useille ammatinharjoittajille (Trainer) omat kirjautumistiedot samaan ADMIN-tiliin (omistaja) työskennelläkseen omien asiakkaidensa kanssa. Tämä mahdollistaa kollega-ammatinharjoittajien (trainer) työn seurannan ja tarkastelun heidän asiakkaidensa kanssa ADMIN:in tarpeen/toiveen mukaan.',
      ],
      requires: 'Trainers-moduuli edellyttää sekä Clients-moduulia että Management-moduulia.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Kaikille, jotka ovat kiinnostuneita omasta hengityksestään\nhengitystietoisuus, itsetutkiskelu ja itsesäätely.',
      includes: [
        'CapnoHeadset™ yhdellä CapnoSensor™:lla',
        'CapnoSoftware™, Tietokonemoduuli (Apple- ja/tai PC-ohjelmisto)',
        'CapnoDatabase™, Reports-moduuli (Cloud-tilillä)',
        'Yksi vuosi ilmainen Ohjelmisto- ja Cloud-tilaus (60,00 $ sen jälkeen)',
      ],
      subscriptions: ['Vuosittainen Ohjelmisto- ja Cloud-tilaus: 60,00 $ (ensimmäinen vuosi ilmainen)'],
    },
    esports: {
      subtitle: 'Ammattimaisille ja vakavasti otettaville pelaajille\nSuorituskyvyn parantaminen - fyysinen, kognitiivinen ja emotionaalinen.',
      includes: [
        'CapnoHeadset™ yhdellä CapnoSensor™:lla',
        'CapnoSoftware™, E-urheilusovellusmoduuli (Apple- ja/tai PC-ohjelmisto)',
        'CapnoDatabase™, Reports-moduuli (Cloud-tili)',
        'Yksi vuosi ilmainen Ohjelmisto- ja Cloud-tilaus (60,00 $ sen jälkeen)',
      ],
      subscriptions: ['Vuosittainen Ohjelmisto- ja Cloud-tilaus: 60,00 $ (ensimmäinen vuosi ilmainen)'],
      note: 'HUOMAA: E-urheiluasiakkaiden, jotka ostavat lisämoduuleja, on ostettava myös lukituksesta vapautettu Basic-moduuli.',
    },
    advanced: {
      name: 'CapnoGO™ Advanced-järjestelmä',
      subtitle: 'Itsenäisille ammatinharjoittajille, jotka tarjoavat \nhengitysoppimispalveluita asiakkaille.',
      includes: [
        'CapnoGO Basic neljällä lisämoduulilla:',
        '— Lisäominaisuudet-moduuli (ilmainen)',
        '— Matkapuhelinmoduuli',
        '— Clients-moduuli',
        '— Practicums-moduuli',
      ],
      subscriptions: ['Vuosittainen Ohjelmisto- ja Cloud-tilaus: 60,00 $ (ensimmäinen vuosi ilmainen)'],
    },
    professional: {
      name: 'CapnoGO™ Professional-järjestelmä',
      subtitle: 'Yrityksille, jotka tarjoavat hengitysoppimispalveluita \nhallinnoiden samalla ihmisiä, toimintoja ja teknologiaa.',
      includes: [
        'CapnoGO Basic seitsemällä lisämoduulilla ja palvelulla:',
        '— Lisäominaisuudet-moduuli (ilmainen)',
        '— Matkapuhelinmoduuli',
        '— Clients-moduuli',
        '— HRV-moduuli',
        '— Practicums-moduuli',
        '— Management (Tietokanta) -moduuli',
        '— Trainers-moduuli',
        '— Laajennettu takuu (kaksi vuotta ja tapaturmavahingot)',
      ],
      subscriptions: [
        'Vuosittainen Ohjelmisto- ja Cloud-tilaus: 60,00 $ (ensimmäinen vuosi ilmainen)',
        'Yksi vuosi ilmainen live-tekninen tuki — neljä tapaamista (195,00 $ sen jälkeen)',
      ],
    },
    group: {
      name: 'CapnoGO™ Group-järjestelmä',
      subtitle: 'Useiden osallistujien hengitysfysiologian samanaikaiseen\nhavainnointiin ryhmävuorovaikutuksen aikana.',
      includes: [
        'Jokainen laite sisältää:',
        'CapnoHeadset™ yhdellä CapnoSensor™:lla',
        'CapnoSoftware™, Tietokonemoduuli + CapnoDatabase™ Reports-moduuli',
        'Neljä lisämoduulia, yksi ilmainen:',
        '— Lisäominaisuudet-moduuli (ilmainen)',
        '— Clients-moduuli',
        '— Group-moduuli',
        '— Management-moduuli',
      ],
      subscriptions: [
        'Vuosittainen Ohjelmisto- ja Cloud-tilaus: 60,00 $ per laite (ensimmäinen vuosi ilmainen)',
        '2–6 CapnoGO-laitetta',
        '2–6 HRV-Bluetooth-anturia (HRV-moduulilla)',
      ],
    },
  },
  professionalCriteria: [
    'Kattava järjestelmä hengityspalveluiden hallintaan kuulostaa meistä ihanteelliselta.',
    'Aiomme käyttää useita laitteita liiketoiminnassamme, esim. kuntokeskuksessa.',
    'Useampi kuin yksi ammatinharjoittaja käyttää CapnoGO™:ta.',
    'Aiomme kerätä dataa kentällä, emme vain paikan päällä.',
    'Asiakkaat tarvitsevat omat kirjautumistietonsa nähdäkseen tietonsa ja raporttinsa.',
    'Aiomme vuokrata CapnoGO™-laitteita asiakkaille.',
    'Dataraporttien mukauttaminen ja automatisointi on meille tärkeää.',
    'On olennaista, että voimme luoda dataraportteja offline-tilassa, emme vain Cloud-palvelussa.',
    'Sisäänrakennetut haastattelulomakkeet asiakkaille ja trainereille olisivat meille hyödyllisiä.',
    'Käytämme CapnoGO™:ta tutkimustarkoituksiin.',
    'Monimuotoinen työskentely, eli EMG ja HRV, on peruskiveä palveluillemme.',
    'Ryhmätyö useiden asiakkaiden ja laitteiden kanssa sopii palvelumalliimme.',
  ],
}

export default fi
