import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Probavni', 'mučnina, povraćanje, grčevi, nadutost'],
  ['Autonomni - stres', 'akutni umor, kronični umor, glavobolja, bolovi u mišićima, slabost'],
  ['Kardiovaskularni', 'lupanje srca, tahikardija, aritmije, simptomi slični angini, EKG abnormalnosti'],
  ['Kognitivni', 'deficit pažnje, poteškoće u učenju, slabo pamćenje, mentalna magla, nemogućnost razmišljanja'],
  ['Svijest', 'disocijacija, promjena stanja svijesti, vrtoglavica, nesvjestica, konfuzija, halucinacije'],
  ['Emocionalni', 'tjeskoba, ljutnja, strah, panika, fobija, zebnja, briga, plačljivost, snižena raspoloženost'],
  ['Motorički', 'smanjena koordinacija, usporeno vrijeme reakcije, narušena ravnoteža, oslabljena percepcija i prosudba'],
  ['Uspješnost', 'apneja u snu, nesanica, tjeskoba, mentalni trening, koncentracija, izdržljivost, funkcija mišića, umor, bol'],
  ['Periferni', 'trnci, utrnulost, drhtanje, trzaji, drhtavica, osjećaj hladnoće, znojenje'],
  ['Psihološki', 'promjene u osobnosti, samopoštovanju, pamćenju, emocijama, mišljenju'],
  ['Respiratorni', 'nedostatak zraka, povećan otpor dišnih putova, suženje bronha, simptomi slični astmi'],
  ['Osjetilni', 'zamagljen vid, zvuk se čini udaljenim, snižen prag boli, smanjena habituacija, suha usta'],
  ['Skeletni mišići', 'tetanija, hiperrefleksija, grčevi, slabost, umor, bol, poteškoće s gutanjem'],
  ['Glatki mišići', 'suženje krvnih žila mozga, koronarnih arterija, bronha, crijeva, očiju, unutarnjih organa i posteljice'],
]

