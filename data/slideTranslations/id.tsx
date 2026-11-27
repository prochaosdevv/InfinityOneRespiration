import type { SlideData } from '../slides'

// Indonesian slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const id: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p><strong className="text-brand">CapnoHeadset™</strong> tampak keren. Ini adalah perangkat pembelajaran performa yang tampilan dan fungsinya sesuai dengan itu. Ringan (28 g) dan nyaman. Dikenakan di telinga dan melingkari bagian belakang kepala.</p>
        <p>Terhubung ke <strong className="text-brand">CapnoSensor™</strong> yang mudah dilepas-pasang (sensor mikro CO₂ dengan mikroelektronik) yang terjepit nyaman di hidung. Keduanya bersama-sama mengalirkan data secara real-time untuk tampilan dan analisis langsung di komputer, tablet, dan ponsel, serta <em><strong>mengumpulkan dan menyimpan data secara independen dari perangkat eksternal untuk diunggah nanti.</strong></em> CapnoSensor™ ini terhubung ke CapnoHeadset™ dengan kabel pipih yang sempit, fleksibel, dan agak transparan melalui magnet, dan dapat diganti dalam hitungan detik saat diperlukan atau diinginkan.</p>
        <p>Tidak ada bahan habis pakai (misalnya, kanula), tetapi Anda dapat mengganti CapnoSensor™ karena alasan apa pun kapan saja, misalnya untuk menetapkannya kepada individu tertentu. Sensor ini tidak memerlukan kalibrasi nol manual. Air dan partikel tidak pernah menjadi masalah. Kalibrasi CO₂ tidak diperlukan; jika ragu, cukup ganti CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™ beroperasi pada komputer PC dan Apple. Modul App-nya beroperasi pada ponsel (Android dan iPhone) dan tablet (termasuk iPad).</p>
        <p>Seperti dijelaskan di tempat lain, CapnoSoftware bersifat modular. Terdiri dari <strong className="text-brand">MODUL</strong> Aplikasi Perangkat Lunak yang membentuk sistem pembelajaran pernapasan, yaitu <strong className="text-brand">CapnoSystem</strong>, yang dapat disesuaikan atau dibeli pengguna dalam konfigurasi yang direkomendasikan sesuai preferensi mereka.</p>
        <p>Mencakup banyak layar umpan balik langsung, real-time dari fisiologi pernapasan termasuk PCO₂ mentah, grafik capnogram, CO₂ akhir ekspirasi (PetCO₂), laju pernapasan, indeks capnia (indeks defisit CO₂), terengah-engah, menahan napas, dan napas yang terputus.</p>
        <p><em><strong>Mengelola hingga enam CapnoHeadset™ dan perangkat HRV independen secara bersamaan</strong></em> untuk kerja kelompok (dengan Modul Groupwork).</p>
        <p><em><strong>Terhubung otomatis dengan perangkat Bluetooth wearable pihak ketiga</strong></em> untuk HRV, EMG, dan SpO₂, lalu menampilkan, mengintegrasikan, dan merekam output sinyal mereka bersama data pernapasan CapnoGO™ langsung dan yang direkam.</p>
        <p><strong>BANTUAN:</strong> Baca buku <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), tonton banyak tutorial video yang tersedia di dalam perangkat lunak, pelajari manual terperinci, minta jawaban dari AI kami tentang pengoperasian dan fitur perangkat lunak, dan berlangganan layanan dukungan perangkat lunak dengan konsultasi langsung kami.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoDatabase™ terdiri dari dua sistem basis data berbasis Cloud yang komprehensif dan sesuai HIPAA (saling eksklusif):</p>
        <p><strong>(1) Modul Report dasar, untuk:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>melihat laporan data</li>
          <li>mengedit laporan data</li>
          <li>mengunduh laporan</li>
          <li>mencetak laporan data</li>
        </ul>
        <p><strong>(2) Modul Management komprehensif, untuk:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>membuat, melihat, mengunduh, menyusun, dan mencetak laporan</li>
          <li>mengelola dan melacak beberapa Trainer dan Client mereka</li>
          <li>melacak beberapa instrumen dan detail bisnis penyewaan</li>
          <li>laporan data kerja kelompok</li>
          <li>mengisi, menyimpan, mengunggah, mengunduh, dan mencetak formulir sesi</li>
          <li>login CLIENT independen untuk mengakses data, laporan, dan formulir</li>
          <li>login TRAINER independen untuk mengakses data, laporan, dan formulir</li>
          <li>alat analisis data dan pembuatan laporan offline</li>
          <li>banyak fitur pengeditan laporan data</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Modul Dasar',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Mencakup perangkat lunak untuk PC dan Apple dan sudah termasuk dalam semua CapnoSystem.</p>
        <p>Modul Dasar mencakup protokol tes pernapasan, tantangan tugas, tampilan sinyal dan riwayat langsung, alat manajemen tampilan, alat manajemen layar, alat manajemen sinyal, pelatihan template pernapasan, layar pelatihan biofeedback, pengambilan gambar layar dan grafik (snapshot), pencatatan catatan teks selama sesi langsung, pencatatan catatan audio selama sesi langsung, penyimpanan catatan dan snapshot ke folder desktop (independen dari perekaman data), umpan balik pendengaran, umpan balik verbal, pemantauan latar belakang (misalnya, saat bekerja di komputer), manajemen ambang sinyal, anotasi grafik langsung, integrasi sensor SpO₂ Bluetooth pihak ketiga, pembuatan beberapa rekaman data dalam sesi yang direkam, dan banyak fitur layar dan tampilan seperti pembekuan sinyal, sumbu X dalam waktu absolut vs. waktu jam, penyesuaian ukuran font, dan peralihan antara PetCO₂ dan PaCO₂ perkiraan.</p>
      </div>
    ),
  },
  13: {
    title: 'Modul Fitur Lanjutan',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Mencakup banyak fitur berguna, termasuk tethering dengan pengguna lain.</p>
        <p>Selain fitur standar Modul Dasar, Modul Fitur Lanjutan menawarkan banyak fitur perangkat lunak tambahan, termasuk menambahkan grafik riwayat pendamping ke layar sinyal langsung (misalnya napas per menit dan indeks capnia), superimposisi beberapa sinyal pada grafik yang sama (misalnya PCO₂ dengan HRV), biofeedback PetCO₂ arteri perkiraan (PaCO₂), opsi biofeedback visual alternatif (perubahan warna sinyal dan latar belakang), pembuatan/penyimpanan urutan tugas otomatis (misalnya baseline, stresor, pemulihan), beberapa tampilan digital rata-rata atau median di atas grafik langsung (Bilah Nama), presentasi digital nilai sinyal terkait di atas grafik langsung, misalnya napas per menit (Bilah Korolari), opsi "bersihkan layar", alternatif satuan pengukuran sinyal (mmHg, kPa, %), penempatan sumbu Y (kiri atau kanan grafik), presentasi garis kisi pada grafik (YA/TIDAK), opsi tampilan sinyal (misalnya garis, batang), penetapan warna sinyal, kontrol penyembunyian sinyal (AKTIF, NONAKTIF), opsi tampilan ambang (misalnya warna dan latar belakang), penyimpanan opsi layar awal default alternatif, <strong>dan tethering dengan pemilik CapnoGO™ lainnya</strong>, yaitu menyimpan data yang berasal dari instrumen klien ke dalam akun Cloud praktisi.</p>
        <p className="italic font-semibold">Tethering berarti menautkan CapnoGO™ Anda dengan CapnoGO™ milik orang lain. Memerlukan Modul Clients.</p>
      </div>
    ),
  },
  14: {
    title: 'Modul Ponsel',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Praktikkan CapnoLearning di lapangan.</p>
        <p>Banyak pengguna yang lebih suka bekerja di tablet dan ponsel mereka daripada di komputer mereka. Bekerja di komputer juga bisa tidak praktis atau bahkan tidak mungkin. Aplikasi ponsel bekerja dengan Android dan iPhone dan dapat diunduh dari Apple App Store atau Play Store. Data disimpan di Modul Report atau Modul Management.</p>
        <p>Pemantauan real-time, biofeedback, dan perekaman data Modul Ponsel mencakup PCO₂ mentah (capnogram), PetCO₂, indeks capnia, napas per menit, dan fisiologi SpO₂ serta HRV pihak ketiga <b>(hanya dengan Modul HRV)</b>.
        </p>
        <p>
           Fitur aplikasi mencakup pelatihan template pernapasan, protokol tes (misalnya laju pernapasan), opsi tantangan tugas, pencatatan teks dan audio, pengambilan layar (snapshot), kontrol sinyal dan ambang (misalnya fungsi bekukan), pengaturan umpan balik verbal, pembacaan digital (misalnya SpO₂), pemilihan Client dan Trainer (hanya dengan Modul Clients dan Trainers), dan fungsi unggah data dari CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Modul Clients',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Kumpulkan data klien, catatan teks, catatan audio, dan snapshot. Buat laporan.</p>
        <p>Praktisi yang menyediakan layanan penilaian dan pembelajaran pernapasan pasti akan ingin mengumpulkan data sesi dan menghasilkan laporan sesi untuk klien tertentu, atau dalam kasus pengguna lain — keluarga, teman, dan kolega. Modul ini menyediakan kemampuan ini. Tanpanya, Anda hanya dapat merekam data dan menyimpan informasi di bawah satu nama (Self).</p>
        <p>Anda dapat membuat dan mengedit Profil Client dan menyimpan data mentah, catatan sesi, snapshot layar, dan catatan audio di Modul Report CapnoDatabase™ Anda. Anda dapat memilih Client yang sudah ada atau membuat yang baru sebelum atau sesudah memasuki layar langsung. Anda juga dapat memberikan Client Anda login basis data unik mereka sendiri untuk melihat data dan laporan mereka sendiri.</p>
      </div>
    ),
  },
  16: {
    title: 'Modul E-sports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Lacak pernapasan (CO₂) pada saat kegagalan dan keberhasilan saat bermain game. Catat waktu reaksi, waktu perhatian, dan akurasi.</p>
        <p>Modul ini mengintegrasikan CapnoLearning® dengan gaming E-sports profesional, termasuk <em>League of Legends</em>, <em>Counter-Strike 2</em>, dan <em>Dota 2</em>. Modul ini melacak CO₂ secara real-time saat bermain dan mengidentifikasi kebiasaan pernapasan yang dipicu oleh peristiwa tertentu (misalnya kehilangan poin) yang secara serius mengganggu pernapasan — yaitu hiperventilasi yang menghasilkan hipokapnia.</p>
        <p>Secara khusus, ini mengukur efek hipokapnia pada waktu reaksi, waktu perhatian, dan akurasi pada titik-titik kritis dalam permainan. Kemudian modul ini memberikan pemain alat dan latihan otomatis untuk belajar melepaskan kebiasaan disfungsional, menonaktifkan pemicu kebiasaan, dan membentuk kebiasaan baru yang mengoptimalkan pernapasan dan meningkatkan performa.</p>
        <p>Selain pengukuran performa yang tercantum di atas, ini juga dapat meningkatkan memori jangka pendek dan pengambilan keputusan strategis, serta mengurangi kecemasan performa dan emosi mengganggu lainnya, misalnya kemarahan yang dipicu oleh hipokapnia.</p>
        <p className="font-semibold italic text-gray-600">CATATAN: Sistem CapnoGO™ E-sports juga mencakup versi terkunci dari Modul Dasar; menggunakan Modul tambahan memerlukan pembelian versi Modul Dasar yang terbuka kuncinya ($250,00).</p>
      </div>
    ),
  },
  17: {
    title: 'Modul Groupwork',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Bekerja secara bersamaan dengan hingga enam instrumen CapnoGO, termasuk HRV, dalam lingkungan workshop.</p>
        <p>Banyak praktisi bekerja dengan klien dalam pengaturan kelompok. Dalam beberapa kelompok, anggota berbagi fisiologi pernapasan pribadi mereka satu sama lain dan belajar satu sama lain di bawah bimbingan praktisi, misalnya wanita hamil. Dalam kelompok lain, praktisi memantau fisiologi anggotanya saat mereka menghadapi tantangan yang sama atau melakukan aktivitas yang sama, misalnya petugas pertolongan pertama dan atlet. Modul ini memungkinkan observasi langsung perilaku pernapasan dan HRV hingga enam subjek sekaligus. Laporan kerja kelompok unik, baik digital maupun grafis, kemudian tersedia di CapnoDatabase™ (Modul Management).</p>
        <p className="italic font-semibold">Modul ini memerlukan Modul Clients dan Management.</p>
      </div>
    ),
  },
  18: {
    title: 'Modul HRV',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Hubungkan CapnoSoftware dan Modul Ponsel Anda ke perangkat HRV pihak ketiga. Integrasikan HRV langsung dengan fisiologi pernapasan langsung dan laporan data.</p>
        <p>Orang-orang di seluruh dunia melakukan pelatihan HRV, di mana pelatihan pernapasan merupakan bagian penting, untuk manajemen stres dan emosi. Modul HRV mengimpor data ECG atau PPG dari produsen sensor Bluetooth pihak ketiga, misalnya Polar Belt (tersedia di Amazon), dan memperluas kemampuan CapnoSoftware™ untuk mencakup pelatihan biofeedback HRV komprehensif yang dikombinasikan dengan CapnoLearning®.</p>
        <p>Ini mengintegrasikan aplikasi pribadi dan profesional pelatihan HRV dengan pemantauan PCO₂ pada komputer, tablet, dan ponsel. Grafik mencakup detak jantung real-time detak demi detak, amplitudo aritmia sinus pernapasan (RSA), riwayat sinyal (streaming langsung rata-rata atau median), waktu interval R-R (tachogram), grafik FFT (analisis spektral), pita frekuensi individual (VLF, LF, dan HF), dan indeks aktivasi, tonus parasimpatis, dan cadangan parasimpatis.</p>
        <p>Layar mencakup beberapa grafik sinyal yang sama ini bersama dengan fisiologi pernapasan, misalnya PCO₂ mentah dan PetCO₂. Aplikasi Modul Ponsel menawarkan versi yang disederhanakan dari yang di atas.</p>
        <p className="italic font-semibold">Modul ini memerlukan perangkat Bluetooth HRV pihak ketiga, misalnya Polar Belt (H9 dan H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Modul Management',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Menyediakan fungsi manajemen praktik yang komprehensif untuk memberikan layanan pernapasan.</p>
        <p>Modul Management menggantikan Modul Reports dan bila dikombinasikan dengan Modul Client, Trainer, dan Groupwork memberikan manajemen komprehensif atas orang, aktivitas, dan data termasuk klien, sesi, beberapa trainer, beberapa instrumen, kerja kelompok, pelacakan lapangan, penyewaan instrumen, tethering ke instrumen independen, formulir dan penyelesaiannya, penyusunan laporan otomatis, dan penugasan pekerjaan rumah.</p>
        <p>Trainer rekan memiliki login mereka sendiri dan dapat melacak klien mereka sendiri yang juga dapat login untuk melihat data sesi mereka sendiri, laporan praktisi, dan formulir yang telah diisi. ADMIN (pemilik) dapat melacak semua trainer, instrumen, klien, dan sesi. Modul ini dapat diakses dari CapnoSoftware™ komputer maupun Aplikasi Ponsel.</p>
        <p>Ada banyak laporan sesi yang telah dikonfigurasi sebelumnya untuk dipilih, baik individu maupun kelompok, yang dapat dikonfigurasi ulang dan disimpan. Praktisi dapat memilih catatan tertentu dan secara otomatis menyusunnya menjadi satu laporan komprehensif, misalnya catatan sesi dan laporan, snapshot sesi dan laporan, formulir yang telah diisi, data numerik, grafik, dan anotasi.</p>
        <p>Alat pembuatan laporan CapnoDatabase™ di Cloud <strong>JUGA dapat digunakan untuk membuat laporan yang sama dengan data yang berada secara offline di komputer</strong> daripada di akun Cloud.</p>
      </div>
    ),
  },
  20: {
    title: 'Modul Otot (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Integrasikan CapnoSoftware dengan sensor EMG Bluetooth pihak ketiga. Amati aktivitas otot secara langsung selama CapnoLearning.</p>
        <p>Sebagian besar praktisi biofeedback menyertakan pelatihan biofeedback otot (EMG, elektromiografik) saat melakukan biofeedback pernapasan dengan klien mereka. Modul ini mengimpor hingga empat sinyal EMG secara bersamaan dari produsen sensor EMG Bluetooth pihak ketiga.</p>
        <p>Modul ini memperluas kemampuan CapnoSoftware™ untuk mencakup pelatihan biofeedback EMG multi-saluran, yang dikombinasikan dengan fisiologi pernapasan CapnoGO™ dan fisiologi HRV Modul HRV (jika ada). Ini menyediakan layar umpan balik EMG multi-grafik, grafik riwayat EMG, dan grafik pelatihan EMG kiri-kanan. Modul ini juga memperluas CapnoDatabase™ untuk mencakup laporan data EMG yang dikombinasikan dengan fisiologi pernapasan (dan HRV, jika ada).</p>
        <p className="italic font-semibold">Sensor EMG harus dibeli langsung dari produsen, misalnya ANR di <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Modul Practicums',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Latihan praktik yang disajikan dalam buku CapnoLearning diotomatisasi untuk pembelajaran pribadi dan penugasan pekerjaan rumah klien.</p>
        <p>Buku <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) menjelaskan 14 latihan praktik (practicums) untuk penilaian kebiasaan pernapasan diri sendiri maupun klien, serta untuk CapnoLearning®. Modul Practicums membawa versi otomatis dari semua 14 latihan praktik ke CapnoSoftware™ beserta instruksi langkah demi langkah otomatis dan kuesioner pasca-praktik. Seiring data praktik dan kuesioner dikumpulkan selama sesi berulang, kemajuan (atau kekurangannya) disajikan dalam format digital maupun grafis.</p>
        <p>Laporan dapat diakses baik di dalam perangkat lunak komputer itu sendiri maupun di Modul Report dan Management CapnoDatabase™.</p>
      </div>
    ),
  },
  22: {
    title: 'Modul Reports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Menyediakan laporan PDF untuk semua CapnoSystem. Jika ada, Modul Management akan menggantikan Modul Reports.</p>
        <p>Modul Reports mencakup laporan yang telah dikonfigurasi sebelumnya yang dapat disesuaikan, disimpan sebagai file PDF, dan dicetak; akses ke catatan sesi, catatan audio, snapshot, dan rekaman Zoom; banyak kontrol grafik (misalnya anotasi, gulir, zoom), tampilan dan pencetakan tabel data numerik, penautan grafik, tampilan beberapa rekaman data dalam sesi tertentu, dan pemutaran ulang sinyal langsung; dan pencatatan catatan laporan serta snapshot data yang direkam untuk disertakan dalam laporan PDF. Modul ini dapat diakses dari CapnoSoftware™ komputer maupun aplikasi ponsel.</p>
      </div>
    ),
  },
  23: {
    title: 'Modul Trainers',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Menghubungkan praktisi dan klien mereka, yang menjadi bagian dari CapnoSystem Anda.</p>
        <p>Banyak praktisi bekerja dengan kolega dari organisasi yang sama yang mungkin menggunakan instrumen CapnoGO™ yang sama atau instrumen tambahan yang dimiliki oleh organisasi yang sama.</p>
        <p>Modul ini menyediakan beberapa praktisi (Trainer) login mereka sendiri ke akun ADMIN (pemilik) yang sama untuk bekerja dengan klien mereka sendiri. Ini memungkinkan untuk melacak dan meninjau pekerjaan praktisi rekan (trainer) dengan klien mereka, sebagaimana mungkin diperlukan/diinginkan oleh ADMIN.</p>
        <p className="italic font-semibold">Modul Trainers memerlukan baik Modul Clients maupun Modul Management.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">untuk siapa saja yang tertarik pada pernapasan mereka sendiri<br />kesadaran diri pernapasan, eksplorasi diri, dan pengaturan diri</p>
        <div>
          <p className="font-bold underline mb-2">TERMASUK:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ dengan satu CapnoSensor™</li>
            <li>CapnoSoftware™, Modul Computer (perangkat lunak Apple dan/atau PC)</li>
            <li>CapnoDatabase™, Modul Report (dengan akun Cloud)</li>
            <li>Satu tahun Langganan Perangkat Lunak & Cloud gratis</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Harga: $995,00</p> */}
          <p className="text-gray-500 text-xs">Langganan Perangkat Lunak & Cloud tahunan: $60,00 (tahun pertama gratis)</p>
          <p className="text-gray-500 text-xs">(revisi, pembaruan, akun Cloud)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sports',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">untuk gamer profesional dan serius<br />Meningkatkan performa - fisik, kognitif, dan emosional</p>
        <div>
          <p className="font-bold underline mb-2">TERMASUK:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ dengan satu CapnoSensor™</li>
            <li>CapnoSoftware™, Modul Aplikasi E-sports (perangkat lunak Apple dan/atau PC)</li>
            <li>CapnoDatabase™, Modul Report (Akun Cloud)</li>
            <li>Satu tahun Langganan Perangkat Lunak & Cloud gratis</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">CATATAN: pelanggan E-sports yang membeli modul tambahan juga harus membeli Modul Dasar yang terbuka kuncinya.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Harga: $995,00</p> */}
          <p className="text-gray-500 text-xs">Langganan Perangkat Lunak & Cloud tahunan: $60,00 (tahun pertama gratis)</p>
          <p className="text-gray-500 text-xs">(revisi, pembaruan, akun Cloud)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ Sistem Advanced',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">untuk praktisi mandiri yang menyediakan<br />layanan pembelajaran pernapasan bagi klien mereka</p>
        <div>
          <p className="font-bold underline mb-2">TERMASUK:</p>
          <p>CapnoGO Basic dengan</p>
          <p className="font-bold italic mt-1">Empat Modul tambahan</p>
          <ul className="space-y-1 mt-1">
            <li>Modul Fitur Lanjutan (gratis)</li>
            <li>Modul Ponsel</li>
            <li>Modul Clients</li>
            <li>Modul Practicums</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Harga: $1.745,00</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ Sistem Professional',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">untuk bisnis yang menawarkan layanan pembelajaran pernapasan,<br />sambil mengelola orang, aktivitas, dan teknologi</p>
        <div>
          <p className="font-bold underline mb-2">TERMASUK:</p>
          <p>CapnoGO Basic dengan</p>
          <p className="font-bold italic mt-1">TUJUH Modul tambahan dengan layanan tambahan</p>
          <ul className="space-y-1 mt-1">
            <li>Modul Fitur Lanjutan (gratis)</li>
            <li>Modul Ponsel</li>
            <li>Modul Clients</li>
            <li>Modul HRV</li>
            <li>Modul Practicums</li>
            <li>Modul Management (Basis Data)</li>
            <li>Modul Trainers</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Garansi Diperpanjang (dua tahun, termasuk kerusakan tidak disengaja)</li>
            <li>Satu tahun Dukungan Teknis Langsung gratis - empat janji temu ($195,00 setelahnya)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Harga: $2.495,00</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'CapnoSystem™ mana — Advanced atau Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSystem™ Professional ditujukan untuk praktisi, trainer, dan konsultan yang menyediakan layanan pernapasan sebagai bagian integral dari bisnis mereka, misalnya konsultasi performa. Jika <strong>berapa pun jumlah</strong> dari karakteristik/fungsi berikut ini sesuai dengan Anda, kami merekomendasikan CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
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
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 w-2 h-2 rounded-full bg-brand flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  30: {
    title: 'CapnoGO™ Sistem Group',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">untuk observasi simultan fisiologi pernapasan<br />pada beberapa pemain selama interaksi kelompok</p>
        <div>
          <p className="font-bold underline mb-2">TERMASUK:</p>
          <p>CapnoGO Basic dengan</p>
          <p className="font-bold italic mt-1">Empat Modul tambahan</p>
          <ul className="space-y-1 mt-1">
            <li>Modul Fitur Lanjutan (gratis)</li>
            <li>Modul Clients</li>
            <li>Modul Group</li>
            <li>Modul Management</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Harga: $1.745,00, per CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">per CapnoGO™</p>
          <p className="text-gray-500 text-xs">2 hingga 6 instrumen CapnoGO</p>
          <p className="text-gray-500 text-xs">2 hingga 6 sensor Bluetooth HRV (dengan Modul HRV)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'Tentang CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSensor adalah mikrosensor sekali pakai. Jika instrumen Anda tidak terkalibrasi atau sinyal CO₂ tidak terbaca dengan benar, buang sensor dan gantilah dengan yang lain.</p>
        <p><strong>Penggunaan pribadi:</strong> Anda dapat menggunakan satu sensor tanpa batas waktu untuk penggunaan pribadi. Anda dapat membersihkan sensor dengan alkohol isopropil 70%. Gunakan botol semprot untuk melakukannya. Ikuti petunjuk yang disertakan dengan CapnoSensor™.</p>
        <p><strong>Penggunaan profesional:</strong> Tetapkan CapnoSensor™ ke seorang klien. Pastikan mereka memahami bahwa itu hanya untuk penggunaan mereka sendiri. Sertakan biayanya dalam tarif Anda, atau kenakan biaya secara terpisah. Berikan atau jual kepada klien Anda. Tuliskan nama mereka pada kantong yang disertakan dengan CapnoSensor™. Anda dapat menggunakannya tanpa batas waktu dengan klien yang sama. JANGAN gunakan CapnoSensor™ yang sama dengan beberapa klien.</p>
        {/* <p className="font-semibold text-brand">Anda dapat membeli paket lima CapnoSensor™ seharga $295,00.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Beberapa Instrumen',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Modul Aplikasi adalah komponen dari instrumen tertentu. Saat dibeli, mereka ditetapkan ke CapnoHeadset™ tertentu. Setiap instrumen memerlukan konfigurasi Modulnya sendiri.</p>
        <p><em><strong>Jika Anda memutuskan untuk membeli instrumen tambahan</strong></em>, Anda dapat memilih untuk menyiapkan akun <strong>INDEPENDEN</strong> untuk masing-masing <strong>ATAU</strong> menyertakannya dalam akun yang <strong>SAMA</strong>. Jika Anda menyertakannya dalam akun yang sama, data semuanya dikelola bersama dengan kredensial login yang sama. Untuk mengonfigurasi beberapa sistem dalam akun yang sama, konfigurasikan setiap instrumen CapnoGO dengan setidaknya tiga Modul berikut: Fitur Lanjutan, Clients, dan Management.</p>
        <p>Jika Anda menambahkan Modul HRV ke satu sistem CapnoGO, misalnya, tetapi tidak ke sistem lainnya, kerja HRV hanya akan memungkinkan saat menggunakan instrumen tersebut. Misalnya, menghubungkan dua instrumen CapnoGO™ yang dikonfigurasi sebagai Sistem Advanced memerlukan pembelian dua Modul Management, satu untuk setiap Sistem Advanced.</p>
      </div>
    ),
  },
  33: {
    title: 'Langganan Tahunan',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Langganan Perangkat Lunak & Cloud: $60,00</p>
          <p className="italic mb-2">Termasuk layanan berikut:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Dukungan AI</li>
            <li>Pembaruan perangkat lunak</li>
            <li>Revisi perangkat lunak</li>
            <li>Akun Cloud Basis Data</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Dukungan Teknis Langsung: $195,00</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Dukungan perangkat lunak dan aplikasi langsung berdasarkan janji temu</li>
            <li>Termasuk empat janji temu</li>
            <li className="text-red-600 font-medium">Layanan ini TIDAK termasuk konsultasi pernapasan.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Garansi Diperpanjang',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">PENINGKATAN</p>
          <ul className="space-y-1">
            <li>Peningkatan dari Basic ke Advanced: $750,00</li>
            <li>Peningkatan dari Basic ke Professional: $1.500</li>
            <li>Peningkatan dari Advanced ke Professional: $750,00</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Paket Lima: $295,00 ($59,00 per buah)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">GARANSI DIPERPANJANG</p> */}
          <ul className="space-y-1">
            <li>Harus dibeli bersama dengan CapnoGO™</li>
            <li>Dua tahun, $145,00</li>
            <li>Kerusakan tidak disengaja</li>
            <li>Tidak termasuk CapnoSensor™ sekali pakai</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default id
