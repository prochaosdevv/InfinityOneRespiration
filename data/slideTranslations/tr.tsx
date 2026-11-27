import type { SlideData } from '../slides'

// Turkish slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const tr: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p><strong className="text-brand">CapnoHeadset™</strong> şık görünüyor. Görünüşü ve işlevi bir performans öğrenme cihazı gibidir. Hafif (28 g) ve rahattır. Kulaklara oturur ve başın arkasını sarar.</p>
        <p>Buruna rahatça takılan, sorunsuzca çıkarılabilen <strong className="text-brand">CapnoSensor™</strong>'a (mikroelektronikli bir mikro CO₂ sensörü) bağlanır. İkisi birlikte bilgisayarlar, tabletler ve cep telefonlarında anında görüntüleme ve analiz için gerçek zamanlı veri akışı sağlar, ayrıca <em><strong>daha sonra yüklenmek üzere harici cihazlardan bağımsız olarak veri toplar ve kaydeder.</strong></em> Bu CapnoSensor™, dar, esnek ve yarı saydam düz bir kabloyla mıknatıs aracılığıyla CapnoHeadset™'e bağlanır ve gerektiğinde veya istenildiğinde saniyeler içinde değiştirilebilir.</p>
        <p>Sarf malzemesi (örn. kanül) yoktur, ancak CapnoSensor™'ları herhangi bir nedenle istediğiniz zaman değiştirebilirsiniz, örn. belirli kişilere atamak için. Bu sensörler manuel sıfır kalibrasyonu gerektirmez. Su ve parçacıklar asla sorun teşkil etmez. CO₂ kalibrasyonu gerekli değildir; şüphe duyduğunuzda CapnoSensor™'ı değiştirmeniz yeterlidir.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™, PC ve Apple bilgisayarlarda çalışır. App Modülü, cep telefonlarında (Android ve iPhone) ve tabletlerde (iPad dahil) çalışır.</p>
        <p>Başka bir yerde açıklandığı gibi, CapnoSoftware modülerdir. Kullanıcıların kendi tercihlerine göre özelleştirebileceği veya önerilen yapılandırmalarda satın alabileceği solunum öğrenme sistemlerini, yani <strong className="text-brand">CapnoSystem</strong>'leri oluşturan Yazılım Uygulama <strong className="text-brand">MODÜLLERİ</strong>'nden oluşur.</p>
        <p>Ham PCO₂, kapnogram grafiği, tidal sonu CO₂ (PetCO₂), solunum hızı, kapni indeksi (CO₂ eksiklik indeksi), soluk soluğa kalma, nefes tutma ve kesintiye uğramış nefesler dahil olmak üzere anlık, gerçek zamanlı solunum fizyolojisinin çok sayıda geri bildirim ekranını içerir.</p>
        <p><em><strong>Grup çalışması için (Groupwork Modülü ile) aynı anda altı adede kadar bağımsız CapnoHeadset™ ve HRV cihazını yönetir.</strong></em></p>
        <p><em><strong>HRV, EMG ve SpO₂ için üçüncü taraf giyilebilir Bluetooth cihazlarına otomatik olarak bağlanır</strong></em> ve ardından sinyal çıktılarını canlı ve kaydedilmiş CapnoGO™ solunum verileriyle birlikte görüntüler, entegre eder ve kaydeder.</p>
        <p><strong>YARDIM:</strong> <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) kitabını okuyun, yazılım içinde bulunan çok sayıda video eğitimini izleyin, ayrıntılı kılavuzu inceleyin, yazılımın çalışması ve özellikleri hakkında yapay zekamızdan yanıtlar isteyin ve canlı danışmanlıklı yazılım destek hizmetlerimize abone olun.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoDatabase™, birbirini dışlayan, HIPAA uyumlu, kapsamlı iki bulut tabanlı veritabanı sisteminden oluşur:</p>
        <p><strong>(1) temel Report Modülü, şunlar için:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>veri raporlarını görüntüleme</li>
          <li>veri raporlarını düzenleme</li>
          <li>raporları indirme</li>
          <li>veri raporlarını yazdırma</li>
        </ul>
        <p><strong>(2) kapsamlı Management Modülü, şunlar için:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>raporları oluşturma, görüntüleme, indirme, derleme ve yazdırma</li>
          <li>birden fazla Trainer ve Client'larını yönetme ve takip etme</li>
          <li>birden fazla cihazı ve kiralama işi ayrıntılarını takip etme</li>
          <li>grup çalışması veri raporları</li>
          <li>seans formlarını doldurma, kaydetme, yükleme, indirme ve yazdırma</li>
          <li>veri, rapor ve formlara erişim için bağımsız CLIENT girişi</li>
          <li>veri, rapor ve formlara erişim için bağımsız TRAINER girişi</li>
          <li>çevrimdışı veri analizi ve rapor oluşturma araçları</li>
          <li>çok sayıda veri raporu düzenleme özelliği</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Temel Modül',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">PC ve Apple yazılımını içerir ve tüm CapnoSystem'lerle birlikte gelir.</p>
        <p>Temel Modül; solunum test protokollerini, görev zorluklarını, canlı sinyal ve geçmiş görüntülemelerini, görüntü yönetim araçlarını, ekran yönetim araçlarını, sinyal yönetim araçlarını, solunum şablonu eğitimini, biyofeedback eğitim ekranlarını, ekran ve grafik görüntü yakalamayı (anlık görüntüler), canlı oturumda metin notu almayı, canlı oturumda sesli not almayı, notları ve anlık görüntüleri masaüstü klasörüne kaydetmeyi (veri kaydından bağımsız olarak), işitsel geri bildirimi, sözel geri bildirimi, arka plan izlemeyi (örn. bilgisayarda çalışırken), sinyal eşik yönetimini, canlı grafik açıklamasını, üçüncü taraf Bluetooth SpO₂ sensör entegrasyonunu, kaydedilen oturumlar içinde birden fazla veri kaydı oluşturmayı ve sinyal dondurma, mutlak zamana karşı saat zamanında X ekseni, yazı tipi boyutu ayarı ve PetCO₂ ile tahmini PaCO₂ arasında geçiş gibi çok sayıda ekran ve görüntüleme özelliğini içerir.</p>
      </div>
    ),
  },
  13: {
    title: 'Gelişmiş Özellikler Modülü',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Diğer kullanıcılarla tethering dahil olmak üzere birçok kullanışlı özellik içerir.</p>
        <p>Temel Modülün standart özelliklerine ek olarak, Gelişmiş Özellikler Modülü; canlı sinyal ekranlarına eşlik eden geçmiş grafikleri ekleme (örn. dakikadaki nefes sayısı ve kapni indeksi), aynı grafikte birden fazla sinyali üst üste bindirme (örn. HRV ile PCO₂), tahmini arteriyel PetCO₂ (PaCO₂) biyofeedback'i, alternatif görsel biyofeedback seçenekleri (sinyal ve arka plan renk değişiklikleri), otomatikleştirilmiş görev dizileri oluşturma/kaydetme (örn. temel çizgi, stres kaynağı, iyileşme), canlı grafiklerin üzerinde birden fazla ortalama veya medyan dijital görüntüleme (Ad Çubuğu), canlı grafiklerin üzerinde ilgili sinyal değerlerinin dijital sunumu, örn. dakikadaki nefes sayısı (Sonuç Çubuğu), bir "ekranı temizle" seçeneği, alternatif sinyal ölçü birimleri (mmHg, kPa, %), Y ekseni konumlandırma (grafiğin solunda veya sağında), grafiklerde ızgara çizgisi sunumu (EVET/HAYIR), sinyal görüntüleme seçenekleri (örn. çizgiler, çubuklar), sinyal renk ataması, sinyal gizleme kontrolü (AÇIK, KAPALI), eşik görüntüleme seçenekleri (örn. renkler ve arka plan), alternatif varsayılan başlangıç ekranı seçeneklerini kaydetme <strong>ve diğer CapnoGO™ sahipleriyle tethering yapma</strong> dahil olmak üzere çok sayıda ek yazılım özelliği sunar; yani müşteri cihazlarından gelen verileri uygulayıcının bulut hesaplarında saklama.</p>
        <p className="italic font-semibold">Tethering, CapnoGO™'nuzu başka bir kişinin CapnoGO™'suna bağlamak anlamına gelir. Clients Modülü gerektirir.</p>
      </div>
    ),
  },
  14: {
    title: 'Cep Telefonu Modülü',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">CapnoLearning'i sahada uygulayın.</p>
        <p>Bilgisayarlarından ziyade tabletlerinde ve cep telefonlarında çalışmayı tercih eden birçok kullanıcı vardır. Bir bilgisayarda çalışmak da elverişsiz veya hatta imkansız olabilir. Cep telefonu uygulaması hem Android hem de iPhone ile çalışır ve Apple App Store veya Play Store'dan indirilebilir. Veriler Report Modülü'nde veya Management Modülü'nde saklanır.</p>
        <p>Cep Telefonu Modülü'nün gerçek zamanlı izlemesi, biyofeedback'i ve veri kaydı; ham PCO₂ (kapnogram), PetCO₂, kapni indeksi, dakikadaki nefes sayısı ve üçüncü taraf SpO₂ ile HRV fizyolojisini <b>(yalnızca HRV Modülü ile)</b> içerir.
        </p>
        <p>
           Uygulama özellikleri; solunum şablonu eğitimi, test protokolleri (örn. solunum hızları), görev zorluğu seçenekleri, metin ve sesli not alma, ekran yakalama (anlık görüntüler), sinyal ve eşik kontrolleri (örn. dondurma işlevi), sözel geri bildirim ayarları, dijital okumalar (örn. SpO₂), Client ve Trainer seçimi (yalnızca Clients ve Trainers Modülleri ile) ve CapnoHeadset™'ten veri yükleme işlevini içerir.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Clients Modülü',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Müşteri verilerini, metin notlarını, sesli notları ve anlık görüntüleri toplayın. Raporlar oluşturun.</p>
        <p>Solunum değerlendirme ve öğrenme hizmetleri sunan uygulayıcılar, belirli müşteriler için ya da diğer kullanıcılar için — aile, arkadaşlar ve meslektaşlar — oturum verilerini toplamak ve oturum raporları oluşturmak isteyeceklerdir. Bu Modül bu yeteneği sağlar. Bu olmadan, verileri yalnızca tek bir ad (Self) altında kaydedebilir ve bilgileri saklayabilirsiniz.</p>
        <p>CapnoDatabase™ Report Modülünüzde Client Profilleri oluşturabilir ve düzenleyebilir, ham verileri, oturum notlarını, ekran anlık görüntülerini ve sesli notları kaydedebilirsiniz. Canlı ekranlara girmeden önce veya sonra mevcut bir Client seçebilir veya yeni bir tane oluşturabilirsiniz. Ayrıca Client'ınıza kendi verilerini ve raporlarını görüntülemesi için benzersiz bir veritabanı girişi sağlayabilirsiniz.</p>
      </div>
    ),
  },
  16: {
    title: 'E-sports Modülü',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Oyun oynarken başarısızlık ve başarı anlarında solunumu (CO₂) izleyin. Tepki süresini, dikkat süresini ve doğruluğu kaydedin.</p>
        <p>Modül, CapnoLearning®'i <em>League of Legends</em>, <em>Counter-Strike 2</em> ve <em>Dota 2</em> dahil olmak üzere profesyonel E-sports oyunlarıyla entegre eder. Modül, oyun oynarken CO₂'yi gerçek zamanlı olarak izler ve solunumu ciddi şekilde tehlikeye atan belirli olaylar (örn. puan kaybı) tarafından tetiklenen solunum alışkanlıklarını belirler — yani hipokapniyle sonuçlanan aşırı solunum.</p>
        <p>Özellikle, hipokapninin oyunların kritik noktalarındaki tepki süresi, dikkat süresi ve doğruluk üzerindeki etkilerini ölçer. Ardından oyunculara, işlevsiz alışkanlıkları çözmeyi, alışkanlık tetikleyicilerini devre dışı bırakmayı ve solunumu optimize edip performansı artıran yeni alışkanlıklar oluşturmayı öğrenmeleri için araçlar ve otomatik uygulamalar sağlar.</p>
        <p>Yukarıda listelenen performans ölçümlerinin yanı sıra, kısa süreli belleği ve stratejik karar vermeyi iyileştirebilir ve performans kaygısını ve hipokapninin tetiklediği öfke gibi diğer tehlikeye atan duyguları azaltabilir.</p>
        <p className="font-semibold italic text-gray-600">NOT: CapnoGO™ E-sports Sistemi ayrıca Temel Modülün kilitli bir sürümünü içerir; ek Modüller kullanmak, Temel Modülün kilidi açılmış sürümünün satın alınmasını gerektirir (250,00 $).</p>
      </div>
    ),
  },
  17: {
    title: 'Groupwork Modülü',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Atölye ortamlarında HRV dahil olmak üzere aynı anda altı adede kadar CapnoGO cihazıyla çalışın.</p>
        <p>Birçok uygulayıcı, müşterilerle grup ortamlarında çalışır. Bazı gruplarda, üyeler kişisel solunum fizyolojilerini birbirleriyle paylaşır ve bir uygulayıcının rehberliğinde birbirlerinden öğrenirler, örn. hamile kadınlar. Diğer gruplarda, uygulayıcılar aynı zorlukla karşılaşan veya aynı etkinliği gerçekleştiren üyelerinin fizyolojisini izler, örn. ilk müdahale ekipleri ve sporcular. Bu modül, aynı anda altı özneye kadar solunum davranışının ve HRV'nin canlı gözlemini sağlar. Benzersiz grup çalışması raporları, hem dijital hem de grafik olarak, CapnoDatabase™'de (Management Modülü) mevcuttur.</p>
        <p className="italic font-semibold">Bu Modül, Clients ve Management Modüllerini gerektirir.</p>
      </div>
    ),
  },
  18: {
    title: 'HRV Modülü',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">CapnoSoftware ve Cep Telefonu Modülünüzü üçüncü taraf HRV cihazlarına bağlayın. Canlı HRV'yi canlı solunum fizyolojisi ve veri raporlarıyla entegre edin.</p>
        <p>Dünya çapındaki insanlar, stres ve duygu yönetimi için solunum eğitiminin önemli bir parçası olduğu HRV eğitimi yapmaktadır. HRV Modülü, üçüncü taraf Bluetooth sensör üreticilerinden, örn. Amazon'da bulunan Polar Bant'tan ECG veya PPG verilerini içe aktarır ve CapnoSoftware™ yeteneğini, CapnoLearning® ile birlikte kapsamlı HRV biyofeedback eğitimini içerecek şekilde genişletir.</p>
        <p>Bilgisayarlarda, tabletlerde ve cep telefonlarında PCO₂ izlemesiyle HRV eğitiminin kişisel ve profesyonel uygulamalarını entegre eder. Grafikler; gerçek zamanlı atımdan atıma kalp hızını, solunumsal sinüs aritmisi (RSA) genliğini, sinyal geçmişlerini (ortalamaların veya medyanların canlı akışı), R-R aralık sürelerini (takogram), FFT grafiklerini (spektral analiz), bireysel frekans bantlarını (VLF, LF ve HF) ve aktivasyon, parasempatik ton ve parasempatik rezerv indekslerini içerir.</p>
        <p>Ekranlar, bu aynı sinyallerin solunum fizyolojisiyle birlikte birden fazla grafiğini içerir, örn. ham PCO₂ ve PetCO₂. Cep Telefonu Modülü uygulaması yukarıdakinin basitleştirilmiş bir sürümünü sunar.</p>
        <p className="italic font-semibold">Bu Modül, üçüncü taraf HRV Bluetooth cihazları gerektirir, örn. Polar Bant (H9 ve H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Management Modülü',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Solunum hizmetleri sunmak için kapsamlı işletme yönetimi işlevleri sağlar.</p>
        <p>Management Modülü, Reports Modülünün yerini alır ve Client, Trainer ile Groupwork Modülleriyle birleştirildiğinde; müşteriler, oturumlar, birden fazla trainer, birden fazla cihaz, grup çalışması, saha takibi, cihaz kiralama, bağımsız cihazlara tethering, formlar ve bunların tamamlanması, otomatikleştirilmiş rapor derlemesi ve ödev atamaları dahil olmak üzere insanların, etkinliklerin ve verilerin kapsamlı yönetimini sağlar.</p>
        <p>Meslektaş trainer'ların kendi girişleri vardır ve giriş yapıp kendi oturum verilerini, uygulayıcı raporlarını ve tamamlanmış formları görebilen kendi müşterilerini takip edebilirler. ADMIN (sahip), tüm trainer'ları, cihazları, müşterileri ve oturumları takip edebilir. Bu Modüle, hem bilgisayar CapnoSoftware™'inden hem de Cep Telefonu Uygulamasından erişilebilir.</p>
        <p>Hem bireysel hem de grup olmak üzere, yeniden yapılandırılıp kaydedilebilen çok sayıda önceden yapılandırılmış oturum raporu arasından seçim yapılabilir. Uygulayıcılar belirli kayıtları seçebilir ve bunları otomatik olarak tek bir kapsamlı raporda birleştirebilir, örn. oturum ve rapor notları, oturum ve rapor anlık görüntüleri, tamamlanmış formlar, sayısal veriler, grafikler ve açıklamalar.</p>
        <p>Buluttaki CapnoDatabase™ rapor oluşturma araçları, <strong>bulut hesabı yerine bir bilgisayarda çevrimdışı bulunan verilerle aynı raporları oluşturmak için de kullanılabilir.</strong></p>
      </div>
    ),
  },
  20: {
    title: 'Kaslar (EMG) Modülü',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">CapnoSoftware'i üçüncü taraf Bluetooth EMG sensörleriyle entegre edin. CapnoLearning sırasında kas aktivitesini canlı olarak gözlemleyin.</p>
        <p>Çoğu biyofeedback uygulayıcısı, müşterileriyle solunum biyofeedback'i yaparken kas (EMG, elektromiyografik) biyofeedback eğitimini de dahil eder. Bu Modül, üçüncü taraf Bluetooth EMG sensör üreticilerinden aynı anda dört adede kadar EMG sinyali içe aktarır.</p>
        <p>Bu Modül, CapnoGO™'nun solunum fizyolojisi ve (varsa) HRV Modülünün HRV fizyolojisiyle birleştirilmiş çok kanallı EMG biyofeedback eğitimini içerecek şekilde CapnoSoftware™ yeteneğini genişletir. Çoklu grafik EMG geri bildirim ekranları, EMG geçmiş grafikleri ve sol-sağ EMG eğitim grafikleri sağlar. Modül ayrıca CapnoDatabase™'i, solunum fizyolojisiyle (ve varsa HRV ile) birlikte EMG veri raporlarını içerecek şekilde genişletir.</p>
        <p className="italic font-semibold">EMG sensörleri doğrudan üreticiden satın alınmalıdır, örn. <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a> adresindeki ANR.</p>
      </div>
    ),
  },
  21: {
    title: 'Practicums Modülü',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">CapnoLearning kitabında sunulan uygulamalar, kişisel öğrenme ve müşterilere verilen ödevler için otomatikleştirilmiştir.</p>
        <p><em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) kitabı, hem kendi kendine hem de müşteri solunum alışkanlığı değerlendirmesi ve CapnoLearning® için 14 uygulama (practicums) tanımlar. Practicums Modülü, otomatikleştirilmiş adım adım talimatlar ve uygulama sonrası anketlerle birlikte tüm 14 uygulamanın otomatikleştirilmiş sürümlerini CapnoSoftware™'e getirir. Hem uygulama hem de anket verileri tekrarlanan oturumlar boyunca toplandıkça, ilerleme (veya ilerleme eksikliği) hem dijital hem de grafik formatlarda sunulur.</p>
        <p>Raporlara hem bilgisayar yazılımının kendisinden hem de CapnoDatabase™'in Report ve Management Modüllerinden erişilebilir.</p>
      </div>
    ),
  },
  22: {
    title: 'Reports Modülü',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Tüm CapnoSystem'ler için PDF raporları sağlar. Varsa, Management Modülü Reports Modülünün yerini alır.</p>
        <p>Reports Modülü; özelleştirilebilen, PDF dosyaları olarak kaydedilebilen ve yazdırılabilen önceden yapılandırılmış raporları; oturum notlarına, sesli notlara, anlık görüntülere ve Zoom kayıtlarına erişimi; çok sayıda grafik kontrolünü (örn. açıklama ekleme, kaydırma, yakınlaştırma), sayısal veri tablolarını görüntüleme ve yazdırmayı, grafikleri bağlamayı, belirli oturumlar içinde birden fazla veri kaydını görüntülemeyi ve canlı sinyal oynatmayı; ve PDF raporlarına dahil edilecek rapor notları ile kaydedilmiş verilerin anlık görüntülerini almayı içerir. Bu Modüle, hem bilgisayar CapnoSoftware™'inden hem de cep telefonu uygulamasından erişilebilir.</p>
      </div>
    ),
  },
  23: {
    title: 'Trainers Modülü',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Uygulayıcıları ve müşterilerini ilişkilendirir; onlar CapnoSystem'inizin bir parçası haline gelir.</p>
        <p>Birçok uygulayıcı, aynı CapnoGO™ cihazını veya aynı kuruluşa ait ek cihazları kullanabilecek aynı kuruluştaki meslektaşlarıyla çalışır.</p>
        <p>Bu Modül, birden fazla uygulayıcıya (Trainer), kendi müşterileriyle çalışmak için aynı ADMIN (sahip) hesabına kendi girişlerini sağlar. Bu, ADMIN tarafından gerekli/istenilen şekilde meslektaş uygulayıcıların (trainer) müşterileriyle olan çalışmalarının takip edilip incelenmesini mümkün kılar.</p>
        <p className="italic font-semibold">Trainers Modülü hem Clients Modülünü hem de Management Modülünü gerektirir.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">kendi solunumuyla ilgilenen herkes için<br />solunum öz farkındalığı, öz keşif ve öz düzenleme</p>
        <div>
          <p className="font-bold underline mb-2">İÇERİR:</p>
          <ul className="space-y-1">
            <li>Bir CapnoSensor™ ile CapnoHeadset™</li>
            <li>CapnoSoftware™, Computer Modülü (Apple ve/veya PC yazılımı)</li>
            <li>CapnoDatabase™, Report Modülü (bulut hesabıyla birlikte)</li>
            <li>Bir yıl ücretsiz Yazılım ve Bulut Aboneliği</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Fiyat: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Yıllık Yazılım ve Bulut Aboneliği: 60,00 $ (ilk yıl ücretsiz)</p>
          <p className="text-gray-500 text-xs">(revizyonlar, güncellemeler, bulut hesabı)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sports',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">profesyonel ve ciddi oyuncular için<br />Performansı artırma - fiziksel, bilişsel ve duygusal</p>
        <div>
          <p className="font-bold underline mb-2">İÇERİR:</p>
          <ul className="space-y-1">
            <li>Bir CapnoSensor™ ile CapnoHeadset™</li>
            <li>CapnoSoftware™, E-sports Uygulama Modülü (Apple ve/veya PC yazılımı)</li>
            <li>CapnoDatabase™, Report Modülü (Bulut Hesabı)</li>
            <li>Bir yıl ücretsiz Yazılım ve Bulut Aboneliği</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">NOT: ek modüller satın alan E-sports müşterileri, kilidi açılmış Temel Modülü de satın almalıdır.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Fiyat: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Yıllık Yazılım ve Bulut Aboneliği: 60,00 $ (ilk yıl ücretsiz)</p>
          <p className="text-gray-500 text-xs">(revizyonlar, güncellemeler, bulut hesabı)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ Advanced Sistem',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">müşterilerine solunum öğrenme hizmetleri<br />sunan bağımsız uygulayıcılar için</p>
        <div>
          <p className="font-bold underline mb-2">İÇERİR:</p>
          <p>CapnoGO Basic ile</p>
          <p className="font-bold italic mt-1">Dört ek Modül</p>
          <ul className="space-y-1 mt-1">
            <li>Gelişmiş Özellikler Modülü (ücretsiz)</li>
            <li>Cep Telefonu Modülü</li>
            <li>Clients Modülü</li>
            <li>Practicums Modülü</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Fiyat: 1.745,00 $</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ Professional Sistem',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">solunum öğrenme hizmetleri sunan,<br />insanları, etkinlikleri ve teknolojiyi yöneten işletmeler için</p>
        <div>
          <p className="font-bold underline mb-2">İÇERİR:</p>
          <p>CapnoGO Basic ile</p>
          <p className="font-bold italic mt-1">Ek hizmetlerle birlikte YEDİ ek Modül</p>
          <ul className="space-y-1 mt-1">
            <li>Gelişmiş Özellikler Modülü (ücretsiz)</li>
            <li>Cep Telefonu Modülü</li>
            <li>Clients Modülü</li>
            <li>HRV Modülü</li>
            <li>Practicums Modülü</li>
            <li>Management Modülü (Veritabanı)</li>
            <li>Trainers Modülü</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Genişletilmiş Garanti (iki yıl ve kazara hasar)</li>
            <li>Bir yıl ücretsiz Canlı Teknik Destek - dört randevu (sonrasında 195,00 $)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Fiyat: 2.495,00 $</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Hangi CapnoSystem™ — Advanced mı Professional mı?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSystem™ Professional; performans danışmanlığı gibi solunum hizmetlerini işlerinin ayrılmaz bir parçası olarak sunan uygulayıcılar, trainer'lar ve danışmanlar içindir. Aşağıdaki özelliklerden/işlevlerden <strong>herhangi bir sayısı</strong> sizin için doğruysa, bir CapnoSystem™ Professional öneririz.</p>
        <ul className="space-y-2">
          {[
            'Solunum hizmetlerini yönetmek için kapsamlı bir sistem bize ideal geliyor.',
            'İşimizde birden fazla cihaz kullanmayı planlıyoruz, örn. bir fitness merkezinde.',
            'Birden fazla uygulayıcı CapnoGO™\'yu kullanacak.',
            'Sadece yerinde değil, sahada da veri toplamayı planlıyoruz.',
            'Müşterilerin kendi verilerini ve raporlarını görmek için kendi girişlerine ihtiyacı olacak.',
            'CapnoGO™ cihazlarını müşterilere kiralamayı planlıyoruz.',
            'Veri raporlarını özelleştirmek ve otomatikleştirmek bizim için önemli.',
            'Sadece bulutta değil, çevrimdışı olarak da veri raporları oluşturabilmemiz gerekiyor.',
            'Müşteriler ve trainer\'lar için yerleşik Görüşme Formları bizim için faydalı olur.',
            'CapnoGO™\'yu araştırma amaçlı kullanacağız.',
            'EMG ve HRV gibi çok modlu çalışma, hizmetlerimizin temelidir.',
            'Birden fazla müşteri ve cihazla grup çalışması, hizmet modelimize uygundur.',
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
    title: 'CapnoGO™ Group Sistem',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">grup etkileşimleri sırasında birden fazla oyuncunun<br />solunum fizyolojisini eşzamanlı olarak gözlemlemek için</p>
        <div>
          <p className="font-bold underline mb-2">İÇERİR:</p>
          <p>CapnoGO Basic ile</p>
          <p className="font-bold italic mt-1">Dört ek Modül</p>
          <ul className="space-y-1 mt-1">
            <li>Gelişmiş Özellikler Modülü (ücretsiz)</li>
            <li>Clients Modülü</li>
            <li>Group Modülü</li>
            <li>Management Modülü</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Fiyat: her CapnoGO™ için 1.745,00 $</p> */}
          <p className="font-bold text-base text-brand">her CapnoGO™ için</p>
          <p className="text-gray-500 text-xs">2 ila 6 CapnoGO cihazı</p>
          <p className="text-gray-500 text-xs">2 ila 6 HRV Bluetooth sensörü (HRV Modülü ile)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'CapnoSensor™ Hakkında',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSensor tek kullanımlık bir mikrosensördür. Cihazınız kalibrasyon dışıysa veya CO₂ sinyali doğru okunmuyorsa, sensörü atın ve başka biriyle değiştirin.</p>
        <p><strong>Kişisel kullanım:</strong> Kişisel kullanım için tek bir sensörü süresiz olarak kullanabilirsiniz. Sensörü %70 izopropil alkolle temizleyebilirsiniz. Bunu yapmak için bir sprey şişe kullanın. CapnoSensor™ ile birlikte gelen talimatları izleyin.</p>
        <p><strong>Profesyonel kullanım:</strong> Bir CapnoSensor™'ı bir müşteriye atayın. Yalnızca kendi kullanımı için olduğunu anladığından emin olun. Maliyeti ücretinize dahil edin veya ayrı olarak ücretlendirin. Müşterinize verin veya satın. CapnoSensor™ ile birlikte gelen torbaya adını yazın. Aynı müşteriyle süresiz olarak kullanabilirsiniz. Aynı CapnoSensor™'ı birden fazla müşteriyle KULLANMAYIN.</p>
        {/* <p className="font-semibold text-brand">295,00 $ karşılığında beşli CapnoSensor™ paketleri satın alabilirsiniz.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Birden Fazla Cihaz',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Uygulama Modülleri belirli cihazların bileşenleridir. Satın alındıklarında, belirli CapnoHeadset™'lere atanırlar. Her cihaz kendi Modül yapılandırmasını gerektirir.</p>
        <p><em><strong>Ek cihazlar satın almaya karar verirseniz</strong></em>, her biri için <strong>BAĞIMSIZ</strong> hesaplar kurmayı seçebilir <strong>YA DA</strong> bunları <strong>AYNI</strong> hesaba dahil edebilirsiniz. Bunları aynı hesaba dahil ederseniz, hepsinin verileri aynı giriş kimlik bilgileriyle birlikte yönetilir. Aynı hesap içinde birden fazla sistem yapılandırmak için, her CapnoGO cihazını en az şu üç Modülle yapılandırın: Gelişmiş Özellikler, Clients ve Management.</p>
        <p>Örneğin, bir CapnoGO sistemine HRV Modülü eklerseniz ancak diğerlerine eklemezseniz, HRV çalışması yalnızca o cihaz kullanıldığında mümkün olur. Örneğin, Advanced Sistemler olarak yapılandırılmış iki CapnoGO™ cihazını bağlamak, her Advanced Sistem için bir tane olmak üzere iki Management Modülü satın almayı gerektirir.</p>
      </div>
    ),
  },
  33: {
    title: 'Yıllık Abonelikler',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Yazılım ve Bulut Aboneliği: 60,00 $</p>
          <p className="italic mb-2">Aşağıdaki hizmetleri içerir:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Yapay Zeka Desteği</li>
            <li>Yazılım güncellemeleri</li>
            <li>Yazılım revizyonları</li>
            <li>Veritabanı Bulut Hesabı</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Canlı Teknik Destek: 195,00 $</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Randevu ile canlı yazılım ve uygulama desteği</li>
            <li>Dört randevu içerir</li>
            <li className="text-red-600 font-medium">Bu hizmet solunum danışmanlığını İÇERMEZ.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Genişletilmiş Garanti',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">YÜKSELTMELER</p>
          <ul className="space-y-1">
            <li>Basic'ten Advanced'a Yükseltme: 750,00 $</li>
            <li>Basic'ten Professional'a Yükseltme: 1.500 $</li>
            <li>Advanced'dan Professional'a Yükseltme: 750,00 $</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Beşli Paket: 295,00 $ (adet başına 59,00 $)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">GENİŞLETİLMİŞ GARANTİ</p> */}
          <ul className="space-y-1">
            <li>CapnoGO™ ile birlikte satın alınmalıdır</li>
            <li>İki yıl, 145,00 $</li>
            <li>Kazara hasar</li>
            <li>Tek kullanımlık CapnoSensor™ dahil değildir</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default tr
