import type { ContentBlocksData } from './types'

// Turkish translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/tr.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const tr: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Patent başvurusu yapıldı</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong>, solunum davranışını solunum
        fizyolojisi ve davranış açısından öğretmek, öğrenmek, yönlendirmek ve keşfetmek için bir
        sağlık ve zindelik cihazıdır.
      </p>
      <p>
        CapnoGO; kullanıcıların solunumu ve performansı optimize eden solunum davranışlarını ve
        alışkanlıklarını öğrenmelerine yardımcı olmak için solunum fizyolojisini, CO₂
        teknolojisini ve davranış bilimini bir araya getirir.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong>, karbondioksit (CO₂) regülasyonunu
        doğrudan etkileyen solunum alışkanlıklarını tanımlamak, değiştirmek, çözmek ve öğrenmek
        için bir teknolojidir; yani{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong>, CapnoSensor™, CapnoSoftware™ ve
        CapnoDatabase™ ile birlikte CO₂'yi kendi kendine düzenlemeyi öğrenmek ve solunumu
        optimize etmek için gerçek zamanlı geri bildirim sağlayan elektronik bir sağlık
        kulaklığıdır.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong>, nefesiniz hakkında yalnızca
        ilginç ve önemli bilgiler sunmaktan çok daha fazlasını yapar; solunumu optimize etmek
        için gerçek zamanlı davranışsal çözümler sunar.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Uygulamalar</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO herkese yardımcı olabilir</strong>,
        solunum fizyolojisi ve performans açısından solunum bilimine ciddi ilgi duyan hem
        profesyonel hem de kişisel kullanıcılar dahil. CapnoGO™, davranışsal olarak bozulmuş
        solunumdan kaynaklanan eksiklikleri ve semptomları olan kişilerin sağlığı iyileştiren ve
        performansı optimize eden solunum alışkanlıkları öğrenmelerine yardımcı olmak için
        tasarlanmıştır.
      </p>
      <p>
        <strong className="italic text-gray-900">Uygulayıcıların müşterilerle danıştığı CapnoGO profesyonel uygulamaları</strong>,
        spor koçları, kurumsal eğitmenler, danışmanlar, ilk müdahale ekipleri, fitness eğitmenleri,
        sağlık eğitimcileri, sağlık hizmeti uygulayıcıları, insan hizmetleri sağlayıcıları,
        ruh sağlığı uzmanları, performans danışmanları, kişisel antrenörler, öz-yardım
        uzmanları (örn. yoga, meditasyon) ve öğretmenler için ilgilidir.
      </p>
      <p>
        <strong className="italic text-gray-900">Kullanıcıların kendi solunumlarını keşfettiği CapnoGO kişisel uygulamaları</strong>,
        kişisel sağlığı ve performansı etkileyen solunum davranışlarını, alışkanlıklarını ve
        kalıplarını, belirli eksiklikler ve semptomlar (örn. sınav sırasında dikkat eksikliği)
        dahil olmak üzere, tanımlamak ve öğrenmekle ilgilenen herkes için ilgilidir.
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>, solunum öğrenme
        sistemleridir. CapnoHeadset™, CapnoSensor™, CapnoSoftware™ ve CapnoDatabase™'den
        oluşurlar ve birlikte kullanıcılara solunumu ve performansı optimize etmek için CO₂'yi
        kendi kendine düzenlemeyi öğrenmek üzere kapsamlı CapnoLearning müfredatları sağlarlar.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, elektronik{' '}
        <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong> ile birlikte,{' '}
        <span className="text-red-600">CO₂ gözlemi</span>, biyofeedback ve veri kaydı (örn.
        sportif aktivite sırasında) dahil olmak üzere solunumsal öz-düzenlemeyi öğrenmek için
        her yerde, her zaman giyilebilen yenilikçi çığır açan teknoloji (patent başvurusu
        yapıldı) sağlar.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> modülerdir. PC ve
        Apple bilgisayarlarda, tabletlerde ve cep telefonlarında kullanım için 10 özel uygulama
        modülünden, CapnoModules™'dan oluşur. Kullanıcılar kendi gereksinimlerine göre benzersiz
        CapnoSystem'ler yapılandırabilir veya özelleştirebilir ya da önerilen System'leri satın
        alabilir: <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (kişisel
        kullanıcılar), <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong>{' '}
        (oyuncular), <strong className="italic text-[rgb(77,0,77)]">Advanced</strong>{' '}
        (bağımsız uygulayıcılar), Professional (işletmeler) ve{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (atölye liderleri).
      </p>
      <p>
        İki bulut tabanlı modülüyle <strong className="text-gray-900">CapnoDatabase™</strong>,
        solunum ve ilgili fizyolojiye ilişkin veri raporları oluşturmak, düzenlemek ve yönetmek
        için iki HIPAA uyumlu veri analizi uygulamasından (Reports ve Management Modülleri)
        oluşur.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> şık görünüyor.
        Görünüşü ve işlevi bir performans öğrenme cihazı gibidir. Hafif (28 g) ve rahattır.
        Kulaklara oturur ve başın arkasını sarar.
      </p>
      <p>
        Buruna rahatça takılan, sorunsuzca çıkarılabilen{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong>'a
        (mikroelektronikli bir mikro CO₂ sensörü) bağlanır. İkisi birlikte bilgisayarlar,
        tabletler ve cep telefonlarında anında görüntüleme ve analiz için gerçek zamanlı veri
        akışı sağlar, ayrıca daha sonra yüklenmek üzere harici cihazlardan bağımsız olarak veri
        toplar ve kaydeder. Bu CapnoSensor™, dar, esnek ve yarı saydam düz bir kabloyla mıknatıs
        aracılığıyla CapnoHeadset™'e bağlanır ve gerektiğinde veya istenildiğinde saniyeler
        içinde değiştirilebilir.
      </p>
      <p>
        Sarf malzemesi (örn. kanül) yoktur, ancak CapnoSensor™'ları herhangi bir nedenle
        istediğiniz zaman değiştirebilirsiniz, örn. belirli kişilere atamak için. Bu sensörler
        manuel sıfır kalibrasyonu gerektirmez. Su ve parçacıklar asla sorun teşkil etmez. CO₂
        kalibrasyonu gerekli değildir; şüphe duyduğunuzda CapnoSensor™'ı değiştirmeniz yeterlidir.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor tek kullanımlık bir mikrosensördür. Cihazınız kalibrasyon dışıysa veya CO₂
        sinyali doğru okunmuyorsa, sensörü atın ve başka biriyle değiştirin.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Kişisel kullanım</h4>
          <p className="text-sm text-gray-700">
            Kişisel kullanım için tek bir sensörü süresiz olarak kullanabilirsiniz. Sensörü %70
            izopropil alkolle temizleyebilirsiniz. Bunu yapmak için bir sprey şişe kullanın.
            CapnoSensor™ ile birlikte gelen talimatları izleyin.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Profesyonel kullanım</h4>
          <p className="text-sm text-gray-700">
            Bir CapnoSensor™'ı bir müşteriye atayın. Yalnızca kendi kullanımı için olduğunu
            anladığından emin olun. Maliyeti ücretinize dahil edin veya ayrı olarak
            ücretlendirin. Müşterinize verin veya satın. CapnoSensor™ ile birlikte gelen
            torbaya adını yazın. Aynı müşteriyle süresiz olarak kullanabilirsiniz. Aynı
            CapnoSensor™'ı birden fazla müşteriyle KULLANMAYIN.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        295,00 $ karşılığında beşli CapnoSensor™ paketleri satın alabilirsiniz.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong>, PC ve Apple bilgisayarlarda
          çalışır. App Modülü, cep telefonlarında (Android ve iPhone) ve tabletlerde (iPad
          dahil) çalışır.
        </p>
        <p>
          Başka bir yerde açıklandığı gibi, CapnoSoftware modülerdir. Kullanıcıların kendi
          tercihlerine göre özelleştirebileceği veya önerilen yapılandırmalarda satın
          alabileceği solunum öğrenme sistemlerini, yani{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>'leri oluşturan
          Yazılım Uygulama <strong className="italic text-[rgb(77,0,77)]">Modülleri</strong>'nden
          oluşur.
        </p>
        <p>
          Ham PCO₂, kapnogram grafiği, tidal sonu CO₂ (PetCO₂), solunum hızı, kapni indeksi (CO₂
          eksiklik indeksi), soluk soluğa kalma, nefes tutma ve kesintiye uğramış nefesler dahil
          olmak üzere anlık, gerçek zamanlı solunum fizyolojisinin çok sayıda geri bildirim
          ekranını içerir.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Grup çalışması için (Groupwork Modülü ile) aynı anda altı adede kadar bağımsız
            CapnoHeadsets™ ve HRV cihazını yönetir.
          </strong>{' '}
          <strong className="italic text-gray-900">
            HRV, EMG ve SpO₂ için üçüncü taraf giyilebilir Bluetooth cihazlarına otomatik olarak
            bağlanır
          </strong>{' '}
          ve ardından sinyal çıktılarını canlı ve kaydedilmiş CapnoGO™ solunum verileriyle
          birlikte görüntüler, entegre eder ve kaydeder.
        </p>
        <p>
          <strong className="text-gray-900">YARDIM:</strong>{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) kitabını
          okuyun, yazılım içinde bulunan çok sayıda video eğitimini izleyin, ayrıntılı kılavuzu
          inceleyin, yazılımın çalışması ve özellikleri hakkında yapay zekamızdan yanıtlar
          isteyin ve canlı danışmanlıklı yazılım destek hizmetlerimize abone olun.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong>, birbirini dışlayan, HIPAA
        uyumlu, kapsamlı iki bulut tabanlı veritabanı sisteminden oluşur:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Temel <span className="text-[rgb(77,0,77)]">Report Modülü</span>, şunlar için:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• veri raporlarını görüntüleme;</li>
            <li>• veri raporlarını düzenleme;</li>
            <li>• raporları indirme; ve</li>
            <li>• veri raporlarını yazdırma.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Kapsamlı <span className="text-[rgb(77,0,77)]">Management Modülü</span>, şunlar
            için:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• raporları oluşturma, görüntüleme, indirme, derleme ve yazdırma;</li>
            <li>• birden fazla Trainer ve Client'larını yönetme ve takip etme;</li>
            <li>• birden fazla cihazı ve kiralama işi ayrıntılarını takip etme;</li>
            <li>• grup çalışması veri raporları;</li>
            <li>• seans formlarını doldurma, kaydetme, yükleme, indirme ve yazdırma;</li>
            <li>• veri, rapor ve formlara erişim için bağımsız CLIENT girişi;</li>
            <li>• veri, rapor ve formlara erişim için bağımsız TRAINER girişi;</li>
            <li>• çevrimdışı veri analizi ve rapor oluşturma araçları; ve</li>
            <li>• çok sayıda veri raporu düzenleme özelliği.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem Seçenekleri</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Temel Yapılandırmalar</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              kendi solunumuyla ilgilenen herkes için — solunum öz farkındalığı, öz keşif ve öz
              düzenleme
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">
              profesyonel ve ciddi oyuncular için — performansı artırma: fiziksel, bilişsel ve
              duygusal
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Önerilen CapnoSystem</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Advanced Sistem</p>
            <p className="text-sm">müşterilerine solunum öğrenme hizmetleri sunan bağımsız uygulayıcılar için</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Professional Sistem</p>
            <p className="text-sm">
              solunum öğrenme hizmetleri sunan, insanları, etkinlikleri ve teknolojiyi yöneten
              işletmeler için
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Group Sistem (2 ila 6 cihaz)</p>
            <p className="text-sm">
              grup etkileşimleri sırasında birden fazla oyuncunun solunum fizyolojisini
              eşzamanlı olarak gözlemlemek için
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Not:</strong> Bu sistemlerin herhangi birine istediğiniz zaman modül
        ekleyebilirsiniz, örn. Kaslar (EMG) Modülü.
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced mi Professional mi</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ Professional; performans danışmanlığı gibi solunum hizmetlerini işlerinin
        ayrılmaz bir parçası olarak sunan uygulayıcılar, trainer'lar ve danışmanlar içindir.
        Aşağıdaki özelliklerden/işlevlerden herhangi bir sayısı sizin için doğruysa, bir
        CapnoSystem™ Professional öneririz.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'Solunum hizmetlerini yönetmek için kapsamlı bir sistem bize ideal geliyor.',
          'İşimizde birden fazla cihaz kullanmayı planlıyoruz, örn. bir fitness merkezinde.',
          "Birden fazla uygulayıcı CapnoGO™'yu kullanacak.",
          'Sadece yerinde değil, sahada da veri toplamayı planlıyoruz.',
          'Müşterilerin kendi verilerini ve raporlarını görmek için kendi girişlerine ihtiyacı olacak.',
          'CapnoGO™ cihazlarını müşterilere kiralamayı planlıyoruz.',
          'Veri raporlarını özelleştirmek ve otomatikleştirmek bizim için önemli.',
          'Sadece bulutta değil, çevrimdışı olarak da veri raporları oluşturabilmemiz gerekiyor.',
          "Müşteriler ve trainer'lar için yerleşik Görüşme Formları bizim için faydalı olur.",
          "CapnoGO™'yu araştırma amaçlı kullanacağız.",
          'EMG ve HRV gibi çok modlu çalışma, hizmetlerimizin temelidir.',
          'Birden fazla müşteri ve cihazla grup çalışması, hizmet modelimize uygundur.',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Birden Fazla Cihaz</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Uygulama Modülleri belirli cihazların bileşenleridir. Satın alındıklarında, belirli
        CapnoHeadsets™'e atanırlar. Her cihaz kendi Modül yapılandırmasını gerektirir.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Ek cihazlar satın almaya karar verirseniz</strong>, her biri
        için <strong>BAĞIMSIZ</strong> hesaplar kurmayı seçebilir <strong>YA DA</strong> bunları{' '}
        <strong>AYNI</strong> hesaba dahil edebilirsiniz. Bunları aynı hesaba dahil ederseniz,
        hepsinin verileri aynı giriş kimlik bilgileriyle birlikte yönetilir. Aynı hesap içinde
        birden fazla sistem yapılandırmak için, her CapnoGO cihazını en az şu üç Modülle
        yapılandırın:{' '}
        <strong className="italic">Gelişmiş Özellikler, Clients ve Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Örneğin, bir CapnoGO sistemine HRV Modülü eklerseniz ancak diğerlerine eklemezseniz, HRV
        çalışması yalnızca o cihaz kullanıldığında mümkün olur. Örneğin, Advanced Sistemler
        olarak yapılandırılmış iki CapnoGO™ cihazını bağlamak, her Advanced Sistem için bir
        tane olmak üzere iki Management Modülü satın almayı gerektirir.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Ürünler</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>

      <p className="font-bold italic mt-6">Önerilen Önceden Yapılandırılmış CapnoSystem™:</p>
      <p>Bir System satın almak, Gelişmiş Özellikler Modülünü ücretsiz olarak içerir.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Advanced Sistem:{' '}
          <strong className="text-black">1.745,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Professional Sistem:{' '}
          <strong className="text-black">2.495,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Group Sistem (2 ila 6 cihaz):{' '}
          <strong className="text-black">her biri 1.745 $</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Bireysel Modüller:</span>{' '}
          <strong className="text-black">her biri 250,00 $</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">295,00 $</strong> beşli paket başına
        </p>
      </div>

      <div className="mt-6">
        <p>
          Genişletilmiş Garanti: <strong className="text-black">145,00 $</strong>
        </p>
        <p>CapnoGO™ ile birlikte satın alınmalıdır</p>
        <p>İki yıl, kazara hasar</p>
        <p>Tek kullanımlık CapnoSensor™ dahil değildir</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Yıllık Abonelikler</h2>

      <p className="font-bold">
        Yazılım ve Bulut Aboneliği: <strong className="text-black">60,00 $</strong>
      </p>
      <p className="italic mt-4">Aşağıdaki hizmetleri içerir:</p>
      <p>Yapay Zeka Desteği</p>
      <p>Yazılım güncellemeleri</p>
      <p>Yazılım revizyonları</p>
      <p>Veritabanı Bulut Hesabı</p>

      <p className="font-bold mt-6">
        Canlı Teknik Destek: <strong className="text-black">195,00 $</strong>
      </p>
      <p className="mt-2">Randevu ile canlı yazılım ve uygulama desteği</p>
      <p>Dört randevu içerir</p>
      <p>Bu hizmet solunum danışmanlığını İÇERMEZ.</p>
    </div>
  ),

  'system-detail': {
    price: 'Fiyat',
    includes: 'İçerir',
  },

  'products-label': 'Ürünler',
  'annual-subscriptions-label': 'Yıllık Abonelikler',
}

export default tr
