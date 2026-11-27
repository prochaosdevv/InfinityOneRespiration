import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Karın', 'bulantı, kusma, kramp, şişkinlik'],
  ['Otonom-stres', 'akut yorgunluk, kronik yorgunluk, baş ağrısı, kas ağrısı, güçsüzlük'],
  ['Kardiyovasküler', 'çarpıntı, taşikardi, aritmiler, anjina semptomları, EKG anormallikleri'],
  ['Bilişsel', 'dikkat eksikliği, öğrenme güçlükleri, zayıf hafıza, zihin bulanıklığı, düşünememe'],
  ['Bilinç', 'disosiyasyon, bilinç durumu değişikliği, baş dönmesi, bayılma, kafa karışıklığı, halüsinasyonlar'],
  ['Duygusal', 'kaygı, öfke, korku, panik, fobi, endişe, kaygılanma, ağlama, düşük ruh hali'],
  ['Hareket', 'koordinasyon, tepki süresi, denge ve algısal yargıda azalma'],
  ['Performans', 'uyku apnesi, uykusuzluk, kaygı, zihinsel prova, odaklanma, dayanıklılık, kas işlevi, yorgunluk, ağrı'],
  ['Periferik', 'karıncalanma, uyuşma, titreme, seğirme, ürperme, üşüme, terleme'],
  ['Psikolojik', 'kişilikte, öz saygıda, hafızada, duyguda, düşüncede değişimler'],
  ['Solunumsal', 'nefes darlığı, hava yolu direnci, bronş daralması, astım semptomları'],
  ['Duyusal', 'bulanık görme, seslerin uzaktan geliyormuş gibi algılanması, azalmış ağrı eşiği, alışkanlığın bozulması, ağız kuruluğu'],
  ['İskelet kasları', 'tetani, hiperrefleksi, spazm, güçsüzlük, yorgunluk, ağrı, yutma güçlüğü'],
  ['Düz kaslar', 'beyin, koroner, bronşiyal, bağırsak, göz, splanknik ve plasental damar daralması'],
]

