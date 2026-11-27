import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Vatsaoireet', 'pahoinvointi, oksentelu, kouristukset, turvotus'],
  ['Autonominen hermosto ja stressi', 'akuutti väsymys, krooninen väsymys, päänsärky, lihaskipu, heikotus'],
  ['Sydän ja verenkierto', 'sydämentykytys, takykardia, rytmihäiriöt, angina-tyyppiset oireet, EKG-poikkeavuudet'],
  ['Kognitiiviset', 'tarkkaavaisuushäiriöt, oppimisvaikeudet, muistiongelmat, aivosumu, ajattelun vaikeus'],
  ['Tietoisuus', 'dissosiaatio, tilan muutos, huimaus, pyörtyminen, sekavuus, hallusinaatiot'],
  ['Tunne-elämä', 'ahdistus, viha, pelko, paniikki, fobia, jännitys, huoli, itkuisuus, alavireisyys'],
  ['Liikkuminen', 'koordinaation heikkeneminen, hidastunut reaktioaika, tasapainon heikkeneminen, havaintokyvyn heikkeneminen'],
  ['Suorituskyky', 'uniapnea, unettomuus, ahdistus, mielikuvaharjoittelu, keskittyminen, kestävyys, lihastoiminta, väsymys, kipu'],
  ['Ääreisoireet', 'pistely, tunnottomuus, vapina, nykiminen, väristys, kylmyys, hikoilu'],
  ['Psykologiset', 'muutokset persoonallisuudessa, itsetunnossa, muistissa, tunteissa, ajattelussa'],
  ['Hengitys', 'hengenahdistus, hengitysteiden vastuksen kasvu, keuhkoputkien supistuminen, astman kaltaiset oireet'],
  ['Aistit', 'näön sumeneminen, äänet tuntuvat etäisiltä, kivunsietokynnyksen lasku, habituaation heikkeneminen, suun kuivuminen'],
  ['Luustolihakset', 'tetania, hyperrefleksia, kouristus, heikotus, väsymys, kipu, nielemisvaikeudet'],
  ['Sileät lihakset', 'aivojen, sepelvaltimoiden, keuhkoputkien, suoliston, silmien, sisäelinten ja istukan verisuonten supistuminen'],
]

