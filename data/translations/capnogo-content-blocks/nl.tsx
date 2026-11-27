import type { ContentBlocksData } from './types'

// Dutch translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/nl.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const nl: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">De CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Octrooi aangevraagd</p>
      </div>
      <p>
        <strong className="text-gray-900">De CapnoGO™</strong> is een wellnessapparaat voor het
        onderwijzen, leren, begeleiden en verkennen van ademhalingsgedrag vanuit een
        ademhalingsfysiologisch en gedragsmatig perspectief.
      </p>
      <p>
        De CapnoGO brengt ademhalingsfysiologie, CO₂-technologie en gedragswetenschap samen om
        gebruikers te helpen ademhalingsgedrag en -gewoonten aan te leren die de ademhaling en
        prestatie optimaliseren.
      </p>
      <p>
        <strong className="text-gray-900">De CapnoGO</strong> is technologie voor het
        identificeren, aanpassen, loslaten en aanleren van ademhalingsgewoonten die de regulatie
        van koolstofdioxide (CO₂) rechtstreeks beïnvloeden; oftewel{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">De CapnoGO</strong> is een elektronische
        wellness-headset die, samen met de CapnoSensor™, CapnoSoftware™ en CapnoDatabase™,
        realtime feedback geeft om CO₂ zelf te leren reguleren en de ademhaling te
        optimaliseren.
      </p>
      <p>
        De <strong className="italic text-gray-900">CapnoGO™</strong> doet veel meer dan alleen
        interessante en belangrijke informatie over uw ademhaling geven; het biedt real-time
        gedragsoplossingen om de ademhaling te optimaliseren.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Toepassingen</h2>
      <p>
        <strong className="italic text-gray-900">De CapnoGO kan iedereen helpen</strong> met
        een serieuze interesse in ademhalingswetenschap vanuit een fysiologisch en
        prestatieperspectief, zowel professionele als persoonlijke gebruikers. De CapnoGO™ is
        ontworpen om mensen met tekortkomingen en symptomen door gedragsmatig gecompromitteerde
        ademhaling te helpen ademhalingsgewoonten aan te leren die de gezondheid verbeteren en
        de prestatie optimaliseren.
      </p>
      <p>
        <strong className="italic text-gray-900">Professionele toepassingen van de CapnoGO</strong>,
        waarbij behandelaars cliënten adviseren, zijn relevant voor sportcoaches,
        bedrijfstrainers, adviseurs, hulpverleners, fitnessinstructeurs, gezondheidseducators,
        zorgprofessionals, maatschappelijk werkers, geestelijke-gezondheidsprofessionals,
        prestatieconsulenten, personal trainers, zelfhulpspecialisten (bijv. yoga, meditatie) en
        leraren.
      </p>
      <p>
        <strong className="italic text-gray-900">Persoonlijke toepassingen van de CapnoGO</strong>,
        waarbij gebruikers hun eigen ademhaling verkennen, zijn relevant voor iedereen die
        geïnteresseerd is in het identificeren en aanleren van ademhalingsgedrag, -gewoonten en
        -patronen die de persoonlijke gezondheid en prestatie beïnvloeden, inclusief specifieke
        tekortkomingen en symptomen (bijv. aandachtstekort tijdens toetsen).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystems™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong> zijn
        ademhalingsleersystemen. Ze bestaan uit een CapnoHeadset™, een CapnoSensor™, de
        CapnoSoftware™ en de CapnoDatabase™, die samen gebruikers uitgebreide
        CapnoLearning-curricula bieden om CO₂ zelf te leren reguleren voor het optimaliseren van
        ademhaling en prestatie.
      </p>
      <p>
        De <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong> biedt, samen
        met de elektronische <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>,{' '}
        <span className="text-red-600">een</span> innovatieve baanbrekende technologie
        (octrooi aangevraagd) die overal en altijd te dragen is voor het aanleren van
        respiratoire zelfregulatie, waaronder CO₂-observatie, biofeedback en gegevensregistratie
        (bijv. tijdens sportieve activiteit).
      </p>
      <p>
        De <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> is modulair.
        Deze bestaat uit 10 specifieke toepassingsmodules, de CapnoModules™, voor gebruik op
        PC- en Apple-computers, tablets en mobiele telefoons. Gebruikers kunnen unieke
        CapnoSystems configureren of aanpassen op basis van hun behoeften, of een aanbevolen
        System aanschaffen: <strong className="italic text-[rgb(77,0,77)]">Basic</strong>{' '}
        (privégebruikers), <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong>{' '}
        (gamers), <strong className="italic text-[rgb(77,0,77)]">Advanced</strong>{' '}
        (zelfstandige behandelaars), Professional (bedrijven) en{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (workshopleiders).
      </p>
      <p>
        De <strong className="text-gray-900">CapnoDatabase™</strong> bestaat, met zijn twee
        cloudgebaseerde modules, uit twee HIPAA-conforme data-analysetoepassingen (de modules
        Reports en Management) voor het maken, bewerken en beheren van rapporten over
        ademhaling en gerelateerde fysiologie.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        De <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> ziet er cool
        uit. Het is een prestatie-leerapparaat dat er zo uitziet en zich ook zo gedraagt. Het
        is licht (28 g) en comfortabel. Het zit op de oren en loopt om de achterkant van het
        hoofd.
      </p>
      <p>
        Het verbindt met de eenvoudig aansluitbare{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (een
        micro-CO₂-sensor met microelektronica) die comfortabel op de neus klikt. Samen streamen
        ze real-time gegevens voor directe weergave en analyse op computers, tablets en mobiele
        telefoons, en verzamelen en bewaren ze ook gegevens onafhankelijk van externe apparaten
        om later te uploaden. Deze CapnoSensor™ wordt met een smalle, flexibele, doorschijnende
        platte draad via magneet aan de CapnoHeadset™ verbonden en is, indien nodig of gewenst,
        binnen enkele seconden te vervangen.
      </p>
      <p>
        Er zijn geen verbruiksartikelen (bijv. canules), hoewel u de CapnoSensor™ om welke reden
        dan ook op elk moment kunt vervangen, bijv. door ze aan specifieke personen toe te
        wijzen. Deze sensoren vereisen geen handmatige nulkalibratie. Water en deeltjes zijn
        nooit een probleem. CO₂-kalibratie is niet nodig; vervang bij twijfel gewoon de
        CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">De CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        De CapnoSensor is een wegwerpbare microsensor. Als uw instrument niet gekalibreerd is
        of het CO₂-signaal niet correct wordt gelezen, gooi de sensor dan weg en vervang deze
        door een andere.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Persoonlijk gebruik</h4>
          <p className="text-sm text-gray-700">
            U kunt één sensor voor onbepaalde tijd voor persoonlijk gebruik gebruiken. U kunt
            de sensor reinigen met 70% isopropylalcohol. Gebruik hiervoor een spuitfles. Volg
            de instructies die bij de CapnoSensor™ worden geleverd.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Professioneel gebruik</h4>
          <p className="text-sm text-gray-700">
            Wijs een CapnoSensor™ toe aan een cliënt. Zorg ervoor dat deze begrijpt dat het
            uitsluitend voor eigen gebruik is. Neem de kosten op in uw tarief, of breng deze
            apart in rekening. Geef of verkoop deze aan uw cliënt. Schrijf hun naam op het
            zakje dat bij de CapnoSensor™ wordt geleverd. U kunt deze voor onbepaalde tijd met
            dezelfde cliënt gebruiken. Gebruik NIET dezelfde CapnoSensor™ met meerdere
            cliënten.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        U kunt pakketten van vijf CapnoSensor™ kopen voor $295,00.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          De <strong className="text-gray-900">CapnoSoftware™</strong> werkt op PC- en
          Apple-computers. De App-module werkt op mobiele telefoons (Android en iPhone) en
          tablets (inclusief iPads).
        </p>
        <p>
          Zoals elders beschreven, is CapnoSoftware modulair. Het bestaat uit toepassings-
          <strong className="italic text-[rgb(77,0,77)]">Modules</strong> die
          ademhalingsleersystemen, de <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong>,
          vormen, die gebruikers naar wens kunnen aanpassen of in aanbevolen configuraties
          kunnen aanschaffen.
        </p>
        <p>
          Het bevat talrijke feedbackschermen van directe ademhalingsfysiologie in realtime,
          waaronder ruwe PCO₂, capnogramgrafiek, eindexpiratoir CO₂ (PetCO₂),
          ademhalingsfrequentie, capnia-index (CO₂-tekortindex), hijgen, adem inhouden en
          afgebroken ademhalingen.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Het beheert tot zes onafhankelijke CapnoHeadsets™- en HRV-apparaten tegelijk
          </strong>{' '}
          voor groepswerk (met de Groupwork-module).{' '}
          <strong className="italic text-gray-900">
            Het verbindt automatisch met draagbare Bluetooth-apparaten van derden voor HRV,
            EMG en SpO₂,
          </strong>{' '}
          en toont, integreert en registreert vervolgens hun signaaluitgangen samen met live en
          opgenomen CapnoGO™-ademhalingsgegevens.
        </p>
        <p>
          <strong className="text-gray-900">HULP:</strong> Lees{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), bekijk
          de talrijke videohandleidingen die beschikbaar zijn in de software, bestudeer de
          gedetailleerde handleiding, vraag onze AI om antwoorden over de werking en functies
          van de software, en abonneer u op onze live consultatiediensten voor
          softwareondersteuning.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        De <strong className="text-gray-900">CapnoDatabase™</strong> bestaat uit twee (elkaar
        uitsluitende) uitgebreide, HIPAA-conforme, cloudgebaseerde databasesystemen:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            De standaard <span className="text-[rgb(77,0,77)]">Report-module</span> voor:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• het bekijken van gegevensrapporten;</li>
            <li>• het bewerken van gegevensrapporten;</li>
            <li>• het downloaden van rapporten; en</li>
            <li>• het afdrukken van gegevensrapporten.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            De uitgebreide <span className="text-[rgb(77,0,77)]">Management-module</span> voor:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• het maken, bekijken, downloaden, samenstellen en afdrukken van rapporten;</li>
            <li>• het beheren en volgen van meerdere Trainers en hun Clients;</li>
            <li>• het volgen van meerdere instrumenten en verhuurbedrijfsdetails;</li>
            <li>• groepswerk-gegevensrapporten;</li>
            <li>• het invullen, opslaan, uploaden, downloaden en afdrukken van sessieformulieren;</li>
            <li>• onafhankelijke CLIENT-login voor toegang tot gegevens, rapporten en formulieren;</li>
            <li>• onafhankelijke TRAINER-login voor toegang tot gegevens, rapporten en formulieren;</li>
            <li>• offline gegevensanalyse- en rapportagetools; en</li>
            <li>• talrijke functies voor het bewerken van gegevensrapporten.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem-opties</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Basisconfiguraties</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              voor iedereen die geïnteresseerd is in zijn/haar eigen ademhaling —
              zelfbewustzijn, zelfonderzoek en zelfregulatie van de ademhaling
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">
              voor professionele en serieuze gamers — prestatieverbetering: fysiek, cognitief
              en emotioneel
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Aanbevolen CapnoSystems</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Advanced-systeem</p>
            <p className="text-sm">voor zelfstandige behandelaars die ademhalingsleerdiensten aan hun cliënten aanbieden</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Professional-systeem</p>
            <p className="text-sm">
              voor bedrijven die ademhalingsleerdiensten aanbieden, en daarbij mensen,
              activiteiten en technologie beheren
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Groepssysteem (2 tot 6 instrumenten)</p>
            <p className="text-sm">
              voor gelijktijdige observatie van ademhalingsfysiologie bij meerdere spelers
              tijdens groepsinteracties
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Opmerking:</strong> U kunt op elk moment modules aan een van deze systemen
        toevoegen, bijv. de Spiermodule (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced of Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        De CapnoSystem™ Professional is voor behandelaars, trainers en consultants die
        ademhalingsdiensten aanbieden als integraal onderdeel van hun bedrijf, bijv.
        prestatieadvies. Als een willekeurig aantal van de volgende kenmerken/functies op u
        van toepassing is, raden wij een CapnoSystem™ Professional aan.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'Een uitgebreid systeem voor het beheren van ademhalingsdiensten lijkt ons ideaal.',
          'Wij zijn van plan meerdere instrumenten in ons bedrijf te gebruiken, bijv. in een fitnesscentrum.',
          'Meer dan één behandelaar zal de CapnoGO™ gebruiken.',
          'Wij zijn van plan gegevens in het veld te verzamelen, niet alleen ter plaatse.',
          'Cliënten hebben eigen logins nodig om hun gegevens en rapporten te bekijken.',
          'Wij zijn van plan CapnoGO™-instrumenten aan cliënten te verhuren.',
          'Het personaliseren en automatiseren van gegevensrapporten is belangrijk voor ons.',
          'Het is essentieel dat wij gegevensrapporten offline kunnen maken, niet alleen in de cloud.',
          'Ingebouwde interviewformulieren voor cliënten en trainers zouden nuttig voor ons zijn.',
          'Wij zullen de CapnoGO™ voor onderzoeksdoeleinden gebruiken.',
          'Multimodaal werk, d.w.z. EMG en HRV, is essentieel voor onze diensten.',
          'Groepswerk met meerdere cliënten en instrumenten past bij ons servicemodel.',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Meerdere Instrumenten</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Toepassingsmodules zijn onderdelen van specifieke instrumenten. Bij aankoop worden ze
        toegewezen aan specifieke CapnoHeadsets™. Elk instrument vereist zijn eigen
        moduleconfiguratie.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Als u besluit extra instrumenten aan te schaffen</strong>,
        kunt u ervoor kiezen om <strong>ONAFHANKELIJKE</strong> accounts voor elk van hen op te
        zetten <strong>OF</strong> ze op te nemen in dezelfde account. Als u ze in dezelfde
        account opneemt, worden de gegevens van allemaal samen beheerd met dezelfde
        inloggegevens. Om meerdere systemen binnen dezelfde account te configureren,
        configureert u elk CapnoGO-instrument met ten minste de volgende drie modules:{' '}
        <strong className="italic">Geavanceerde Functies, Clients en Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Als u bijvoorbeeld een HRV-module aan één CapnoGO-systeem toevoegt, maar niet aan de
        andere, is HRV-werk alleen mogelijk met dat instrument. Het koppelen van twee
        CapnoGO™-instrumenten die zijn geconfigureerd als Advanced-systemen vereist
        bijvoorbeeld de aankoop van twee Management-modules, één voor elk Advanced-systeem.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Producten</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">$995,00</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports:</span>{' '}
        <strong className="text-black">$995,00</strong>
      </p>

      <p className="font-bold italic mt-6">Aanbevolen voorgeconfigureerde CapnoSystems™:</p>
      <p>Bij aankoop van een System is de Module Geavanceerde Functies gratis inbegrepen.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Advanced-systeem:{' '}
          <strong className="text-black">$1.745,00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Professional-systeem:{' '}
          <strong className="text-black">$2.495,00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Groepssysteem (2 tot 6 instrumenten):{' '}
          <strong className="text-black">$1.745 per stuk</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Individuele modules:</span>{' '}
          <strong className="text-black">$250,00 per stuk</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">$295,00</strong> per pakket van vijf
        </p>
      </div>

      <div className="mt-6">
        <p>
          Verlengde Garantie: <strong className="text-black">$145,00</strong>
        </p>
        <p>Moet samen met de CapnoGO™ worden aangeschaft</p>
        <p>Twee jaar, accidentele schade</p>
        <p>Exclusief de wegwerpbare CapnoSensor™</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Jaarabonnementen</h2>

      <p className="font-bold">
        Software- &amp; Cloudabonnement: <strong className="text-black">$60,00</strong>
      </p>
      <p className="italic mt-4">Bevat de volgende diensten:</p>
      <p>AI-ondersteuning</p>
      <p>Software-updates</p>
      <p>Software-revisies</p>
      <p>Database-cloudaccount</p>

      <p className="font-bold mt-6">
        Live Support: <strong className="text-black">$195,00</strong>
      </p>
      <p className="mt-2">Live software- en app-ondersteuning op afspraak</p>
      <p>Inclusief vier afspraken</p>
      <p>Deze dienst omvat GEEN ademhalingsconsultatie.</p>
    </div>
  ),

  'system-detail': {
    price: 'Prijs',
    includes: 'Bevat',
  },

  'products-label': 'Producten',
  'annual-subscriptions-label': 'Jaarabonnementen',
}

export default nl
