import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Abdominale', 'kvalme, opkastning, kramper, oppustethed'],
  ['Autonom stress', 'akut træthed, kronisk træthed, hovedpine, muskelsmerter, svaghed'],
  ['Kardiovaskulære', 'hjertebanken, takykardi, arytmier, angina-symptomer, EKG-abnormiteter'],
  ['Kognitive', 'opmærksomhedssvigt, indlæringsvanskeligheder, dårlig hukommelse, hjernetåge, manglende evne til at tænke'],
  ['Bevidsthed', 'dissociation, tilstandsændring, svimmelhed, besvimelse, forvirring, hallucinationer'],
  ['Følelsesmæssige', 'angst, vrede, frygt, panik, fobi, ængstelse, bekymring, gråd, nedtrykthed'],
  ['Bevægelse', 'nedsat koordination, reaktionstid, balance, perceptuel dømmekraft'],
  ['Præstation', 'søvnapnø, søvnløshed, angst, mental gennemgang, koncentration, udholdenhed, muskelfunktion, træthed, smerte'],
  ['Perifere', 'prikken, følelsesløshed, rysten, sitren, kuldegysninger, kuldefølelse, svedtendens'],
  ['Psykologiske', 'ændringer i personlighed, selvværd, hukommelse, følelser, tankegang'],
  ['Respiratoriske', 'åndenød, luftvejsmodstand, bronkial sammentrækning, astmasymptomer'],
  ['Sensoriske', 'sløret syn, lyd der virker fjern, nedsat smertetærskel, nedsat habituering, mundtørhed'],
  ['Skeletmuskler', 'tetani, hyperrefleksi, spasmer, svaghed, træthed, smerte, synkebesvær'],
  ['Glat muskulatur', 'cerebral, koronar, bronkial, gastrointestinal, okulær, splanknisk og placental vasokonstriktion'],
]