const hr: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Ponašanje pri Disanju',
    body: (
      <TextSlide
        title="Ponašanje pri Disanju"
        paragraphs={[
          'Disanje je mnogo šira tema nego što ste ikada mogli zamisliti. Riječ je o mnogo više od jednostavne mehanike, koja može biti dobra ili manje dobra, primjerice, disanje trbušnom preponom ili ne. Riječ je o mnogo više od unosa kisika i izbacivanja ugljikova dioksida. Usredotočenost isključivo na tehnike disanja radi boljeg osjećaja, primjerice sporo disanje radi opuštanja, zanemaruje golemu ulogu disanja kao ponašanja u zdravlju i uspješnosti.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Navike Disanja',
    body: (
      <TextSlide
        title="Navike Disanja"
        italicBody
        citation="journal"
        paragraphs={[
          'Svi imamo navike disanja, od kojih neke mogu narušiti disanje, kada mehanika disanja postane neusklađena s kemijom disanja. Njihovi učinci na fiziologiju mogu biti izraženi, uzrokujući iscrpljujuće tjelesne simptome, psihičke promjene i smanjenu uspješnost. Nažalost, navike koje narušavaju disanje rijetko se prepoznaju, njihovi se učinci pogrešno pripisuju drugim uzrocima, a njihova rješenja imaju uglavnom preskriptivnu narav pri kojoj je fokus na simptomima, a ne na uzrocima, primjerice tehnike opuštanja. Razumijevanje disanja kao ponašanja koje je pod utjecajem i fizioloških i bihevioralnih načela stavlja te nedostatke u ispravnu perspektivu i nudi rješenja utemeljena na analizi ponašanja pri disanju.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Dobre, Loše Navike',
    body: (
      <TextSlide
        title="Dobre, Loše Navike"
        italicBody
        citation="book"
        paragraphs={[
          'Disanje je ponašanje i vođeno je psihološki, ne samo fizički. To znači da svi učimo navike disanja, loše i dobre. Dobro disanje optimizira disanje i uravnotežuje acidobaznu fiziologiju. Zahtijeva precizno refleksno upravljanje CO₂ u krvi (i drugdje) koje iz trenutka u trenutak regulira pH vrijednost tijela. Loše navike disanja narušavaju tu fiziologiju i mogu podmuklo pokrenuti iscrpljujuće posljedice, primjerice napad panike. Dobre navike disanja mogu optimizirati tu fiziologiju te poboljšati zdravlje i uspješnost, i odmah i dugoročno, primjerice tijekom uspješnog javnog nastupa.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Narušeno Disanje',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Narušeno Disanje</h2>
        <div className="space-y-4">
          <p>
            Statistike upućuju na to da desetci milijuna ljudi diljem svijeta pate od dubokih i često
            pogrešno shvaćenih simptoma i deficita uzrokovanih navikama disanja koje narušavaju disanje.
          </p>
          <p>
            Ovo narušavanje uglavnom je posljedica{' '}
            <strong className="italic text-[rgb(77,0,77)]">bihevioralne hipokapnije</strong>, odnosno
            manjka ugljikova dioksida (CO₂) uzrokovanog navikama disanja koje djeluju kao začarani krug.
          </p>
          <p>
            Podaci iz istraživanja upućuju na to da je uzrok 60% intervencija hitne pomoći u velikim
            gradovima SAD-a te neobjašnjivih simptoma i deficita kod čak 25% stanovništva SAD-a.
          </p>
          <p>
            Nažalost, stručnjaci te navike rijetko prepoznaju, njihovi se učinci pogrešno pripisuju drugim
            uzrocima, a njihova su rješenja uglavnom preskriptivne naravi, s fokusom na simptome, a ne na
            uzroke.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Bihevioralna Hipokapnija',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Bihevioralna Hipokapnija</h2>
        <p className="font-bold text-gray-900 mb-3">Učinci na Zdravlje i Uspješnost</p>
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
    label: 'Psihofiziologija Disanja',
    body: (
      <TextSlide
        title="Psihofiziologija Disanja"
        italicBody
        citation="journal"
        paragraphs={[
          'Odnos između svjesnog disanja i refleksnog disanja, mehanike i kemije, ne može se u potpunosti razumjeti bez razumijevanja psihološke naravi same fiziologije. Disanje je, kao i svako drugo ponašanje, motivirano i mijenja se ovisno o svojim posljedicama. Disanje nije samo bezumna automatizacija fiziologije koju je moguće svjesno usmjeravati u ime samopomoći. Zapravo je riječ o mnogo više od toga. Puko upravljanje fiziologijom disanja s dobrim namjerama, bez obzira na njegovu psihološku narav, ne daje potpunu pravdu bogatstvu i složenosti disanja.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Svjesno Disanje i Refleksno Disanje',
    body: (
      <TextSlide
        title="Svjesno Disanje i Refleksno Disanje"
        italicBody
        citation="book"
        paragraphs={[
          'Svjesno disanje i refleksno disanje nisu isto. Svjesno disanje je ponašanje. Refleksno disanje je refleksne naravi. Navike disanja funkcioniraju na temelju svojih okidača, motivacije i psiholoških posljedica. Kada te navike nisu usklađene s kemijom disanja, nastaju problemi - i to mnogi. Djeluju li vaše navike u vašu korist ili protiv vas? Kako utječu na vas? Što možete poduzeti? Nažalost, postoje brojna nesporazuma o tome kako su svjesno i refleksno disanje povezani, što dovodi do zavodljivih, ali pogrešnih tehnika samopomoći pri disanju koje se prakticiraju posvuda.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Analiza Ponašanja pri Disanju',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Analiza Ponašanja pri Disanju</h2>
        <p>
          <strong className="italic text-gray-900">Analiza ponašanja pri disanju</strong> objedinjuje
          fiziologiju, psihologiju i tehnologiju kako bi se stvorili moćni alati za prepoznavanje dobrih i
          loših navika disanja, za učenje kako se osloboditi navika koje narušavaju tjelesnu i mentalnu
          sposobnost te za usvajanje novih navika disanja koje potiču zdravlje i uspješnost. Razumijevanje
          disanja kao ponašanja to omogućuje.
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
          <strong className="italic text-gray-900">CapnoLearning</strong> objedinjuje načela analize
          ponašanja pri disanju s CO₂ biofeedbackom kako bi se prepoznale, prilagodile, upravljale, odučile
          i naučile navike disanja koje{' '}
          <strong className="italic text-gray-900">utječu na disanje</strong>. Nudi bihevioralna rješenja za
          učenje navika samoregulacije disanja koje se bave disanjem, bihevioralnom hipokapnijom i njihovim
          učincima na optimizaciju disanja i uspješnosti.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Edukacija',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Edukacija</h2>

        <h4 className="font-bold text-gray-900 mb-3">Osobna Primjena</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Knjiga:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">PDF verzija priložena je uz CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Softver:</strong> CapnoGO™ modul:{' '}
            <strong className="text-gray-900">Practicums</strong>, jedan od 10 modula dostupnih za kupnju od
            Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Modul koristite zajedno s knjigom.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Akademski tečaj:</strong>{' '}
            <em>CapnoLearning®</em>, automatizirani online tečaj koji nudi Professional School of Behavioral
            Health Sciences.{' '}
            <strong className="text-gray-900">
              Registrirajte se na{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              .
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Profesionalna Primjena</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Certifikacija:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, koju nudi Professional School of
            Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Registrirajte se na{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              .
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Stručna diploma:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, koju nudi Professional School of Behavioral Health
            Sciences.{' '}
            <strong className="text-gray-900">
              Više informacija na{' '}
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

export default hr
