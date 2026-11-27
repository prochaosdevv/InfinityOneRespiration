import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// TODO: translate. Only ids present here override the English base — see
// getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const id: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'Apa itu CapnoLearning®?',
    paragraphs: [
      'CapnoLearning® adalah program pembelajaran analisis perilaku pernapasan yang menggabungkan fisiologi pernapasan, capnography edukatif, dan ilmu perilaku untuk mempelajari perilaku dan kebiasaan bernapas yang mengoptimalkan pernapasan.',
    ],
  },
  capnogo: {
    question: 'Apa itu CapnoGO™?',
    paragraphs: [
      'CapnoGO™ adalah teknologi wearable revolusioner — perangkat keras dan perangkat lunak yang bekerja bersama — yang memungkinkan CapnoLearning® diterapkan dalam berbagai situasi dan aktivitas kehidupan, baik mental maupun fisik. Alat ini menyediakan perangkat yang sangat kuat untuk mengenali, mengedit, mengelola, dan mempelajari kebiasaan bernapas, termasuk melepaskan kebiasaan buruk yang mengganggu pernapasan dan berdampak langsung, mendalam, halus, jangka panjang, dan sering kali tidak disadari terhadap kesehatan dan performa.',
      'CapnoGO™ terdiri dari CapnoHeadset™ dengan CapnoSensor elektroniknya, CapnoSoftware™ (untuk komputer, ponsel, tablet), dan CapnoDatabase™ (di Cloud). Alat ini tidak hanya menyediakan informasi yang menarik dan penting tentang pernapasan, tetapi juga memberikan solusi perilaku secara real-time untuk mempelajari kebiasaan dan perilaku bernapas yang mengoptimalkan pernapasan.',
    ],
  },
  'who-for': {
    question: 'Untuk siapa CapnoGO™?',
    paragraphs: [
      'CapnoGO™ mencakup aplikasi personal, profesional, dan organisasi untuk berbagai kalangan terpelajar yang memiliki minat serius terhadap ilmu pernapasan, termasuk baik para praktisi MAUPUN klien mereka, baik secara bersama-sama maupun mandiri: pelatih olahraga, pelatih korporat, konselor, petugas tanggap darurat, pelatih kebugaran, edukator kesehatan, praktisi layanan kesehatan, penyedia layanan sosial, profesional kesehatan mental, konsultan performa, personal trainer, spesialis pengembangan diri (misalnya yoga, meditasi), dan pengajar.',
    ],
  },
  module: {
    question: 'Apa itu Module CapnoGO™?',
    paragraphs: [
      'CapnoSoftware™, dikombinasikan dengan CapnoDatabase™, terdiri dari kumpulan 12 Modul Aplikasi perangkat lunak yang komprehensif dan dapat disesuaikan, untuk digunakan pada komputer PC dan Apple, tablet, dan ponsel, yang secara bersama-sama menyediakan berbagai kemampuan luas untuk analisis perilaku pernapasan dan edukasi CapnoLearning®.',
    ],
  },
  system: {
    question: 'Apa itu CapnoSystem™?',
    paragraphs: [
      'Konfigurasi Modul CapnoSoftware™ tertentu disebut CapnoSystems™. Sistem dapat disesuaikan oleh pelanggan atau dibeli sebagai Sistem yang telah dikonfigurasi sebelumnya, sebagai berikut:',
      'CapnoGO™ Basic: $995.00 — untuk siapa saja yang tertarik dengan pernapasannya sendiri, termasuk mempelajari Kesadaran diri, Eksplorasi diri, dan Regulasi diri terhadap pernapasan (AER)',
      'CapnoSystem™ Advanced: $1,745.00 — untuk praktisi mandiri dan pengguna yang menginginkan fungsi lebih lengkap, termasuk menyediakan layanan pembelajaran pernapasan untuk membantu orang lain',
      'CapnoSystem™ Professional System: $2,495.00 — untuk organisasi yang menyediakan layanan pembelajaran pernapasan, di mana pengelolaan orang, kegiatan, dan teknologi sangatlah penting',
      'CapnoSystem™ Group (2 hingga 6 instrumen): $1,745 per unit — untuk observasi simultan hingga enam klien selama sesi pelatihan, pembelajaran, dan demonstrasi',
    ],
  },
  'right-system': {
    question: 'CapnoSystem™ mana yang tepat untuk saya?',
    paragraphs: [
      'Jika sejumlah fitur/fungsi berikut ini sesuai dengan kebutuhan Anda, kami merekomendasikan CapnoSystem™ Professional.',
      '• Sistem yang komprehensif untuk mengelola layanan pernapasan terdengar ideal bagi kami.',
      '• Kami berencana menggunakan beberapa instrumen dalam bisnis kami, misalnya di pusat kebugaran.',
      '• Akan ada lebih dari satu praktisi yang menggunakan CapnoGO™.',
      '• Kami berencana mengumpulkan data di lapangan, tidak hanya di lokasi.',
      '• Klien memerlukan login masing-masing untuk melihat data dan laporan mereka sendiri.',
      '• Kami berencana menyewakan instrumen CapnoGO™ kepada klien.',
      '• Menyesuaikan dan mengotomatisasi laporan data penting bagi kami.',
      '• Kami perlu dapat membuat laporan data secara offline, tidak hanya di Cloud.',
      '• Formulir Wawancara bawaan untuk klien dan pelatih akan sangat membantu kami.',
      '• Kami akan menggunakan CapnoGO™ untuk keperluan penelitian.',
      '• Pekerjaan multimodalitas, yaitu EMG dan HRV, merupakan dasar dari layanan kami.',
      '• Kerja Kelompok dengan banyak klien dan instrumen sesuai dengan model layanan kami.',
    ],
  },
  sensor: {
    question: 'Apa itu CapnoSensor™?',
    paragraphs: [
      'CapnoSensor adalah mikrosensor sekali pakai. CapnoSensor™ ini terhubung ke CapnoHeadset™ melalui kabel pipih yang tipis dan fleksibel dengan sistem magnet, dan dapat diganti dalam hitungan detik jika diperlukan atau diinginkan. Jika instrumen Anda mengalami kesalahan kalibrasi atau sinyal CO₂ tampak terbaca tidak akurat, buang sensor tersebut dan gantilah dengan yang baru.',
    ],
  },
  warranty: {
    question: 'Bagaimana garansi CapnoGO™?',
    paragraphs: [
      'Garansi berlaku untuk CapnoGO Headset™. Garansi TIDAK mencakup CapnoSensors™, yang dianggap sebagai barang habis pakai dan bukan bagian dari instrumen.',
      'Garansi standar CapnoGO berlaku selama satu tahun dan mencakup suku cadang, biaya jasa, serta biaya pengiriman balik jika diwajibkan oleh produsen, Better Physiology Ltd. Masa garansi dihitung mulai dari tanggal pengiriman CapnoGO.',
      'Program Garansi Perpanjangan juga tersedia dengan biaya $145.00.',
    ],
  },
  'customer-help': {
    question: 'Bagaimana cara saya mendapatkan bantuan sebagai pelanggan?',
    paragraphs: [
      'Kami menyediakan situs layanan pelanggan (www.capno.us) khusus untuk Anda!',
      'Kami memberi Anda akses ke berbagai layanan, mulai dari AI multibahasa dan laporan berita hingga program pelatihan dan sesi konsultasi pribadi.',
    ],
  },
  'learn-capnolearning': {
    question: 'Bagaimana cara saya mempelajari CapnoLearning®?',
    paragraphs: [
      'Jika Anda pengguna pribadi, versi PDF dari buku CapnoLearning: An Introductory Guide akan diberikan kepada seluruh pelanggan.',
      'Jika Anda adalah praktisi yang menyediakan layanan pernapasan, kunjungi www.bp.edu atau klik di sini untuk mendapatkan brosur. Professional School of Behavioral Health Sciences menawarkan program sertifikasi dalam CapnoLearning®.',
    ],
  },
}

export default id
