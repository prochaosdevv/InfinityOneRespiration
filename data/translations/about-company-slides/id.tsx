import type { AboutCompanyContent } from '@/components/about-company-slides'

// TODO: translate. Only ids present here override the English base — see
// getAboutCompanySlides() in components/about-company-slides.tsx.
const id: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Misi Perusahaan',
    answer:
      'Misi kami adalah menyatukan fisiologi, psikologi, dan teknologi untuk menciptakan alat pembelajaran yang kuat guna mengenali kebiasaan bernapas yang baik dan buruk, membantu melepaskan kebiasaan buruk yang mengganggu kemampuan fisik dan mental, serta membangun kebiasaan baru yang mendukung kesehatan dan performa.',
  },
  founded: {
    question: 'Kapan Perusahaan kami didirikan?',
    answer:
      'Better Physiology, Ltd. didirikan pada Mei 2000 di Colorado. Saat ini perusahaan tersebut merupakan perusahaan swasta yang terdaftar di Wyoming, dimiliki oleh 52 pemegang saham dari berbagai belahan dunia, yang semuanya mendukung misi penting Perusahaan.',
  },
  why: {
    question: 'Mengapa kami mendirikan Perusahaan ini?',
    answer:
      'Perusahaan ini didirikan berdasarkan data statistik yang menunjukkan bahwa jutaan orang di seluruh dunia mengalami gejala dan gangguan mendalam yang sering disalahpahami akibat kebiasaan bernapas disfungsional yang telah dipelajari sejak lama. Sayangnya, kebiasaan ini jarang dikenali oleh para praktisi, dampaknya kerap dikaitkan secara keliru dengan penyebab lain, dan solusi yang diberikan umumnya bersifat preskriptif, hanya berfokus pada gejala, bukan pada akar penyebabnya.',
  },
  product: {
    question: 'Apa produk kami?',
    answer:
      'Kami menciptakan CapnoTrainer® dan versi terbarunya, CapnoGO, untuk mengenali, mengeksplorasi, dan melepaskan kebiasaan bernapas yang disfungsional, serta membangun kebiasaan baru yang mengoptimalkan pernapasan berdasarkan prinsip-prinsip analisis perilaku.',
  },
  customers: {
    question: 'Siapa pelanggan kami?',
    answer:
      'Pengguna kami meliputi (1) individu yang tertarik mempelajari kebiasaan bernapas mereka sendiri serta pengaruhnya terhadap kesehatan dan performa pribadi; (2) praktisi dari berbagai bidang kesehatan, layanan sosial, dan pelatihan performa; serta (3) organisasi seperti klub olahraga, klinik, perusahaan konsultan, korporasi besar, organisasi tanggap darurat (misalnya kepolisian), pusat kebugaran, lembaga pemerintah, rumah sakit, institusi militer, praktik swasta, sekolah, universitas, dan pusat yoga.',
  },
  'customer-locations': {
    question: 'Di mana lokasi pelanggan kami?',
    answer:
      'Pelanggan kami berasal dari lebih dari 60 negara, mencakup setiap benua di dunia (bahkan Antartika), dan berasal dari berbagai bidang kesehatan, layanan sosial, serta pelatihan performa.',
  },
  distributors: {
    question: 'Di mana lokasi distributor kami?',
    answer:
      'Distributor kami berada di Asia, Australia, Eropa, Amerika Utara, dan Amerika Selatan, dan sebagian di antaranya juga menyediakan pelatihan serta keahlian dalam analisis perilaku pernapasan dan CapnoLearning®.',
  },
}

export default id
