import type { ContentBlocksData } from './types'

// Danish translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/da.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const da: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Patent søgt</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong> er en velværeenhed til at undervise,
        lære, guide og udforske åndedrætsadfærd fra et åndedræts- og adfærdsmæssigt perspektiv.
      </p>
      <p>
        CapnoGO forener åndedrætsfysiologi, CO₂-teknologi og adfærdsvidenskab for at hjælpe
        brugere med at lære åndedrætsadfærd og -vaner, der optimerer vejrtrækning og præstation.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> er teknologi til at identificere,
        ændre, afkoble og lære åndedrætsvaner, der direkte påvirker reguleringen af kuldioxid
        (CO₂); det vil sige{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> er et elektronisk velvære-headset,
        der sammen med CapnoSensor™, CapnoSoftware™ og CapnoDatabase™ giver feedback i realtid
        til at lære at selvregulere CO₂ og optimere vejrtrækningen.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong> gør meget mere end blot at
        give interessant og vigtig information om din vejrtrækning; det tilbyder
        adfærdsløsninger i realtid til at optimere vejrtrækningen.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Anvendelsesområder</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO kan hjælpe alle</strong> med en
        seriøs interesse for åndedrætsvidenskab fra et åndedræts- og præstationsperspektiv,
        både professionelle og private brugere. CapnoGO™ er designet til at hjælpe personer med
        svækkelser og symptomer fra adfærdsmæssigt kompromitteret vejrtrækning med at lære
        åndedrætsvaner, der forbedrer sundheden og optimerer præstationen.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGOs professionelle anvendelsesområder</strong>,
        hvor behandlere rådgiver klienter, er relevante for idrætstrænere, virksomhedstrænere,
        rådgivere, førstehjælpere, fitnesstrænere, sundhedspædagoger, sundhedspersonale,
        socialrådgivere, psykisk sundhedsfagfolk, præstationskonsulenter, personlige trænere,
        selvhjælpsspecialister (f.eks. yoga, meditation) og lærere.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGOs personlige anvendelsesområder</strong>,
        hvor brugere udforsker deres egen vejrtrækning, er relevante for alle, der er
        interesserede i at identificere og lære om åndedrætsadfærd, vaner og mønstre, der
        påvirker personlig sundhed og præstation, herunder specifikke svækkelser og symptomer
        (f.eks. opmærksomhedssvækkelse under eksamen).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong> er
        åndedrætslæringssystemer. De består af et CapnoHeadset™, en CapnoSensor™, CapnoSoftware™
        og CapnoDatabase™, som tilsammen giver brugerne omfattende CapnoLearning-læreplaner til
        at lære at selvregulere CO₂ for at optimere vejrtrækning og præstation.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, sammen med den
        elektroniske <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>,{' '}
        <span className="text-red-600">tilbyder</span> innovativ banebrydende teknologi (patent
        søgt), der kan bæres overalt, når som helst, til at lære respiratorisk selvregulering,
        herunder CO₂-observation, biofeedback og dataregistrering (f.eks. under fysisk
        aktivitet).
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> er modulært. Det
        består af 10 specifikke applikationsmoduler, CapnoModules™, til brug på PC- og
        Apple-computere, tablets og mobiltelefoner. Brugere kan konfigurere eller tilpasse unikke
        CapnoSystem efter deres behov, eller købe anbefalede System:{' '}
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (private brugere),{' '}
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (gamere),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (selvstændige
        behandlere), Professional (virksomheder) og{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (workshopledere).
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong>, med sine to cloud-baserede
        moduler, består af to HIPAA-kompatible dataanalyseapplikationer (modulerne Reports og
        Management) til at oprette, redigere og administrere rapporter om vejrtrækning og
        relateret fysiologi.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> ser sej ud. Det
        er en præstationsforbedrende læringsenhed, der både ser sådan ud og fungerer sådan. Den
        er let (28 g) og komfortabel. Den sidder over ørerne og går rundt om baghovedet.
      </p>
      <p>
        Den forbinder til sin nemme aftagelige{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (en
        mikro-CO₂-sensor med mikroelektronik), som sidder komfortabelt klemt på næsen. De to
        sammen streamer realtidsdata til øjeblikkelig visning og analyse på computere, tablets og
        mobiltelefoner, og de indsamler og gemmer også data uafhængigt af eksterne enheder til
        senere upload. Denne CapnoSensor™ forbinder til CapnoHeadset™ med en smal, fleksibel og
        lidt gennemsigtig flad ledning via magnet og kan udskiftes på få sekunder, hvis det er
        nødvendigt eller ønsket.
      </p>
      <p>
        Der er ingen forbrugsvarer (f.eks. kanyler), selvom du kan udskifte CapnoSensor™ af
        enhver grund når som helst, f.eks. for at tildele den til en bestemt person. Denne
        sensor kræver ikke manuel nulkalibrering. Vand og partikler er aldrig et problem.
        CO₂-kalibrering er ikke nødvendig; hvis du er i tvivl, så udskift blot CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor er en engangsmikrosensor. Hvis dit instrument er ukalibreret, eller
        CO₂-signalet ikke aflæses korrekt, så smid sensoren ud og udskift den med en anden.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Personlig brug</h4>
          <p className="text-sm text-gray-700">
            Du kan bruge én sensor på ubestemt tid til personlig brug. Du kan rengøre sensoren
            med 70 % isopropylalkohol. Brug en sprayflaske til dette. Følg de instruktioner,
            der følger med CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Professionel brug</h4>
          <p className="text-sm text-gray-700">
            Tildel en CapnoSensor™ til en klient. Sørg for, at de forstår, at den kun er til
            deres eget brug. Inkluder omkostningen i dit honorar, eller opkræv den separat. Giv
            eller sælg den til din klient. Skriv deres navn på posen, der følger med
            CapnoSensor™. Du kan bruge den på ubestemt tid med samme klient. Brug IKKE den samme
            CapnoSensor™ med flere klienter.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Du kan købe pakker med fem CapnoSensor™ for $295,00.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> fungerer på PC- og
          Apple-computere. Dets App-modul fungerer på mobiltelefoner (Android og iPhone) og
          tablets (inklusive iPad).
        </p>
        <p>
          Som beskrevet andetsteds er CapnoSoftware modulært. Det består af
          applikations-<strong className="italic text-[rgb(77,0,77)]">Moduler</strong>, der
          udgør åndedrætsindlæringssystemet, <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>,
          som brugeren kan tilpasse eller købe i anbefalede konfigurationer efter eget ønske.
        </p>
        <p>
          Det inkluderer mange realtids-feedbackskærme for åndedrætsfysiologi, herunder rå
          PCO₂, kapnogramgrafik, endeekspiratorisk CO₂ (PetCO₂), åndedrætsfrekvens, kapniaindeks
          (CO₂-underskudsindeks), gisp, vejrtrækningspauser og afbrudte vejrtrækninger.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Det administrerer op til seks uafhængige CapnoHeadsets™ og HRV-enheder samtidigt
          </strong>{' '}
          til gruppearbejde (med Groupwork-modulet).{' '}
          <strong className="italic text-gray-900">
            Det forbinder automatisk til tredjeparts bærbare Bluetooth-enheder til HRV, EMG og
            SpO₂,
          </strong>{' '}
          og viser, integrerer og registrerer derefter deres signaler sammen med live og
          optaget CapnoGO™-åndedrætsdata.
        </p>
        <p>
          <strong className="text-gray-900">HJÆLP:</strong> Læs bogen{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), se de
          mange videovejledninger, der er tilgængelige i softwaren, studer den detaljerede
          manual, spørg vores AI om svar om softwarens funktion og funktioner, og abonner på
          vores live konsultationstjeneste for softwaresupport.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong> består af to (gensidigt
        udelukkende) omfattende HIPAA-kompatible skybaserede databasesystemer:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Det grundlæggende <span className="text-[rgb(77,0,77)]">Report-modul</span> til:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• visning af datarapporter;</li>
            <li>• redigering af datarapporter;</li>
            <li>• download af rapporter; og</li>
            <li>• udskrivning af datarapporter.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Det omfattende <span className="text-[rgb(77,0,77)]">Management-modul</span> til:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• oprettelse, visning, download, sammensætning og udskrivning af rapporter;</li>
            <li>• administration og sporing af flere Trainer og deres Client;</li>
            <li>• sporing af flere instrumenter og udlejningsdetaljer;</li>
            <li>• datarapporter for gruppearbejde;</li>
            <li>• udfyldning, gemning, upload, download og udskrivning af sessionsskemaer;</li>
            <li>• uafhængig CLIENT-login til adgang til data, rapporter og skemaer;</li>
            <li>• uafhængig TRAINER-login til adgang til data, rapporter og skemaer;</li>
            <li>• værktøjer til offline dataanalyse og rapportoprettelse; og</li>
            <li>• mange funktioner til redigering af datarapporter.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem-muligheder</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Grundkonfigurationer</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              til alle, der er interesseret i deres egen vejrtrækning — åndedrætsselvbevidsthed,
              selvudforskning og selvregulering
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sport</p>
            <p className="text-sm">
              til professionelle og seriøse gamere — forbedret præstation: fysisk, kognitivt og
              følelsesmæssigt
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Anbefalede CapnoSystem</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Advanced-system</p>
            <p className="text-sm">til selvstændige behandlere, der tilbyder åndedrætslæringstjenester til deres klienter</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Professional-system</p>
            <p className="text-sm">
              til virksomheder, der tilbyder åndedrætslæringstjenester, mens de administrerer
              mennesker, aktiviteter og teknologi
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Group-system (2 til 6 instrumenter)</p>
            <p className="text-sm">
              til samtidig observation af åndedrætsfysiologi hos flere spillere under
              gruppeinteraktion
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Bemærk:</strong> Du kan til enhver tid tilføje moduler til ét af disse systemer,
        f.eks. Musklemodulet (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced eller Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ Professional er til behandlere, trainere og konsulenter, der tilbyder
        åndedrætstjenester som en integreret del af deres virksomhed, f.eks.
        præstationsrådgivning. Hvis et hvilket som helst antal af følgende egenskaber/funktioner
        gælder for dig, anbefaler vi CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'Et omfattende system til at administrere åndedrætstjenester lyder ideelt for os.',
          'Vi planlægger at bruge flere instrumenter i vores virksomhed, f.eks. i et fitnesscenter.',
          'Mere end én behandler vil bruge CapnoGO™.',
          'Vi planlægger at indsamle data i felten, ikke kun på stedet.',
          'Klienter vil have brug for deres eget login for at se deres data og rapporter.',
          'Vi planlægger at udleje CapnoGO™-instrumenter til klienter.',
          'At tilpasse og automatisere datarapporter er vigtigt for os.',
          'Det er vigtigt for os at kunne oprette datarapporter offline, ikke kun i skyen.',
          'Et indbygget interviewskema til klienter og trainere ville være nyttigt for os.',
          'Vi vil bruge CapnoGO™ til forskningsformål.',
          'Multimodalt arbejde, dvs. EMG og HRV, er grundlæggende for vores tjeneste.',
          'Gruppearbejde med flere klienter og instrumenter passer til vores servicemodel.',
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
        Applikationsmoduler er komponenter i specifikke instrumenter. Når de købes, tildeles de
        specifikke CapnoHeadsets™. Hvert instrument kræver sin egen modulkonfiguration.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Hvis du beslutter dig for at købe ekstra instrumenter</strong>,
        kan du vælge at oprette <strong>UAFHÆNGIGE</strong> konti for hver af dem{' '}
        <strong>ELLER</strong> inkludere dem i <strong>SAMME</strong> konto. Hvis de er på samme
        konto, administreres alles data sammen med de samme loginoplysninger. For at
        konfigurere flere systemer i samme konto skal hvert CapnoGO-instrument konfigureres med
        mindst disse tre moduler:{' '}
        <strong className="italic">Avancerede funktioner, Clients og Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Hvis du tilføjer HRV-modulet til ét CapnoGO-system, men ikke et andet, vil HRV-arbejde
        f.eks. kun være muligt, når det instrument bruges. For eksempel kræver sammenkobling af
        to CapnoGO™-instrumenter konfigureret som Advanced-systemer køb af to
        Management-moduler, ét for hvert Advanced-system.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Produkter</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">$995,00</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sport:</span>{' '}
        <strong className="text-black">$995,00</strong>
      </p>

      <p className="font-bold italic mt-6">Anbefalede forudkonfigurerede CapnoSystem™:</p>
      <p>Køb af et System inkluderer Avanceret funktionsmodul gratis.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Advanced-system:{' '}
          <strong className="text-black">$1.745,00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Professional-system:{' '}
          <strong className="text-black">$2.495,00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Group-system (2 til 6 instrumenter):{' '}
          <strong className="text-black">$1.745 pr. stk.</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Enkeltmoduler:</span> <strong className="text-black">$250,00 pr. stk.</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">$295,00</strong> pr. pakke med fem
        </p>
      </div>

      <div className="mt-6">
        <p>
          Udvidet garanti: <strong className="text-black">$145,00</strong>
        </p>
        <p>Skal købes sammen med CapnoGO™</p>
        <p>To år, utilsigtet skade</p>
        <p>Inkluderer ikke engangs-CapnoSensor™</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Årlige abonnementer</h2>

      <p className="font-bold">
        Software- og cloud-abonnement: <strong className="text-black">$60,00</strong>
      </p>
      <p className="italic mt-4">Inkluderer følgende tjenester:</p>
      <p>AI-support</p>
      <p>Softwareopdateringer</p>
      <p>Softwarerevisioner</p>
      <p>Cloud-databasekonto</p>

      <p className="font-bold mt-6">
        Live Tech Support: <strong className="text-black">$195,00</strong>
      </p>
      <p className="mt-2">Live software- og appsupport efter aftale</p>
      <p>Inkluderer fire aftaler</p>
      <p>Denne tjeneste inkluderer IKKE åndedrætskonsultation.</p>
    </div>
  ),

  'system-detail': {
    price: 'Pris',
    includes: 'Inkluderer',
  },

  'products-label': 'Produkter',
  'annual-subscriptions-label': 'Årlige abonnementer',
}

export default da
