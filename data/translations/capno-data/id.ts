import type { CapnoDataTranslation } from '@/lib/capno-data'

// Indonesian translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const id: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Modul Fitur Lanjutan',
      tagline: 'Mencakup banyak fitur bermanfaat, termasuk tethering dengan pengguna lain.',
      paragraphs: [
        'Selain fitur standar Modul Basic, Modul Fitur Lanjutan menawarkan banyak fitur perangkat lunak tambahan, termasuk penambahan grafik riwayat pendamping pada layar sinyal langsung (misalnya napas per menit dan indeks capnia), penumpukan beberapa sinyal pada grafik yang sama (misalnya PCO₂ dengan HRV), biofeedback PetCO₂ arteri perkiraan (PaCO₂), opsi biofeedback visual alternatif (perubahan warna sinyal dan latar belakang), pembuatan/penyimpanan urutan tugas otomatis (misalnya garis dasar, faktor stres, pemulihan), beberapa tampilan digital rata-rata atau median di atas grafik langsung (Bilah Nama), penyajian digital nilai sinyal terkait di atas grafik langsung, misalnya napas per menit (Bilah Pelengkap), opsi "bersihkan layar", satuan pengukuran sinyal alternatif (mmHg, kPa, %), penempatan sumbu Y (kiri atau kanan grafik), tampilan garis kisi pada grafik (YA/TIDAK), opsi tampilan sinyal (misalnya garis, batang), penetapan warna sinyal, kontrol penyembunyian sinyal (ON, OFF), opsi tampilan ambang batas (misalnya warna dan latar belakang), penyimpanan opsi layar awal default alternatif, dan tethering dengan pemilik CapnoGO™ lainnya, yaitu menyimpan data yang berasal dari instrumen klien ke akun Cloud praktisi.',
      ],
      requires: 'Tethering berarti menghubungkan CapnoGO™ Anda dengan CapnoGO™ milik orang lain. Diperlukan Modul Clients.',
    },
    cellphone: {
      name: 'Modul Ponsel',
      tagline: 'Praktikkan CapnoLearning di mana saja.',
      paragraphs: [
        'Banyak pengguna lebih suka bekerja di tablet dan ponsel daripada di komputer. Bekerja di komputer juga bisa merepotkan atau bahkan tidak memungkinkan. Aplikasi ponsel bekerja dengan Android maupun iPhone dan dapat diunduh dari Apple App Store atau Play Store. Data disimpan di Modul Reports atau Modul Management.',
        'Pemantauan waktu nyata, biofeedback, dan pencatatan data Modul Ponsel mencakup PCO₂ mentah (capnogram), PetCO₂, indeks capnia, napas per menit, serta fisiologi SpO₂ dan HRV pihak ketiga (§hanya dengan Modul HRV§).',
        'Fitur aplikasi mencakup pelatihan templat pernapasan, protokol pengujian (misalnya laju napas), opsi tantangan tugas, pencatatan teks dan audio, pengambilan tangkapan layar (snapshot), kontrol sinyal dan ambang batas (misalnya fungsi bekukan), pengaturan umpan balik verbal, pembacaan digital (misalnya SpO₂), pemilihan Client dan Trainer (hanya dengan Modul Clients dan Trainers), dan fungsi unggah data dari CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Modul Clients',
      tagline: 'Kumpulkan data klien, catatan teks, catatan audio, dan tangkapan layar. Buat laporan.',
      paragraphs: [
        'Praktisi yang menyediakan layanan penilaian dan pembelajaran pernapasan tentu akan ingin mengumpulkan data sesi dan menghasilkan laporan sesi untuk klien tertentu, atau bagi pengguna lain — keluarga, teman, dan rekan kerja. Modul ini menyediakan kemampuan tersebut. Tanpanya, Anda hanya dapat merekam data dan menyimpan informasi di bawah satu nama (Self). Anda dapat membuat dan mengedit Profil Client serta menyimpan data mentah, catatan sesi, tangkapan layar, dan catatan audio di Modul Reports CapnoDatabase™ Anda. Anda dapat memilih Client yang sudah ada atau membuat Client baru sebelum atau sesudah memasuki layar langsung. Anda juga dapat memberikan login basis data unik kepada Client Anda untuk melihat data dan laporan mereka sendiri.',
      ],
    },
    basic: {
      name: 'Modul Komputer',
      tagline: 'Mencakup perangkat lunak PC dan Apple, dan disertakan dengan semua CapnoSystem.',
      paragraphs: [
        'Modul Basic mencakup protokol pengujian pernapasan, tantangan tugas, tampilan sinyal dan riwayat langsung, alat manajemen tampilan, alat manajemen layar, alat manajemen sinyal, pelatihan templat pernapasan, layar pelatihan biofeedback, pengambilan gambar layar dan grafik (snapshot), pencatatan teks selama sesi langsung, pencatatan audio selama sesi langsung, penyimpanan catatan dan snapshot ke folder desktop (terlepas dari perekaman data), umpan balik auditori, umpan balik verbal, pemantauan latar belakang (misalnya saat Anda bekerja di komputer), manajemen ambang batas sinyal, anotasi grafik langsung, integrasi sensor SpO₂ Bluetooth pihak ketiga, pembuatan beberapa rekaman data dalam sesi yang direkam, dan berbagai fitur layar dan tampilan lainnya seperti pembekuan sinyal, sumbu X waktu absolut vs. waktu jam, penyesuaian ukuran huruf, dan peralihan antara PetCO₂ dan PaCO₂ perkiraan.',
      ],
    },
    esports: {
      name: 'Modul E-sports',
      tagline: 'Lacak pernapasan (CO₂) pada saat kegagalan dan keberhasilan saat bermain game.\nCatat waktu reaksi, waktu perhatian, dan akurasi.',
      paragraphs: [
        'Modul ini mengintegrasikan CapnoLearning® dengan permainan E-sports profesional, termasuk League of Legends, Counter-Strike 2, dan Dota 2. Modul ini melacak CO₂ secara waktu nyata saat bermain game dan mengidentifikasi kebiasaan pernapasan yang dipicu oleh peristiwa tertentu (misalnya kehilangan poin) yang secara serius mengganggu pernapasan — yaitu, pernapasan berlebih yang menyebabkan hipokapnia.',
        'Secara khusus, modul ini mengukur efek hipokapnia terhadap waktu reaksi, waktu perhatian, dan akurasi pada titik-titik kritis dalam permainan. Modul ini kemudian menyediakan alat dan latihan otomatis bagi gamer untuk belajar melepaskan kebiasaan disfungsional, menonaktifkan pemicu kebiasaan, dan membangun kebiasaan baru yang mengoptimalkan pernapasan serta meningkatkan performa.',
        'Selain pengukuran performa yang tercantum di atas, modul ini juga dapat meningkatkan memori jangka pendek dan pengambilan keputusan strategis, serta mengurangi kecemasan performa dan emosi merugikan lainnya, misalnya kemarahan yang dipicu oleh hipokapnia.',
      ],
      requires: 'CATATAN: Sistem CapnoGO™ E-sports juga mencakup versi terkunci dari Modul Basic; penggunaan Modul tambahan memerlukan pembelian versi terbuka Modul Basic ($250,00).',
    },
    groupwork: {
      name: 'Modul Groupwork',
      tagline: 'Bekerja secara bersamaan dengan hingga enam instrumen CapnoGO,\ntermasuk HRV, dalam lingkungan lokakarya.',
      paragraphs: [
        'Banyak praktisi bekerja dengan klien dalam pengaturan kelompok. Dalam beberapa kelompok, anggota berbagi fisiologi pernapasan pribadi mereka satu sama lain dan belajar dari satu sama lain di bawah bimbingan seorang praktisi, misalnya wanita hamil. Pada kelompok lain, praktisi memantau fisiologi anggota saat mereka menghadapi tantangan yang sama atau melakukan aktivitas yang sama, misalnya petugas tanggap darurat dan atlet. Modul ini mendukung pengamatan langsung perilaku pernapasan dan HRV untuk hingga enam subjek sekaligus. Laporan kerja kelompok yang unik, termasuk laporan digital dan grafis, kemudian tersedia di CapnoDatabase™ (Modul Management).',
      ],
      requires: 'Modul ini memerlukan Modul Clients dan Management.',
    },
    hrv: {
      name: 'Modul HRV',
      tagline: 'Hubungkan CapnoSoftware dan Modul Ponsel Anda dengan perangkat HRV pihak ketiga.\nIntegrasikan HRV langsung dengan fisiologi pernapasan langsung dan laporan data.',
      paragraphs: [
        'Orang-orang di seluruh dunia melakukan pelatihan HRV, di mana pelatihan pernapasan merupakan komponen penting, untuk manajemen stres dan emosi. Modul HRV mengimpor data EKG atau PPG dari produsen sensor Bluetooth pihak ketiga, misalnya Polar Belt (tersedia di Amazon), dan memperluas kemampuan CapnoSoftware™ untuk mencakup pelatihan biofeedback HRV yang komprehensif yang dikombinasikan dengan CapnoLearning®.',
        'Modul ini mengintegrasikan aplikasi pribadi dan profesional dari pelatihan HRV dengan pemantauan PCO₂ pada komputer, tablet, dan ponsel. Grafik mencakup detak jantung waktu nyata denyut demi denyut, amplitudo aritmia sinus pernapasan (RSA), riwayat sinyal (streaming langsung rata-rata atau median), waktu interval R-R (takogram), grafik FFT (analisis spektral), pita frekuensi individu (VLF, LF, dan HF), serta indeks aktivasi, tonus parasimpatis, dan cadangan parasimpatis.',
        'Layar mencakup beberapa grafik dari sinyal yang sama ini bersama dengan fisiologi pernapasan, misalnya PCO₂ mentah dan PetCO₂. Aplikasi Modul Ponsel menyediakan versi yang lebih sederhana dari yang disebutkan di atas.',
      ],
      requires: 'Modul ini memerlukan perangkat HRV Bluetooth pihak ketiga, misalnya Polar Belt (H9 dan H10).',
    },
    management: {
      name: 'Modul Management',
      tagline: 'Menyediakan fungsi manajemen praktik yang komprehensif\nuntuk menawarkan layanan pernapasan.',
      paragraphs: [
        'Modul Management menggantikan Modul Reports dan, jika dikombinasikan dengan Modul Clients, Trainers, dan Groupwork, menyediakan manajemen komprehensif atas orang, aktivitas, dan data, termasuk klien, sesi, banyak trainer, banyak instrumen, kerja kelompok, pelacakan di lapangan, penyewaan instrumen, tethering ke instrumen independen, formulir dan pengisiannya, penyusunan laporan otomatis, serta penugasan pekerjaan rumah.',
        'Trainer rekan memiliki login mereka sendiri dan dapat melacak klien mereka sendiri, yang juga dapat masuk untuk melihat data sesi mereka, laporan praktisi, dan formulir yang telah diisi. ADMIN (pemilik) dapat melacak semua trainer, instrumen, klien, dan sesi. Modul ini dapat diakses baik dari CapnoSoftware™ komputer maupun Aplikasi Ponsel.',
        'Tersedia banyak laporan sesi yang telah dikonfigurasi sebelumnya untuk dipilih, baik individu maupun kelompok, yang dapat dikonfigurasi ulang dan disimpan. Praktisi dapat memilih catatan tertentu dan secara otomatis menyusunnya menjadi satu laporan komprehensif, misalnya catatan sesi dan laporan, tangkapan layar sesi dan laporan, formulir yang telah diisi, data numerik, grafik, dan anotasi. Alat pembuatan laporan CapnoDatabase™ di Cloud JUGA dapat digunakan untuk membuat laporan yang sama dengan data yang berada secara offline di komputer, bukan di akun Cloud.',
      ],
    },
    muscles: {
      name: 'Modul Otot (EMG)',
      tagline: 'Integrasikan CapnoSoftware dengan sensor EMG Bluetooth pihak ketiga.\nAmati aktivitas otot langsung selama CapnoLearning.',
      paragraphs: [
        'Sebagian besar praktisi biofeedback menyertakan pelatihan biofeedback otot (EMG, elektromiografik) saat melakukan biofeedback pernapasan dengan klien mereka. Modul ini mengimpor hingga empat sinyal EMG secara bersamaan dari produsen sensor EMG Bluetooth pihak ketiga.',
        'Modul ini memperluas kemampuan CapnoSoftware™ untuk mencakup pelatihan biofeedback EMG multisaluran, dikombinasikan dengan fisiologi pernapasan dari CapnoGO™ dan fisiologi HRV dari Modul HRV (jika ada). Modul ini menyediakan layar umpan balik EMG multi-grafik, grafik riwayat EMG, dan grafik pelatihan EMG kiri-kanan. Modul ini juga memperluas CapnoDatabase™ untuk mencakup laporan data EMG yang dikombinasikan dengan fisiologi pernapasan (dan HRV, jika ada).',
      ],
      requires: 'Sensor EMG harus dibeli langsung dari produsen, misalnya ANR di www.anrcorp.com.',
    },
    practicums: {
      name: 'Modul Practicums',
      tagline: 'Praktikum yang disajikan dalam buku CapnoLearning telah diotomatisasi\nuntuk pembelajaran pribadi dan tugas pekerjaan rumah klien.',
      paragraphs: [
        'Buku CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) menjelaskan 14 praktikum baik untuk penilaian kebiasaan pernapasan diri sendiri maupun klien, serta untuk CapnoLearning®. Modul Practicums menghadirkan versi otomatis dari keempat belas praktikum tersebut ke CapnoSoftware™, lengkap dengan petunjuk langkah demi langkah otomatis dan kuesioner pasca-praktikum. Karena data praktikum dan kuesioner dikumpulkan selama sesi berulang, kemajuan (atau ketiadaannya) disajikan dalam format digital maupun grafis.',
        'Laporan dapat diakses baik di dalam perangkat lunak komputer itu sendiri maupun di Modul Reports dan Management CapnoDatabase™.',
      ],
    },
    reports: {
      name: 'Modul Reports',
      tagline: 'Menyediakan laporan PDF untuk semua CapnoSystem.\nJika ada, Modul Management menggantikan Modul Reports.',
      paragraphs: [
        'Modul Reports mencakup laporan yang telah dikonfigurasi sebelumnya yang dapat disesuaikan, disimpan sebagai berkas PDF, dan dicetak; akses ke catatan sesi, catatan audio, tangkapan layar, dan rekaman Zoom; berbagai kontrol grafik (misalnya anotasi, gulir, perbesaran), tampilan dan pencetakan tabel data numerik, penautan grafik, tampilan beberapa rekaman data dalam sesi tertentu, dan pemutaran ulang sinyal langsung; serta pencatatan catatan laporan dan tangkapan layar data yang direkam untuk disertakan dalam laporan PDF. Modul ini dapat diakses baik dari CapnoSoftware™ komputer maupun aplikasi ponsel.',
      ],
    },
    trainers: {
      name: 'Modul Trainers',
      tagline: 'Kaitkan praktisi dan klien mereka,\nyang menjadi bagian dari CapnoSystem Anda.',
      paragraphs: [
        'Banyak praktisi bekerja dengan rekan-rekan dalam organisasi yang sama, yang mungkin menggunakan instrumen CapnoGO™ yang sama atau instrumen tambahan yang dimiliki oleh organisasi yang sama.',
        'Modul ini menyediakan beberapa praktisi (Trainer) dengan login mereka sendiri ke akun ADMIN (pemilik) yang sama untuk bekerja dengan klien mereka sendiri. Ini memungkinkan pelacakan dan peninjauan pekerjaan praktisi rekan (trainer) dengan klien mereka sesuai kebutuhan/keinginan ADMIN.',
      ],
      requires: 'Modul Trainers memerlukan baik Modul Clients maupun Modul Management.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Untuk siapa saja yang tertarik pada pernapasan mereka sendiri\nkesadaran diri, eksplorasi diri, dan pengaturan diri pernapasan.',
      includes: [
        'CapnoHeadset™ dengan satu CapnoSensor™',
        'CapnoSoftware™, Modul Komputer (perangkat lunak Apple dan/atau PC)',
        'CapnoDatabase™, Modul Reports (dengan akun Cloud)',
        'Satu tahun gratis Langganan Perangkat Lunak & Cloud ($60,00 setelahnya)',
      ],
      subscriptions: ['Langganan Perangkat Lunak & Cloud tahunan: $60,00 (tahun pertama gratis)'],
    },
    esports: {
      subtitle: 'Untuk gamer profesional dan serius\nMeningkatkan performa - fisik, kognitif, dan emosional.',
      includes: [
        'CapnoHeadset™ dengan satu CapnoSensor™',
        'CapnoSoftware™, Modul Aplikasi E-sports (perangkat lunak Apple dan/atau PC)',
        'CapnoDatabase™, Modul Reports (Akun Cloud)',
        'Satu tahun gratis Langganan Perangkat Lunak & Cloud ($60,00 setelahnya)',
      ],
      subscriptions: ['Langganan Perangkat Lunak & Cloud tahunan: $60,00 (tahun pertama gratis)'],
      note: 'CATATAN: pelanggan E-sports yang membeli modul tambahan juga harus membeli Modul Basic yang telah dibuka.',
    },
    advanced: {
      name: 'Sistem CapnoGO™ Advanced',
      subtitle: 'Untuk praktisi mandiri yang menyediakan \nlayanan pembelajaran pernapasan bagi klien.',
      includes: [
        'CapnoGO Basic dengan empat Modul tambahan:',
        '— Modul Fitur Lanjutan (gratis)',
        '— Modul Ponsel',
        '— Modul Clients',
        '— Modul Practicums',
      ],
      subscriptions: ['Langganan Perangkat Lunak & Cloud tahunan: $60,00 (tahun pertama gratis)'],
    },
    professional: {
      name: 'Sistem CapnoGO™ Professional',
      subtitle: 'Untuk bisnis yang menawarkan layanan pembelajaran pernapasan, \nsambil mengelola orang, aktivitas, dan teknologi.',
      includes: [
        'CapnoGO Basic dengan tujuh Modul dan layanan tambahan:',
        '— Modul Fitur Lanjutan (gratis)',
        '— Modul Ponsel',
        '— Modul Clients',
        '— Modul HRV',
        '— Modul Practicums',
        '— Modul Management (Basis Data)',
        '— Modul Trainers',
        '— Garansi Diperpanjang (dua tahun dan kerusakan tidak disengaja)',
      ],
      subscriptions: [
        'Langganan Perangkat Lunak & Cloud tahunan: $60,00 (tahun pertama gratis)',
        'Satu tahun gratis Dukungan Teknis Langsung — empat janji temu ($195,00 setelahnya)',
      ],
    },
    group: {
      name: 'Sistem CapnoGO™ Group',
      subtitle: 'Untuk pengamatan simultan fisiologi pernapasan\npada beberapa pemain selama interaksi kelompok.',
      includes: [
        'Setiap instrumen mencakup:',
        'CapnoHeadset™ dengan satu CapnoSensor™',
        'CapnoSoftware™, Modul Komputer + CapnoDatabase™ Modul Reports',
        'Empat Modul tambahan, satu gratis:',
        '— Modul Fitur Lanjutan (gratis)',
        '— Modul Clients',
        '— Modul Group',
        '— Modul Management',
      ],
      subscriptions: [
        'Langganan Perangkat Lunak & Cloud tahunan: $60,00 per instrumen (tahun pertama gratis)',
        '2 hingga 6 instrumen CapnoGO',
        '2 hingga 6 sensor Bluetooth HRV (dengan Modul HRV)',
      ],
    },
  },
  professionalCriteria: [
    'Sistem komprehensif untuk mengelola layanan pernapasan terdengar ideal bagi kami.',
    'Kami berencana menggunakan beberapa instrumen dalam bisnis kami, misalnya di pusat kebugaran.',
    'Lebih dari satu praktisi akan menggunakan CapnoGO™.',
    'Kami berencana mengumpulkan data di lapangan, bukan hanya di lokasi.',
    'Klien akan memerlukan login mereka sendiri untuk melihat data dan laporan mereka.',
    'Kami berencana menyewakan instrumen CapnoGO™ kepada klien.',
    'Menyesuaikan dan mengotomatisasi laporan data penting bagi kami.',
    'Sangat penting bagi kami untuk dapat membuat laporan data secara offline, bukan hanya di Cloud.',
    'Formulir wawancara bawaan untuk klien dan trainer akan membantu kami.',
    'Kami akan menggunakan CapnoGO™ untuk tujuan penelitian.',
    'Kerja multimodal, yaitu EMG dan HRV, mendasar bagi layanan kami.',
    'Kerja kelompok dengan beberapa klien dan instrumen sesuai dengan model layanan kami.',
  ],
}

export default id