const fi: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Hengityskäyttäytyminen',
    body: (
      <TextSlide
        title="Hengityskäyttäytyminen"
        paragraphs={[
          'Hengitys on paljon laajempi aihe kuin olet ehkä koskaan kuvitellut. Kyse on paljon muustakin kuin yksinkertaisesta mekaniikasta, joka voi olla hyvää tai vähemmän hyvää, esimerkiksi pallealla hengittämisestä tai ei. Kyse on myös paljon muusta kuin hapen sisäänotosta ja hiilidioksidin poistosta. Kun keskitytään vain hengitystekniikoihin, joilla pyritään voimaan paremmin, esimerkiksi hitaaseen hengitykseen rentoutumiseksi, jää huomaamatta hengityksen valtava merkitys käyttäytymisenä terveydelle ja suorituskyvylle.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Hengitystottumukset',
    body: (
      <TextSlide
        title="Hengitystottumukset"
        italicBody
        citation="journal"
        paragraphs={[
          'Meillä kaikilla on hengitystottumuksia, joista osa voi heikentää hengitystoimintaa, kun hengitysmekaniikka ei enää vastaa hengityskemiaa. Niiden vaikutukset fysiologiaan voivat olla huomattavia, aiheuttaen lamaannuttavia fyysisiä oireita, psykologisia muutoksia ja suorituskyvyn heikkenemistä. Valitettavasti hengitystä heikentäviä tottumuksia tunnistetaan harvoin, niiden vaikutukset yhdistetään virheellisesti muihin syihin, ja niiden ratkaisut ovat usein oireenmukaisia, keskittyen oireisiin syiden sijaan, esimerkiksi rentoutumistekniikoihin. Hengityksen ymmärtäminen käyttäytymisenä, jota säätelevät sekä fysiologiset että käyttäytymisperiaatteet, asettaa nämä puutteet oikeaan mittasuhteeseen ja tarjoaa ratkaisuja hengityskäyttäytymisanalyysin pohjalta.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Hyvät ja Huonot Tottumukset',
    body: (
      <TextSlide
        title="Hyvät ja Huonot Tottumukset"
        italicBody
        citation="book"
        paragraphs={[
          'Hengitys on käyttäytymistä, ja sitä ohjaavat psykologiset tekijät, ei vain fyysiset. Tämä tarkoittaa, että me kaikki opimme hengitystottumuksia, sekä hyviä että huonoja. Hyvä hengitys optimoi hengitystoiminnan ja tasapainottaa happo-emästasapainoa. Se edellyttää veren (ja muualla elimistössä olevan) CO₂:n tarkkaa refleksinomaista säätelyä, joka ohjaa kehon pH-arvoa hetkestä toiseen. Huonot hengitystottumukset heikentävät tätä fysiologiaa ja voivat laukaista salakavalasti lamaannuttavia seurauksia, esimerkiksi paniikkikohtauksen. Hyvät hengitystottumukset voivat optimoida tätä fysiologiaa ja parantaa terveyttä ja suorituskykyä sekä välittömästi että pitkällä aikavälillä, esimerkiksi onnistuneen julkisen esiintymisen muodossa.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Heikentynyt Hengitystoiminta',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Heikentynyt Hengitystoiminta</h2>
        <div className="space-y-4">
          <p>
            Tilastot viittaavat siihen, että kymmenet miljoonat ihmiset maailmanlaajuisesti kärsivät
            hengitystoimintaa heikentävien hengitystottumusten aiheuttamista syvistä ja usein
            väärinymmärretyistä oireista ja puutteista.
          </p>
          <p>
            Tämä heikentyminen johtuu ensisijaisesti{' '}
            <strong className="italic text-[rgb(77,0,77)]">käyttäytymisperäisestä hypokapniasta</strong>,
            eli hiilidioksidin (CO₂) puutteesta, jonka aiheuttavat noidankehämäiset hengitystottumukset.
          </p>
          <p>
            Kyselytietojen mukaan se on syynä 60 %:iin ambulanssikäynneistä Yhdysvaltojen suurkaupungeissa
            sekä selittämättömiin oireisiin ja puutteisiin jopa 25 %:lla Yhdysvaltojen väestöstä.
          </p>
          <p>
            Valitettavasti ammattilaiset tunnistavat nämä tottumukset harvoin, niiden vaikutukset
            yhdistetään virheellisesti muihin syihin, ja niiden ratkaisut ovat pääasiassa oireenmukaisia,
            keskittyen oireisiin syiden sijaan.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Käyttäytymisperäinen Hypokapnia',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Käyttäytymisperäinen Hypokapnia</h2>
        <p className="font-bold text-gray-900 mb-3">Vaikutukset Terveyteen ja Suorituskykyyn</p>
        <ul className="space-y-1.5 text-sm text-left">
          {hypocapniaEffects.map(([label, text]) => (
            <li key={label}>
              • {label}: {text}
            </li>
          ))}
        </ul>
        <JournalCitation />
      </div>
    ),
  },
  'breathing-psychophysiology': {
    label: 'Hengityksen Psykofysiologia',
    body: (
      <TextSlide
        title="Hengityksen Psykofysiologia"
        italicBody
        citation="journal"
        paragraphs={[
          'Tahdonalaisen hengityksen ja refleksinomaisen hengityksen, mekaniikan ja kemian, välistä suhdetta ei voi täysin ymmärtää ilman, että ymmärtää itse fysiologian psykologista luonnetta. Hengitys, kuten mikä tahansa muukin käyttäytyminen, on motivoitunutta ja muuttuu sen seurausten mukaan. Hengitys ei ole yksinkertaisesti mieletöntä fysiologian automatisointia, jota voitaisiin jotenkin tietoisesti ohjailla itseavun nimissä. Se on todellisuudessa paljon enemmän kuin tämä. Hengitysfysiologian manipulointi hyvässä tarkoituksessa, ottamatta huomioon sen psykologista luonnetta, ei tee oikeutta hengityksen rikkaudelle ja monimutkaisuudelle.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Tahdonalainen Hengitys ja Refleksihengitys',
    body: (
      <TextSlide
        title="Tahdonalainen Hengitys ja Refleksihengitys"
        italicBody
        citation="book"
        paragraphs={[
          'Tahdonalainen hengitys ja refleksihengitys eivät ole sama asia. Tahdonalainen hengitys on käyttäytymistä. Refleksihengitys on refleksinomaista. Hengitystottumukset toimivat niiden laukaisimien, motivaation ja psykologisten seurausten pohjalta. Kun nämä tottumukset eivät ole sopusoinnussa hengityskemian kanssa, syntyy ongelmia - ja paljon niitä. Toimivatko tottumuksesi puolestasi vai sinua vastaan? Miten ne vaikuttavat sinuun? Mitä voit tehdä asialle? Valitettavasti on paljon väärinkäsityksiä siitä, miten tahdonalainen hengitys ja refleksihengitys liittyvät toisiinsa, mikä johtaa harhaanjohtaviin hengityksen itseapumenetelmiin, joita harjoitetaan kaikkialla.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Hengityskäyttäytymisanalyysi',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Hengityskäyttäytymisanalyysi</h2>
        <p>
          <strong className="italic text-gray-900">Hengityskäyttäytymisanalyysi</strong> yhdistää
          fysiologian, psykologian ja teknologian tehokkaiksi työkaluiksi, joilla tunnistetaan hyviä ja
          huonoja hengitystottumuksia, opitaan luopumaan fyysistä ja henkistä suorituskykyä heikentävistä
          tottumuksista sekä opitaan uusia hengitystottumuksia, jotka edistävät terveyttä ja suorituskykyä.
          Hengityksen ymmärtäminen käyttäytymisenä tekee tämän mahdolliseksi.
        </p>
      </div>
    ),
  },
  capnolearning: {
    label: 'CapnoLearning®',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold italic text-[rgb(77,0,77)] mb-6 text-center">CapnoLearning®</h2>
        <p>
          <strong className="italic text-gray-900">CapnoLearning</strong> yhdistää
          hengityskäyttäytymisanalyysin periaatteet CO₂-biopalautteeseen tunnistaakseen, muokatakseen,
          hallitakseen, poistaakseen ja opettaakseen hengitystottumuksia, jotka{' '}
          <strong className="italic text-gray-900">vaikuttavat hengitykseen</strong>. Se tarjoaa
          käyttäytymiseen perustuvia ratkaisuja itsesäätelyä tukevien hengitystottumusten oppimiseksi, jotka
          käsittelevät hengitystä, käyttäytymisperäistä hypokapniaa ja niiden vaikutuksia hengityksen ja
          suorituskyvyn optimointiin.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Koulutus',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Koulutus</h2>

        <h4 className="font-bold text-gray-900 mb-3">Henkilökohtaiset Sovellukset</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Kirja:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">PDF-versio toimitetaan CapnoGO™:n mukana.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Ohjelmisto:</strong> CapnoGO™-moduuli:{' '}
            <strong className="text-gray-900">Practicums</strong>, yksi kymmenestä moduulista, jotka voi
            ostaa Better Physiology Ltd:ltä.{' '}
            <strong className="text-gray-900">Käytä moduulia yhdessä kirjan kanssa.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Akateeminen kurssi:</strong>{' '}
            <em>CapnoLearning®</em>, automatisoitu verkkokurssi, jota tarjoaa Professional School of
            Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Ilmoittaudu osoitteessa{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              .
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Ammatilliset Sovellukset</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Sertifiointi:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, jota tarjoaa Professional School of
            Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Ilmoittaudu osoitteessa{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              .
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Ammatillinen diplomi:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, jota tarjoaa Professional School of Behavioral Health
            Sciences.{' '}
            <strong className="text-gray-900">
              Lisätietoja osoitteessa{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              .
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default fi
