import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// Turkish translations. Only ids present here override the English base —
// see getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const tr: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'CapnoLearning® nedir?',
    paragraphs: [
      'CapnoLearning®, nefesi optimize eden nefes alma davranışlarını ve alışkanlıklarını öğrenmek için solunum fizyolojisini, eğitimsel kapnografiyi ve davranış bilimini bir araya getiren bir nefes alma davranışı analizi öğrenme programıdır.',
    ],
  },
  capnogo: {
    question: 'CapnoGO™ nedir?',
    paragraphs: [
      "CapnoGO™, hem zihinsel hem de fiziksel olarak çok çeşitli farklı yaşam koşulları ve etkinlikleri sırasında CapnoLearning®'i mümkün kılan devrim niteliğinde giyilebilir bir teknolojidir — donanım ve yazılım bir arada. Nefes alma alışkanlıklarını tanımlamak, düzenlemek, yönetmek ve öğrenmek için eşsiz derecede güçlü bir araç seti sunar; bunun içinde nefesi zedeleyen ve sağlık ile performans üzerinde ani, derin, ince, uzun vadeli ve genellikle sinsi etkileri olan kötü alışkanlıklardan vazgeçmek de yer alır.",
      "CapnoHeadset™'in elektronik CapnoSensor'ü, CapnoSoftware™ (bilgisayarlar, cep telefonları, tabletler) ve CapnoDatabase™'den (Bulut'ta) oluşur. Nefes hakkında sadece ilginç ve önemli bilgiler sunmaktan çok daha fazlasını yapar; nefesi optimize eden nefes alma alışkanlıklarını ve davranışlarını öğrenmek için gerçek zamanlı davranışsal çözümler sunar.",
    ],
  },
  'who-for': {
    question: 'CapnoGO™ kimler için uygundur?',
    paragraphs: [
      'CapnoGO™, nefes bilimine ciddi ilgi duyan geniş bir eğitimli kitle için hem uzmanları HEM DE müşterilerini, birlikte ve bağımsız olarak kapsayan kişisel, profesyonel ve kurumsal uygulamalar içerir: sporcu koçları, kurumsal eğitmenler, danışmanlar, ilk müdahale ekipleri, kişisel antrenörler, sağlık eğitimcileri, sağlık uzmanları, insan hizmetleri sağlayıcıları, ruh sağlığı uzmanları, performans danışmanları, kendi kendine yardım uzmanları (örn. yoga, meditasyon) ve öğretmenler.',
    ],
  },
  module: {
    question: 'CapnoGO™ Modülü nedir?',
    paragraphs: [
      "CapnoSoftware™, CapnoDatabase™ ile birlikte, PC ve Apple bilgisayarlarda, tabletlerde ve cep telefonlarında kullanılmak üzere, nefes alma davranışı analizi ve CapnoLearning® eğitimi için çok sayıda geniş kapsamlı yetenek sağlayan kapsamlı ve özelleştirilebilir 12 yazılım Uygulama Modülünden oluşur.",
    ],
  },
  system: {
    question: 'CapnoSystem™ nedir?',
    paragraphs: [
      'CapnoSoftware™ Modüllerinin belirli konfigürasyonları CapnoSystems™\'dir. Sistemler müşteriler tarafından özelleştirilebilir veya aşağıdaki gibi önceden yapılandırılmış Sistemler olarak satın alınabilir:',
      "CapnoGO™ Basic: 995,00 $ — kendi nefesiyle ilgilenen, öz farkındalık, öz keşif ve öz düzenleme (AER) öğrenmek isteyen herkes için",
      'CapnoSystem™ Advanced: 1.745,00 $ — daha fazla işlevsellik isteyen bağımsız uzmanlar ve kullanıcılar için, başkalarına yardım etmek amacıyla nefes öğrenme hizmetleri sunmak da dahil',
      'CapnoSystem™ Professional System: 2.495,00 $ — insanları, faaliyetleri ve teknolojiyi yönetmenin önemli olduğu, nefes öğrenme hizmetleri sunan kuruluşlar için',
      'CapnoSystem™ Group (2 ila 6 cihaz): her biri 1.745 $ — eğitim, öğrenme ve gösteri oturumları sırasında altı müşteriye kadar eş zamanlı gözlem için',
    ],
  },
  'right-system': {
    question: 'Benim için doğru CapnoSystem™ hangisi?',
    paragraphs: [
      'Aşağıdaki özelliklerden/işlevlerden herhangi biri sizin için doğruysa, bir CapnoSystem™ Professional öneririz.',
      '• Nefes hizmetlerini yönetmek için kapsamlı bir sistem ideal görünüyor.',
      '• İşletmemizde birden fazla cihaz kullanmayı planlıyoruz, örneğin bir spor salonunda.',
      "• CapnoGO™'yu birden fazla uzman kullanacak.",
      '• Sadece yerinde değil, sahada da veri toplamayı planlıyoruz.',
      '• Müşterilerin verilerini ve raporlarını görüntülemek için kendi girişlerine ihtiyaçları olacak.',
      "• CapnoGO™ cihazlarını müşterilere kiralamayı planlıyoruz.",
      '• Veri raporlarını özelleştirmek ve otomatikleştirmek bizim için önemli.',
      "• Sadece Bulut'ta değil, çevrimdışı da veri raporları oluşturabilmemiz çok önemli.",
      '• Müşteriler ve eğitmenler için yerleşik görüşme formları bize yardımcı olabilir.',
      "• CapnoGO™'yu araştırma amacıyla kullanacağız.",
      '• Multimodal çalışma, yani EMG ve HRV, hizmetlerimiz için temeldir.',
      '• Birden fazla müşteri ve cihazla grup çalışması hizmet modelimize uygun.',
    ],
  },
  sensor: {
    question: 'CapnoSensor™ nedir?',
    paragraphs: [
      "CapnoSensor, tek kullanımlık bir mikro sensördür. Bu CapnoSensor™, dar, esnek, düz bir kablo ile mıknatıs yardımıyla CapnoHeadset™'e bağlanır ve gerektiğinde veya istenildiğinde saniyeler içinde değiştirilebilir. Cihazınız kalibre değilse veya CO₂ sinyali hatalı okuyor gibi görünüyorsa, sensörü atın ve başka bir sensörle değiştirin.",
    ],
  },
  warranty: {
    question: "CapnoGO™ garantisi nedir?",
    paragraphs: [
      "Garantiler CapnoGO Headset™ için geçerlidir. Garantiler, sarf malzemesi olarak kabul edilen ve cihazın bir parçası sayılmayan CapnoSensors™'ü KAPSAMAZ.",
      "Standart CapnoGO garantisi bir yıl süreyle geçerlidir ve üretici Better Physiology Ltd tarafından gerekli görülmesi halinde parça, işçilik ve iade nakliyesini içerir. Garanti, CapnoGO'nun sevkiyat tarihinde aktif hale gelir.",
      '145,00 $ karşılığında bir Genişletilmiş Garanti programı da mevcuttur.',
    ],
  },
  'customer-help': {
    question: 'Müşteri olarak nasıl yardım alabilirim?',
    paragraphs: [
      'Sizin için özel bir müşteri hizmetleri web sitesi (www.capno.us) sunuyoruz!',
      'Size çok dilli yapay zeka ve haber raporlarından eğitim programlarına ve kişisel danışmanlık seanslarına kadar uzanan hizmetlere erişim sağlıyoruz.',
    ],
  },
  'learn-capnolearning': {
    question: "CapnoLearning®'i nasıl öğrenirim?",
    paragraphs: [
      'Kişisel bir kullanıcıysanız, tüm müşterilere CapnoLearning: An Introductory Guide kitabının PDF sürümü sağlanır.',
      'Nefes hizmetleri sunan bir uzmansanız, www.bp.edu adresini ziyaret edin veya bir broşür için buraya tıklayın. Professional School of Behavioral Health Sciences, CapnoLearning® alanında bir sertifika programı sunmaktadır.',
    ],
  },
}

export default tr
