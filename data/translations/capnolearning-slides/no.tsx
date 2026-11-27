import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Abdominale', 'kvalme, oppkast, kramper, oppblåsthet'],
  ['Autonom stress', 'akutt utmattelse, kronisk utmattelse, hodepine, muskelsmerter, svakhet'],
  ['Kardiovaskulære', 'hjertebank, takykardi, arytmier, angina-symptomer, EKG-avvik'],
  ['Kognitive', 'oppmerksomhetssvikt, læringsvansker, dårlig hukommelse, hjernetåke, manglende evne til å tenke'],
  ['Bevissthet', 'dissosiasjon, tilstandsendring, svimmelhet, besvimelse, forvirring, hallusinasjoner'],
  ['Emosjonelle', 'angst, sinne, frykt, panikk, fobi, engstelse, bekymring, gråt, nedstemthet'],
  ['Bevegelse', 'nedsatt koordinasjon, reaksjonstid, balanse, perseptuell vurderingsevne'],
  ['Prestasjon', 'søvnapné, søvnløshet, angst, mental gjennomgang, konsentrasjon, utholdenhet, muskelfunksjon, utmattelse, smerte'],
  ['Perifere', 'prikking, nummenhet, skjelving, rykninger, hutring, kuldefølelse, svetting'],
  ['Psykologiske', 'endringer i personlighet, selvfølelse, hukommelse, følelser, tankegang'],
  ['Respiratoriske', 'tung pust, luftveismotstand, bronkial sammentrekning, astmasymptomer'],
  ['Sensoriske', 'tåkesyn, lyd som virker fjern, redusert smerteterskel, redusert habituering, munntørrhet'],
  ['Skjelettmuskler', 'tetani, hyperrefleksi, spasmer, svakhet, utmattelse, smerte, svelgevansker'],
  ['Glatt muskulatur', 'cerebral, koronar, bronkial, gastrointestinal, okulær, splanknisk og placental vasokonstriksjon'],
]

