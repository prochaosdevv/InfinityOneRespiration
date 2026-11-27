import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Abdominella', 'illamående, kräkningar, kramper, uppblåsthet'],
  ['Autonom stress', 'akut trötthet, kronisk trötthet, huvudvärk, muskelvärk, svaghet'],
  ['Kardiovaskulära', 'hjärtklappning, takykardi, arytmier, angina-symtom, EKG-avvikelser'],
  ['Kognitiva', 'koncentrationssvårigheter, inlärningssvårigheter, dåligt minne, hjärndimma, oförmåga att tänka'],
  ['Medvetande', 'dissociation, tillståndsförändring, yrsel, svimning, förvirring, hallucinationer'],
  ['Emotionella', 'ångest, ilska, rädsla, panik, fobi, oro, bekymmer, gråt, nedstämdhet'],
  ['Rörelse', 'nedsatt koordination, reaktionstid, balans, perceptuellt omdöme'],
  ['Prestation', 'sömnapné, sömnlöshet, ångest, mental repetition, koncentration, uthållighet, muskelfunktion, trötthet, smärta'],
  ['Perifera', 'stickningar, domningar, darrningar, ryckningar, huttrande, köldkänsla, svettningar'],
  ['Psykologiska', 'förändringar i personlighet, självkänsla, minne, känsloliv, tankeförmåga'],
  ['Respiratoriska', 'andfåddhet, luftvägsmotstånd, bronkiell sammandragning, astmasymtom'],
  ['Sensoriska', 'suddig syn, ljud som verkar avlägset, sänkt smärttröskel, minskad habituering, muntorrhet'],
  ['Skelettmuskler', 'tetani, hyperreflexi, spasmer, svaghet, trötthet, smärta, sväljsvårigheter'],
  ['Glatt muskulatur', 'cerebral, koronar, bronkiell, gastrointestinal, okulär, splanknisk och placental kärlsammandragning'],
]

