import type { ContentBlocksData } from './types'

// Swedish translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/sv.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const sv: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Patent sökt</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong> är en wellnessenhet för att
        undervisa, lära, vägleda och utforska andningsbeteende ur ett andnings- och
        beteendemässigt perspektiv.
      </p>
      <p>
        CapnoGO förenar andningsfysiologi, CO₂-teknik och beteendevetenskap för att hjälpa
        användare lära sig andningsbeteenden och vanor som optimerar andning och prestation.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> är teknik för att identifiera,
        förändra, koppla bort och lära sig andningsvanor som direkt påverkar regleringen av
        koldioxid (CO₂); det vill säga{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> är ett elektroniskt wellness-headset
        som, tillsammans med CapnoSensor™, CapnoSoftware™ och CapnoDatabase™, ger återkoppling i
        realtid för att lära sig självreglera CO₂ och optimera andningen.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong> gör mycket mer än att bara ge
        intressant och viktig information om din andning; den erbjuder beteendelösningar i
        realtid för att optimera andningen.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Användningsområden</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO kan hjälpa alla</strong> med ett
        seriöst intresse för andningsvetenskap ur ett andnings- och prestationsperspektiv,
        oavsett om det gäller professionella eller privata användare. CapnoGO™ är utformat för
        att hjälpa personer med defekter och symtom orsakade av beteendemässigt komprometterad
        andning att lära sig andningsvanor som förbättrar hälsan och optimerar prestationen.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGOs professionella användningsområden</strong>,
        där utövare vägleder klienter, är relevanta för idrottscoacher, företagsutbildare,
        rådgivare, räddningspersonal, fitnesstränare, hälsopedagoger, vårdpersonal,
        socialtjänstemedarbetare, psykologer, prestationskonsulter, personliga tränare,
        självhjälpsspecialister (t.ex. yoga, meditation) och lärare.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGOs personliga användningsområden</strong>,
        där användaren utforskar sin egen andning, är relevanta för alla som är intresserade av
        att identifiera och lära sig om andningsbeteenden, vanor och mönster som påverkar
        personlig hälsa och prestation, inklusive specifika defekter och symtom (t.ex.
        uppmärksamhetsbrist vid provtagning).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong> är
        andningsinlärningssystem. De består av ett CapnoHeadset™, en CapnoSensor™, CapnoSoftware™
        och CapnoDatabase™, som tillsammans ger användarna omfattande CapnoLearning-läroplaner
        för att lära sig självreglera CO₂ för att optimera andning och prestation.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, tillsammans med den
        elektroniska <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>,{' '}
        <span className="text-red-600">erbjuder</span> innovativ banbrytande teknik (patent
        sökt) som går att bära var som helst, när som helst, för att lära sig andningsmässig
        självreglering, inklusive CO₂-observation, biofeedback och dataregistrering (t.ex. under
        fysisk aktivitet).
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> är modulär. Den
        består av 10 specifika applikationsmoduler, CapnoModules™, för användning på PC- och
        Apple-datorer, surfplattor och mobiltelefoner. Användare kan konfigurera eller
        anpassa unika CapnoSystem efter sina behov eller köpa rekommenderade System:{' '}
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (privata användare),{' '}
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (spelare),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (ensamverksamma
        utövare), Professional (företag) och{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (workshopledare).
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong>, med sina två molnbaserade
        moduler, består av två HIPAA-kompatibla dataanalysapplikationer (modulerna Reports och
        Management) för att skapa, redigera och hantera rapporter om andning och relaterad
        fysiologi.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> ser snygg ut. Det
        är en prestandahöjande inlärningsenhet som ser ut och fungerar därefter. Den är lätt
        (28 g) och bekväm. Den sitter över öronen och löper runt bakhuvudet.
      </p>
      <p>
        Den ansluts till sin enkelt avtagbara{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (en
        mikro-CO₂-sensor med mikroelektronik) som sitter bekvämt fastklämd på näsan. Tillsammans
        strömmar de realtidsdata för omedelbar visning och analys på datorer, surfplattor och
        mobiltelefoner, och de samlar och sparar även data oberoende av externa enheter för
        uppladdning senare. Denna CapnoSensor™ ansluts till CapnoHeadset™ med en smal, flexibel
        och något genomskinlig platt kabel via magnet och kan bytas ut på några sekunder vid
        behov eller önskemål.
      </p>
      <p>
        Det finns inga förbrukningsartiklar (t.ex. kanyler), även om du kan byta CapnoSensor™ av
        vilken anledning som helst när som helst, t.ex. för att tilldela den till en specifik
        person. Denna sensor kräver ingen manuell nollkalibrering. Vatten och partiklar är
        aldrig ett problem. CO₂-kalibrering är inte nödvändig; om du är osäker, byt bara ut
        CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor är en engångsmikrosensor. Om ditt instrument är okalibrerat eller
        CO₂-signalen inte läses av korrekt, kasta sensorn och byt ut den mot en annan.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Personligt bruk</h4>
          <p className="text-sm text-gray-700">
            Du kan använda en enda sensor på obestämd tid för personligt bruk. Du kan rengöra
            sensorn med 70 % isopropylalkohol. Använd en sprayflaska för att göra detta. Följ
            instruktionerna som medföljer CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Professionellt bruk</h4>
          <p className="text-sm text-gray-700">
            Tilldela en CapnoSensor™ till en klient. Se till att de förstår att den endast är
            för deras eget bruk. Inkludera kostnaden i ditt arvode, eller debitera den separat.
            Ge eller sälj den till din klient. Skriv deras namn på påsen som medföljer
            CapnoSensor™. Du kan använda den på obestämd tid med samma klient. Använd INTE samma
            CapnoSensor™ med flera klienter.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Du kan köpa förpackningar med fem CapnoSensor™ för 295,00 $.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> fungerar på PC- och
          Apple-datorer. Dess App-modul fungerar på mobiltelefoner (Android och iPhone) och
          surfplattor (inklusive iPad).
        </p>
        <p>
          Som beskrivs på andra ställen är CapnoSoftware modulär. Den består av
          applikations-<strong className="italic text-[rgb(77,0,77)]">Moduler</strong> som
          tillsammans utgör andningsinlärningssystem,{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>, som användare kan
          anpassa eller köpa i rekommenderade konfigurationer efter egna behov.
        </p>
        <p>
          Den innehåller många skärmar med återkoppling i realtid om andningsfysiologi,
          inklusive rå PCO₂, kapnogramgrafik, koldioxid vid slutet av utandningen (PetCO₂),
          andningsfrekvens, kapniaindex (CO₂-underskottsindex), flämtning, andhållning och
          avbrutna andetag.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Den hanterar upp till sex oberoende CapnoHeadsets™ och HRV-enheter samtidigt
          </strong>{' '}
          för grupparbete (med Groupwork-modulen).{' '}
          <strong className="italic text-gray-900">
            Den ansluter automatiskt till bärbara Bluetooth-enheter från tredje part för HRV,
            EMG och SpO₂,
          </strong>{' '}
          och visar, integrerar och registrerar sedan deras signalutdata tillsammans med live-
          och inspelad CapnoGO™-andningsdata.
        </p>
        <p>
          <strong className="text-gray-900">HJÄLP:</strong> Läs boken{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), titta på
          de många videohandledningar som finns tillgängliga i programvaran, studera den
          detaljerade manualen, be vår AI om svar om programvarans funktion och funktioner, och
          prenumerera på vår livekonsultation för programvarusupport.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong> består av två (ömsesidigt
        uteslutande) omfattande HIPAA-kompatibla molnbaserade databassystem:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Den grundläggande <span className="text-[rgb(77,0,77)]">Report-modulen</span> för:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• visning av datarapporter;</li>
            <li>• redigering av datarapporter;</li>
            <li>• nedladdning av rapporter; och</li>
            <li>• utskrift av datarapporter.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Den omfattande <span className="text-[rgb(77,0,77)]">Management-modulen</span> för:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• att skapa, visa, ladda ner, sammanställa och skriva ut rapporter;</li>
            <li>• hantera och spåra flera Trainer och deras Client;</li>
            <li>• spåra flera instrument och detaljer om uthyrningsverksamhet;</li>
            <li>• datarapporter för grupparbete;</li>
            <li>• fylla i, spara, ladda upp, ladda ner och skriva ut sessionsformulär;</li>
            <li>• oberoende CLIENT-inloggning för åtkomst till data, rapporter och formulär;</li>
            <li>• oberoende TRAINER-inloggning för åtkomst till data, rapporter och formulär;</li>
            <li>• verktyg för offline dataanalys och rapportskapande; och</li>
            <li>• många funktioner för redigering av datarapporter.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem-alternativ</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Grundkonfigurationer</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              för alla som är intresserade av sin egen andning — andnings-självmedvetenhet,
              självutforskning och självreglering
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sport</p>
            <p className="text-sm">
              för professionella och seriösa spelare — förbättrad prestanda: fysiskt, kognitivt
              och känslomässigt
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Rekommenderade CapnoSystem</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Advanced-system</p>
            <p className="text-sm">för självständiga utövare som tillhandahåller andningsinlärningstjänster till klienter</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Professional-system</p>
            <p className="text-sm">
              för verksamheter som erbjuder andningsinlärningstjänster, samtidigt som de hanterar
              personer, aktiviteter och teknik
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Group-system (2 till 6 instrument)</p>
            <p className="text-sm">
              för samtidig observation av andningsfysiologi hos flera spelare under
              gruppinteraktion
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Obs:</strong> Du kan lägga till moduler i något av dessa system när som helst,
        t.ex. Muskelmodulen (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced eller Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ Professional är för utövare, trainers och konsulter som tillhandahåller
        andningstjänster som en integrerad del av sin verksamhet, t.ex. prestandarådgivning. Om
        något antal av följande egenskaper/funktioner stämmer in på dig, rekommenderar vi
        CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'Ett omfattande system för att hantera andningstjänster låter idealiskt för oss.',
          'Vi planerar att använda flera instrument i vår verksamhet, t.ex. på ett gym.',
          'Fler än en utövare kommer att använda CapnoGO™.',
          'Vi planerar att samla in data i fält, inte bara på plats.',
          'Klienter kommer att behöva egna inloggningar för att se sina data och rapporter.',
          'Vi planerar att hyra ut CapnoGO™-instrument till klienter.',
          'Att anpassa och automatisera datarapporter är viktigt för oss.',
          'Det är viktigt för oss att kunna skapa datarapporter offline, inte bara i molnet.',
          'Ett inbyggt intervjuformulär för klienter och trainers skulle vara användbart för oss.',
          'Vi kommer att använda CapnoGO™ för forskningsändamål.',
          'Multimodalt arbete, dvs. EMG och HRV, är grundläggande för vår tjänst.',
          'Grupparbete med flera klienter och instrument passar vår servicemodell.',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Flera instrument</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Applikationsmoduler är komponenter i specifika instrument. När de köps tilldelas de
        specifika CapnoHeadsets™. Varje instrument kräver sin egen modulkonfiguration.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Om du bestämmer dig för att köpa ytterligare instrument</strong>,
        kan du välja att ställa in <strong>OBEROENDE</strong> konton för vart och ett av dem{' '}
        <strong>ELLER</strong> inkludera dem i <strong>SAMMA</strong> konto. Om de är i samma
        konto hanteras data för alla dem tillsammans med samma inloggningsuppgifter. För att
        konfigurera flera system i samma konto, konfigurera varje CapnoGO-instrument med minst
        dessa tre moduler:{' '}
        <strong className="italic">Avancerade funktioner, Clients och Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Om du lägger till HRV-modulen i ett CapnoGO-system, till exempel, men inte i ett annat,
        kommer HRV-arbete endast att vara möjligt när det instrumentet används. Att till exempel
        länka två CapnoGO™-instrument konfigurerade som Advanced-system kräver köp av två
        Management-moduler, en för varje Advanced-system.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Produkter</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sport:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>

      <p className="font-bold italic mt-6">Rekommenderade förkonfigurerade CapnoSystem™:</p>
      <p>Att köpa ett System inkluderar Modulen för avancerade funktioner kostnadsfritt.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Advanced-system:{' '}
          <strong className="text-black">1 745,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Professional-system:{' '}
          <strong className="text-black">2 495,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Group-system (2 till 6 instrument):{' '}
          <strong className="text-black">1 745 $ styck</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Enskilda moduler:</span> <strong className="text-black">250,00 $ styck</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">295,00 $</strong> per förpackning om fem
        </p>
      </div>

      <div className="mt-6">
        <p>
          Förlängd garanti: <strong className="text-black">145,00 $</strong>
        </p>
        <p>Måste köpas tillsammans med CapnoGO™</p>
        <p>Två år, oavsiktlig skada</p>
        <p>Inkluderar inte den engångs CapnoSensor™</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Årliga prenumerationer</h2>

      <p className="font-bold">
        Programvaru- och molnprenumeration: <strong className="text-black">60,00 $</strong>
      </p>
      <p className="italic mt-4">Inkluderar följande tjänster:</p>
      <p>AI-support</p>
      <p>Programvaruuppdateringar</p>
      <p>Programvarurevisioner</p>
      <p>Molnkonto för databas</p>

      <p className="font-bold mt-6">
        Live Tech Support: <strong className="text-black">195,00 $</strong>
      </p>
      <p className="mt-2">Live programvaru- och appsupport enligt tidsbokning</p>
      <p>Inkluderar fyra bokade tillfällen</p>
      <p>Denna tjänst inkluderar INTE andningskonsultation.</p>
    </div>
  ),

  'system-detail': {
    price: 'Pris',
    includes: 'Inkluderar',
  },

  'products-label': 'Produkter',
  'annual-subscriptions-label': 'Årliga prenumerationer',
}

export default sv
