import type { ContentBlocksData } from './types'

// Finnish translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/fi.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const fi: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Patentti haussa</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong> on hyvinvointilaite, jonka avulla
        opetetaan, opitaan, ohjataan ja tutkitaan hengityskäyttäytymistä hengitysfysiologisesta
        ja käyttäytymiseen liittyvästä näkökulmasta.
      </p>
      <p>
        CapnoGO yhdistää hengitysfysiologian, CO₂-teknologian ja käyttäytymistieteen auttaakseen
        käyttäjiä oppimaan hengitystapoja ja -tottumuksia, jotka optimoivat hengityksen ja
        suorituskyvyn.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> on teknologiaa hengitystottumusten
        tunnistamiseen, muokkaamiseen, purkamiseen ja oppimiseen — tottumusten, jotka
        vaikuttavat suoraan hiilidioksidin (CO₂) säätelyyn; toisin sanoen{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> on elektroninen hyvinvointi-headset,
        joka yhdessä CapnoSensor™:n, CapnoSoftware™:n ja CapnoDatabase™:n kanssa tarjoaa
        reaaliaikaista palautetta CO₂:n itsesäätelyn oppimiseen ja hengityksen optimointiin.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong> tekee paljon enemmän kuin
        pelkästään tarjoaa mielenkiintoista ja tärkeää tietoa hengityksestäsi; se tarjoaa
        reaaliaikaisia käyttäytymisratkaisuja hengityksen optimointiin.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Käyttökohteet</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO voi auttaa ketä tahansa</strong>, joka
        on aidosti kiinnostunut hengitystieteestä hengitysfysiologisesta ja
        suorituskykynäkökulmasta, niin ammatti- kuin yksityiskäyttäjiäkin. CapnoGO™ on
        suunniteltu auttamaan ihmisiä, joilla on käyttäytymiseen liittyvästä hengityksen
        heikentymisestä johtuvia puutteita ja oireita, oppimaan hengitystottumuksia, jotka
        parantavat terveyttä ja optimoivat suorituskykyä.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGOn ammattikäyttö</strong>, jossa
        ammattilaiset neuvovat asiakkaita, sopii urheiluvalmentajille, yritysvalmentajille,
        neuvonantajille, ensiauttajille, personal trainereille, terveyskasvattajille,
        terveydenhuollon ammattilaisille, sosiaalipalvelujen tarjoajille, mielenterveysalan
        ammattilaisille, suorituskykykonsulteille, henkilökohtaisille valmentajille,
        itseavun asiantuntijoille (esim. jooga, meditaatio) ja opettajille.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGOn henkilökohtainen käyttö</strong>, jossa
        käyttäjät tutkivat omaa hengitystään, sopii kaikille, jotka ovat kiinnostuneita
        tunnistamaan ja oppimaan hengityskäyttäytymisestä, -tottumuksista ja -kaavoista, jotka
        vaikuttavat henkilökohtaiseen terveyteen ja suorituskykyyn, mukaan lukien tietyt
        puutteet ja oireet (esim. tarkkaavaisuuden herpaantuminen koetilanteessa).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong> on
        hengitysoppimisjärjestelmä. Se koostuu CapnoHeadset™:sta, CapnoSensor™:sta,
        CapnoSoftware™:sta ja CapnoDatabase™:sta, jotka yhdessä tarjoavat käyttäjille kattavat
        CapnoLearning-opetussuunnitelmat CO₂:n itsesäätelyn oppimiseen hengityksen ja
        suorituskyvyn optimoimiseksi.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong> tarjoaa yhdessä
        elektronisen <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>:n{' '}
        <span className="text-red-600">kanssa</span> innovatiivisen läpimurtoteknologian
        (patentti haussa), jota voi käyttää missä ja milloin tahansa hengityksen itsesäätelyn
        oppimiseen, mukaan lukien CO₂:n tarkkailu, biopalaute ja datan tallennus (esim. urheilun
        aikana).
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> on modulaarinen. Se
        koostuu 10 tietystä sovellusmoduulista, CapnoModules™, käytettäväksi PC- ja
        Apple-tietokoneilla, tableteilla ja matkapuhelimilla. Käyttäjät voivat konfiguroida tai
        mukauttaa omat CapnoSystem-järjestelmänsä tarpeidensa mukaan tai ostaa suositellun
        Systemin: <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (yksityiskäyttäjät),{' '}
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (pelaajat),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (itsenäiset
        harjoittajat), Professional (yritykset) ja{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (työpajojen vetäjät).
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong> koostuu kahdesta
        pilvipohjaisesta moduulistaan kahdeksi HIPAA-yhteensopivaksi dataanalyysisovellukseksi
        (Reports- ja Management-moduulit) hengitys- ja siihen liittyvien
        fysiologiaraporttien luomiseen, muokkaamiseen ja hallintaan.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> näyttää siistiltä.
        Se on suorituskykyä parantava oppimislaite, joka näyttää siltä ja toimii siten. Se on
        kevyt (28 g) ja mukava. Se istuu korvien päällä ja kiertyy pään takaosan ympäri.
      </p>
      <p>
        Se yhdistyy vaivattomasti irrotettavaan{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong>-anturiin
        (mikro-CO₂-anturi mikroelektroniikalla), joka kiinnittyy mukavasti nenään. Yhdessä ne
        striimaavat reaaliaikaista dataa välittömään näyttöön ja analyysiin tietokoneilla,
        tableteilla ja matkapuhelimilla, ja ne myös keräävät ja tallentavat dataa itsenäisesti
        ulkoisista laitteista riippumatta myöhempää lataamista varten. Tämä CapnoSensor™
        yhdistyy CapnoHeadset™-laitteeseen kapealla, joustavalla ja hieman läpinäkyvällä litteällä
        johdolla magneetin avulla, ja se on vaihdettavissa sekunneissa tarpeen tai halun mukaan.
      </p>
      <p>
        Kulutustarvikkeita (esim. kanyylejä) ei ole, vaikka voit vaihtaa CapnoSensor™-anturin
        mistä tahansa syystä milloin tahansa, esim. osoittaaksesi sen tietylle henkilölle. Tämä
        anturi ei vaadi manuaalista nollakalibrointia. Vesi ja hiukkaset eivät koskaan ole
        ongelma. CO₂-kalibrointi ei ole tarpeen; jos olet epävarma, vaihda yksinkertaisesti
        CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor on kertakäyttöinen mikroanturi. Jos instrumenttisi on kalibroimaton tai
        CO₂-signaali ei lue oikein, hävitä anturi ja vaihda se toiseen.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Henkilökohtainen käyttö</h4>
          <p className="text-sm text-gray-700">
            Voit käyttää yhtä anturia toistaiseksi henkilökohtaiseen käyttöön. Voit puhdistaa
            anturin 70 % isopropyylialkoholilla. Käytä tähän suihkepulloa. Noudata
            CapnoSensor™:n mukana toimitettuja ohjeita.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Ammattikäyttö</h4>
          <p className="text-sm text-gray-700">
            Osoita CapnoSensor™ asiakkaalle. Varmista, että he ymmärtävät, että se on vain
            heidän omaan käyttöönsä. Sisällytä kustannus palkkioosi tai veloita se erikseen.
            Anna tai myy se asiakkaallesi. Kirjoita heidän nimensä CapnoSensor™:n mukana
            toimitettuun pussiin. Voit käyttää sitä toistaiseksi saman asiakkaan kanssa. ÄLÄ
            käytä samaa CapnoSensor™:ia useiden asiakkaiden kanssa.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Voit ostaa viiden CapnoSensor™:n pakkauksia hintaan 295,00 $.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> toimii PC- ja
          Apple-tietokoneilla. Sen App-moduuli toimii matkapuhelimilla (Android ja iPhone) ja
          tableteilla (mukaan lukien iPad).
        </p>
        <p>
          Kuten muualla kuvattu, CapnoSoftware on modulaarinen. Se koostuu sovellus-
          <strong className="italic text-[rgb(77,0,77)]">Moduuleista</strong>, jotka muodostavat
          hengitysoppimisjärjestelmän, <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>in,
          jonka käyttäjä voi mukauttaa tai ostaa suositelluissa kokoonpanoissa mieltymystensä
          mukaan.
        </p>
        <p>
          Se sisältää monia reaaliaikaisia hengitysfysiologian palautenäyttöjä, mukaan lukien
          raaka PCO₂, kapnogrammigrafiikka, uloshengityksen loppuvaiheen CO₂ (PetCO₂),
          hengitystiheys, kapniaindeksi (CO₂-vajausindeksi), haukkominen, hengityskatkot ja
          keskeytyneet hengitykset.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Se hallinnoi jopa kuutta itsenäistä CapnoHeadsets™- ja HRV-laitetta samanaikaisesti
          </strong>{' '}
          ryhmätyötä varten (Groupwork-moduulilla).{' '}
          <strong className="italic text-gray-900">
            Se yhdistyy automaattisesti kolmannen osapuolen puettaviin Bluetooth-laitteisiin
            HRV-, EMG- ja SpO₂-mittauksia varten,
          </strong>{' '}
          ja näyttää, integroi ja tallentaa sitten niiden signaalit yhdessä live- ja tallennetun
          CapnoGO™-hengitysdatan kanssa.
        </p>
        <p>
          <strong className="text-gray-900">APUA:</strong> Lue kirja{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), katso
          ohjelmistossa saatavilla olevat lukuisat videokoulutukset, tutki yksityiskohtaista
          käyttöopasta, kysy vastauksia tekoälyltämme ohjelmiston toiminnasta ja ominaisuuksista,
          ja tilaa live-konsultointimme ohjelmistotukea varten.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong> koostuu kahdesta (toisensa
        poissulkevasta) kattavasta HIPAA-yhteensopivasta pilvipohjaisesta tietokantajärjestelmästä:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Peruspalvelu <span className="text-[rgb(77,0,77)]">Report-moduuli</span>, johon
            kuuluu:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• datamuistioiden näyttäminen;</li>
            <li>• datamuistioiden muokkaaminen;</li>
            <li>• raporttien lataaminen; ja</li>
            <li>• datamuistioiden tulostaminen.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Kattava <span className="text-[rgb(77,0,77)]">Management-moduuli</span>, johon
            kuuluu:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• raporttien luominen, näyttäminen, lataaminen, kokoaminen ja tulostaminen;</li>
            <li>• useiden Trainer-käyttäjien ja heidän Client-asiakkaidensa hallinta ja seuranta;</li>
            <li>• useiden instrumenttien ja vuokraustoiminnan tietojen seuranta;</li>
            <li>• ryhmätyön datamuistiot;</li>
            <li>• istuntolomakkeiden täyttäminen, tallentaminen, lataaminen, hakeminen ja tulostaminen;</li>
            <li>• itsenäinen CLIENT-kirjautuminen datan, raporttien ja lomakkeiden käyttöä varten;</li>
            <li>• itsenäinen TRAINER-kirjautuminen datan, raporttien ja lomakkeiden käyttöä varten;</li>
            <li>• työkalut offline-dataanalyysiin ja raporttien luomiseen; ja</li>
            <li>• monia datamuistioiden muokkaustoimintoja.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem-vaihtoehdot</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Peruskokoonpanot</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              kaikille, jotka ovat kiinnostuneita omasta hengityksestään — hengityksen
              itsetietoisuus, itsetutkiskelu ja itsesäätely
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-urheilu</p>
            <p className="text-sm">
              ammattilais- ja vakavasti otettaville pelaajille — suorituskyvyn parantaminen:
              fyysisesti, kognitiivisesti ja emotionaalisesti
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Suositellut CapnoSystem-järjestelmät</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Advanced-järjestelmä</p>
            <p className="text-sm">itsenäisille harjoittajille, jotka tarjoavat hengitysoppimispalveluita asiakkailleen</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Professional-järjestelmä</p>
            <p className="text-sm">
              yrityksille, jotka tarjoavat hengitysoppimispalveluita samalla kun ne hallinnoivat
              ihmisiä, toimintoja ja teknologiaa
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Group-järjestelmä (2–6 instrumenttia)</p>
            <p className="text-sm">
              useiden pelaajien hengitysfysiologian samanaikaiseen tarkkailuun
              ryhmätyöskentelyn aikana
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Huom:</strong> Voit lisätä moduuleja mihin tahansa näistä järjestelmistä milloin
        tahansa, esim. Lihasmoduulin (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced vai Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ Professional on harjoittajille, kouluttajille ja konsulteille, jotka
        tarjoavat hengityspalveluita olennaisena osana liiketoimintaansa, esim.
        suorituskykyvalmennus. Jos mikä tahansa määrä seuraavista ominaisuuksista/toiminnoista
        pätee sinuun, suosittelemme CapnoSystem™ Professionalia.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          <div key={item} className="flex items-start">
            <span className="text-black font-bold mr-3">→</span>
            <span className="text-gray-700">{item}</span>
          </div>
        ))}
      </div>
    </div>
  ),

  instruments: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Lisäinstrumentit</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Sovellusmoduulit ovat tiettyjen instrumenttien komponentteja. Ostettaessa ne osoitetaan
        tietyille CapnoHeadsets™-laitteille. Jokainen instrumentti vaatii oman
        moduulikokoonpanonsa.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Jos päätät ostaa lisäinstrumentteja</strong>, voit valita joko{' '}
        <strong>ITSENÄISTEN</strong> tilien luomisen jokaiselle niistä <strong>TAI</strong>{' '}
        sisällyttää ne <strong>SAMAAN</strong> tiliin. Jos ne ovat samalla tilillä, kaikkien
        dataa hallinnoidaan yhdessä samoilla kirjautumistiedoilla. Jotta voit määrittää useita
        järjestelmiä samalle tilille, määritä jokainen CapnoGO-instrumentti vähintään näillä
        kolmella moduulilla:{' '}
        <strong className="italic">Edistyneet toiminnot, Clients ja Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Jos lisäät HRV-moduulin yhteen CapnoGO-järjestelmään, mutta et toiseen, HRV-työ on
        mahdollista vain kyseistä instrumenttia käytettäessä. Esimerkiksi kahden
        Advanced-järjestelmiksi konfiguroidun CapnoGO™-instrumentin yhdistäminen vaatii kahden
        Management-moduulin ostamisen, yhden jokaista Advanced-järjestelmää kohti.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Tuotteet</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-urheilu:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>

      <p className="font-bold italic mt-6">Suositellut ennalta konfiguroidut CapnoSystem™-järjestelmät:</p>
      <p>Systemin ostoon sisältyy Edistyneiden toimintojen moduuli maksutta.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Advanced-järjestelmä:{' '}
          <strong className="text-black">1 745,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Professional-järjestelmä:{' '}
          <strong className="text-black">2 495,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Group-järjestelmä (2–6 instrumenttia):{' '}
          <strong className="text-black">1 745 $ / kpl</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Yksittäiset moduulit:</span> <strong className="text-black">250,00 $ / kpl</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">295,00 $</strong> viiden kappaleen
          pakkaus
        </p>
      </div>

      <div className="mt-6">
        <p>
          Laajennettu takuu: <strong className="text-black">145,00 $</strong>
        </p>
        <p>Ostettava yhdessä CapnoGO™:n kanssa</p>
        <p>Kaksi vuotta, tahaton vaurio</p>
        <p>Ei sisällä kertakäyttöistä CapnoSensor™:ia</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Vuotuiset tilaukset</h2>

      <p className="font-bold">
        Ohjelmisto- ja pilvitilaus: <strong className="text-black">60,00 $</strong>
      </p>
      <p className="italic mt-4">Sisältää seuraavat palvelut:</p>
      <p>Tekoälytuki</p>
      <p>Ohjelmistopäivitykset</p>
      <p>Ohjelmistotarkistukset</p>
      <p>Pilvitietokantatili</p>

      <p className="font-bold mt-6">
        Live Tech Support: <strong className="text-black">195,00 $</strong>
      </p>
      <p className="mt-2">Live-ohjelmisto- ja sovellustuki sopimuksen mukaan</p>
      <p>Sisältää neljä tapaamista</p>
      <p>Tämä palvelu EI sisällä hengityskonsultointia.</p>
    </div>
  ),

  'system-detail': {
    price: 'Hinta',
    includes: 'Sisältää',
  },

  'products-label': 'Tuotteet',
  'annual-subscriptions-label': 'Vuotuiset tilaukset',
}

export default fi
