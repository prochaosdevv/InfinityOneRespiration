import type { ContentBlocksData } from './types'

// Norwegian translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/no.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const no: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Patentsøkt</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong> er en velværeenhet for å undervise,
        lære, veilede og utforske pusteatferd fra et pustefysiologisk og atferdsmessig
        perspektiv.
      </p>
      <p>
        CapnoGO forener pustefysiologi, CO₂-teknologi og atferdsvitenskap for å hjelpe brukere
        med å lære pusteatferd og vaner som optimaliserer pusting og prestasjon.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> er teknologi for å identifisere,
        endre, koble fra og lære pustevaner som direkte påvirker reguleringen av karbondioksid
        (CO₂); det vil si{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> er et elektronisk velvære-headset som,
        sammen med CapnoSensor™, CapnoSoftware™ og CapnoDatabase™, gir sanntids tilbakemelding
        for å lære å selvregulere CO₂ og optimalisere pustingen.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong> gjør mye mer enn bare å gi
        interessant og viktig informasjon om pustingen din; det tilbyr atferdsløsninger i
        sanntid for å optimalisere pustingen.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Bruksområder</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO kan hjelpe alle</strong> med en
        seriøs interesse for pustevitenskap fra et pustefysiologisk og prestasjonsperspektiv,
        både profesjonelle og private brukere. CapnoGO™ er utviklet for å hjelpe personer med
        svekkelser og symptomer fra atferdsmessig kompromittert pusting med å lære pustevaner som
        forbedrer helsen og optimaliserer prestasjonen.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGOs profesjonelle bruksområder</strong>,
        der utøvere veileder klienter, er relevante for idrettstrenere, bedriftstrenere,
        rådgivere, førstehjelpere, treningsinstruktører, helsepedagoger, helsepersonell,
        sosialarbeidere, psykisk helse-fagfolk, prestasjonskonsulenter, personlige trenere,
        selvhjelpsspesialister (f.eks. yoga, meditasjon) og lærere.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGOs personlige bruksområder</strong>, der
        brukere utforsker sin egen pusting, er relevante for alle som er interessert i å
        identifisere og lære om pusteatferd, vaner og mønstre som påvirker personlig helse og
        prestasjon, inkludert spesifikke svekkelser og symptomer (f.eks. oppmerksomhetssvikt
        under prøver).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong> er
        pustelæringssystemer. De består av et CapnoHeadset™, en CapnoSensor™, CapnoSoftware™ og
        CapnoDatabase™, som sammen gir brukerne omfattende CapnoLearning-læreplaner for å lære å
        selvregulere CO₂ for å optimalisere pusting og prestasjon.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, sammen med den
        elektroniske <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>,{' '}
        <span className="text-red-600">tilbyr</span> innovativ banebrytende teknologi
        (patentsøkt) som kan bæres hvor som helst, når som helst, for å lære respiratorisk
        selvregulering, inkludert CO₂-observasjon, biofeedback og dataregistrering (f.eks. under
        fysisk aktivitet).
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> er modulær. Den
        består av 10 spesifikke applikasjonsmoduler, CapnoModules™, for bruk på PC- og
        Apple-datamaskiner, nettbrett og mobiltelefoner. Brukere kan konfigurere eller tilpasse
        unike CapnoSystem etter sine behov, eller kjøpe anbefalte System:{' '}
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (private brukere),{' '}
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (gamere),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (selvstendige
        utøvere), Professional (bedrifter) og{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (workshopledere).
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong>, med sine to skybaserte
        moduler, består av to HIPAA-kompatible dataanalyseapplikasjoner (modulene Reports og
        Management) for å opprette, redigere og administrere rapporter om pusting og relatert
        fysiologi.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> ser kul ut. Det er
        en prestasjonshevende læringsenhet som både ser slik ut og fungerer slik. Den er lett
        (28 g) og komfortabel. Den sitter over ørene og går rundt bakhodet.
      </p>
      <p>
        Den kobles til sin enkelt avtakbare{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (en
        mikro-CO₂-sensor med mikroelektronikk) som sitter komfortabelt klemt på nesen. Sammen
        strømmer de sanntidsdata for umiddelbar visning og analyse på datamaskiner, nettbrett og
        mobiltelefoner, og de samler og lagrer også data uavhengig av eksterne enheter for
        opplasting senere. Denne CapnoSensor™ kobles til CapnoHeadset™ med en smal, fleksibel og
        noe gjennomsiktig flat ledning via magnet, og kan byttes ut i løpet av sekunder ved behov
        eller ønske.
      </p>
      <p>
        Det finnes ingen forbruksvarer (f.eks. kanyler), selv om du kan bytte CapnoSensor™ av
        hvilken som helst grunn når som helst, f.eks. for å tildele den til en bestemt person.
        Denne sensoren krever ikke manuell nullkalibrering. Vann og partikler er aldri et
        problem. CO₂-kalibrering er ikke nødvendig; hvis du er i tvil, bytt bare ut CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor er en engangs mikrosensor. Hvis instrumentet ditt er ukalibrert eller
        CO₂-signalet ikke leses riktig, kast sensoren og bytt den ut med en annen.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Personlig bruk</h4>
          <p className="text-sm text-gray-700">
            Du kan bruke én sensor på ubestemt tid for personlig bruk. Du kan rengjøre sensoren
            med 70 % isopropylalkohol. Bruk en sprayflaske for å gjøre dette. Følg
            instruksjonene som følger med CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Profesjonell bruk</h4>
          <p className="text-sm text-gray-700">
            Tildel en CapnoSensor™ til en klient. Sørg for at de forstår at den kun er til
            deres eget bruk. Inkluder kostnaden i honoraret ditt, eller belast den separat. Gi
            eller selg den til klienten din. Skriv navnet deres på posen som følger med
            CapnoSensor™. Du kan bruke den på ubestemt tid med samme klient. IKKE bruk samme
            CapnoSensor™ med flere klienter.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Du kan kjøpe pakker med fem CapnoSensor™ for 295,00 $.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> fungerer på PC- og
          Apple-datamaskiner. App-modulen fungerer på mobiltelefoner (Android og iPhone) og
          nettbrett (inkludert iPad).
        </p>
        <p>
          Som beskrevet andre steder, er CapnoSoftware modulær. Den består av
          applikasjons-<strong className="italic text-[rgb(77,0,77)]">Moduler</strong> som
          utgjør pustelæringssystemet, <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>,
          som kan tilpasses eller kjøpes av brukeren i anbefalte konfigurasjoner etter deres
          preferanse.
        </p>
        <p>
          Den inkluderer mange tilbakemeldingsskjermer i sanntid for pustefysiologi, inkludert
          rå PCO₂, kapnogramgrafikk, endeekspiratorisk CO₂ (PetCO₂), pustefrekvens, kapniaindeks
          (CO₂-underskuddsindeks), gisping, pustestopp og avbrutte pust.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Den administrerer opptil seks uavhengige CapnoHeadsets™ og HRV-enheter samtidig
          </strong>{' '}
          for gruppearbeid (med Groupwork-modulen).{' '}
          <strong className="italic text-gray-900">
            Den kobler seg automatisk til bærbare Bluetooth-enheter fra tredjeparter for HRV,
            EMG og SpO₂,
          </strong>{' '}
          og viser, integrerer og registrerer deretter signalene deres sammen med live og
          innspilt CapnoGO™-pustedata.
        </p>
        <p>
          <strong className="text-gray-900">HJELP:</strong> Les boken{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), se de
          mange videoopplæringene som er tilgjengelige i programvaren, studer den detaljerte
          manualen, be vår AI om svar om programvarens drift og funksjoner, og abonner på vår
          live konsultasjonstjeneste for programvarestøtte.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong> består av to (gjensidig
        utelukkende) omfattende HIPAA-kompatible skybaserte databasesystemer:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Den grunnleggende <span className="text-[rgb(77,0,77)]">Report-modulen</span> for:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• visning av datarapporter;</li>
            <li>• redigering av datarapporter;</li>
            <li>• nedlasting av rapporter; og</li>
            <li>• utskrift av datarapporter.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Den omfattende <span className="text-[rgb(77,0,77)]">Management-modulen</span> for:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• å opprette, vise, laste ned, sette sammen og skrive ut rapporter;</li>
            <li>• administrere og spore flere Trainer og deres Client;</li>
            <li>• spore flere instrumenter og detaljer om utleievirksomhet;</li>
            <li>• datarapporter for gruppearbeid;</li>
            <li>• fylle ut, lagre, laste opp, laste ned og skrive ut øktskjemaer;</li>
            <li>• uavhengig CLIENT-innlogging for tilgang til data, rapporter og skjemaer;</li>
            <li>• uavhengig TRAINER-innlogging for tilgang til data, rapporter og skjemaer;</li>
            <li>• verktøy for offline dataanalyse og rapportlaging; og</li>
            <li>• mange funksjoner for redigering av datarapporter.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem-alternativer</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Grunnkonfigurasjoner</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              for alle som er interessert i sin egen pusting — puste-selvbevissthet,
              selvutforskning og selvregulering
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sport</p>
            <p className="text-sm">
              for profesjonelle og seriøse gamere — forbedret prestasjon: fysisk, kognitivt og
              emosjonelt
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Anbefalte CapnoSystem</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Advanced-system</p>
            <p className="text-sm">for selvstendige utøvere som tilbyr pustelæringstjenester til sine klienter</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Professional-system</p>
            <p className="text-sm">
              for virksomheter som tilbyr pustelæringstjenester, samtidig som de administrerer
              mennesker, aktiviteter og teknologi
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Group-system (2 til 6 instrumenter)</p>
            <p className="text-sm">
              for samtidig observasjon av pustefysiologi hos flere spillere under
              gruppeinteraksjon
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Merk:</strong> Du kan når som helst legge til moduler i et av disse systemene,
        f.eks. Muskelmodulen (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced eller Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ Professional er for utøvere, trainere og konsulenter som tilbyr
        pustetjenester som en integrert del av virksomheten sin, f.eks. prestasjonsrådgivning.
        Hvis et hvilket som helst antall av følgende egenskaper/funksjoner er sanne for deg,
        anbefaler vi CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'Et omfattende system for å administrere pustetjenester høres ideelt ut for oss.',
          'Vi planlegger å bruke flere instrumenter i virksomheten vår, f.eks. på et treningssenter.',
          'Mer enn én utøver vil bruke CapnoGO™.',
          'Vi planlegger å samle inn data i felt, ikke bare på stedet.',
          'Klienter vil trenge sine egne innlogginger for å se sine data og rapporter.',
          'Vi planlegger å leie ut CapnoGO™-instrumenter til klienter.',
          'Å tilpasse og automatisere datarapporter er viktig for oss.',
          'Det er viktig for oss å kunne lage datarapporter offline, ikke bare i skyen.',
          'Et innebygd intervjuskjema for klienter og trainere ville vært nyttig for oss.',
          'Vi vil bruke CapnoGO™ til forskningsformål.',
          'Multimodalt arbeid, dvs. EMG og HRV, er grunnleggende for tjenesten vår.',
          'Gruppearbeid med flere klienter og instrumenter passer vår servicemodell.',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Flere instrumenter</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Applikasjonsmoduler er komponenter i spesifikke instrumenter. Når de kjøpes, tildeles de
        spesifikke CapnoHeadsets™. Hvert instrument krever sin egen modulkonfigurasjon.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Hvis du bestemmer deg for å kjøpe ekstra instrumenter</strong>,
        kan du velge å sette opp <strong>UAVHENGIGE</strong> kontoer for hver av dem{' '}
        <strong>ELLER</strong> inkludere dem i <strong>SAMME</strong> konto. Hvis de er på samme
        konto, administreres dataene til alle sammen med de samme påloggingsopplysningene. For
        å konfigurere flere systemer i samme konto, konfigurer hvert CapnoGO-instrument med
        minst disse tre modulene:{' '}
        <strong className="italic">Avanserte funksjoner, Clients og Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Hvis du legger til HRV-modulen i ett CapnoGO-system, for eksempel, men ikke i et annet,
        vil HRV-arbeid kun være mulig når det instrumentet brukes. For eksempel krever kobling
        av to CapnoGO™-instrumenter konfigurert som Advanced-systemer kjøp av to
        Management-moduler, én for hvert Advanced-system.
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

      <p className="font-bold italic mt-6">Anbefalte forhåndskonfigurerte CapnoSystem™:</p>
      <p>Å kjøpe et System inkluderer Modulen for avanserte funksjoner gratis.</p>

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
          <span className="italic">CapnoGO™</span> Group-system (2 til 6 instrumenter):{' '}
          <strong className="text-black">1 745 $ per stk.</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Enkeltmoduler:</span> <strong className="text-black">250,00 $ per stk.</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">295,00 $</strong> per pakke med fem
        </p>
      </div>

      <div className="mt-6">
        <p>
          Utvidet garanti: <strong className="text-black">145,00 $</strong>
        </p>
        <p>Må kjøpes sammen med CapnoGO™</p>
        <p>To år, utilsiktet skade</p>
        <p>Inkluderer ikke engangs-CapnoSensor™</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Årlige abonnementer</h2>

      <p className="font-bold">
        Programvare- og skyabonnement: <strong className="text-black">60,00 $</strong>
      </p>
      <p className="italic mt-4">Inkluderer følgende tjenester:</p>
      <p>AI-støtte</p>
      <p>Programvareoppdateringer</p>
      <p>Programvarerevisjoner</p>
      <p>Skykonto for database</p>

      <p className="font-bold mt-6">
        Live Tech Support: <strong className="text-black">195,00 $</strong>
      </p>
      <p className="mt-2">Live programvare- og appstøtte etter avtale</p>
      <p>Inkluderer fire avtaler</p>
      <p>Denne tjenesten inkluderer IKKE pustekonsultasjon.</p>
    </div>
  ),

  'system-detail': {
    price: 'Pris',
    includes: 'Inkluderer',
  },

  'products-label': 'Produkter',
  'annual-subscriptions-label': 'Årlige abonnementer',
}

export default no