const da: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Vejrtrækningsadfærd',
    body: (
      <TextSlide
        title="Vejrtrækningsadfærd"
        paragraphs={[
          'Vejrtrækning er et meget større emne, end du nogensinde har forestillet dig. Det handler om meget mere end enkel mekanik, som kan være god eller mindre god, f.eks. at trække vejret med mellemgulvet eller ej. Det handler om meget mere end ilt ind og kuldioxid ud. At fokusere udelukkende på vejrtrækningsteknikker for at få det bedre, f.eks. langsom vejrtrækning for afslapning, overser den enorme rolle, som vejrtrækning som adfærd spiller for sundhed og præstation.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Vejrtrækningsvaner',
    body: (
      <TextSlide
        title="Vejrtrækningsvaner"
        italicBody
        citation="journal"
        paragraphs={[
          'Vi har alle vejrtrækningsvaner, hvoraf nogle kan hæmme respirationen, hvor vejrtrækningsmekanikken kommer ud af trit med respirationskemien. Effekterne på fysiologien kan være vidtrækkende og resultere i invaliderende fysiske symptomer, psykologiske forandringer og præstationsmangler. Desværre bliver vaner, der hæmmer respirationen, sjældent identificeret; deres effekter tilskrives fejlagtigt andre årsager, og løsningerne er af receptpligtig karakter, hvor fokus er på symptomer frem for årsager, f.eks. afslapningsteknikker. At forstå vejrtrækning som adfærd, styret af både fysiologiske og adfærdsmæssige principper, sætter disse mangler i perspektiv og tilbyder løsninger baseret på analyse af vejrtrækningsadfærd.',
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
          'Vejrtrækning er adfærd og er psykologisk drevet, ikke kun fysisk. Det betyder, at vi alle lærer vejrtrækningsvaner, både dårlige og gode. God vejrtrækning optimerer respirationen og balancerer syre-base-fysiologien. Den kræver præcis, reflekshåndtering af CO₂ i blodet (og andre steder), som regulerer kroppens pH fra øjeblik til øjeblik. Dårlige vejrtrækningsvaner hæmmer denne fysiologi og kan udløse snigende invaliderende konsekvenser, f.eks. et panikanfald. Gode vejrtrækningsvaner kan optimere denne fysiologi og forbedre sundhed og præstation, både øjeblikkeligt og på lang sigt, f.eks. en vellykket offentlig præsentation.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Hæmmet Respiration',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Hæmmet Respiration</h2>
        <div className="space-y-4">
          <p>
            Statistik tyder på, at titusindvis af millioner mennesker verden over lider af de
            vidtrækkende og misforståede symptomer og mangler, som skyldes vejrtrækningsvaner, der
            hæmmer respirationen.
          </p>
          <p>
            Denne hæmning skyldes primært{' '}
            <strong className="italic text-[rgb(77,0,77)]">adfærdsmæssig hypokapni</strong>, en
            mangel på kuldioxid (CO₂) forårsaget af vejrtrækningsvaner i en ond cirkel.
          </p>
          <p>
            Undersøgelsesdata tyder på, at den tegner sig for 60 % af ambulanceudkald i store
            amerikanske byer og for uforklarede symptomer og mangler hos så mange som 25 % af
            USA's befolkning.
          </p>
          <p>
            Desværre bliver disse vaner sjældent identificeret af behandlere; deres effekter
            tilskrives fejlagtigt andre årsager, og løsningerne er for det meste af receptpligtig
            karakter med fokus på symptomer frem for årsager.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Adfærdsmæssig Hypokapni',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Adfærdsmæssig Hypokapni</h2>
        <p className="font-bold text-gray-900 mb-3">Effekter på Sundhed og Præstation</p>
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
    label: 'Vejrtrækningens Psykofysiologi',
    body: (
      <TextSlide
        title="Vejrtrækningens Psykofysiologi"
        italicBody
        citation="journal"
        paragraphs={[
          'Forholdet mellem vejrtrækning og respiration, mekanik og kemi, kan ikke forstås fuldt ud uden at forstå fysiologiens psykologiske natur i sig selv. Vejrtrækning er, ligesom al anden adfærd, motiveret og ændrer sig som en funktion af sine konsekvenser. Vejrtrækning er ikke blot en tankeløs automatisering af fysiologien, der på en eller anden måde kan manipuleres bevidst i selvhjælpens navn. Den er i sandhed så meget mere end dette. At manipulere vejrtrækningsfysiologien i velmenende øjemed, uden hensyntagen til dens psykologiske natur, gør ikke vejrtrækningens rigdom og kompleksitet retfærdighed.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Vejrtrækning og Respiration',
    body: (
      <TextSlide
        title="Vejrtrækning og Respiration"
        italicBody
        citation="book"
        paragraphs={[
          'Vejrtrækning og respiration er ikke det samme. Vejrtrækning er adfærd. Respiration er reflektorisk. Vejrtrækningsvaner fungerer ud fra deres udløsere, motivation og psykologiske konsekvenser. Når disse vaner ikke stemmer overens med respirationskemien, opstår der problemer - mange af dem. Arbejder dine vaner for dig, eller imod dig? Hvordan påvirker de dig? Hvad kan du gøre ved dem? Desværre findes der mange misforståelser om, hvordan vejrtrækning og respiration hænger sammen, hvilket giver anledning til fejlrettede selvhjælpsteknikker for vejrtrækning, der praktiseres alle vegne.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Analyse af Vejrtrækningsadfærd',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Analyse af Vejrtrækningsadfærd</h2>
        <p>
          <strong className="italic text-gray-900">Analyse af vejrtrækningsadfærd</strong>{' '}
          forener fysiologi, psykologi og teknologi for at skabe kraftfulde værktøjer til at
          identificere gode og dårlige vejrtrækningsvaner, til at lære at afkoble vaner, der
          hæmmer fysisk og mental formåen, og til at lære nye vejrtrækningsvaner, der fremmer
          sundhed og præstation. At forstå vejrtrækning som adfærd gør dette muligt.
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
          <strong className="italic text-gray-900">CapnoLearning</strong> integrerer
          principperne for analyse af vejrtrækningsadfærd med CO₂-biofeedback for at identificere,
          justere, håndtere, aflære og lære vejrtrækningsvaner, der{' '}
          <strong className="italic text-gray-900">påvirker respirationen</strong>. Det tilbyder
          adfærdsbaserede løsninger til at lære selvregulerende vejrtrækningsvaner, der adresserer
          respiration, adfærdsmæssig hypokapni og deres effekter på optimering af respiration og
          præstation.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Uddannelse',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Uddannelse</h2>

        <h4 className="font-bold text-gray-900 mb-3">Personlige Anvendelser</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Bog:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">En PDF-version følger med CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Software:</strong> CapnoGO™-modul:{' '}
            <strong className="text-gray-900">Practicums</strong>, et af 10 moduler, der kan
            købes hos Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Brug modulet sammen med bogen.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Akademisk kursus:</strong>{' '}
            <em>CapnoLearning®</em>, et automatiseret onlinekursus udbudt af Professional School
            of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Gå til{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              for at tilmelde dig.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Professionelle Anvendelser</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Certificering:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, udbudt af Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Gå til{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              for at tilmelde dig.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Professionelt Diplom:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, udbudt af Professional School of Behavioral
            Health Sciences.{' '}
            <strong className="text-gray-900">
              Gå til{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              for at finde ud af mere.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default da