const tr: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Nefes Alma Davranışı',
    body: (
      <TextSlide
        title="Nefes Alma Davranışı"
        paragraphs={[
          'Nefes alma, hiç hayal edebileceğinizden çok daha büyük bir konudur. Bu, diyaframla nefes alıp almama gibi iyi ya da o kadar iyi olmayan basit mekaniklerin çok ötesindedir. Sadece oksijenin içeri, karbondioksitin dışarı çıkmasından çok daha fazlasıdır. Kendini daha iyi hissetmek için sadece nefes tekniklerine odaklanmak, örneğin rahatlamak için yavaş nefes almak, nefesin sağlık ve performansta bir davranış olarak oynadığı muazzam rolü göz ardı eder.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Nefes Alma Alışkanlıkları',
    body: (
      <TextSlide
        title="Nefes Alma Alışkanlıkları"
        italicBody
        citation="journal"
        paragraphs={[
          'Hepimizin nefes alma alışkanlıkları vardır ve bunların bazıları, nefes alma mekaniği solunum kimyasıyla uyumunu yitirdiğinde solunumu bozabilir. Bunların fizyoloji üzerindeki etkileri derin olabilir; güçten düşürücü fiziksel semptomlara, psikolojik değişikliklere ve performans kayıplarına yol açabilir. Ne yazık ki solunumu bozan alışkanlıklar nadiren tanımlanır, etkileri yanlışlıkla başka nedenlere bağlanır ve çözümleri, nedenler yerine semptomlara odaklanan reçeteci nitelikte olur, örneğin gevşeme teknikleri. Nefes almayı hem fizyolojik hem de davranışsal ilkelerin yönettiği bir davranış olarak anlamak, bu eksiklikleri doğru bir perspektife oturtur ve nefes alma davranışı analizine dayalı çözümler sunar.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'İyi, Kötü Alışkanlıklar',
    body: (
      <TextSlide
        title="İyi, Kötü Alışkanlıklar"
        italicBody
        citation="book"
        paragraphs={[
          "Nefes alma bir davranıştır ve sadece fiziksel değil, psikolojik olarak da yönlendirilir. Bu, hepimizin nefes alma alışkanlıkları öğrendiğimiz anlamına gelir; hem kötü hem de iyi olanları. İyi nefes alma, solunumu optimize eder ve asit-baz fizyolojisini dengeler. Bu, vücut pH'ını an be an düzenleyen kandaki (ve başka yerlerdeki) CO₂'nin hassas refleks yönetimini gerektirir. Kötü nefes alma alışkanlıkları bu fizyolojiyi bozar ve sinsice güçten düşürücü sonuçlar tetikleyebilir, örneğin bir panik atak. İyi nefes alma alışkanlıkları ise bu fizyolojiyi optimize edebilir ve sağlığı ve performansı hem anında hem de uzun vadede artırabilir, örneğin başarılı bir halka açık sunum.",
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Bozulmuş Solunum',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Bozulmuş Solunum</h2>
        <div className="space-y-4">
          <p>
            İstatistikler, dünya çapında on milyonlarca insanın, solunumu bozan nefes alma
            alışkanlıklarının derin ve yanlış anlaşılan semptomlarından ve kayıplarından muzdarip
            olduğunu göstermektedir.
          </p>
          <p>
            Bu bozulma esas olarak, kısır döngü halindeki nefes alma alışkanlıklarının yol açtığı bir
            karbondioksit (CO₂) eksikliği olan{' '}
            <strong className="italic text-[rgb(77,0,77)]">davranışsal hipokapninin</strong> sonucudur.
          </p>
          <p>
            Anket verileri, bunun ABD'nin büyük şehirlerindeki ambulans çağrılarının %60'ını ve ABD
            nüfusunun %25'ine varan bir kısmındaki açıklanamayan semptom ve kayıpları oluşturduğunu
            göstermektedir.
          </p>
          <p>
            Ne yazık ki bu alışkanlıklar uzmanlar tarafından nadiren tanımlanır, etkileri yanlışlıkla
            başka nedenlere bağlanır ve çözümleri çoğunlukla nedenler yerine semptomlara odaklanan
            reçeteci niteliktedir.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Davranışsal Hipokapni',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Davranışsal Hipokapni</h2>
        <p className="font-bold text-gray-900 mb-3">Sağlık ve Performans Üzerindeki Etkileri</p>
        <ul className="space-y-1.5 text-sm text-left">
          {hypocapniaEffects.map(([label, text]) => (
            <li key={label}>
              • {label}: {text}
            </li>
          ))}
        </ul>
        <JournalCitation />
      </div>
    ),
  },
  'breathing-psychophysiology': {
    label: 'Nefes Alma Psikofizyolojisi',
    body: (
      <TextSlide
        title="Nefes Alma Psikofizyolojisi"
        italicBody
        citation="journal"
        paragraphs={[
          'İstemli nefes alma ile refleks solunum arasındaki, mekanik ile kimya arasındaki ilişki, fizyolojinin kendisinin psikolojik doğası anlaşılmadan tam olarak takdir edilemez. Nefes alma, tıpkı diğer her davranış gibi, motive edilir ve sonuçlarına göre değişir. Nefes alma, öz-yardım adına bilinçli olarak bir şekilde manipüle edilebilecek, fizyolojinin düşüncesiz bir otomasyonu değildir. Gerçekte bundan çok daha fazlasıdır. İyi niyetli amaçlarla, psikolojik doğası dikkate alınmadan nefes alma fizyolojisini basitçe manipüle etmek, nefesin zenginliğine ve karmaşıklığına hakkını vermez.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Nefes Alma ve Solunum',
    body: (
      <TextSlide
        title="Nefes Alma ve Solunum"
        italicBody
        citation="book"
        paragraphs={[
          'Nefes alma ve solunum aynı şey değildir. Nefes alma bir davranıştır. Solunum ise refleksiftir. Nefes alma alışkanlıkları, tetikleyicilerine, motivasyonlarına ve psikolojik sonuçlarına göre işler. Bu alışkanlıklar solunum kimyasıyla uyumlu olmadığında sorunlar ortaya çıkar - hem de pek çok sorun. Alışkanlıklarınız sizin lehinize mi, yoksa aleyhinize mi çalışıyor? Sizi nasıl etkiliyorlar? Bu konuda ne yapabilirsiniz? Ne yazık ki, nefes alma ile solunumun nasıl ilişkili olduğuna dair birçok yanlış anlama vardır ve bunlar her yerde uygulanan yanlış yönlendirilmiş nefes alma öz-yardım tekniklerine yol açmaktadır.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Nefes Alma Davranışı Analizi',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Nefes Alma Davranışı Analizi</h2>
        <p>
          <strong className="italic text-gray-900">Nefes alma davranışı analizi</strong>; iyi ve kötü
          nefes alma alışkanlıklarını tanımlamak, fiziksel ve zihinsel yetkinliği bozan alışkanlıkları
          devre dışı bırakmayı öğrenmek ve sağlığı ve performansı destekleyen yeni nefes alma
          alışkanlıkları öğrenmek için güçlü araçlar oluşturmak amacıyla fizyolojiyi, psikolojiyi ve
          teknolojiyi bir araya getirir. Nefes almayı bir davranış olarak anlamak bunu mümkün kılar.
        </p>
      </div>
    ),
  },
  capnolearning: {
    label: 'CapnoLearning®',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold italic text-[rgb(77,0,77)] mb-6 text-center">CapnoLearning®</h2>
        <p>
          <strong className="italic text-gray-900">CapnoLearning</strong>, solunumu{' '}
          <strong className="italic text-gray-900">etkileyen</strong> nefes alma alışkanlıklarını
          tanımlamak, düzenlemek, yönetmek, öğrenilmemiş hale getirmek ve yeniden öğrenmek için nefes
          alma davranışı analizi ilkelerini CO₂ biyogeribildirimiyle bütünleştirir. Solunumu,
          davranışsal hipokapniyi ve bunların solunumu ve performansı optimize etme üzerindeki
          etkilerini ele alan öz-düzenleyici nefes alma alışkanlıklarını öğrenmek için davranışsal
          çözümler sunar.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Eğitim',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Eğitim</h2>

        <h4 className="font-bold text-gray-900 mb-3">Kişisel Uygulamalar</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Kitap:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">CapnoGO™ ile birlikte bir PDF sürümü sağlanır.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Yazılım:</strong> CapnoGO™ Modülü:{' '}
            <strong className="text-gray-900">Practicums</strong>, Better Physiology Ltd'den satın
            alınabilen 10 modülden biri.{' '}
            <strong className="text-gray-900">Modülü kitapla birlikte kullanın.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Akademik kurs:</strong>{' '}
            <em>CapnoLearning®</em>, Professional School of Behavioral Health Sciences tarafından
            sunulan otomatik bir çevrimiçi kurs.{' '}
            <strong className="text-gray-900">
              Kayıt olmak için{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              adresine gidin.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Profesyonel Uygulamalar</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Sertifikasyon:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, Professional School of
            Behavioral Health Sciences tarafından sunulur.{' '}
            <strong className="text-gray-900">
              Kayıt olmak için{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              adresine gidin.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Profesyonel Diploma:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, Professional School of Behavioral Health Sciences
            tarafından sunulur.{' '}
            <strong className="text-gray-900">
              Daha fazla bilgi için{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              adresine gidin.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default tr