const sv: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Andningsbeteende',
    body: (
      <TextSlide
        title="Andningsbeteende"
        paragraphs={[
          'Andning är ett mycket större ämne än du någonsin kunnat föreställa dig. Det handlar om mycket mer än enkel mekanik, som kan vara bra eller mindre bra, t.ex. att andas med diafragman eller inte. Det handlar om mycket mer än syre in och koldioxid ut. Att enbart fokusera på andningstekniker för att må bättre, t.ex. långsam andning för avslappning, förbiser den enorma roll som andning som beteende spelar för hälsa och prestation.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Andningsvanor',
    body: (
      <TextSlide
        title="Andningsvanor"
        italicBody
        citation="journal"
        paragraphs={[
          'Vi har alla andningsvanor, av vilka vissa kan äventyra respirationen, där andningsmekaniken hamnar i otakt med respirationskemin. Effekterna på fysiologin kan vara djupgående och leda till försvagande fysiska symtom, psykologiska förändringar och prestationsbrister. Tyvärr identifieras sällan de vanor som äventyrar respirationen; deras effekter tillskrivs felaktigt andra orsaker, och lösningarna är av receptartad karaktär där fokus ligger på symtom snarare än orsaker, t.ex. avslappningstekniker. Att förstå andning som ett beteende, styrt av både fysiologiska och beteendemässiga principer, sätter dessa brister i perspektiv och erbjuder lösningar baserade på analys av andningsbeteende.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Goda och Dåliga Vanor',
    body: (
      <TextSlide
        title="Goda och Dåliga Vanor"
        italicBody
        citation="book"
        paragraphs={[
          'Andning är beteende och drivs psykologiskt, inte bara fysiskt. Det innebär att vi alla lär oss andningsvanor, både dåliga och goda. God andning optimerar respirationen och balanserar syra-bas-fysiologin. Den kräver precis reflexmässig hantering av CO₂ i blodet (och på andra ställen) som reglerar kroppens pH-värde från ögonblick till ögonblick. Dåliga andningsvanor äventyrar denna fysiologi och kan utlösa smygande och försvagande konsekvenser, t.ex. en panikattack. Goda andningsvanor kan optimera denna fysiologi och förbättra hälsa och prestation, både omedelbart och på lång sikt, t.ex. en lyckad offentlig presentation.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Äventyrad Respiration',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Äventyrad Respiration</h2>
        <div className="space-y-4">
          <p>
            Statistik tyder på att tiotals miljoner människor världen över lider av de djupgående
            och missförstådda symtom och brister som orsakas av andningsvanor som äventyrar
            respirationen.
          </p>
          <p>
            Detta äventyrande beror i första hand på{' '}
            <strong className="italic text-[rgb(77,0,77)]">beteendemässig hypokapni</strong>, en
            koldioxidbrist (CO₂) orsakad av andningsvanor som fastnat i en ond cirkel.
          </p>
          <p>
            Enkätdata tyder på att den står för 60 % av ambulansutryckningarna i USA:s storstäder
            och för oförklarade symtom och brister hos upp till 25 % av USA:s befolkning.
          </p>
          <p>
            Tyvärr identifieras dessa vanor sällan av vårdgivare; deras effekter tillskrivs
            felaktigt andra orsaker, och lösningarna är för det mesta av receptartad karaktär, med
            fokus på symtom snarare än orsaker.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Beteendemässig Hypokapni',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Beteendemässig Hypokapni</h2>
        <p className="font-bold text-gray-900 mb-3">Effekter på Hälsa och Prestation</p>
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
    label: 'Andningens Psykofysiologi',
    body: (
      <TextSlide
        title="Andningens Psykofysiologi"
        italicBody
        citation="journal"
        paragraphs={[
          'Förhållandet mellan andning och respiration, mekanik och kemi, kan inte förstås fullt ut utan att man förstår fysiologins psykologiska natur i sig. Andning, precis som allt annat beteende, är motiverad och förändras utifrån sina konsekvenser. Andning är inte bara en tanklös automatisering av fysiologin som på något sätt medvetet kan manipuleras i självhjälpens namn. Den är i själva verket så mycket mer än så. Att enbart manipulera andningsfysiologin i välmenande syfte, utan hänsyn till dess psykologiska natur, gör inte rättvisa åt andningens rikedom och komplexitet.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Andning & Respiration',
    body: (
      <TextSlide
        title="Andning & Respiration"
        italicBody
        citation="book"
        paragraphs={[
          'Andning och respiration är inte samma sak. Andning är beteende. Respiration är reflexmässig. Andningsvanor styrs av sina utlösare, sin motivation och sina psykologiska konsekvenser. När dessa vanor inte stämmer överens med respirationskemin uppstår problem - och det i stor omfattning. Arbetar dina vanor för dig eller mot dig? Hur påverkar de dig? Vad kan du göra åt dem? Tyvärr finns det många missuppfattningar om hur andning och respiration hänger ihop, vilket ger upphov till missriktade självhjälpstekniker för andning som praktiseras överallt.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Analys av Andningsbeteende',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Analys av Andningsbeteende</h2>
        <p>
          <strong className="italic text-gray-900">Analys av andningsbeteende</strong> förenar
          fysiologi, psykologi och teknik för att skapa kraftfulla verktyg för att identifiera
          goda och dåliga andningsvanor, för att lära sig koppla bort vanor som äventyrar fysisk
          och mental förmåga, och för att lära sig nya andningsvanor som främjar hälsa och
          prestation. Att förstå andning som beteende gör detta möjligt.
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
          <strong className="italic text-gray-900">CapnoLearning</strong> integrerar principerna
          för analys av andningsbeteende med CO₂-biofeedback för att identifiera, justera,
          hantera, avlära och lära in andningsvanor som{' '}
          <strong className="italic text-gray-900">påverkar respirationen</strong>. Det erbjuder
          beteendemässiga lösningar för att lära sig självreglerande andningsvanor som hanterar
          respiration, beteendemässig hypokapni och deras effekter på att optimera respiration och
          prestation.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Utbildning',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Utbildning</h2>

        <h4 className="font-bold text-gray-900 mb-3">Personliga Tillämpningar</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Bok:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">En PDF-version medföljer CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Programvara:</strong> CapnoGO™-modul:{' '}
            <strong className="text-gray-900">Practicums</strong>, en av 10 moduler som finns att
            köpa från Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Använd modulen tillsammans med boken.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Akademisk kurs:</strong>{' '}
            <em>CapnoLearning®</em>, en automatiserad onlinekurs som erbjuds av Professional School
            of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Gå till{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              för att registrera dig.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Professionella Tillämpningar</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Certifiering:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, erbjuden av Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Gå till{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              för att registrera dig.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Yrkesdiplom:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, erbjudet av Professional School of Behavioral
            Health Sciences.{' '}
            <strong className="text-gray-900">
              Gå till{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              för att läsa mer.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default sv
