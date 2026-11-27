import type { ContentBlocksData } from './types'

// Filipino translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/fil.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const fil: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Naghihintay ng patent</p>
      </div>
      <p>
        <strong className="text-gray-900">Ang CapnoGO™</strong> ay isang wellness device para sa
        pagtuturo, pag-aaral, paggabay, at pag-explore ng breathing behavior mula sa respiratory
        at behavioral na perspektibo.
      </p>
      <p>
        Pinagsasama ng CapnoGO ang respiratory physiology, teknolohiya ng CO₂, at behavioral
        science upang matulungan ang mga user na matutunan ang mga breathing behavior at habit
        na nag-o-optimize ng paghinga at performance.
      </p>
      <p>
        <strong className="text-gray-900">Ang CapnoGO</strong> ay teknolohiya para sa
        pagkilala, pag-edit, pag-disengage, at pag-aaral ng mga breathing habit na direktang
        nakakaapekto sa regulasyon ng carbon dioxide (CO₂); ibig sabihin,{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">Ang CapnoGO</strong> ay isang electronic wellness
        headset na, kasama ang CapnoSensor™, CapnoSoftware™, at CapnoDatabase™, ay nagbibigay
        ng real-time feedback para sa pag-aaral ng pag-self-regulate ng CO₂ at pag-optimize ng
        paghinga.
      </p>
      <p>
        Ang <strong className="italic text-gray-900">CapnoGO™</strong> ay gumagawa ng higit pa
        sa pagbibigay lamang ng kawili-wili at mahalagang impormasyon tungkol sa iyong paghinga;
        nag-aalok ito ng real-time na behavioral solution para i-optimize ang paghinga.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Mga Aplikasyon</h2>
      <p>
        <strong className="italic text-gray-900">Ang CapnoGO ay maaaring makatulong sa sinuman</strong>{' '}
        na may seryosong interes sa breathing science mula sa respiratory at performance na
        perspektibo, kabilang ang mga propesyonal at personal na user. Ang CapnoGO™ ay dinisenyo
        upang matulungan ang mga taong may deficit at sintomas mula sa behaviorally compromised
        na paghinga na matutunan ang mga breathing habit na nagpapabuti ng kalusugan at
        nag-o-optimize ng performance.
      </p>
      <p>
        <strong className="italic text-gray-900">Ang mga professional application ng CapnoGO</strong>
        , kung saan ang mga practitioner ay nagko-consult sa mga kliyente, ay may kaugnayan sa
        mga athletic coach, corporate trainer, counselor, first responder, fitness trainer,
        health educator, healthcare practitioner, human service provider, mental health
        professional, performance consultant, personal trainer, self-help specialist (hal.,
        yoga, meditasyon), at mga guro.
      </p>
      <p>
        <strong className="italic text-gray-900">Ang mga personal application ng CapnoGO</strong>
        , kung saan ini-explore ng mga user ang kanilang sariling paghinga, ay may kaugnayan sa
        sinumang interesado sa pagkilala at pag-aaral tungkol sa breathing behavior, habit, at
        pattern na nakakaapekto sa personal na kalusugan at performance, kabilang ang mga
        partikular na deficit at sintomas (hal., attention deficit habang kumukuha ng eksamen).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        Ang <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong> ay mga
        breathing learning system. Binubuo ito ng CapnoHeadset™, CapnoSensor™, CapnoSoftware™,
        at CapnoDatabase™, na sama-samang nagbibigay sa mga user ng komprehensibong CapnoLearning
        curricula para sa pag-aaral ng pag-self-regulate ng CO₂ para sa pag-optimize ng paghinga
        at performance.
      </p>
      <p>
        Ang <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, kasama ang
        electronic na <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>,{' '}
        <span className="text-red-600">nagbibigay</span> ng makabago at rebolusyonaryong
        teknolohiya (naghihintay ng patent) na maaaring isuot kahit saan, anumang oras, para sa
        pag-aaral ng respiratory self-regulation, kabilang ang CO₂ observation, biofeedback, at
        pag-record ng data (hal., habang nasa athletic activity).
      </p>
      <p>
        Ang <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> ay modular.
        Binubuo ito ng 10 partikular na application module, ang CapnoModules™, para sa paggamit
        sa PC at Apple computer, tablet, at cellphone. Maaaring i-configure o i-customize ng mga
        user ang kanilang sariling natatanging CapnoSystem ayon sa kanilang mga requirement o
        bilhin ang mga inirerekomendang System: <strong className="italic text-[rgb(77,0,77)]">Basic</strong>{' '}
        (personal na user), <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong>{' '}
        (gamer), <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (independiyenteng
        practitioner), Professional (negosyo), at{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (mga workshop leader).
      </p>
      <p>
        Ang <strong className="text-gray-900">CapnoDatabase™</strong>, na may dalawang cloud-based
        na module nito, ay binubuo ng dalawang HIPAA-compliant na data analysis application (ang
        Reports at Management Module) para sa paggawa, pag-edit, at pamamahala ng mga data
        report ng paghinga at kaugnay na physiology.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        Magandang tingnan ang <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong>
        . Ito ay isang device para sa pag-aaral ng performance na ang itsura at gawain ay bagay
        sa layunin nito. Magaan (28 g) at komportable. Isinusuot ito sa mga tainga at pumapaikot
        sa likod ng ulo.
      </p>
      <p>
        Kumokonekta ito sa madaling matanggal na{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (isang micro-CO₂
        sensor na may microelectronics) na komportableng nakakapit sa ilong. Hindi lamang ang
        dalawang ito magkasama ay nag-i-stream ng real-time na data para sa agarang pagpapakita
        at pagsusuri sa mga computer, tablet, at cellphone, kundi nangongolekta at nagse-save
        din ng data nang independyente sa mga panlabas na device para i-upload sa ibang
        pagkakataon. Ang CapnoSensor™ na ito ay kumokonekta sa CapnoHeadset™ sa pamamagitan ng
        makitid, flexible, at bahagyang transparent na patag na wire gamit ang magnet, at
        mapapalitan sa loob ng ilang segundo kung kailangan o gusto.
      </p>
      <p>
        Walang mga consumable (hal., cannulas), bagama't maaari mong palitan ang CapnoSensor™
        anumang oras sa kahit anong dahilan, hal., para italaga ito sa isang partikular na tao.
        Ang sensor na ito ay hindi nangangailangan ng manual na zero calibration. Ang tubig at
        mga particle ay hindi kailanman naging problema. Hindi kinakailangan ang CO₂
        calibration; kung may pagdududa, palitan lang ang CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        Ang CapnoSensor ay isang disposable na microsensor. Kung ang iyong instrumento ay hindi
        na naka-calibrate o hindi tama ang pagbasa ng CO₂ signal, itapon ang sensor at palitan
        ito ng iba.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Personal na paggamit</h4>
          <p className="text-sm text-gray-700">
            Maaari mong gamitin ang isang sensor nang walang hanggan para sa personal na
            paggamit. Maaari mong linisin ang sensor gamit ang 70% isopropyl alcohol. Gumamit ng
            spray bottle para dito. Sundin ang mga instruksyon na kasama ng CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Propesyonal na paggamit</h4>
          <p className="text-sm text-gray-700">
            Magtalaga ng CapnoSensor™ sa isang kliyente. Siguraduhing nauunawaan nila na ito ay
            para lamang sa kanilang paggamit. Isama ang gastos sa iyong bayad, o singilin ito
            nang hiwalay. Ibigay o ibenta ito sa iyong kliyente. Isulat ang kanilang pangalan sa
            bag na kasama ng CapnoSensor™. Maaari mong gamitin ito nang walang hanggan kasama
            ang parehong kliyente. HUWAG gamitin ang parehong CapnoSensor™ sa maraming kliyente.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Maaari kang bumili ng mga pack ng limang CapnoSensor™ sa halagang $295.00.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          Gumagana ang <strong className="text-gray-900">CapnoSoftware™</strong> sa PC at Apple
          computer. Ang App Module nito ay gumagana sa cellphone (Android at iPhone) at tablet
          (kasama ang iPad).
        </p>
        <p>
          Gaya ng inilarawan sa iba pang bahagi, modular ang CapnoSoftware. Binubuo ito ng{' '}
          <strong className="italic text-[rgb(77,0,77)]">Module</strong> ng software
          application na bumubuo sa breathing learning system, ang{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>, na maaaring
          i-customize o bilhin ng user sa mga inirerekomendang configuration ayon sa kanilang
          kagustuhan.
        </p>
        <p>
          Kasama dito ang maraming screen ng live, real-time na feedback ng respiratory
          physiology kabilang ang raw PCO₂, capnogram graphics, end tidal CO₂ (PetCO₂), breathing
          rate, capnia index (CO₂ deficit index), paghingal, pagpigil ng hininga, at mga
          naantalang paghinga.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Pinamamahalaan nito ang hanggang anim na independiyenteng CapnoHeadsets™ at HRV
            device nang sabay-sabay
          </strong>{' '}
          para sa groupwork (gamit ang Groupwork Module).{' '}
          <strong className="italic text-gray-900">
            Awtomatikong kumokonekta ito sa mga third-party na wearable Bluetooth device para sa
            HRV, EMG, at SpO₂,
          </strong>{' '}
          at pagkatapos ay ipinapakita, isinasama, at itinatala ang kanilang signal output
          kasama ang live at naka-record na CapnoGO™ breathing data.
        </p>
        <p>
          <strong className="text-gray-900">TULONG:</strong> Basahin ang aklat na{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), panoorin
          ang maraming video tutorial na available sa loob ng software, pag-aralan ang
          detalyadong manual, humingi ng mga sagot mula sa aming AI tungkol sa pagpapatakbo at
          feature ng software, at mag-subscribe sa aming live consultation software support
          service.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        Ang <strong className="text-gray-900">CapnoDatabase™</strong> ay binubuo ng dalawang
        komprehensibong HIPAA-compliant na Cloud-based na database system (isang beses lang,
        hindi pareho):
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Ang basic na <span className="text-[rgb(77,0,77)]">Report Module</span>, para sa:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• pagtingin sa mga data report;</li>
            <li>• pag-edit ng mga data report;</li>
            <li>• pag-download ng mga report; at</li>
            <li>• pag-print ng mga data report.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Ang komprehensibong <span className="text-[rgb(77,0,77)]">Management Module</span>, para sa:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• paggawa, pagtingin, pag-download, pagsasama-sama, at pag-print ng mga report;</li>
            <li>• pamamahala at pagsubaybay sa maraming Trainer at kanilang mga Client;</li>
            <li>• pagsubaybay sa maraming instrumento at detalye ng negosyong pang-upa;</li>
            <li>• mga data report ng groupwork;</li>
            <li>• pagsagot, pag-save, pag-upload, pag-download, at pag-print ng mga session form;</li>
            <li>• independiyenteng CLIENT login para sa pag-access sa data, mga report, at mga form;</li>
            <li>• independiyenteng TRAINER login para sa pag-access sa data, mga report, at mga form;</li>
            <li>• mga offline na data analysis at report-making na tool; at</li>
            <li>• maraming feature para sa pag-edit ng mga data report.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Mga Opsyon ng CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Mga Basic na Configuration</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              para sa sinumang interesado sa kanilang sariling paghinga — breathing
              self-awareness, self-exploration, at self-regulation
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">
              para sa mga propesyonal at seryosong gamer — pagpapabuti ng performance: pisikal,
              cognitive, at emosyonal
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Mga Inirerekomendang CapnoSystem</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Advanced System</p>
            <p className="text-sm">para sa mga independiyenteng practitioner na nagbibigay ng breathing learning service sa kanilang mga kliyente</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Professional System</p>
            <p className="text-sm">
              para sa mga negosyong nag-aalok ng breathing learning service, habang
              pinamamahalaan ang mga tao, aktibidad, at teknolohiya
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Group System (2 hanggang 6 na instrumento)</p>
            <p className="text-sm">
              para sa sabay-sabay na obserbasyon ng breathing physiology ng maraming manlalaro
              habang nagtatrabaho bilang grupo
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Tandaan:</strong> Maaari kang magdagdag ng Module sa alinman sa mga system na
        ito anumang oras, hal., ang Muscles (EMG) Module.
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced o Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        Ang CapnoSystem™ Professional ay para sa mga practitioner, trainer, at consultant na
        nagbibigay ng breathing service bilang mahalagang bahagi ng kanilang negosyo, hal.,
        performance consulting. Kung kahit ilan sa mga sumusunod na katangian/function ang totoo
        sa iyo, irerekomenda namin ang CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'Ang isang komprehensibong system para pamahalaan ang breathing service ay tunog perpekto sa amin.',
          'Nagpaplano kaming gumamit ng maraming instrumento sa aming negosyo, hal., sa isang fitness center.',
          'Higit sa isang practitioner ang gagamit ng CapnoGO™.',
          'Nagpaplano kaming mangolekta ng data sa field, hindi lang sa lugar mismo.',
          'Kakailanganin ng mga kliyente ang kanilang sariling login para makita ang kanilang data at mga report.',
          'Nagpaplano kaming paupahan ang mga instrumentong CapnoGO™ sa mga kliyente.',
          'Mahalaga sa amin ang pag-customize at pag-automate ng mga data report.',
          'Mahalaga sa amin na makagawa ng data report offline, hindi lang sa Cloud.',
          'Magiging kapaki-pakinabang sa amin ang built-in na Interview Form para sa mga kliyente at trainer.',
          'Gagamitin namin ang CapnoGO™ para sa mga layuning pananaliksik.',
          'Ang multimodal na trabaho, ibig sabihin, EMG at HRV, ay pundasyon ng aming serbisyo.',
          'Ang groupwork na may maraming kliyente at instrumento ay bagay sa aming service model.',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Maramihang Instrumento</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Ang mga Application Module ay mga bahagi ng partikular na instrumento. Kapag binili,
        itinatalaga ang mga ito sa mga partikular na CapnoHeadsets™. Kailangan ng bawat
        instrumento ang sarili nitong Module configuration.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Kung magpasya kang bumili ng karagdagang instrumento</strong>,
        maaari kang pumili na mag-set up ng <strong>INDEPENDIYENTENG</strong> account para sa
        bawat isa <strong>O</strong> isama ang mga ito sa <strong>PAREHONG</strong> account.
        Kung nasa parehong account, ang data ng lahat ng ito ay pinamamahalaan nang magkasama
        gamit ang parehong login credential. Upang i-configure ang maraming system sa parehong
        account, i-configure ang bawat instrumentong CapnoGO nang may kahit man lang tatlong
        sumusunod na Module:{' '}
        <strong className="italic">Advanced Features, Clients, at Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Kung nagdagdag ka ng HRV Module sa isang CapnoGO system, halimbawa, ngunit hindi sa iba,
        magiging posible lamang ang HRV work kapag ginagamit ang instrumentong iyon. Halimbawa,
        ang pag-link ng dalawang instrumento ng CapnoGO™ na na-configure bilang Advanced System
        ay nangangailangan ng pagbili ng dalawang Management Module, isa para sa bawat Advanced
        System.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Mga Produkto</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports:</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>

      <p className="font-bold italic mt-6">Mga Inirerekomendang Preconfigured na CapnoSystem™:</p>
      <p>Kasama sa pagbili ng System ang libreng Advanced Features Module.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Advanced System:{' '}
          <strong className="text-black">$1,745.00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Professional System:{' '}
          <strong className="text-black">$2,495.00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Group System (2 hanggang 6 na instrumento):{' '}
          <strong className="text-black">$1,745 bawat isa</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Mga Indibidwal na Module:</span>{' '}
          <strong className="text-black">$250.00 bawat isa</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">$295.00</strong> bawat pack ng lima
        </p>
      </div>

      <div className="mt-6">
        <p>
          Extended Warranty: <strong className="text-black">$145.00</strong>
        </p>
        <p>Dapat bilhin kasama ang CapnoGO™</p>
        <p>Dalawang taon, aksidenteng pinsala</p>
        <p>Hindi kasama ang disposable na CapnoSensor™</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Taunang Subscription</h2>

      <p className="font-bold">
        Software &amp; Cloud Subscription: <strong className="text-black">$60.00</strong>
      </p>
      <p className="italic mt-4">Kasama ang mga sumusunod na serbisyo:</p>
      <p>AI support</p>
      <p>Software update</p>
      <p>Software revision</p>
      <p>Database Cloud Account</p>

      <p className="font-bold mt-6">
        Live Tech Support: <strong className="text-black">$195.00</strong>
      </p>
      <p className="mt-2">Live software at app support sa pamamagitan ng appointment</p>
      <p>Kasama ang apat na appointment</p>
      <p>Ang serbisyong ito ay HINDI kasama ang breathing consultation.</p>
    </div>
  ),

  'system-detail': {
    price: 'Presyo',
    includes: 'Kasama',
  },

  'products-label': 'Mga Produkto',
  'annual-subscriptions-label': 'Taunang Subscription',
}

export default fil
