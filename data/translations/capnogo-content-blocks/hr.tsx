import type { ContentBlocksData } from './types'

// Croatian translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/hr.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const hr: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Patent u postupku</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong> je wellness uređaj za podučavanje,
        učenje, vođenje i istraživanje ponašanja pri disanju iz respiratorne i bihevioralne
        perspektive.
      </p>
      <p>
        CapnoGO objedinjuje respiratornu fiziologiju, tehnologiju CO₂ i bihevioralnu znanost
        kako bi pomogao korisnicima naučiti ponašanja i navike disanja koje optimiziraju disanje
        i performanse.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> je tehnologija za prepoznavanje,
        mijenjanje, odvajanje i učenje navika disanja koje izravno utječu na regulaciju
        ugljikovog dioksida (CO₂); odnosno{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> je elektronička wellness slušalica
        koja, zajedno s CapnoSensor™, CapnoSoftware™ i CapnoDatabase™, pruža povratne
        informacije u stvarnom vremenu za učenje samoregulacije CO₂ i optimizaciju disanja.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong> radi mnogo više od pukog
        pružanja zanimljivih i važnih informacija o vašem disanju; nudi bihevioralna rješenja u
        stvarnom vremenu za optimizaciju disanja.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Primjene</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO može pomoći svakome</strong> tko se
        ozbiljno zanima za znanost o disanju iz respiratorne i perspektive performansi,
        uključujući profesionalne i osobne korisnike. CapnoGO™ osmišljen je kako bi pomogao
        ljudima s deficitima i simptomima uzrokovanim bihevioralno ugroženim disanjem naučiti
        navike disanja koje poboljšavaju zdravlje i optimiziraju performanse.
      </p>
      <p>
        <strong className="italic text-gray-900">Profesionalne primjene CapnoGO</strong>, gdje
        stručnjaci savjetuju klijente, relevantne su za sportske trenere, korporativne trenere,
        savjetnike, prve spasioce, fitness trenere, edukatore za zdravlje, zdravstvene
        djelatnike, pružatelje socijalnih usluga, stručnjake za mentalno zdravlje, konzultante
        za performanse, osobne trenere, specijaliste za samopomoć (npr. jogu, meditaciju) i
        nastavnike.
      </p>
      <p>
        <strong className="italic text-gray-900">Osobne primjene CapnoGO</strong>, gdje
        korisnici istražuju vlastito disanje, relevantne su za svakoga tko se zanima za
        prepoznavanje i učenje o ponašanjima, navikama i obrascima disanja koji utječu na
        osobno zdravlje i performanse, uključujući specifične deficite i simptome (npr. deficit
        pažnje tijekom testiranja).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong> su sustavi za
        učenje disanja. Sastoje se od CapnoHeadset™, CapnoSensor™, CapnoSoftware™ i
        CapnoDatabase™, koji zajedno korisnicima pružaju sveobuhvatne CapnoLearning kurikulume
        za učenje samoregulacije CO₂ radi optimizacije disanja i performansi.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, zajedno s
        elektroničkim <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>-om,{' '}
        <span className="text-red-600">pruža</span> inovativnu revolucionarnu tehnologiju
        (patent u postupku) koja se može nositi bilo gdje i bilo kada za učenje respiratorne
        samoregulacije, uključujući promatranje CO₂, biofeedback i bilježenje podataka (npr.
        tijekom sportske aktivnosti).
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> je modularan.
        Sastoji se od 10 specifičnih aplikacijskih modula, CapnoModules™, za korištenje na PC i
        Apple računalima, tabletima i mobilnim telefonima. Korisnici mogu konfigurirati ili
        prilagoditi jedinstvene CapnoSystem prema svojim zahtjevima ili kupiti preporučene
        Systeme: <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (osobni
        korisnici), <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (igrači),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (samostalni
        terapeuti), Professional (tvrtke) i{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (voditelji radionica).
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong>, sa svoja dva modula u oblaku,
        sastoji se od dvije HIPAA-usklađene aplikacije za analizu podataka (moduli Reports i
        Management) za izradu, uređivanje i upravljanje izvještajima o disanju i povezanoj
        fiziologiji.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> izgleda super.
        To je uređaj za učenje performansi koji tako izgleda i tako djeluje. Lagan je (28 g) i
        udoban. Nalazi se na ušima i obavija stražnji dio glave.
      </p>
      <p>
        Povezuje se s lako odvojivim{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (mikro-CO₂
        senzorom s mikroelektronikom) koji se udobno pričvršćuje na nos. Njih dvoje zajedno
        prenose podatke u stvarnom vremenu za trenutni prikaz i analizu na računalima,
        tabletima i mobilnim telefonima, a također prikupljaju i pohranjuju podatke neovisno o
        vanjskim uređajima za kasnije prijenošenje. Ovaj CapnoSensor™ povezuje se s
        CapnoHeadset™ uskom, fleksibilnom i pomalo prozirnom plosnatom žicom pomoću magneta i
        može se zamijeniti u nekoliko sekundi kada je to potrebno ili poželjno.
      </p>
      <p>
        Nema potrošnog materijala (npr. kanila), iako CapnoSensor™ možete zamijeniti u bilo
        kojem trenutku iz bilo kojeg razloga, npr. kako biste ga dodijelili određenoj osobi.
        Ovaj senzor ne zahtijeva ručnu nul-kalibraciju. Voda i čestice nikada nisu problem.
        Kalibracija CO₂ nije potrebna; ako niste sigurni, jednostavno zamijenite CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor je jednokratni mikrosenzor. Ako je vaš instrument nekalibriran ili signal
        CO₂ ne očitava ispravno, bacite senzor i zamijenite ga drugim.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Osobna uporaba</h4>
          <p className="text-sm text-gray-700">
            Jedan senzor možete koristiti neograničeno vrijeme za osobnu uporabu. Senzor možete
            čistiti 70%-tnim izopropilnim alkoholom. Za to koristite bočicu sa sprejem.
            Slijedite upute priložene uz CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Profesionalna uporaba</h4>
          <p className="text-sm text-gray-700">
            Dodijelite CapnoSensor™ klijentu. Provjerite razumiju li da je namijenjen samo
            njihovoj vlastitoj uporabi. Uključite trošak u svoj honorar ili ga zaračunajte
            zasebno. Dajte ga ili prodajte svom klijentu. Napišite njihovo ime na vrećicu
            priloženu uz CapnoSensor™. Možete ga koristiti neograničeno vrijeme s istim
            klijentom. NE koristite isti CapnoSensor™ s više klijenata.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Pakiranja od pet CapnoSensor™ možete kupiti za 295,00 $.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> radi na PC i Apple
          računalima. Njegov modul App radi na mobilnim telefonima (Android i iPhone) i
          tabletima (uključujući iPad).
        </p>
        <p>
          Kao što je opisano drugdje, CapnoSoftware je modularan. Sastoji se od aplikacijskih{' '}
          <strong className="italic text-[rgb(77,0,77)]">Modula</strong> koji čine sustav za
          učenje disanja, <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>,
          koji korisnik može prilagoditi ili kupiti u preporučenim konfiguracijama prema svojim
          željama.
        </p>
        <p>
          Uključuje mnoge zaslone za povratne informacije u stvarnom vremenu o fiziologiji
          disanja, uključujući sirovi PCO₂, kapnogramsku grafiku, CO₂ na kraju izdisaja
          (PetCO₂), frekvenciju disanja, kapnijski indeks (indeks deficita CO₂), zadihanost,
          pauze u disanju i prekinute udisaje.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Upravlja s do šest neovisnih CapnoHeadsets™ i HRV uređaja istovremeno
          </strong>{' '}
          za grupni rad (s modulom Groupwork).{' '}
          <strong className="italic text-gray-900">
            Automatski se povezuje s nosivim Bluetooth uređajima trećih strana za HRV, EMG i
            SpO₂,
          </strong>{' '}
          a zatim prikazuje, integrira i bilježi njihove signale zajedno s uživo i snimljenim
          CapnoGO™ podacima o disanju.
        </p>
        <p>
          <strong className="text-gray-900">POMOĆ:</strong> Pročitajte knjigu{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023),
          pogledajte brojne video vodiče dostupne u softveru, proučite detaljni priručnik,
          postavite pitanja našoj umjetnoj inteligenciji o radu i značajkama softvera te se
          pretplatite na našu uslugu konzultacija uživo za podršku softveru.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong> sastoji se od dva
        sveobuhvatna HIPAA-usklađena sustava baze podataka temeljena na oblaku (koji se
        međusobno isključuju):
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Osnovni <span className="text-[rgb(77,0,77)]">modul Report</span>, za:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• pregled izvještaja o podacima;</li>
            <li>• uređivanje izvještaja o podacima;</li>
            <li>• preuzimanje izvještaja; i</li>
            <li>• ispis izvještaja o podacima.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Sveobuhvatni <span className="text-[rgb(77,0,77)]">modul Management</span>, za:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• izradu, pregled, preuzimanje, sastavljanje i ispis izvještaja;</li>
            <li>• upravljanje i praćenje više Trainer i njihovih Client;</li>
            <li>• praćenje više instrumenata i pojedinosti o iznajmljivanju;</li>
            <li>• izvještaje o podacima za grupni rad;</li>
            <li>• ispunjavanje, spremanje, prijenošenje, preuzimanje i ispis obrazaca sesija;</li>
            <li>• neovisnu CLIENT prijavu za pristup podacima, izvještajima i obrascima;</li>
            <li>• neovisnu TRAINER prijavu za pristup podacima, izvještajima i obrascima;</li>
            <li>• alate za offline analizu podataka i izradu izvještaja; i</li>
            <li>• mnoge funkcije uređivanja izvještaja o podacima.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Opcije CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Osnovne konfiguracije</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              za svakoga tko se zanima za vlastito disanje — samosvijest o disanju,
              samoistraživanje i samoregulacija
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sport</p>
            <p className="text-sm">
              za profesionalne i ozbiljne igrače — poboljšanje performansi: fizičkih,
              kognitivnih i emocionalnih
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Preporučeni CapnoSystem</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">Sustav CapnoGO™ Advanced</p>
            <p className="text-sm">za neovisne terapeute koji nude usluge učenja disanja svojim klijentima</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">Sustav CapnoGO™ Professional</p>
            <p className="text-sm">
              za tvrtke koje nude usluge učenja disanja, dok upravljaju ljudima, aktivnostima i
              tehnologijom
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">Sustav CapnoGO™ Group (2 do 6 instrumenata)</p>
            <p className="text-sm">
              za istovremeno promatranje fiziologije disanja kod više igrača tijekom grupne
              interakcije
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Napomena:</strong> Bilo kojem od ovih sustava možete u bilo kojem trenutku
        dodati module, npr. Mišićni modul (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced ili Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ Professional namijenjen je terapeutima, trenerima i konzultantima koji
        nude usluge disanja kao sastavni dio svog poslovanja, npr. savjetovanje o performansama.
        Ako je bilo koji broj sljedećih karakteristika/funkcija istinit za vas, preporučujemo
        CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'Sveobuhvatan sustav za upravljanje uslugama disanja zvuči nam idealno.',
          'Planiramo koristiti više instrumenata u našem poslovanju, npr. u fitness centru.',
          'Više od jednog terapeuta koristit će CapnoGO™.',
          'Planiramo prikupljati podatke na terenu, ne samo na licu mjesta.',
          'Klijentima će biti potrebna vlastita prijava za pregled svojih podataka i izvještaja.',
          'Planiramo iznajmljivati instrumente CapnoGO™ klijentima.',
          'Prilagodba i automatsko sastavljanje izvještaja o podacima važni su nam.',
          'Važno nam je moći izrađivati izvještaje o podacima izvan mreže, ne samo u oblaku.',
          'Ugrađeni obrazac za intervju za klijente i trenere bio bi nam koristan.',
          'Koristimo CapnoGO™ u istraživačke svrhe.',
          'Multimodalni rad, tj. EMG i HRV, temelj je naše usluge.',
          'Grupni rad s više klijenata i instrumenata odgovara našem modelu usluge.',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Dodatni instrumenti</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Moduli aplikacije komponente su specifičnih instrumenata. Nakon kupnje dodjeljuju se
        određenim CapnoHeadsets™. Svaki instrument zahtijeva vlastitu konfiguraciju modula.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Ako odlučite kupiti dodatne instrumente</strong>, možete
        odabrati postavljanje <strong>NEOVISNIH</strong> računa za svaki od njih{' '}
        <strong>ILI</strong> ih uključiti u <strong>ISTI</strong> račun. Ako su na istom
        računu, podaci svih upravljaju se zajedno s istim podacima za prijavu. Da biste
        konfigurirali više sustava na istom računu, konfigurirajte svaki instrument CapnoGO s
        barem ova tri modula:{' '}
        <strong className="italic">Napredne značajke, Clients i Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Ako, na primjer, dodate modul HRV jednom sustavu CapnoGO, ali ne i drugom, rad s HRV
        bit će moguć samo kada se koristi taj instrument. Na primjer, povezivanje dvaju
        instrumenata CapnoGO™ konfiguriranih kao sustavi Advanced zahtijeva kupnju dva modula
        Management, jednog za svaki sustav Advanced.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Proizvodi</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sport:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>

      <p className="font-bold italic mt-6">Preporučeni unaprijed konfigurirani CapnoSystem™:</p>
      <p>Kupnja Systema uključuje besplatni Modul naprednih značajki.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Sustav Advanced:{' '}
          <strong className="text-black">1745,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Sustav Professional:{' '}
          <strong className="text-black">2495,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Sustav Group (2 do 6 instrumenata):{' '}
          <strong className="text-black">1745 $ po komadu</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Pojedinačni Moduli:</span>{' '}
          <strong className="text-black">250,00 $ po komadu</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">295,00 $</strong> za pakiranje od pet
        </p>
      </div>

      <div className="mt-6">
        <p>
          Produženo jamstvo: <strong className="text-black">145,00 $</strong>
        </p>
        <p>Mora se kupiti zajedno s CapnoGO™</p>
        <p>Dvije godine, slučajno oštećenje</p>
        <p>Ne uključuje jednokratni CapnoSensor™</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Godišnje pretplate</h2>

      <p className="font-bold">
        Pretplata na softver i oblak: <strong className="text-black">60,00 $</strong>
      </p>
      <p className="italic mt-4">Uključuje sljedeće usluge:</p>
      <p>Podrška umjetne inteligencije</p>
      <p>Ažuriranja softvera</p>
      <p>Revizije softvera</p>
      <p>Račun baze podataka u oblaku</p>

      <p className="font-bold mt-6">
        Live Tech Support: <strong className="text-black">195,00 $</strong>
      </p>
      <p className="mt-2">Podrška uživo za softver i aplikaciju po dogovoru</p>
      <p>Uključuje četiri termina</p>
      <p>Ova usluga NE uključuje konzultacije o disanju.</p>
    </div>
  ),

  'system-detail': {
    price: 'Cijena',
    includes: 'Uključuje',
  },

  'products-label': 'Proizvodi',
  'annual-subscriptions-label': 'Godišnje pretplate',
}

export default hr
