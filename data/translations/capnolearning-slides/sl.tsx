import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Prebavni', 'slabost, bruhanje, krči, napihnjenost'],
  ['Avtonomni - stres', 'akutna utrujenost, kronična utrujenost, glavobol, bolečine v mišicah, šibkost'],
  ['Kardiovaskularni', 'palpitacije, tahikardija, aritmije, simptomi, podobni angini, nepravilnosti EKG'],
  ['Kognitivni', 'motnje pozornosti, težave z učenjem, slab spomin, možganska megla, nezmožnost razmišljanja'],
  ['Zavest', 'disociacija, sprememba stanja zavesti, omotica, omedlevica, zmedenost, halucinacije'],
  ['Čustveni', 'tesnoba, jeza, strah, panika, fobija, zaskrbljenost, skrbi, jokavost, potrto razpoloženje'],
  ['Gibalni', 'zmanjšana koordinacija, podaljšan reakcijski čas, motena ravnotežja, oslabljena zaznava in presoja'],
  ['Zmogljivostni', 'spalna apneja, nespečnost, tesnoba, mentalna vaja, koncentracija, vzdržljivost, mišična funkcija, utrujenost, bolečina'],
  ['Periferni', 'mravljinčenje, otrplost, tresenje, trzanje, mrzlica, občutek mraza, znojenje'],
  ['Psihološki', 'spremembe osebnosti, samopodobe, spomina, čustev, mišljenja'],
  ['Dihalni', 'težko dihanje, povečan upor dihalnih poti, zožitev bronhijev, simptomi, podobni astmi'],
  ['Zaznavni', 'zamegljen vid, zvok se zdi oddaljen, znižan prag bolečine, zmanjšana habituacija, suha usta'],
  ['Skeletne mišice', 'tetanija, hiperrefleksija, krči, šibkost, utrujenost, bolečina, težave s požiranjem'],
  ['Gladke mišice', 'skrčenje žil v možganih, koronarnih arterijah, bronhih, črevesju, očeh, notranjih organih in posteljici'],
]