const no: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Pusteatferd',
    body: (
      <TextSlide
        title="Pusteatferd"
        paragraphs={[
          'Pusting er et mye større tema enn du noensinne kunne ha forestilt deg. Det handler om mye mer enn enkel mekanikk, som kan være god eller ikke fullt så god, f.eks. å puste med mellomgulvet eller ikke. Det handler om mye mer enn oksygen inn og karbondioksid ut. Å bare fokusere på pusteteknikker for å føle seg bedre, f.eks. langsom pusting for avslapning, overser den enorme rollen pusting som atferd spiller for helse og prestasjon.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Pustevaner',
    body: (
      <TextSlide
        title="Pustevaner"
        italicBody
        citation="journal"
        paragraphs={[
          'Vi har alle pustevaner, hvorav noen kan svekke respirasjonen, der pustemekanikken kommer ut av takt med respirasjonskjemien. Effektene på fysiologien kan være dyptgripende og resultere i invalidiserende fysiske symptomer, psykologiske endringer og prestasjonssvikt. Dessverre blir vaner som svekker respirasjonen sjelden identifisert; effektene tilskrives feilaktig andre årsaker, og løsningene er av foreskrivende karakter der fokuset er på symptomer snarere enn årsaker, f.eks. avslapningsteknikker. Å forstå pusting som atferd styrt av både fysiologiske og atferdsmessige prinsipper setter disse manglene i perspektiv og tilbyr løsninger basert på analyse av pusteatferd.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Gode og Dårlige Vaner',
    body: (
      <TextSlide
        title="Gode og Dårlige Vaner"
        italicBody
        citation="book"
        paragraphs={[
          'Pusting er atferd og er psykologisk drevet, ikke bare fysisk. Dette betyr at vi alle lærer pustevaner, både dårlige og gode. God pusting optimaliserer respirasjonen og balanserer syre-base-fysiologien. Den krever presis, reflekshåndtering av CO₂ i blodet (og andre steder) som regulerer kroppens pH fra øyeblikk til øyeblikk. Dårlige pustevaner svekker denne fysiologien og kan utløse snikende invalidiserende konsekvenser, f.eks. et panikkanfall. Gode pustevaner kan optimalisere denne fysiologien og forbedre helse og prestasjon, både umiddelbart og på lang sikt, f.eks. en vellykket offentlig presentasjon.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Svekket Respirasjon',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Svekket Respirasjon</h2>
        <div className="space-y-4">
          <p>
            Statistikk tyder på at titalls millioner mennesker verden over lider av de
            dyptgripende og misforståtte symptomene og manglene som skyldes pustevaner som
            svekker respirasjonen.
          </p>
          <p>
            Denne svekkelsen skyldes først og fremst{' '}
            <strong className="italic text-[rgb(77,0,77)]">atferdsmessig hypokapni</strong>, en
            mangel på karbondioksid (CO₂) forårsaket av pustevaner i en ond sirkel.
          </p>
          <p>
            Undersøkelsesdata tyder på at den står for 60 % av ambulanseutrykningene i store
            amerikanske byer og for uforklarte symptomer og mangler hos så mye som 25 % av USAs
            befolkning.
          </p>
          <p>
            Dessverre blir disse vanene sjelden identifisert av behandlere; effektene tilskrives
            feilaktig andre årsaker, og løsningene er for det meste av foreskrivende karakter, med
            fokus på symptomer snarere enn årsaker.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Atferdsmessig Hypokapni',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Atferdsmessig Hypokapni</h2>
        <p className="font-bold text-gray-900 mb-3">Effekter på Helse og Prestasjon</p>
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
    label: 'Pustingens Psykofysiologi',
    body: (
      <TextSlide
        title="Pustingens Psykofysiologi"
        italicBody
        citation="journal"
        paragraphs={[
          'Forholdet mellom pusting og respirasjon, mekanikk og kjemi, kan ikke forstås fullt ut uten å forstå fysiologiens psykologiske natur i seg selv. Pusting, som all annen atferd, er motivert og endrer seg som en funksjon av sine konsekvenser. Pusting er ikke bare en tankeløs automatisering av fysiologien som på en eller annen måte kan manipuleres bevisst i selvhjelpens navn. Den er i sannhet så mye mer enn dette. Å bare manipulere pustefysiologien i beste mening, uten hensyn til dens psykologiske natur, gjør ikke rettferdighet mot pustingens rikdom og kompleksitet.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Pusting og Respirasjon',
    body: (
      <TextSlide
        title="Pusting og Respirasjon"
        italicBody
        citation="book"
        paragraphs={[
          'Pusting og respirasjon er ikke det samme. Pusting er atferd. Respirasjon er reflektorisk. Pustevaner opererer ut fra sine utløsere, sin motivasjon og sine psykologiske konsekvenser. Når disse vanene ikke er i samsvar med respirasjonskjemien, oppstår det problemer - mange av dem. Jobber vanene dine for deg, eller mot deg? Hvordan påvirker de deg? Hva kan du gjøre med dem? Dessverre finnes det mange misforståelser om hvordan pusting og respirasjon henger sammen, noe som gir opphav til feilrettede selvhjelpsteknikker for pusting som praktiseres overalt.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Analyse av Pusteatferd',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Analyse av Pusteatferd</h2>
        <p>
          <strong className="italic text-gray-900">Analyse av pusteatferd</strong> forener
          fysiologi, psykologi og teknologi for å skape kraftfulle verktøy for å identifisere
          gode og dårlige pustevaner, for å lære å koble ut vaner som svekker fysisk og mental
          kompetanse, og for å lære nye pustevaner som fremmer helse og prestasjon. Å forstå
          pusting som atferd gjør dette mulig.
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
          <strong className="italic text-gray-900">CapnoLearning</strong> integrerer prinsippene
          for analyse av pusteatferd med CO₂-biofeedback for å identifisere, justere, håndtere,
          avlære og lære pustevaner som{' '}
          <strong className="italic text-gray-900">påvirker respirasjonen</strong>. Det tilbyr
          atferdsbaserte løsninger for å lære selvregulerende pustevaner som adresserer
          respirasjon, atferdsmessig hypokapni og deres effekter på å optimalisere respirasjon og
          prestasjon.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Utdanning',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Utdanning</h2>

        <h4 className="font-bold text-gray-900 mb-3">Personlige Anvendelser</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Bok:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">En PDF-versjon følger med CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Programvare:</strong> CapnoGO™-modul:{' '}
            <strong className="text-gray-900">Practicums</strong>, en av 10 moduler tilgjengelig
            for kjøp fra Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Bruk modulen sammen med boken.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Akademisk kurs:</strong>{' '}
            <em>CapnoLearning®</em>, et automatisert nettkurs tilbudt av Professional School of
            Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Gå til{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              for å registrere deg.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Profesjonelle Anvendelser</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Sertifisering:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, tilbudt av Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Gå til{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              for å registrere deg.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Profesjonelt Diplom:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, tilbudt av Professional School of Behavioral
            Health Sciences.{' '}
            <strong className="text-gray-900">
              Gå til{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              for å finne ut mer.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default no
