import type { AboutCompanyContent } from '@/components/about-company-slides'

// Turkish translations. Only ids present here override the English base —
// see getAboutCompanySlides() in components/about-company-slides.tsx.
const tr: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Şirket Misyonu',
    answer:
      'Misyonumuz; iyi ve kötü nefes alma alışkanlıklarını tanımlamak, fiziksel ve zihinsel yetkinliği zedeleyen kötü alışkanlıklardan vazgeçmeyi öğrenmek ve sağlığı ile performansı destekleyen yeni alışkanlıklar edinmek için fizyolojiyi, psikolojiyi ve teknolojiyi bir araya getirerek güçlü öğrenme araçları yaratmaktır.',
  },
  founded: {
    question: 'Şirketimizi ne zaman kurduk?',
    answer:
      "Better Physiology, Ltd. Mayıs 2000'de Colorado'da kuruldu. Şirket şu anda dünyanın dört bir yanından 52 hissedarın sahip olduğu, hepsinin şirketin önemli misyonuna bağlı olduğu, Wyoming merkezli özel bir şirkettir.",
  },
  why: {
    question: 'Şirketimizi neden kurduk?',
    answer:
      'Şirketimiz, dünya çapında milyonlarca insanın öğrenilmiş işlevsiz nefes alma alışkanlıklarının derin ve yanlış anlaşılan belirtilerinden ve eksikliklerinden muzdarip olduğunu gösteren istatistiklere dayanarak kuruldu. Ne yazık ki bu alışkanlıklar uzmanlar tarafından nadiren tanınır, etkileri sıklıkla yanlışlıkla başka nedenlere bağlanır ve önerilen çözümler nedenlere değil, belirtilere odaklanan reçeteci nitelikte olur.',
  },
  product: {
    question: 'Ürünümüz nedir?',
    answer:
      'İşlevsiz nefes alma alışkanlıklarını tanımlamak, keşfetmek ve bunlardan vazgeçmek; davranış analizi ilkelerine dayanarak nefesi optimize eden yeni alışkanlıklar öğrenmek için CapnoTrainer® ve en son sürümü CapnoGO\'yu yarattık.',
  },
  customers: {
    question: 'Müşterilerimiz kimlerdir?',
    answer:
      'Kullanıcılarımız arasında (1) kendi nefes alma alışkanlıkları ve bunların kişisel sağlık ve performans üzerindeki etkileri hakkında bilgi edinmek isteyen kişiler; (2) sağlık, insan hizmetleri ve performans eğitimi gibi çok çeşitli mesleklerden uzmanlar; ve (3) spor kulüpleri, klinikler, danışmanlık firmaları, büyük şirketler, ilk müdahale kuruluşları (örn. polis), spor salonları, devlet kurumları, hastaneler, askeri kurumlar, özel muayenehaneler, okullar, üniversiteler ve yoga merkezleri gibi kuruluşlar bulunmaktadır.',
  },
  'customer-locations': {
    question: 'Müşterilerimiz nerede?',
    answer:
      "Müşterilerimiz, gezegenin her kıtasından (Antarktika dahil) 60'tan fazla ülkeden gelmekte olup sağlık, insan hizmetleri ve performans eğitimi gibi çok çeşitli mesleklerden oluşmaktadır.",
  },
  distributors: {
    question: 'Distribütörlerimiz nerede?',
    answer:
      'Distribütörlerimiz Asya, Avustralya, Avrupa, Kuzey Amerika ve Güney Amerika\'da bulunmakta olup bazıları nefes alma davranışı analizi ve CapnoLearning® konusunda eğitim ve uzmanlık da sunmaktadır.',
  },
}

export default tr