const sl: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Dihalno Vedenje',
    body: (
      <TextSlide
        title="Dihalno Vedenje"
        paragraphs={[
          'Dihanje je veliko širša tema, kot ste si morda kdaj koli predstavljali. Ne gre le za preprosto mehaniko, ki je lahko dobra ali manj dobra, na primer dihanje s trebušno prepono ali ne. Ne gre le za vnos kisika in izločanje ogljikovega dioksida. Osredotočanje zgolj na dihalne tehnike za boljše počutje, na primer počasno dihanje za sprostitev, spregleda ogromno vlogo dihanja kot vedenja pri zdravju in zmogljivosti.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Dihalne Navade',
    body: (
      <TextSlide
        title="Dihalne Navade"
        italicBody
        citation="journal"
        paragraphs={[
          'Vsi imamo dihalne navade, od katerih lahko nekatere ogrozijo dihanje, ko dihalna mehanika ni več usklajena z dihalno kemijo. Njihovi učinki na fiziologijo so lahko izraziti in vodijo v izčrpavajoče telesne simptome, psihološke spremembe in zmanjšano zmogljivost. Žal se navade, ki ogrožajo dihanje, redko prepoznajo, njihovi učinki se pogosto napačno pripisujejo drugim vzrokom, njihove rešitve pa so večinoma preskriptivne narave, osredotočene na simptome in ne na vzroke, na primer sprostitvene tehnike. Razumevanje dihanja kot vedenja, ki ga urejajo tako fiziološka kot vedenjska načela, postavlja te pomanjkljivosti v pravo perspektivo in ponuja rešitve, ki temeljijo na analizi dihalnega vedenja.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Dobre, Slabe Navade',
    body: (
      <TextSlide
        title="Dobre, Slabe Navade"
        italicBody
        citation="book"
        paragraphs={[
          'Dihanje je vedenje in ga poganja psihologija, ne le telesnost. To pomeni, da se vsi naučimo dihalnih navad, slabih in dobrih. Dobro dihanje optimizira delovanje dihal in uravnoveša kislinsko-bazično fiziologijo. Zahteva natančno refleksno uravnavanje CO₂ v krvi (in drugod), ki iz trenutka v trenutek uravnava pH telesa. Slabe dihalne navade ogrožajo to fiziologijo in lahko zahrbtno sprožijo izčrpavajoče posledice, na primer napad panike. Dobre dihalne navade lahko to fiziologijo optimizirajo ter izboljšajo zdravje in zmogljivost, tako takoj kot dolgoročno, na primer pri uspešni javni predstavitvi.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Oteženo Dihanje',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Oteženo Dihanje</h2>
        <div className="space-y-4">
          <p>
            Statistike kažejo, da po vsem svetu na desetine milijonov ljudi trpi zaradi izrazitih in pogosto
            napačno razumljenih simptomov ter primanjkljajev, ki jih povzročajo dihalne navade, ki ogrožajo
            dihanje.
          </p>
          <p>
            Ta okvara je predvsem posledica{' '}
            <strong className="italic text-[rgb(77,0,77)]">vedenjske hipokapnije</strong>, pomanjkanja
            ogljikovega dioksida (CO₂), ki ga povzročajo dihalne navade v obliki začaranega kroga.
          </p>
          <p>
            Podatki raziskav kažejo, da je vzrok za 60 % intervencij reševalnih vozil v velikih ameriških
            mestih ter za nepojasnjene simptome in primanjkljaje pri kar 25 % prebivalstva ZDA.
          </p>
          <p>
            Žal strokovnjaki te navade redko prepoznajo, njihove učinke pogosto napačno pripisujejo drugim
            vzrokom, njihove rešitve pa so večinoma preskriptivne narave, osredotočene na simptome in ne na
            vzroke.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Vedenjska Hipokapnija',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Vedenjska Hipokapnija</h2>
        <p className="font-bold text-gray-900 mb-3">Učinki na Zdravje in Zmogljivost</p>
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
    label: 'Psihofiziologija Dihanja',
    body: (
      <TextSlide
        title="Psihofiziologija Dihanja"
        italicBody
        citation="journal"
        paragraphs={[
          'Razmerja med zavestnim dihanjem in refleksnim dihanjem, med mehaniko in kemijo, ni mogoče v celoti razumeti brez razumevanja psihološke narave same fiziologije. Dihanje je, tako kot vsako drugo vedenje, motivirano in se spreminja glede na svoje posledice. Dihanje ni le brezmiselna avtomatizacija fiziologije, ki bi jo bilo mogoče zavestno usmerjati v imenu samopomoči. V resnici je veliko več kot to. Zgolj manipuliranje z dihalno fiziologijo z dobrimi nameni, ne glede na njeno psihološko naravo, ne daje pravične podobe bogastva in kompleksnosti dihanja.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Zavestno Dihanje in Refleksno Dihanje',
    body: (
      <TextSlide
        title="Zavestno Dihanje in Refleksno Dihanje"
        italicBody
        citation="book"
        paragraphs={[
          'Zavestno dihanje in refleksno dihanje nista isto. Zavestno dihanje je vedenje. Refleksno dihanje je refleksne narave. Dihalne navade delujejo na podlagi svojih sprožilcev, motivacije in psiholoških posledic. Ko te navade niso usklajene z dihalno kemijo, nastanejo težave - in to precej. Ali vaše navade delujejo v vašo korist ali proti vam? Kako vplivajo na vas? Kaj lahko storite glede tega? Žal obstaja veliko nesporazumov o tem, kako sta zavestno in refleksno dihanje povezana, kar vodi do zavajajočih tehnik samopomoči pri dihanju, ki se izvajajo povsod.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Analiza Dihalnega Vedenja',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Analiza Dihalnega Vedenja</h2>
        <p>
          <strong className="italic text-gray-900">Analiza dihalnega vedenja</strong> združuje fiziologijo,
          psihologijo in tehnologijo ter tako ustvarja močna orodja za prepoznavanje dobrih in slabih
          dihalnih navad, za učenje opuščanja navad, ki ogrožajo telesno in duševno zmogljivost, ter za
          usvajanje novih dihalnih navad, ki spodbujajo zdravje in zmogljivost. To omogoča razumevanje
          dihanja kot vedenja.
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
          <strong className="italic text-gray-900">CapnoLearning</strong> združuje načela analize dihalnega
          vedenja z biološko povratno zvezo CO₂, da bi prepoznali, prilagodili, upravljali, odučili in se
          naučili dihalnih navad, ki{' '}
          <strong className="italic text-gray-900">vplivajo na dihanje</strong>. Ponuja vedenjske rešitve za
          učenje dihalnih navad samouravnavanja, ki obravnavajo dihanje, vedenjsko hipokapnijo in njune
          učinke na optimizacijo dihanja in zmogljivosti.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Izobraževanje',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Izobraževanje</h2>

        <h4 className="font-bold text-gray-900 mb-3">Osebna Uporaba</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Knjiga:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">Različica PDF je priložena ob CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Programska oprema:</strong> Modul CapnoGO™:{' '}
            <strong className="text-gray-900">Practicums</strong>, eden od 10 modulov, ki so na voljo za
            nakup pri Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Modul uporabljajte v kombinaciji s knjigo.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Akademski tečaj:</strong>{' '}
            <em>CapnoLearning®</em>, avtomatiziran spletni tečaj, ki ga ponuja Professional School of
            Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Za registracijo obiščite{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              .
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Poklicna Uporaba</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Certifikacija:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, ki jo ponuja Professional School of
            Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Za registracijo obiščite{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              .
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Strokovna diploma:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, ki jo ponuja Professional School of Behavioral Health
            Sciences.{' '}
            <strong className="text-gray-900">
              Za več informacij obiščite{' '}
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

export default sl
