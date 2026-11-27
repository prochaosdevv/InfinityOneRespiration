import type { SlideData } from '../slides'

// Finnish slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const fi: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p><strong className="text-brand">CapnoHeadset™</strong> näyttää siistiltä. Se on suorituskykyä parantava oppimislaite, joka näyttää siltä ja toimii siten. Se on kevyt (28 g) ja mukava. Se istuu korvien päällä ja kiertyy pään takaosan ympäri.</p>
        <p>Se yhdistyy vaivattomasti irrotettavaan <strong className="text-brand">CapnoSensor™</strong>-anturiin (mikro-CO₂-anturi mikroelektroniikalla), joka kiinnittyy mukavasti nenään. Yhdessä ne eivät ainoastaan striimaa reaaliaikaista dataa välittömään näyttöön ja analyysiin tietokoneilla, tableteilla ja matkapuhelimilla, vaan <em><strong>myös keräävät ja tallentavat dataa itsenäisesti ulkoisista laitteista riippumatta myöhempää lataamista varten.</strong></em> Tämä CapnoSensor™ yhdistyy CapnoHeadset™-laitteeseen kapealla, joustavalla ja hieman läpinäkyvällä litteällä johdolla magneetin avulla, ja se on vaihdettavissa sekunneissa tarpeen tai halun mukaan.</p>
        <p>Kulutustarvikkeita (esim. kanyylejä) ei ole, vaikka voit vaihtaa CapnoSensor™-anturin mistä tahansa syystä milloin tahansa, esim. osoittaaksesi sen tietylle henkilölle. Tämä anturi ei vaadi manuaalista nollakalibrointia. Vesi ja hiukkaset eivät koskaan ole ongelma. CO₂-kalibrointi ei ole tarpeen; jos olet epävarma, vaihda yksinkertaisesti CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™ toimii PC- ja Apple-tietokoneilla. Sen App-moduuli toimii matkapuhelimilla (Android ja iPhone) ja tableteilla (mukaan lukien iPad).</p>
        <p>Kuten muualla kuvattu, CapnoSoftware on modulaarinen. Se koostuu ohjelmisto<strong className="text-brand">MODUULI</strong>sovelluksista, jotka muodostavat hengitysoppimisjärjestelmän, <strong className="text-brand">CapnoSystem</strong>in, jonka käyttäjä voi mukauttaa tai ostaa suositelluissa kokoonpanoissa mieltymystensä mukaan.</p>
        <p>Se sisältää monia reaaliaikaisia hengitysfysiologian palautenäyttöjä, mukaan lukien raaka PCO₂, kapnogrammigrafiikka, uloshengityksen loppuvaiheen CO₂ (PetCO₂), hengitystiheys, kapniaindeksi (CO₂-vajausindeksi), haukkominen, hengityskatkot ja keskeytyneet hengitykset.</p>
        <p><em><strong>Se hallinnoi jopa kuutta itsenäistä CapnoHeadset™- ja HRV-laitetta samanaikaisesti</strong></em> ryhmätyötä varten (Groupwork-moduulilla).</p>
        <p><em><strong>Se yhdistyy automaattisesti kolmannen osapuolen puettaviin Bluetooth-laitteisiin</strong></em> HRV-, EMG- ja SpO₂-mittauksia varten, ja näyttää, integroi ja tallentaa sitten niiden signaalit yhdessä live- ja tallennetun CapnoGO™-hengitysdatan kanssa.</p>
        <p><strong>APUA:</strong> Lue kirja <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), katso ohjelmistossa saatavilla olevat lukuisat videokoulutukset, tutki yksityiskohtaista käyttöopasta, kysy vastauksia tekoälyltämme ohjelmiston toiminnasta ja ominaisuuksista, ja tilaa live-konsultointimme ohjelmistotukea varten.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoDatabase™ koostuu kahdesta kattavasta HIPAA-yhteensopivasta pilvipohjaisesta tietokantajärjestelmästä (toisensa poissulkevat):</p>
        <p><strong>(1) peruspalvelu Report-moduuli:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>datamuistioiden näyttäminen</li>
          <li>datamuistioiden muokkaaminen</li>
          <li>raporttien lataaminen</li>
          <li>datamuistioiden tulostaminen</li>
        </ul>
        <p><strong>(2) kattava Management-moduuli:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>raporttien luominen, näyttäminen, lataaminen, kokoaminen ja tulostaminen</li>
          <li>useiden Trainer-käyttäjien ja heidän Client-asiakkaidensa hallinta ja seuranta</li>
          <li>useiden instrumenttien ja vuokraustoiminnan tietojen seuranta</li>
          <li>ryhmätyön datamuistiot</li>
          <li>istuntolomakkeiden täyttäminen, tallentaminen, lataaminen, hakeminen ja tulostaminen</li>
          <li>itsenäinen CLIENT-kirjautuminen datan, raporttien ja lomakkeiden käyttöä varten</li>
          <li>itsenäinen TRAINER-kirjautuminen datan, raporttien ja lomakkeiden käyttöä varten</li>
          <li>työkalut offline-dataanalyysiin ja raporttien luomiseen</li>
          <li>monia datamuistioiden muokkaustoimintoja</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Perusmoduuli',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Sisältää ohjelmiston PC:lle ja Applelle ja sisältyy jo kaikkiin CapnoSystem-järjestelmiin.</p>
        <p>Perusmoduuli sisältää hengitystestiprotokollat, tehtävähaasteet, live-signaalin ja historian näytön, näytönhallintatyökalut, ruudunhallintatyökalut, signaalinhallintatyökalut, hengitysmallikoulutuksen, biopalautekoulutusnäytöt, näytön ja kaavion kuvakaappaukset, tekstimuistiinpanot live-istunnon aikana, äänimuistiinpanot live-istunnon aikana, muistiinpanojen ja kuvakaappausten tallentamisen työpöytäkansioon (riippumatta datan tallennuksesta), auditiivisen palautteen, verbaalisen palautteen, taustaseurannan (esim. tietokoneella työskennellessä), signaalikynnysten hallinnan, live-kaavion merkinnän, kolmannen osapuolen Bluetooth SpO₂-anturien integroinnin, useiden datamerkintöjen luomisen tallennettujen istuntojen sisällä, sekä monia näyttö- ja katselutoimintoja, kuten signaalin jäädyttämisen, X-akselin absoluuttisessa ajassa vs. kellonajassa, fonttikoon säätämisen ja vaihtamisen PetCO₂:n ja arvioidun PaCO₂:n välillä.</p>
      </div>
    ),
  },
  13: {
    title: 'Edistyneiden toimintojen moduuli',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Sisältää monia hyödyllisiä ominaisuuksia, mukaan lukien kytkemisen muihin käyttäjiin.</p>
        <p>Perusmoduulin vakio-ominaisuuksien lisäksi Edistyneiden toimintojen moduuli tarjoaa monia lisäominaisuuksia, mukaan lukien vastaavien historiakaavioiden lisäämisen live-signaalinäyttöihin (esim. hengitykset minuutissa ja kapniaindeksi), useiden signaalien päällekkäin asettamisen samassa kaaviossa (esim. PCO₂ HRV:n kanssa), arvioidun valtimo-PetCO₂ (PaCO₂) biopalautteen, vaihtoehtoiset visuaaliset biopalautevaihtoehdot (signaalin ja taustan värimuutokset), automatisoitujen tehtäväsekvenssien luomisen/tallentamisen (esim. lähtötaso, stressitekijä, palautuminen), useita digitaalisia näyttöjä keskiarvoista tai mediaaneista live-kaavioiden yllä (Nimirivi), digitaalisen esityksen liittyvistä signaaliarvoista live-kaavioiden yllä (Korollaarivi), "tyhjennä näyttö" -vaihtoehdon, vaihtoehtoiset signaalinmittayksiköt (mmHg, kPa, %), Y-akselin sijoittamisen (kaavion vasen tai oikea puoli), ruudukkoviivan esityksen kaaviossa (KYLLÄ/EI), signaalinäyttövaihtoehdot (esim. viivat, palkit), signaalin värin määrityksen, signaalin piilotushallinnan (PÄÄLLÄ, POIS), kynnysnäyttövaihtoehdot (esim. väri ja tausta), vaihtoehtoisten oletusvaihtoehtojen tallentamisen aloitusnäytölle, <strong>ja kytkemisen muihin CapnoGO™-omistajiin</strong>, eli asiakasinstrumenteista tulevan datan tallentamisen harjoittajan pilvitileille.</p>
        <p className="italic font-semibold">Kytkeminen tarkoittaa oman CapnoGO™:n yhdistämistä toisen henkilön CapnoGO™:hon. Vaatii Clients-moduulin.</p>
      </div>
    ),
  },
  14: {
    title: 'Matkapuhelinmoduuli',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Harjoita CapnoLearningia liikkeellä ollessasi.</p>
        <p>Monet käyttäjät haluavat mieluummin työskennellä tableteillaan ja matkapuhelimillaan kuin tietokoneillaan. Tietokoneella työskentely voi myös olla epäkäytännöllistä tai jopa mahdotonta. Matkapuhelinsovellus toimii sekä Android- että iPhone-laitteilla ja se voidaan ladata Apple App Storesta tai Play Storesta. Data tallennetaan Report-moduuliin tai Management-moduuliin.</p>
        <p>Matkapuhelinmoduulin reaaliaikainen seuranta, biopalaute ja datan tallennus sisältävät raaka PCO₂:n (kapnogrammi), PetCO₂:n, kapniaindeksin, hengitykset minuutissa, sekä kolmannen osapuolen SpO₂- ja HRV-fysiologian <b>(vain HRV-moduulin kanssa)</b>.
        </p>
        <p>
           Sovelluksen ominaisuuksiin kuuluvat hengitysmallikoulutus, testiprotokollat (esim. hengitystiheydet), tehtävähaastevaihtoehdot, teksti- ja äänimuistiinpanot, näytön tallennus (kuvakaappaukset), signaali- ja kynnyshallinta (esim. jäädytystoiminto), verbaalisen palautteen asetukset, digitaaliset lukemat (esim. SpO₂), Client- ja Trainer-valinta (vain Clients- ja Trainers-moduulien kanssa), sekä datan latausominaisuus CapnoHeadset™-laitteesta.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Clients-moduuli',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Kerää asiakasdataa, tekstimuistiinpanoja, äänimuistiinpanoja ja kuvakaappauksia. Luo raportteja.</p>
        <p>Harjoittajat, jotka tarjoavat hengitysarviointi- ja oppimispalveluita, haluavat väistämättä kerätä istuntodataa ja luoda istuntoraportteja tietyille asiakkaille tai muille käyttäjille — perheenjäsenille, ystäville ja kollegoille. Tämä moduuli tarjoaa tämän mahdollisuuden. Ilman sitä voit tallentaa dataa ja tietoja vain yhdellä nimellä (Self).</p>
        <p>Voit luoda ja muokata Client-profiileja ja tallentaa raakadataa, istuntomuistiinpanoja, kuvakaappauksia ja äänimuistiinpanoja CapnoDatabase™ Report-moduuliisi. Voit valita olemassa olevan Client-asiakkaan tai luoda uuden, sekä ennen live-näyttöihin siirtymistä että sen jälkeen. Voit myös valita antaa Client-asiakkaallesi oman yksilöllisen tietokantakirjautumisen omien tietojensa ja raporttiensa tarkastelua varten.</p>
      </div>
    ),
  },
  16: {
    title: 'E-urheilumoduuli',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Seuraa hengitystä (CO₂) epäonnistumisen ja onnistumisen hetkillä pelatessa. Tallenna reaktioaika, tarkkaavaisuusaika ja tarkkuus.</p>
        <p>Moduuli integroi CapnoLearning®:n ammattimaiseen e-urheilupelaamiseen, mukaan lukien <em>League of Legends</em>, <em>Counter-Strike 2</em> ja <em>Dota 2</em>. Moduuli seuraa CO₂:ta reaaliajassa pelatessasi ja tunnistaa tiettyjen tapahtumien, esim. pisteiden menetyksen, laukaisemat hengitystavat, jotka vakavasti vaarantavat hengityksen — ylihengitys, joka johtaa hypokapniaan.</p>
        <p>Erityisesti se mittaa hypokapnian vaikutuksia reaktioaikaan, tarkkaavaisuusaikaan ja tarkkuuteen pelien kriittisissä kohdissa. Sitten se tarjoaa pelaajille työkaluja ja automatisoituja harjoituksia oppiakseen irrottamaan toimimattomia tapoja, poistamaan käytöstä tapalaukaisimia ja vakiinnuttamaan uusia tapoja, jotka optimoivat hengityksen ja parantavat suorituskykyä.</p>
        <p>Yllä lueteltujen suorituskykymittareiden lisäksi se voi myös parantaa lyhytaikaista muistia ja strategista päätöksentekoa sekä vähentää suoritusahdistusta ja muita vaarantavia tunteita, esim. hypokapnian laukaisemaa vihaa.</p>
        <p className="font-semibold italic text-gray-600">HUOM: CapnoGO™ E-urheilujärjestelmä sisältää myös lukitun version Perusmoduulista; lisämoduulien käyttö vaatii avoimen version ostamisen Perusmoduulista ($250,00).</p>
      </div>
    ),
  },
  17: {
    title: 'Groupwork-moduuli',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Työskentele samanaikaisesti jopa kuuden CapnoGO-instrumentin kanssa, mukaan lukien HRV, työpajaympäristössä.</p>
        <p>Monet harjoittajat työskentelevät asiakkaiden kanssa ryhmäympäristöissä. Joissakin ryhmissä jäsenet jakavat henkilökohtaisen hengitysfysiologiansa toistensa kanssa, jolloin he voivat oppia toisiltaan harjoittajan ohjauksessa, esim. raskaana olevat naiset. Toisissa ryhmissä harjoittajat seuraavat jäsenten fysiologiaa heidän kohdatessaan saman haasteen tai suorittaessaan samaa toimintaa, esim. ensiauttajat ja urheilijat. Tämä moduuli mahdollistaa hengityskäyttäytymisen ja HRV:n live-tarkkailun jopa kuudelle henkilölle kerrallaan. Ainutlaatuiset ryhmätyöraportit, sekä digitaaliset että graafiset, ovat sitten saatavilla CapnoDatabase™:ssa (Management-moduuli).</p>
        <p className="italic font-semibold">Tämä moduuli vaatii Clients- ja Management-moduulit.</p>
      </div>
    ),
  },
  18: {
    title: 'HRV-moduuli',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Yhdistä CapnoSoftware ja Matkapuhelinmoduuli kolmannen osapuolen HRV-laitteeseen. Yhdistä live HRV live-hengitysfysiologian ja datamuistioiden kanssa.</p>
        <p>Ihmiset ympäri maailmaa harjoittavat HRV-koulutusta, jossa hengityskoulutus on tärkeä osa stressin- ja tunteidenhallintaa. HRV-moduuli tuo EKG- tai PPG-dataa kolmansien osapuolten Bluetooth-anturivalmistajilta, esim. Polar-vyö (saatavilla Amazonista), ja laajentaa CapnoSoftware™:n kapasiteettia sisältämään kattavan HRV-biopalautekoulutuksen yhdessä CapnoLearning®:n kanssa.</p>
        <p>Se integroi HRV-koulutuksen henkilökohtaiset ja ammatilliset sovellukset PCO₂-seurantaan tietokoneilla, tableteilla ja matkapuhelimilla. Kaaviot sisältävät reaaliaikaisen syke-sykkeeltä-syönnön, hengityksen sinusrytmian (RSA) amplitudin, signaalihistorian (keskiarvojen tai mediaanien live-striimauksen), R-R-välien ajat (takogrammi), FFT-grafiikan (spektrianalyysi), yksittäiset taajuuskaistat (VLF, LF ja HF) sekä aktivaatio-, parasympaattisen tonuksen ja parasympaattisen reservin indeksit.</p>
        <p>Näytöt sisältävät useita kaavioita näistä samoista signaaleista yhdessä hengitysfysiologian, esim. raakan PCO₂:n ja PetCO₂:n kanssa. Matkapuhelinmoduulin sovellus tarjoaa yksinkertaistetun version yllä olevasta.</p>
        <p className="italic font-semibold">Tämä moduuli vaatii kolmannen osapuolen Bluetooth HRV-laitteita, esim. Polar-vyö (H9 ja H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Management-moduuli',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Tarjoaa kattavat käytännönhallintatoiminnot hengityspalveluiden tuottamiseen.</p>
        <p>Management-moduuli korvaa Reports-moduulin ja tarjoaa yhdessä Client-, Trainer- ja Groupwork-moduulien kanssa kattavan hallinnan ihmisistä, toiminnoista ja datasta, mukaan lukien asiakkaat, istunnot, useat kouluttajat, useat instrumentit, ryhmätyö, kenttäseuranta, instrumenttien vuokraus, kytkeminen itsenäisiin instrumentteihin, lomakkeet ja niiden täyttäminen, automatisoitu raporttien kokoaminen ja kotitehtävien antaminen.</p>
        <p>Kollega-kouluttajilla on omat kirjautumistietonsa ja he voivat seurata omia asiakkaitaan, jotka voivat myös kirjautua sisään ja tarkastella omaa istuntodataansa, harjoittajaraporttejaan ja täytettyjä lomakkeitaan. ADMIN (omistaja) voi seurata kaikkia kouluttajia, instrumentteja, asiakkaita ja istuntoja. Tämä moduuli on saatavilla sekä tietokoneen CapnoSoftware™:sta että matkapuhelinsovelluksesta.</p>
        <p>Valittavana on monia ennalta määritettyjä istuntoraportteja, sekä yksilöllisiä että ryhmäpohjaisia, jotka voidaan konfiguroida uudelleen ja tallentaa. Harjoittajat voivat valita tiettyjä tietueita ja koota ne automaattisesti yhdeksi kattavaksi raportiksi, esim. istuntomuistiinpanot ja raportti, istuntokuvakaappaukset ja raportti, täytetyt lomakkeet, numeerinen data, kaaviot ja merkinnät.</p>
        <p>CapnoDatabase™:n pilviraportointityökaluja <strong>VOIDAAN MYÖS käyttää samantyyppisten raporttien luomiseen datalla, joka sijaitsee offline-tilassa tietokoneella</strong> pilvitilisi sijaan.</p>
      </div>
    ),
  },
  20: {
    title: 'Lihasmoduuli (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Yhdistä CapnoSoftware kolmannen osapuolen Bluetooth EMG-anturiin. Tarkkaile live-lihasaktiivisuutta CapnoLearningin aikana.</p>
        <p>Useimmat biopalauteharjoittajat sisällyttävät lihas- (EMG, elektromyografinen) biopalautekoulutuksen suorittaessaan hengitysbiopalautetta asiakkaidensa kanssa. Tämä moduuli tuo jopa neljä EMG-signaalia samanaikaisesti kolmansien osapuolten EMG Bluetooth-anturivalmistajilta.</p>
        <p>Moduuli laajentaa CapnoSoftware™:n kapasiteettia sisältämään monikanavaisen EMG-biopalautekoulutuksen yhdessä CapnoGO™:n tarjoaman hengitysfysiologian ja HRV-moduulin tarjoaman HRV-fysiologian kanssa (jos käytössä). Se tarjoaa monikaavioisia EMG-palautenäyttöjä, EMG-historiakaavioita ja vasen-oikea EMG-koulutuskaavioita. Moduuli laajentaa myös CapnoDatabase™:a sisältämään EMG-datamuistiot yhdessä hengitysfysiologian (ja HRV:n, jos käytössä) kanssa.</p>
        <p className="italic font-semibold">EMG-anturit on ostettava suoraan valmistajalta, esim. ANR osoitteesta <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Practicums-moduuli',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">CapnoLearning-kirjan käytännön harjoitukset automatisoidaan henkilökohtaista oppimista ja asiakkaan kotitehtäviä varten.</p>
        <p>Kirja <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) kuvaa 14 käytännön harjoitusta (practicumia) sekä itsensä että asiakkaan hengitystapojen arviointiin ja CapnoLearning®:iin. Practicums-moduuli tuo automatisoidut versiot kaikista 14 käytännön harjoituksesta CapnoSoftware™:ään yhdessä automatisoitujen vaihe vaiheelta -ohjeiden ja harjoituksen jälkeisten kyselyiden kanssa. Kun sekä harjoitus- että kyselydataa kerätään toistuvien istuntojen aikana, edistyminen (tai edistymisen puute) esitetään sekä digitaalisessa että graafisessa muodossa.</p>
        <p>Raportteihin pääsee käsiksi sekä itse tietokoneohjelmistossa että CapnoDatabase™:n Report- ja Management-moduuleissa.</p>
      </div>
    ),
  },
  22: {
    title: 'Reports-moduuli',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Tarjoaa PDF-raportteja kaikille CapnoSystem-järjestelmille. Jos käytössä, Management-moduuli korvaa Reports-moduulin.</p>
        <p>Reports-moduuli sisältää ennalta määritettyjä raportteja, jotka voidaan mukauttaa, tallentaa PDF-tiedostoina ja tulostaa; pääsyn istuntomuistiinpanoihin, äänimuistiinpanoihin, kuvakaappauksiin ja Zoom-tallenteisiin; monia kaaviotoimintoja (esim. merkintä, vieritys, zoomaus), numeeristen datataulukoiden näyttämisen ja tulostamisen, kaavioiden linkittämisen, useiden datamerkintöjen näyttämisen tiettyjen istuntojen sisällä ja live-signaalin toiston; sekä raporttimuistiinpanojen ja tallennetun datan kuvakaappausten ottamisen sisällytettäväksi PDF-raportteihin. Tämä moduuli on saatavilla sekä tietokoneen CapnoSoftware™:sta että matkapuhelinsovelluksesta.</p>
      </div>
    ),
  },
  23: {
    title: 'Trainers-moduuli',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Yhdistää harjoittajat ja heidän asiakkaansa, joista tulee osa CapnoSystem-järjestelmääsi.</p>
        <p>Monet harjoittajat työskentelevät samassa organisaatiossa olevien kollegoiden kanssa, jotka voivat käyttää samaa CapnoGO™-instrumenttia tai saman organisaation omistamia lisäinstrumentteja.</p>
        <p>Tämä moduuli antaa useille harjoittajille (Trainer) omat kirjautumistietonsa samaan ADMIN (omistaja) -tiliin työskennelläkseen omien asiakkaidensa kanssa. Tämä mahdollistaa kollegaharjoittajien (kouluttajien) työn seurannan ja tarkastelun heidän asiakkaidensa kanssa, kuten ADMIN saattaa vaatia/haluta.</p>
        <p className="italic font-semibold">Trainers-moduuli vaatii sekä Clients-moduulin että Management-moduulin.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">kaikille, jotka ovat kiinnostuneita omasta hengityksestään<br />hengityksen itsetietoisuus, itsetutkiskelu ja itsesäätely</p>
        <div>
          <p className="font-bold underline mb-2">SISÄLTÄÄ:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ yhdellä CapnoSensor™-anturilla</li>
            <li>CapnoSoftware™, Tietokonemoduuli (Apple- ja/tai PC-ohjelmisto)</li>
            <li>CapnoDatabase™, Report-moduuli (pilvitilillä)</li>
            <li>Vuosi ilmainen ohjelmisto- ja pilvitilaus</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Hinta: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Vuotuinen ohjelmisto- ja pilvitilaus: 60,00 $ (ensimmäinen vuosi ilmainen)</p>
          <p className="text-gray-500 text-xs">(tarkistukset, päivitykset, pilvitili)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-urheilu',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">ammattilais- ja vakavasti otettaville pelaajille<br />Suorituskyvyn parantaminen — fyysisesti, kognitiivisesti ja emotionaalisesti</p>
        <div>
          <p className="font-bold underline mb-2">SISÄLTÄÄ:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ yhdellä CapnoSensor™-anturilla</li>
            <li>CapnoSoftware™, E-urheilun sovellusmoduuli (Apple- ja/tai PC-ohjelmisto)</li>
            <li>CapnoDatabase™, Report-moduuli (pilvitili)</li>
            <li>Vuosi ilmainen ohjelmisto- ja pilvitilaus</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">HUOM: CapnoGO™ E-urheilu -asiakkaiden, jotka ostavat lisämoduuleja, on ostettava myös avoin Perusmoduuli.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Hinta: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Vuotuinen ohjelmisto- ja pilvitilaus: 60,00 $ (ensimmäinen vuosi ilmainen)</p>
          <p className="text-gray-500 text-xs">(tarkistukset, päivitykset, pilvitili)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ Advanced -järjestelmä',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">itsenäisille harjoittajille, jotka tarjoavat<br />hengitysoppimispalveluita asiakkailleen</p>
        <div>
          <p className="font-bold underline mb-2">SISÄLTÄÄ:</p>
          <p>CapnoGO Basic sisältäen</p>
          <p className="font-bold italic mt-1">Neljä lisämoduulia</p>
          <ul className="space-y-1 mt-1">
            <li>Edistyneiden toimintojen moduuli (ilmainen)</li>
            <li>Matkapuhelinmoduuli</li>
            <li>Clients-moduuli</li>
            <li>Practicums-moduuli</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Hinta: 1 745,00 $</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ Professional -järjestelmä',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">yrityksille, jotka tarjoavat hengitysoppimispalveluita,<br />samalla kun ne hallinnoivat ihmisiä, toimintoja ja teknologiaa</p>
        <div>
          <p className="font-bold underline mb-2">SISÄLTÄÄ:</p>
          <p>CapnoGO Basic sisältäen</p>
          <p className="font-bold italic mt-1">SEITSEMÄN lisämoduulia lisäpalveluilla</p>
          <ul className="space-y-1 mt-1">
            <li>Edistyneiden toimintojen moduuli (ilmainen)</li>
            <li>Matkapuhelinmoduuli</li>
            <li>Clients-moduuli</li>
            <li>HRV-moduuli</li>
            <li>Practicums-moduuli</li>
            <li>Management-moduuli (tietokanta)</li>
            <li>Trainers-moduuli</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Laajennettu takuu (kaksi vuotta, mukaan lukien tahaton vaurio)</li>
            <li>Vuosi ilmainen Live Tech Support - neljä tapaamista (195,00 $ sen jälkeen)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Hinta: 2 495,00 $</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Kumpi CapnoSystem™ — Advanced vai Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSystem™ Professional on harjoittajille, kouluttajille ja konsulteille, jotka tarjoavat hengityspalveluita olennaisena osana liiketoimintaansa, esim. suorituskykyvalmennus. Jos <strong>mikä tahansa määrä</strong> seuraavista ominaisuuksista/toiminnoista pätee sinuun, suosittelemme CapnoSystem™ Professionalia.</p>
        <ul className="space-y-2">
          {[
            'Kattava järjestelmä hengityspalveluiden hallintaan kuulostaa meille ihanteelliselta.',
            'Aiomme käyttää useita instrumentteja liiketoiminnassamme, esim. kuntokeskuksessa.',
            'Useampi kuin yksi harjoittaja käyttää CapnoGO™:ta.',
            'Aiomme kerätä dataa kentällä, emme vain paikan päällä.',
            'Asiakkaat tarvitsevat oman kirjautumisen nähdäkseen datansa ja raporttinsa.',
            'Suunnittelemme vuokraavamme CapnoGO™-instrumentteja asiakkaille.',
            'Datamuistioiden mukauttaminen ja automatisointi on meille tärkeää.',
            'On tärkeää meille pystyä luomaan datamuistioita offline-tilassa, ei vain pilvessä.',
            'Sisäänrakennettu haastattelulomake asiakkaille ja kouluttajille olisi meille hyödyllinen.',
            'Käytämme CapnoGO™:ta tutkimustarkoituksiin.',
            'Multimodaalinen työ, eli EMG ja HRV, on palvelumme perusta.',
            'Ryhmätyö useiden asiakkaiden ja instrumenttien kanssa sopii palvelumalliimme.',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 w-2 h-2 rounded-full bg-brand flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  30: {
    title: 'CapnoGO™ Group -järjestelmä',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">useiden pelaajien hengitysfysiologian<br />samanaikaiseen tarkkailuun ryhmätyöskentelyn aikana</p>
        <div>
          <p className="font-bold underline mb-2">SISÄLTÄÄ:</p>
          <p>CapnoGO Basic sisältäen</p>
          <p className="font-bold italic mt-1">Neljä lisämoduulia</p>
          <ul className="space-y-1 mt-1">
            <li>Edistyneiden toimintojen moduuli (ilmainen)</li>
            <li>Clients-moduuli</li>
            <li>Group-moduuli</li>
            <li>Management-moduuli</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Hinta: 1 745,00 $ per CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">per CapnoGO™</p>
          <p className="text-gray-500 text-xs">2–6 CapnoGO-instrumenttia</p>
          <p className="text-gray-500 text-xs">2–6 Bluetooth HRV-anturia (HRV-moduulilla)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'Tietoa CapnoSensor™:sta',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSensor on kertakäyttöinen mikroanturi. Jos instrumenttisi on kalibroimaton tai CO₂-signaali ei lue oikein, hävitä anturi ja vaihda se toiseen.</p>
        <p><strong>Henkilökohtainen käyttö:</strong> Voit käyttää yhtä anturia toistaiseksi henkilökohtaiseen käyttöön. Voit puhdistaa anturin 70 % isopropyylialkoholilla. Käytä tähän suihkepulloa. Noudata CapnoSensor™:n mukana toimitettuja ohjeita.</p>
        <p><strong>Ammattikäyttö:</strong> Osoita CapnoSensor™ asiakkaalle. Varmista, että he ymmärtävät, että se on vain heidän omaan käyttöönsä. Sisällytä kustannus palkkioosi tai veloita se erikseen. Anna tai myy se asiakkaallesi. Kirjoita heidän nimensä CapnoSensor™:n mukana toimitettuun pussiin. Voit käyttää sitä toistaiseksi saman asiakkaan kanssa. ÄLÄ käytä samaa CapnoSensor™:ia useiden asiakkaiden kanssa.</p>
        {/* <p className="font-semibold text-brand">Voit ostaa viiden CapnoSensor™:n pakkauksia hintaan 295,00 $.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Lisäinstrumentit',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Sovellusmoduulit ovat tiettyjen instrumenttien komponentteja. Ostettaessa ne osoitetaan tietyille CapnoHeadset™-laitteille. Jokainen instrumentti vaatii oman moduulikokoonpanonsa.</p>
        <p><em><strong>Jos päätät ostaa lisäinstrumentteja</strong></em>, voit valita joko <strong>ITSENÄISTEN</strong> tilien luomisen jokaiselle niistä <strong>TAI</strong> sisällyttää ne <strong>SAMAAN</strong> tiliin. Jos ne ovat samalla tilillä, kaikkien dataa hallinnoidaan yhdessä samoilla kirjautumistiedoilla. Jotta voit määrittää useita järjestelmiä samalle tilille, määritä jokainen CapnoGO-instrumentti vähintään näillä kolmella moduulilla: Edistyneet toiminnot, Clients ja Management.</p>
        <p>Jos lisäät HRV-moduulin yhteen CapnoGO-järjestelmään, mutta et toiseen, HRV-työ on mahdollista vain kyseistä instrumenttia käytettäessä. Esimerkiksi kahden Advanced-järjestelmiksi konfiguroidun CapnoGO™-instrumentin yhdistäminen vaatii kahden Management-moduulin ostamisen, yhden jokaista Advanced-järjestelmää kohti.</p>
      </div>
    ),
  },
  33: {
    title: 'Vuotuiset tilaukset',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Ohjelmisto- ja pilvitilaus: 60,00 $</p>
          <p className="italic mb-2">Sisältää seuraavat palvelut:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Tekoälytuki</li>
            <li>Ohjelmistopäivitykset</li>
            <li>Ohjelmistotarkistukset</li>
            <li>Pilvitietokantatili</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Live Tech Support: 195,00 $</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Live-ohjelmisto- ja sovellustuki sopimuksen mukaan</li>
            <li>Sisältää neljä tapaamista</li>
            <li className="text-red-600 font-medium">Tämä palvelu EI sisällä hengityskonsultointia.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Laajennettu takuu',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">PÄIVITYKSET</p>
          <ul className="space-y-1">
            <li>Päivitys Basicista Advancediin: 750,00 $</li>
            <li>Päivitys Basicista Professionaliin: 1 500 $</li>
            <li>Päivitys Advancedista Professionaliin: 750,00 $</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Viiden pakkaus: 295,00 $ (59,00 $ kappale)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">LAAJENNETTU TAKUU</p> */}
          <ul className="space-y-1">
            <li>Ostettava yhdessä CapnoGO™:n kanssa</li>
            <li>Kaksi vuotta, 145,00 $</li>
            <li>Tahaton vaurio</li>
            <li>Ei sisällä kertakäyttöistä CapnoSensor™:ia</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default fi
