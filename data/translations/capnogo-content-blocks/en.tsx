import type { ContentBlocksData } from './types'

// English is the base/fallback content for every language, for every
// content block in components/capnogo-content-blocks.tsx. Per-language
// overrides live in sibling files (es.tsx, fr.tsx, ...) and only need to
// supply the ids they've translated — see getContentBlocks() in ./index.tsx.
export const EN_CONTENT_BLOCKS: ContentBlocksData = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">The CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Patent pending</p>
      </div>
      <p>
        <strong className="text-gray-900">The CapnoGO™</strong> is a wellness device for teaching,
        learning, guiding, and exploring breathing behavior from respiratory and behavioral
        perspectives.
      </p>
      <p>
        The CapnoGO brings together respiratory physiology, CO₂ technology, and behavioral science
        to help users learn breathing behaviors and habits that optimize respiration and
        performance.
      </p>
      <p>
        <strong className="text-gray-900">The CapnoGO</strong> is technology for identifying,
        editing, disengaging, and learning breathing habits that directly affect carbon dioxide
        (CO₂) regulation; that is, <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">The CapnoGO</strong> is an electronic wellness headset
        that, together with the CapnoSensor™, CapnoSoftware™, and CapnoDatabase™, provides
        real-time feedback for learning to self-regulate CO₂ and optimize respiration.
      </p>
      <p>
        The <strong className="italic text-gray-900">CapnoGO™</strong> does much more than simply
        provide interesting and important information about your breathing; it offers real-time
        behavioral solutions to optimize respiration.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Applications</h2>
      <p>
        <strong className="italic text-gray-900">The CapnoGO may help anyone</strong> with a
        serious interest in breathing science from respiratory and performance perspectives,
        including professional and personal users. The CapnoGO™ is designed to help people with
        deficits and symptoms from behaviorally compromised respiration learn breathing habits
        that improve health and optimize performance.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO professional applications</strong>, where
        practitioners are consulting with clients, are relevant to athletic coaches, corporate
        trainers, counselors, first responders, fitness trainers, health educators, healthcare
        practitioners, human service providers, mental health professionals, performance
        consultants, personal trainers, self-help specialists (e.g., yoga, meditation), and
        teachers.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO personal applications</strong>, where
        users explore their own breathing, are relevant to anyone interested in identifying and
        learning about breathing behaviors, habits, and patterns that affect personal health and
        performance, including specific deficits and symptoms (e.g., attention deficit during
        test-taking).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystems™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong> are breathing
        learning systems. They consist of a CapnoHeadset™, a CapnoSensor™, the CapnoSoftware™,
        and the CapnoDatabase™, which together provide users with comprehensive CapnoLearning
        curricula for learning to self-regulate CO₂ for optimizing respiration and performance.
      </p>
      <p>
        The <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, together with
        the electronic <strong className="text-[rgb(77,0,77)]">CapnoSensor,</strong>{' '}
        provide innovative breakthrough technology (patent
        pending) that&apos;s wearable anywhere, anytime, for learning respiratory
        self-regulation, including CO₂ observation, biofeedback, and data recording (e.g., during
        athletic activity).
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> is modular. It
        consists of 10 specific application modules, CapnoModules™, for use with PC and Apple
        computers, tablets, and cell phones. Users can configure or customize unique CapnoSystems
        based on their requirements or purchase recommended Systems:{' '}
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (personal users),{' '}
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (gamers),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (solo practitioners),
        Professional (businesses), and{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (workshop leaders).
      </p>
      <p>
        The <strong className="text-gray-900">CapnoDatabase™,</strong> with its two cloud-based
        modules, consists of two HIPAA-compliant data analysis applications (the Reports and
        Management Modules) for creating, editing, and managing breathing and related physiology
        data reports.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        The <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> looks cool.
        It&apos;s a performance learning device that looks like it and acts like it. It&apos;s
        light (1 oz) and comfortable. It sits on your ears and wraps around the back of your head.
      </p>
      <p>
        It connects to its no-hassle attachable{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (a micro-CO₂ sensor
        with microelectronics) that comfortably clips to your nose. Together, they stream
        real-time data for immediate display and analysis on computers, tablets, and cellphones,
        and they also collect and save data independently of external devices for later upload.
        This CapnoSensor™ connects to the CapnoHeadset™ with a narrow, flexible, translucent flat
        wire by magnet and is replaceable, when necessary or desired, in seconds.
      </p>
      <p>
        There are no consumables (e.g., cannulas), although you can replace CapnoSensors™ for
        whatever reason at any time, e.g., assigning sensors to specific individuals. These sensors
        do not require manual zero calibration. Water and particles are never an issue. CO₂
        calibration is not necessary; if in doubt, simply replace the CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">The CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        The CapnoSensor is a disposable microsensor. If your instrument is out of calibration or the CO₂
        signal does not read correctly, discard the sensor and replace it with another one.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Personal use</h4>
          <p className="text-sm text-gray-700">
            You may use a single sensor indefinitely for personal use. You may clean the
            sensor with 70% isopropyl alcohol. Use a spray bottle to do so. Follow instructions that come
            with the CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Professional use</h4>
          <p className="text-sm text-gray-700">
            Assign a CapnoSensor™ to a client. Make sure they understand that it is for
            their use only. Include the cost in your fee, or charge for it separately. Give or sell it to your
            client. Write their name on the bag that comes with the CapnoSensor™. You can use it
            indefinitely with the same client. Do NOT use the same CapnoSensor™ with multiple clients.
          </p>
        </div>
      </div>

      {/* <p className="text-sm text-gray-500 mt-6">
        You can buy packs of five CapnoSensors™ for $295.00.
      </p> */}
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> operates on PC and Apple
          computers. Its App Module operates on cellphones (Android and iPhones) and tablets
          (including iPads).
        </p>
        <p>
          As described elsewhere, CapnoSoftware is modular. It consists of software application{' '}
          <strong className="italic text-[rgb(77,0,77)]">Modules</strong> that comprise breathing
          learning systems, <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong>,
          that users can customize or purchase in recommended configurations based on
          user-defined preferences.
        </p>
        <p>
          It includes numerous feedback screens of immediate, real-time breathing physiology,
          including raw PCO₂, capnogram graphic, end-tidal CO₂ (PetCO₂), breathing rate, capnia
          index (CO₂ deficit index), gasping, breathholding, and aborted breaths.
        </p>
        <p>
          <strong className="italic text-gray-900">
            It manages up to six independent CapnoHeadsets™ and HRV devices simultaneously
          </strong>{' '}
          for doing group work (with the Groupwork Module).{' '}
          <strong className="italic text-gray-900">
            It auto-connects to third-party wearable HRV, EMG, and SpO₂ Bluetooth devices,
          </strong>{' '}
          then displays, integrates, and records their signal outputs with live and recorded
          CapnoGO™ breathing data.
        </p>
        <p>
          <strong className="text-gray-900">HELP:</strong> Read{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), watch the
          numerous video tutorials available within the software, study the detailed manual, request
          answers from our AI about software operations and features, and subscribe to our live
          consultation software support services.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        The <strong className="text-gray-900">CapnoDatabase™</strong> consists of two (mutually
        exclusive) comprehensive HIPAA-compliant Cloud-based database systems:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-7 gap-6">
        <div className="md:col-span-2">
          <p className="text-gray-900 font-bold mb-3">
            The basic <span className="text-[rgb(77,0,77)]">Report Module</span>:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• viewing data reports;</li>
            <li>• editing data reports;</li>
            <li>• downloading reports;</li>
            <li>• printing data reports.</li>
          </ul>
        </div>
        <div className="md:col-span-5">
          <p className="text-gray-900 font-bold mb-3">
            The comprehensive <span className="text-[rgb(77,0,77)]">Management Module</span>:
          </p>
          <ul className="grid grid-cols-1 gap-1 text-gray-600 leading-relaxed">
            <li>• creating, viewing, downloading, assembling, and printing reports;</li>
            <li>• managing and tracking multiple Trainers and their Clients;</li>
            <li>• tracking multiple instruments and rental business details;</li>
            <li>• groupwork data reports;</li>
            <li>• filling-out, saving, uploading, downloading, and printing session forms;</li>
            <li>• independent CLIENT login for accessing data, reports, and forms;</li>
            <li>• independent TRAINER login for accessing data, reports, and forms;</li>
            <li>• offline data analysis and report making tools; and</li>
            <li>• numerous data report editing features.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem Options</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Basic Configurations</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              for anyone interested in their own breathing — respiratory self-awareness,
              self-exploration, and self-regulation
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">
              for professional and serious gamers — improving performance: physical, cognitive,
              and emotional
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Recommended CapnoSystems</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Advanced System</p>
            <p className="text-sm">for solo practitioners providing breathing learning services for clients</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Professional System</p>
            <p className="text-sm">
              for businesses offering breathing learning services, while managing people,
              activities, and technology
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Group System (2 to 6 instruments)</p>
            <p className="text-sm">
              for simultaneous observation of breathing physiology in multiple players during
              group interactions
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Note:</strong> You may add Modules to any of these systems at any time, e.g., the
        Muscles (EMG) Module.
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced or Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        The CapnoSystem™ Professional is for practitioners, trainers, and consultants who provide
        breathing services as an integral part of their businesses, e.g., performance counseling.
        If any number of the following features/functions ring true for you, we recommend a
        CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'A comprehensive system for managing breathing services sounds ideal.',
          'We plan to use multiple instruments in our business, e.g., in a fitness center.',
          'More than one practitioner will be using the CapnoGO™.',
          'We plan to collect data in the field, not just onsite.',
          'Clients will need their own logins to see their data and reports.',
          'We plan to rent CapnoGO™ instruments to clients.',
          'Customizing and automating data reports is important to us.',
          'It is essential that we can create data reports offline, not just in the Cloud.',
          'Built-in Interview Forms for clients and trainers would be helpful to us.',
          'We will be using the CapnoGO™ for research purposes.',
          'Multimodality work, i.e., EMG and HRV, is basic to our services.',
          'Group Work with multiple clients and instruments fits our service model.',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Multiple Instruments</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Application Modules are components of specific instruments. When they are purchased,
        they are assigned to specific CapnoHeadsets™. Each instrument requires its own Module
        configuration.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">If you decide to purchase additional instruments</strong>, you
        may elect to set up <strong>INDEPENDENT</strong> accounts for each of them{' '}
        <strong>OR</strong> include them in the <strong>SAME</strong> account. If you include them
        in the same account, the data for all of them is managed together under the same login
        credentials. To configure multiple systems within the same account, configure each
        CapnoGO instrument with at least the following three Modules:{' '}
        <strong className="italic">Advanced Features, Clients, and Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        If you add an HRV Module to one CapnoGO system, for example, but not to the others, HRV
        work will be possible only while using that instrument. Linking two CapnoGO™ instruments
        configured as Advanced Systems, for example, requires buying two Management Modules, one
        for each Advanced System.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Products</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports:</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>

      <p className="font-bold italic mt-6">Recommended Preconfigured CapnoSystems™:</p>
      <p>Purchasing a System includes the Advanced Features Module for free.</p>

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
          <span className="italic">CapnoGO™</span> Group System (2 to 6 instruments):{' '}
          <strong className="text-black">$1,745 each</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Individual Modules:</span> <strong className="text-black">$250.00 each</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">$295.00</strong> per pack of five
        </p>
      </div>

      <div className="mt-6">
        <p>
          Extended Warranty: <strong className="text-black">$145.00</strong>
        </p>
        <p>Must be purchased with CapnoGO™</p>
        <p>Two years, accidental damage</p>
        <p>Not including disposable CapnoSensor™</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Annual Subscriptions</h2>

      <p className="font-bold">
        Software &amp; Cloud Subscription: <strong className="text-black">$60.00</strong>
      </p>
      <p className="italic mt-4">Includes the following services:</p>
      <p>AI support</p>
      <p>Software updates</p>
      <p>Software revisions</p>
      <p>Database Cloud Account</p>

      <p className="font-bold mt-6">
        Live Tech Support: <strong className="text-black">$195.00</strong>
      </p>
      <p className="mt-2">Live software and App support by appointment</p>
      <p>Includes four appointments</p>
      <p>This service does NOT include breathing consultation.</p>
    </div>
  ),

  'system-detail': {
    price: 'Price',
    includes: 'Includes',
  },

  'products-label': 'Products',
  'annual-subscriptions-label': 'Annual Subscriptions',
}
