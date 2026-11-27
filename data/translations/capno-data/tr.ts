import type { CapnoDataTranslation } from '@/lib/capno-data'

// Turkish translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const tr: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Gelişmiş Özellikler Modülü',
      tagline: 'Diğer kullanıcılarla tethering dahil olmak üzere birçok yararlı özellik içerir.',
      paragraphs: [
        'Basic Modülünün standart özelliklerine ek olarak, Gelişmiş Özellikler Modülü çok sayıda ek yazılım özelliği sunar: canlı sinyal ekranlarına eşlik eden geçmiş grafikleri ekleme (örn. dakikadaki nefes sayısı ve kapni endeksi), aynı grafikte birden fazla sinyalin üst üste bindirilmesi (örn. HRV ile PCO₂), tahmini arteriyel PetCO₂ (PaCO₂) biofeedback, alternatif görsel biofeedback seçenekleri (sinyal ve arka plan renk değişiklikleri), otomatik görev dizileri oluşturma/kaydetme (örn. taban çizgisi, stres etkeni, toparlanma), canlı grafiklerin üzerinde birden fazla ortalama veya medyan dijital gösterge (İsim Çubuğu), canlı grafiklerin üzerinde ilgili sinyal değerlerinin dijital olarak sunulması, örn. dakikadaki nefes sayısı (Ek Bilgi Çubuğu), bir "ekranı temizle" seçeneği, alternatif sinyal ölçü birimleri (mmHg, kPa, %), Y ekseni konumlandırması (bir grafiğin solu veya sağı), grafiklerde ızgara çizgisi gösterimi (EVET/HAYIR), sinyal görüntüleme seçenekleri (örn. çizgiler, çubuklar), sinyal renk ataması, sinyal gizleme kontrolü (AÇIK, KAPALI), eşik gösterim seçenekleri (örn. renkler ve arka plan), alternatif varsayılan başlangıç ekranı seçeneklerini kaydetme ve üçüncü taraf CapnoGO™ sahipleriyle tethering, yani müşteri cihazlarından gelen verilerin uygulayıcının Cloud hesaplarına kaydedilmesi.',
      ],
      requires: 'Tethering, CapnoGO™ cihazınızı başka bir kişinin CapnoGO™ cihazına bağlamak anlamına gelir. Clients Modülünü gerektirir.',
    },
    cellphone: {
      name: 'Cep Telefonu Modülü',
      tagline: "CapnoLearning'i her yerde uygulayın.",
      paragraphs: [
        'Birçok kullanıcı, bilgisayarlar yerine tabletler ve cep telefonlarında çalışmayı tercih eder. Bir bilgisayarda çalışmak da elverişsiz veya hatta imkânsız olabilir. Mobil uygulama hem Android hem de iPhone ile çalışır ve Apple App Store veya Play Store\'dan indirilebilir. Veriler Reports Modülünde veya Management Modülünde saklanır.',
        'Cep Telefonu Modülünün gerçek zamanlı izleme, biofeedback ve veri kaydı özellikleri arasında ham PCO₂ (kapnogram), PetCO₂, kapni endeksi, dakikadaki nefes sayısı ile üçüncü taraf SpO₂ ve HRV fizyolojisi (§yalnızca HRV Modülü ile§) bulunur.',
        'Uygulama özellikleri arasında nefes şablonu eğitimi, test protokolleri (örn. nefes hızları), görev meydan okuma seçenekleri, metin ve sesli not alma, ekran yakalama (anlık görüntüler), sinyal ve eşik kontrolleri (örn. dondurma işlevi), sözel geri bildirim ayarları, dijital okumalar (örn. SpO₂), Client ve Trainer seçimi (yalnızca Clients ve Trainers Modülleri ile) ve CapnoHeadset™\'ten veri yükleme işlevi bulunur.',
      ],
    },
    clients: {
      name: 'Clients Modülü',
      tagline: 'Müşteri verilerini, metin notlarını, sesli notları ve anlık görüntüleri toplayın. Raporlar oluşturun.',
      paragraphs: [
        'Nefes değerlendirme ve öğrenme hizmetleri sunan uygulayıcılar, belirli müşteriler için (veya aile, arkadaş ve meslektaşlar gibi diğer kullanıcılar söz konusu olduğunda) mutlaka oturum verisi toplamak ve oturum raporları oluşturmak isteyeceklerdir. Bu Modül bu yeteneği sağlar. Bu modül olmadan yalnızca tek bir isim (Self) altında veri kaydedebilir ve bilgi saklayabilirsiniz. Client Profilleri oluşturabilir ve düzenleyebilir, ham verileri, oturum notlarını, ekran görüntülerini ve sesli notları CapnoDatabase™ Reports Modülünüzde saklayabilirsiniz. Canlı ekranlara girmeden önce veya sonra mevcut bir Client seçebilir veya yeni bir Client oluşturabilirsiniz. Ayrıca Client\'ınıza, kendi verilerini ve raporlarını görüntülemesi için benzersiz bir veritabanı girişi de sağlayabilirsiniz.',
      ],
    },
    basic: {
      name: 'Bilgisayar Modülü',
      tagline: 'PC ve Apple yazılımını içerir ve tüm CapnoSystem sistemleriyle birlikte gelir.',
      paragraphs: [
        'Basic Modül; nefes test protokollerini, görev meydan okumalarını, canlı sinyal ve geçmiş gösterimlerini, görüntü yönetim araçlarını, ekran yönetim araçlarını, sinyal yönetim araçlarını, nefes şablonu eğitimini, biofeedback eğitim ekranlarını, ekran ve grafik görüntüsü yakalamayı (anlık görüntüler), canlı oturum sırasında metin notu almayı, canlı oturum sırasında sesli not almayı, notları ve anlık görüntüleri masaüstü klasörüne kaydetmeyi (veri kaydından bağımsız olarak), işitsel geri bildirimi, sözel geri bildirimi, arka planda izlemeyi (örn. bilgisayarınızda çalışırken), sinyal eşiği yönetimini, canlı grafik açıklama eklemeyi, üçüncü taraf Bluetooth SpO₂ sensör entegrasyonunu, kaydedilen oturumlar içinde birden fazla veri kaydı oluşturmayı ve sinyal dondurma, mutlak zamana karşı saat zamanına göre X ekseni, yazı tipi boyutu ayarı ile PetCO₂ - tahmini PaCO₂ arasında geçiş gibi çok sayıda ekran ve görüntü özelliğini içerir.',
      ],
    },
    esports: {
      name: 'E-spor Modülü',
      tagline: 'Oyun oynarken başarısızlık ve başarı anlarındaki solunumu (CO₂) izleyin.\nTepki süresini, dikkat süresini ve doğruluğu kaydedin.',
      paragraphs: [
        "Modül, CapnoLearning®'i League of Legends, Counter-Strike 2 ve Dota 2 dahil profesyonel E-spor oyunlarıyla bütünleştirir. Modül, oyun oynarken CO₂'yi gerçek zamanlı olarak izler ve nefesi ciddi şekilde tehlikeye atan belirli olaylar (örn. puan kaybı) tarafından tetiklenen nefes alışkanlıklarını, yani hipokapniye yol açan aşırı nefes almayı tanımlar.",
        'Özellikle, hipokapninin oyunlardaki kritik anlarda tepki süresi, dikkat süresi ve doğruluk üzerindeki etkilerini ölçer. Ardından oyunculara, işlevsiz alışkanlıkları bırakmayı, alışkanlık tetikleyicilerini devre dışı bırakmayı ve nefesi optimize edip performansı artıran yeni alışkanlıklar kazanmayı öğrenmeleri için araçlar ve otomatik uygulamalar sunar.',
        'Yukarıda listelenen performans ölçümlerine ek olarak, kısa süreli hafızayı ve stratejik karar vermeyi de geliştirebilir, ayrıca performans kaygısını ve hipokapni tarafından tetiklenen öfke gibi diğer olumsuz duyguları azaltabilir.',
      ],
      requires: "NOT: CapnoGO™ E-spor Sistemi, Basic Modülün kilitli bir sürümünü de içerir; ek Modüllerin kullanılması, Basic Modülün kilidi açılmış sürümünün ($250.00) satın alınmasını gerektirir.",
    },
    groupwork: {
      name: 'Groupwork Modülü',
      tagline: 'Atölye ortamlarında HRV dahil olmak üzere\nen fazla altı CapnoGO cihazıyla eş zamanlı çalışın.',
      paragraphs: [
        'Birçok uygulayıcı, müşterilerle grup ortamlarında çalışır. Bazı gruplarda, üyeler birbirleriyle kişisel nefes fizyolojilerini paylaşır ve bir uygulayıcının rehberliğinde birbirlerinden öğrenirler, örneğin hamile kadınlar. Diğer gruplarda ise uygulayıcılar, üyeler aynı zorlukla karşılaştıklarında veya aynı etkinliği gerçekleştirdiklerinde fizyolojilerini izler, örneğin ilk müdahale ekipleri ve sporcular. Bu modül, aynı anda en fazla altı kişinin nefes davranışının ve HRV\'nin canlı gözlemini destekler. Dijital ve grafik raporlar dahil benzersiz grup çalışması raporları, ardından CapnoDatabase™\'de (Management Modülü) kullanılabilir hale gelir.',
      ],
      requires: 'Bu Modül, Clients ve Management Modüllerini gerektirir.',
    },
    hrv: {
      name: 'HRV Modülü',
      tagline: "CapnoSoftware ve Cep Telefonu Modülünüzü üçüncü taraf HRV cihazlarıyla bağlayın.\nCanlı HRV'yi canlı nefes fizyolojisi ve veri raporlarıyla bütünleştirin.",
      paragraphs: [
        "Dünya çapında insanlar, stres ve duygu yönetimi için önemli bir bileşeni nefes eğitimi olan HRV eğitimi yapmaktadır. HRV Modülü, üçüncü taraf Bluetooth sensör üreticilerinden (örn. Amazon'da satılan Polar Kayışı) EKG veya PPG verilerini içe aktarır ve CapnoSoftware™'in kapasitesini, CapnoLearning® ile birleştirilmiş kapsamlı HRV biofeedback eğitimini içerecek şekilde genişletir.",
        'Bilgisayarlarda, tabletlerde ve cep telefonlarında PCO₂ izlemesiyle HRV eğitiminin kişisel ve profesyonel uygulamalarını bütünleştirir. Grafikler; gerçek zamanlı atımdan atıma kalp hızını, solunumsal sinüs aritmisi (RSA) genliğini, sinyal geçmişlerini (ortalamaların veya medyanların canlı akışı), R-R aralık sürelerini (takogram), FFT grafiklerini (spektral analiz), bireysel frekans bantlarını (VLF, LF ve HF) ve aktivasyon, parasempatik ton ve parasempatik rezerv endekslerini içerir.',
        'Ekranlar, bu aynı sinyallerin nefes fizyolojisiyle birlikte (örn. ham PCO₂ ve PetCO₂) birden çok grafiğini içerir. Cep Telefonu Modülü Uygulaması, yukarıdakilerin basitleştirilmiş bir sürümünü sunar.',
      ],
      requires: 'Bu Modül, üçüncü taraf Bluetooth HRV cihazları gerektirir, örn. Polar Kayışı (H9 ve H10).',
    },
    management: {
      name: 'Management Modülü',
      tagline: 'Nefes hizmetleri sunmak için\nkapsamlı uygulama yönetimi işlevleri sağlar.',
      paragraphs: [
        "Management Modülü, Reports Modülünün yerini alır ve Clients, Trainers ve Groupwork Modülleriyle birleştirildiğinde; müşteriler, oturumlar, birden fazla trainer, birden fazla cihaz, grup çalışması, saha takibi, cihaz kiralama, bağımsız cihazlarla tethering, formlar ve bunların doldurulması, otomatik rapor derleme ve ödev atamaları dahil olmak üzere insanların, faaliyetlerin ve verilerin kapsamlı bir şekilde yönetilmesini sağlar.",
        "Meslektaş trainer'ların kendi girişleri vardır ve kendi müşterilerini takip edebilirler; müşteriler de oturum verilerini, uygulayıcı raporlarını ve doldurulmuş formları görüntülemek için giriş yapabilirler. ADMIN (sahip), tüm trainer'ları, cihazları, müşterileri ve oturumları takip edebilir. Bu Modüle, hem bilgisayar CapnoSoftware™'inden hem de Cep Telefonu Uygulamasından erişilebilir.",
        "Hem bireysel hem de grup için, yeniden yapılandırılabilen ve kaydedilebilen çok sayıda önceden yapılandırılmış oturum raporu mevcuttur. Uygulayıcılar, belirli kayıtları seçip bunları tek bir kapsamlı rapor halinde otomatik olarak derleyebilir, örn. oturum ve rapor notları, oturum ve rapor anlık görüntüleri, doldurulmuş formlar, sayısal veriler, grafikler ve ek açıklamalar. Cloud üzerindeki CapnoDatabase™ rapor oluşturma araçları, Cloud hesabındaki verilerin yerine bir bilgisayarda çevrimdışı bulunan verilerle aynı raporları oluşturmak için DE kullanılabilir.",
      ],
    },
    muscles: {
      name: 'Kas (EMG) Modülü',
      tagline: "CapnoSoftware'i üçüncü taraf Bluetooth EMG sensörleriyle bütünleştirin.\nCapnoLearning sırasında canlı kas aktivitesini gözlemleyin.",
      paragraphs: [
        'Çoğu biofeedback uygulayıcısı, müşterileriyle nefes biofeedback yaparken kas (EMG, elektromiyografik) biofeedback eğitimini de dahil eder. Bu Modül, üçüncü taraf Bluetooth EMG sensör üreticilerinden aynı anda en fazla dört EMG sinyali içe aktarır.',
        'Bu Modül, CapnoSoftware™\'in kapasitesini; CapnoGO™\'dan gelen nefes fizyolojisi ve (varsa) HRV Modülünden gelen HRV fizyolojisiyle birleştirilmiş çok kanallı EMG biofeedback eğitimini içerecek şekilde genişletir. Çoklu grafikli EMG geri bildirim ekranları, EMG geçmiş grafikleri ve sol-sağ EMG eğitim grafikleri sağlar. Modül ayrıca CapnoDatabase™\'i, nefes fizyolojisiyle (ve varsa HRV ile) birleştirilmiş EMG veri raporlarını içerecek şekilde genişletir.',
      ],
      requires: 'EMG sensörleri doğrudan üreticiden satın alınmalıdır, örn. www.anrcorp.com adresinden ANR.',
    },
    practicums: {
      name: 'Practicums Modülü',
      tagline: 'CapnoLearning kitabında sunulan uygulamalı çalışmalar,\nkişisel öğrenme ve müşteri ödevleri için otomatikleştirilmiştir.',
      paragraphs: [
        "CapnoLearning: An Introductory Guide (Litchfield & Reamer, 2023) kitabı, hem kişisel hem de müşteri nefes alışkanlığı değerlendirmesi ve CapnoLearning® için 14 uygulamalı çalışmayı anlatmaktadır. Practicums Modülü, tüm 14 uygulamalı çalışmanın otomatikleştirilmiş sürümlerini, otomatikleştirilmiş adım adım talimatlar ve uygulama sonrası anketlerle birlikte CapnoSoftware™'e getirir. Hem uygulama hem de anket verileri tekrarlanan oturumlar boyunca toplandığından, ilerleme (veya ilerlemenin olmaması) hem dijital hem de grafik formatlarda sunulur.",
        "Raporlara hem bilgisayar yazılımının kendisi içinden hem de CapnoDatabase™'in Reports ve Management Modüllerinden erişilebilir.",
      ],
    },
    reports: {
      name: 'Reports Modülü',
      tagline: 'Tüm CapnoSystem sistemleri için PDF raporları sağlar.\nVarsa, Management Modülü Reports Modülünün yerini alır.',
      paragraphs: [
        'Reports Modülü; özelleştirilebilen, PDF dosyaları olarak kaydedilebilen ve yazdırılabilen önceden yapılandırılmış raporları; oturum notlarına, sesli notlara, anlık görüntülere ve Zoom kayıtlarına erişimi; çok sayıda grafik kontrolünü (örn. açıklama ekleme, kaydırma, yakınlaştırma), sayısal veri tablolarının görüntülenmesi ve yazdırılmasını, grafik bağlantısını, belirli oturumlar içinde birden fazla veri kaydının görüntülenmesini ve canlı sinyal oynatmayı; ayrıca PDF raporlara dahil edilecek rapor notları ve kaydedilen verilerin anlık görüntülerini alma özelliğini içerir. Bu Modüle, hem bilgisayar CapnoSoftware™\'inden hem de cep telefonu uygulamasından erişilebilir.',
      ],
    },
    trainers: {
      name: 'Trainers Modülü',
      tagline: "Uygulayıcıları ve müşterilerini, CapnoSystem'inizin\nbir parçası haline getirerek ilişkilendirin.",
      paragraphs: [
        "Birçok uygulayıcı, aynı organizasyonda aynı CapnoGO™ cihazını veya aynı organizasyona ait ek cihazları kullanabilecek meslektaşlarıyla çalışır.",
        "Bu Modül, birden fazla uygulayıcıya (Trainer) kendi müşterileriyle çalışmak için aynı ADMIN (sahip) hesabına kendi girişini sağlar. Bu, ADMIN'in gerektiği/istediği şekilde meslektaş uygulayıcıların (trainer) müşterileriyle olan çalışmalarını takip etmesini ve incelemesini mümkün kılar.",
      ],
      requires: 'Trainers Modülü, hem Clients Modülünü hem de Management Modülünü gerektirir.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Kendi nefesiyle ilgilenen herkes için\nnefes öz farkındalığı, öz keşif ve öz düzenleme.',
      includes: [
        'Bir CapnoSensor™ ile CapnoHeadset™',
        'CapnoSoftware™, Bilgisayar Modülü (Apple ve/veya PC yazılımı)',
        'CapnoDatabase™, Reports Modülü (Cloud hesabıyla)',
        'Bir yıl ücretsiz Yazılım ve Cloud Aboneliği (sonrasında $60.00)',
      ],
      subscriptions: ['Yıllık Yazılım ve Cloud Aboneliği: $60.00 (ilk yıl ücretsiz)'],
    },
    esports: {
      subtitle: 'Profesyonel ve ciddi oyuncular için\nPerformans artışı - fiziksel, bilişsel ve duygusal.',
      includes: [
        'Bir CapnoSensor™ ile CapnoHeadset™',
        'CapnoSoftware™, E-spor Uygulama Modülü (Apple ve/veya PC yazılımı)',
        'CapnoDatabase™, Reports Modülü (Cloud Hesabı)',
        'Bir yıl ücretsiz Yazılım ve Cloud Aboneliği (sonrasında $60.00)',
      ],
      subscriptions: ['Yıllık Yazılım ve Cloud Aboneliği: $60.00 (ilk yıl ücretsiz)'],
      note: 'NOT: Ek modül satın alan E-spor müşterileri, kilidi açılmış Basic Modülü de satın almalıdır.',
    },
    advanced: {
      name: 'CapnoGO™ Advanced Sistem',
      subtitle: 'Müşterilere nefes öğrenme hizmetleri sunan \nbağımsız uygulayıcılar için.',
      includes: [
        'Dört ek Modülle CapnoGO Basic:',
        '— Gelişmiş Özellikler Modülü (ücretsiz)',
        '— Cep Telefonu Modülü',
        '— Clients Modülü',
        '— Practicums Modülü',
      ],
      subscriptions: ['Yıllık Yazılım ve Cloud Aboneliği: $60.00 (ilk yıl ücretsiz)'],
    },
    professional: {
      name: 'CapnoGO™ Professional Sistem',
      subtitle: 'İnsanları, faaliyetleri ve teknolojiyi yönetirken \nnefes öğrenme hizmetleri sunan işletmeler için.',
      includes: [
        'Yedi ek Modül ve hizmetle CapnoGO Basic:',
        '— Gelişmiş Özellikler Modülü (ücretsiz)',
        '— Cep Telefonu Modülü',
        '— Clients Modülü',
        '— HRV Modülü',
        '— Practicums Modülü',
        '— Management (Veritabanı) Modülü',
        '— Trainers Modülü',
        '— Genişletilmiş Garanti (iki yıl ve kazara hasar)',
      ],
      subscriptions: [
        'Yıllık Yazılım ve Cloud Aboneliği: $60.00 (ilk yıl ücretsiz)',
        'Bir yıl ücretsiz Canlı Teknik Destek — dört randevu (sonrasında $195.00)',
      ],
    },
    group: {
      name: 'CapnoGO™ Group Sistem',
      subtitle: 'Grup etkileşimleri sırasında birden fazla katılımcının\nnefes fizyolojisinin eş zamanlı gözlemi için.',
      includes: [
        'Her cihaz şunları içerir:',
        'Bir CapnoSensor™ ile CapnoHeadset™',
        'CapnoSoftware™, Bilgisayar Modülü + CapnoDatabase™ Reports Modülü',
        'Biri ücretsiz olmak üzere dört ek Modül:',
        '— Gelişmiş Özellikler Modülü (ücretsiz)',
        '— Clients Modülü',
        '— Group Modülü',
        '— Management Modülü',
      ],
      subscriptions: [
        'Yıllık Yazılım ve Cloud Aboneliği: cihaz başına $60.00 (ilk yıl ücretsiz)',
        '2 ila 6 CapnoGO cihazı',
        '2 ila 6 HRV Bluetooth sensörü (HRV Modülü ile)',
      ],
    },
  },
  professionalCriteria: [
    'Nefes hizmetlerini yönetmek için kapsamlı bir sistem bize ideal görünüyor.',
    'İşletmemizde birden fazla cihaz kullanmayı planlıyoruz, örn. bir spor merkezinde.',
    "CapnoGO™'yu birden fazla uygulayıcı kullanacak.",
    'Sadece sahada değil, arazide de veri toplamayı planlıyoruz.',
    'Müşterilerin verilerini ve raporlarını görmek için kendi girişlerine ihtiyaçları olacak.',
    "CapnoGO™ cihazlarını müşterilere kiralamayı planlıyoruz.",
    'Veri raporlarını özelleştirmek ve otomatikleştirmek bizim için önemli.',
    'Yalnızca Cloud üzerinde değil, çevrimdışı olarak da veri raporları oluşturabilmemiz gerekiyor.',
    "Müşteriler ve trainer'lar için yerleşik Görüşme Formları bizim için yararlı olurdu.",
    "CapnoGO™'yu araştırma amaçlı kullanacağız.",
    'EMG ve HRV gibi çok modlu çalışma, hizmetlerimizin temelini oluşturuyor.',
    'Birden fazla müşteri ve cihazla Grup Çalışması, hizmet modelimize uygun.',
  ],
}

export default tr
