import type { ContentBlocksData } from './types'

// Indonesian translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/id.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const id: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Paten sedang diajukan</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong> adalah perangkat kesehatan untuk
        mengajarkan, mempelajari, membimbing, dan menjelajahi perilaku pernapasan dari perspektif
        fisiologi pernapasan dan perilaku.
      </p>
      <p>
        CapnoGO menggabungkan fisiologi pernapasan, teknologi CO₂, dan ilmu perilaku untuk
        membantu pengguna mempelajari perilaku dan kebiasaan pernapasan yang mengoptimalkan
        pernapasan dan performa.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> adalah teknologi untuk
        mengidentifikasi, mengubah, melepaskan, dan mempelajari kebiasaan pernapasan yang
        langsung memengaruhi regulasi karbon dioksida (CO₂); yaitu{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> adalah headset kesehatan elektronik
        yang, bersama dengan CapnoSensor™, CapnoSoftware™, dan CapnoDatabase™, memberikan umpan
        balik real-time untuk mempelajari cara mengatur CO₂ secara mandiri dan mengoptimalkan
        pernapasan.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong> melakukan lebih dari sekadar
        memberikan informasi menarik dan penting tentang pernapasan Anda; ia menawarkan solusi
        perilaku real-time untuk mengoptimalkan pernapasan.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Aplikasi</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO dapat membantu siapa saja</strong> yang
        memiliki minat serius terhadap ilmu pernapasan dari perspektif fisiologi pernapasan dan
        performa, termasuk pengguna profesional dan pribadi. CapnoGO™ dirancang untuk membantu
        orang dengan defisit dan gejala akibat pernapasan yang terganggu secara perilaku untuk
        mempelajari kebiasaan pernapasan yang meningkatkan kesehatan dan mengoptimalkan performa.
      </p>
      <p>
        <strong className="italic text-gray-900">Aplikasi profesional CapnoGO</strong>, di mana
        praktisi berkonsultasi dengan klien, relevan bagi pelatih atletik, pelatih perusahaan,
        konselor, petugas tanggap darurat pertama, pelatih kebugaran, edukator kesehatan,
        praktisi layanan kesehatan, penyedia layanan manusia, profesional kesehatan mental,
        konsultan performa, pelatih pribadi, spesialis bantuan mandiri (misalnya, yoga, meditasi),
        dan guru.
      </p>
      <p>
        <strong className="italic text-gray-900">Aplikasi pribadi CapnoGO</strong>, di mana
        pengguna menjelajahi pernapasan mereka sendiri, relevan bagi siapa pun yang tertarik
        untuk mengidentifikasi dan mempelajari perilaku, kebiasaan, dan pola pernapasan yang
        memengaruhi kesehatan dan performa pribadi, termasuk defisit dan gejala spesifik
        (misalnya, defisit perhatian saat ujian).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong> adalah sistem
        pembelajaran pernapasan. Terdiri dari CapnoHeadset™, CapnoSensor™, CapnoSoftware™, dan
        CapnoDatabase™, yang bersama-sama memberikan kurikulum CapnoLearning yang komprehensif
        kepada pengguna untuk mempelajari cara mengatur CO₂ secara mandiri guna mengoptimalkan
        pernapasan dan performa.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, bersama dengan{' '}
        <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong> elektronik,{' '}
        <span className="text-red-600">menyediakan</span> teknologi inovatif yang revolusioner
        (paten sedang diajukan) yang dapat dikenakan di mana saja, kapan saja, untuk mempelajari
        pengaturan diri respirasi, termasuk observasi CO₂, biofeedback, dan perekaman data
        (misalnya, selama aktivitas atletik).
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> bersifat modular.
        Terdiri dari 10 modul aplikasi khusus, CapnoModules™, untuk digunakan pada komputer PC
        dan Apple, tablet, dan ponsel. Pengguna dapat mengonfigurasi atau menyesuaikan
        CapnoSystem unik sesuai kebutuhan mereka atau membeli System yang direkomendasikan:{' '}
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (pengguna pribadi),{' '}
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (gamer),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (praktisi mandiri),
        Professional (bisnis), dan{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (pemimpin lokakarya).
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong>, dengan dua modul berbasis
        Cloud-nya, terdiri dari dua aplikasi analisis data yang sesuai dengan HIPAA (Modul
        Reports dan Management) untuk membuat, mengedit, dan mengelola laporan data pernapasan
        dan fisiologi terkait.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> tampak keren. Ini
        adalah perangkat pembelajaran performa yang tampilan dan fungsinya sesuai dengan itu.
        Ringan (28 g) dan nyaman. Dikenakan di telinga dan melingkari bagian belakang kepala.
      </p>
      <p>
        Terhubung ke <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> yang
        mudah dilepas-pasang (sensor mikro CO₂ dengan mikroelektronik) yang terjepit nyaman di
        hidung. Keduanya bersama-sama mengalirkan data secara real-time untuk tampilan dan
        analisis langsung di komputer, tablet, dan ponsel, serta mengumpulkan dan menyimpan
        data secara independen dari perangkat eksternal untuk diunggah nanti. CapnoSensor™ ini
        terhubung ke CapnoHeadset™ dengan kabel pipih yang sempit, fleksibel, dan agak
        transparan melalui magnet, dan dapat diganti dalam hitungan detik saat diperlukan atau
        diinginkan.
      </p>
      <p>
        Tidak ada bahan habis pakai (misalnya, kanula), tetapi Anda dapat mengganti CapnoSensor™
        karena alasan apa pun kapan saja, misalnya untuk menetapkannya kepada individu tertentu.
        Sensor ini tidak memerlukan kalibrasi nol manual. Air dan partikel tidak pernah menjadi
        masalah. Kalibrasi CO₂ tidak diperlukan; jika ragu, cukup ganti CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor adalah mikrosensor sekali pakai. Jika instrumen Anda tidak terkalibrasi atau
        sinyal CO₂ tidak terbaca dengan benar, buang sensor dan gantilah dengan yang lain.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Penggunaan pribadi</h4>
          <p className="text-sm text-gray-700">
            Anda dapat menggunakan satu sensor tanpa batas waktu untuk penggunaan pribadi. Anda
            dapat membersihkan sensor dengan alkohol isopropil 70%. Gunakan botol semprot untuk
            melakukannya. Ikuti petunjuk yang disertakan dengan CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Penggunaan profesional</h4>
          <p className="text-sm text-gray-700">
            Tetapkan CapnoSensor™ ke seorang klien. Pastikan mereka memahami bahwa itu hanya
            untuk penggunaan mereka sendiri. Sertakan biayanya dalam tarif Anda, atau kenakan
            biaya secara terpisah. Berikan atau jual kepada klien Anda. Tuliskan nama mereka
            pada kantong yang disertakan dengan CapnoSensor™. Anda dapat menggunakannya tanpa
            batas waktu dengan klien yang sama. JANGAN gunakan CapnoSensor™ yang sama dengan
            beberapa klien.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Anda dapat membeli paket lima CapnoSensor™ seharga $295,00.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> beroperasi pada komputer PC
          dan Apple. Modul App-nya beroperasi pada ponsel (Android dan iPhone) dan tablet
          (termasuk iPad).
        </p>
        <p>
          Seperti dijelaskan di tempat lain, CapnoSoftware bersifat modular. Terdiri dari{' '}
          <strong className="italic text-[rgb(77,0,77)]">Modul</strong> Aplikasi Perangkat Lunak
          yang membentuk sistem pembelajaran pernapasan, yaitu{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>, yang dapat
          disesuaikan atau dibeli pengguna dalam konfigurasi yang direkomendasikan sesuai
          preferensi mereka.
        </p>
        <p>
          Mencakup banyak layar umpan balik langsung, real-time dari fisiologi pernapasan
          termasuk PCO₂ mentah, grafik capnogram, CO₂ akhir ekspirasi (PetCO₂), laju pernapasan,
          indeks capnia (indeks defisit CO₂), terengah-engah, menahan napas, dan napas yang
          terputus.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Mengelola hingga enam CapnoHeadsets™ dan perangkat HRV independen secara bersamaan
          </strong>{' '}
          untuk kerja kelompok (dengan Modul Groupwork).{' '}
          <strong className="italic text-gray-900">
            Terhubung otomatis dengan perangkat Bluetooth wearable pihak ketiga untuk HRV, EMG,
            dan SpO₂,
          </strong>{' '}
          lalu menampilkan, mengintegrasikan, dan merekam output sinyal mereka bersama data
          pernapasan CapnoGO™ langsung dan yang direkam.
        </p>
        <p>
          <strong className="text-gray-900">BANTUAN:</strong> Baca buku{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), tonton
          banyak tutorial video yang tersedia di dalam perangkat lunak, pelajari manual
          terperinci, minta jawaban dari AI kami tentang pengoperasian dan fitur perangkat
          lunak, dan berlangganan layanan dukungan perangkat lunak dengan konsultasi langsung
          kami.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong> terdiri dari dua sistem basis
        data berbasis Cloud yang komprehensif dan sesuai HIPAA (saling eksklusif):
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            <span className="text-[rgb(77,0,77)]">Modul Report</span> dasar, untuk:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• melihat laporan data;</li>
            <li>• mengedit laporan data;</li>
            <li>• mengunduh laporan; dan</li>
            <li>• mencetak laporan data.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            <span className="text-[rgb(77,0,77)]">Modul Management</span> komprehensif, untuk:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• membuat, melihat, mengunduh, menyusun, dan mencetak laporan;</li>
            <li>• mengelola dan melacak beberapa Trainer dan Client mereka;</li>
            <li>• melacak beberapa instrumen dan detail bisnis penyewaan;</li>
            <li>• laporan data kerja kelompok;</li>
            <li>• mengisi, menyimpan, mengunggah, mengunduh, dan mencetak formulir sesi;</li>
            <li>• login CLIENT independen untuk mengakses data, laporan, dan formulir;</li>
            <li>• login TRAINER independen untuk mengakses data, laporan, dan formulir;</li>
            <li>• alat analisis data dan pembuatan laporan offline; dan</li>
            <li>• banyak fitur pengeditan laporan data.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Opsi CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Konfigurasi Dasar</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              untuk siapa saja yang tertarik pada pernapasan mereka sendiri — kesadaran diri
              pernapasan, eksplorasi diri, dan pengaturan diri
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">
              untuk gamer profesional dan serius — meningkatkan performa: fisik, kognitif, dan
              emosional
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">CapnoSystem yang Direkomendasikan</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Sistem Advanced</p>
            <p className="text-sm">untuk praktisi mandiri yang menyediakan layanan pembelajaran pernapasan bagi klien mereka</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Sistem Professional</p>
            <p className="text-sm">
              untuk bisnis yang menawarkan layanan pembelajaran pernapasan, sambil mengelola
              orang, aktivitas, dan teknologi
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Sistem Group (2 hingga 6 instrumen)</p>
            <p className="text-sm">
              untuk observasi simultan fisiologi pernapasan pada beberapa pemain selama
              interaksi kelompok
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Catatan:</strong> Anda dapat menambahkan Modul ke salah satu sistem ini kapan
        saja, misalnya Modul Otot (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced atau Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ Professional ditujukan untuk praktisi, trainer, dan konsultan yang
        menyediakan layanan pernapasan sebagai bagian integral dari bisnis mereka, misalnya
        konsultasi performa. Jika berapa pun jumlah dari karakteristik/fungsi berikut ini sesuai
        dengan Anda, kami merekomendasikan CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'Sistem yang komprehensif untuk mengelola layanan pernapasan terdengar ideal bagi kami.',
          'Kami berencana menggunakan beberapa instrumen dalam bisnis kami, misalnya di pusat kebugaran.',
          'Lebih dari satu praktisi akan menggunakan CapnoGO™.',
          'Kami berencana mengumpulkan data di lapangan, tidak hanya di lokasi.',
          'Klien akan memerlukan login mereka sendiri untuk melihat data dan laporan mereka.',
          'Kami berencana menyewakan instrumen CapnoGO™ kepada klien.',
          'Menyesuaikan dan mengotomatiskan laporan data penting bagi kami.',
          'Sangat penting bagi kami untuk dapat membuat laporan data secara offline, tidak hanya di Cloud.',
          'Formulir Wawancara bawaan untuk klien dan trainer akan berguna bagi kami.',
          'Kami akan menggunakan CapnoGO™ untuk tujuan penelitian.',
          'Kerja multimodal, yaitu EMG dan HRV, adalah dasar bagi layanan kami.',
          'Kerja kelompok dengan beberapa klien dan instrumen sesuai dengan model layanan kami.',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Beberapa Instrumen</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Modul Aplikasi adalah komponen dari instrumen tertentu. Saat dibeli, mereka ditetapkan
        ke CapnoHeadsets™ tertentu. Setiap instrumen memerlukan konfigurasi Modulnya sendiri.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Jika Anda memutuskan untuk membeli instrumen tambahan</strong>,
        Anda dapat memilih untuk menyiapkan akun <strong>INDEPENDEN</strong> untuk masing-masing{' '}
        <strong>ATAU</strong> menyertakannya dalam akun yang <strong>SAMA</strong>. Jika Anda
        menyertakannya dalam akun yang sama, data semuanya dikelola bersama dengan kredensial
        login yang sama. Untuk mengonfigurasi beberapa sistem dalam akun yang sama,
        konfigurasikan setiap instrumen CapnoGO dengan setidaknya tiga Modul berikut:{' '}
        <strong className="italic">Fitur Lanjutan, Clients, dan Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Jika Anda menambahkan Modul HRV ke satu sistem CapnoGO, misalnya, tetapi tidak ke sistem
        lainnya, kerja HRV hanya akan memungkinkan saat menggunakan instrumen tersebut.
        Misalnya, menghubungkan dua instrumen CapnoGO™ yang dikonfigurasi sebagai Sistem
        Advanced memerlukan pembelian dua Modul Management, satu untuk setiap Sistem Advanced.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Produk</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">$995,00</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports:</span>{' '}
        <strong className="text-black">$995,00</strong>
      </p>

      <p className="font-bold italic mt-6">CapnoSystem™ yang Dikonfigurasi Sebelumnya yang Direkomendasikan:</p>
      <p>Membeli System sudah termasuk Modul Fitur Lanjutan gratis.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          Sistem Advanced <span className="italic">CapnoGO™</span>:{' '}
          <strong className="text-black">$1.745,00</strong>
        </p>
        <p>
          Sistem Professional <span className="italic">CapnoGO™</span>:{' '}
          <strong className="text-black">$2.495,00</strong>
        </p>
        <p>
          Sistem Group <span className="italic">CapnoGO™</span> (2 hingga 6 instrumen):{' '}
          <strong className="text-black">$1.745 masing-masing</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Modul Individual:</span>{' '}
          <strong className="text-black">$250,00 masing-masing</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">$295,00</strong> per paket lima
        </p>
      </div>

      <div className="mt-6">
        <p>
          Garansi Diperpanjang: <strong className="text-black">$145,00</strong>
        </p>
        <p>Harus dibeli bersama dengan CapnoGO™</p>
        <p>Dua tahun, kerusakan tidak disengaja</p>
        <p>Tidak termasuk CapnoSensor™ sekali pakai</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Langganan Tahunan</h2>

      <p className="font-bold">
        Langganan Perangkat Lunak & Cloud: <strong className="text-black">$60,00</strong>
      </p>
      <p className="italic mt-4">Termasuk layanan berikut:</p>
      <p>Dukungan AI</p>
      <p>Pembaruan perangkat lunak</p>
      <p>Revisi perangkat lunak</p>
      <p>Akun Cloud Basis Data</p>

      <p className="font-bold mt-6">
        Dukungan Teknis Langsung: <strong className="text-black">$195,00</strong>
      </p>
      <p className="mt-2">Dukungan perangkat lunak dan aplikasi langsung berdasarkan janji temu</p>
      <p>Termasuk empat janji temu</p>
      <p>Layanan ini TIDAK termasuk konsultasi pernapasan.</p>
    </div>
  ),

  'system-detail': {
    price: 'Harga',
    includes: 'Termasuk',
  },

  'products-label': 'Produk',
  'annual-subscriptions-label': 'Langganan Tahunan',
}

export default id
