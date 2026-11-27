import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Perut', 'mual, muntah, kram, kembung'],
  ['Otonom-stres', 'kelelahan akut, kelelahan kronis, sakit kepala, nyeri otot, lemas'],
  ['Kardiovaskular', 'jantung berdebar, takikardia, aritmia, gejala mirip angina, kelainan EKG'],
  ['Kognitif', 'defisit perhatian, kesulitan belajar, daya ingat buruk, kabut otak, sulit berpikir'],
  ['Kesadaran', 'disosiasi, perubahan kondisi kesadaran, pusing, pingsan, kebingungan, halusinasi'],
  ['Emosional', 'kecemasan, kemarahan, ketakutan, panik, fobia, kekhawatiran, kegelisahan, mudah menangis, suasana hati buruk'],
  ['Gerakan', 'koordinasi menurun, waktu reaksi melambat, keseimbangan terganggu, penilaian persepsi menurun'],
  ['Performa', 'apnea tidur, insomnia, kecemasan, kemampuan berlatih mental, fokus, daya tahan, fungsi otot, kelelahan, nyeri'],
  ['Perifer', 'kesemutan, mati rasa, gemetar, kedutan, menggigil, kedinginan, berkeringat'],
  ['Psikologis', 'perubahan kepribadian, harga diri, ingatan, emosi, pikiran'],
  ['Pernapasan', 'sesak napas, resistensi saluran napas meningkat, penyempitan bronkus, gejala mirip asma'],
  ['Sensorik', 'penglihatan kabur, suara terdengar jauh, ambang nyeri menurun, disabituasi, mulut kering'],
  ['Otot rangka', 'tetani, hiperrefleksia, kejang otot, lemas, kelelahan, nyeri, kesulitan menelan'],
  ['Otot polos', 'vasokonstriksi otak, koroner, bronkus, usus, mata, organ dalam, dan plasenta'],
]

const id: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Perilaku Pernapasan',
    body: (
      <TextSlide
        title="Perilaku Pernapasan"
        paragraphs={[
          'Pernapasan adalah topik yang jauh lebih luas daripada yang pernah Anda bayangkan. Ini jauh lebih dari sekadar mekanika sederhana, yang bisa baik atau kurang baik, misalnya bernapas menggunakan diafragma atau tidak. Ini juga jauh lebih dari sekadar oksigen masuk dan karbon dioksida keluar. Berfokus hanya pada teknik pernapasan untuk merasa lebih baik, misalnya bernapas perlahan untuk relaksasi, mengabaikan peran besar pernapasan sebagai perilaku dalam kesehatan dan performa.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Kebiasaan Pernapasan',
    body: (
      <TextSlide
        title="Kebiasaan Pernapasan"
        italicBody
        citation="journal"
        paragraphs={[
          'Kita semua memiliki kebiasaan pernapasan, dan beberapa di antaranya dapat mengganggu fungsi pernapasan, ketika mekanika pernapasan menjadi tidak selaras dengan kimia pernapasan. Dampaknya terhadap fisiologi bisa sangat besar, menyebabkan gejala fisik yang melemahkan, perubahan psikologis, dan penurunan performa. Sayangnya, kebiasaan yang mengganggu pernapasan jarang teridentifikasi, dampaknya sering keliru dikaitkan dengan penyebab lain, dan solusinya cenderung bersifat preskriptif dengan fokus pada gejala alih-alih penyebabnya, misalnya teknik relaksasi. Memahami pernapasan sebagai perilaku yang diatur oleh prinsip fisiologis maupun perilaku memberikan perspektif yang tepat atas kekurangan ini dan menawarkan solusi berdasarkan analisis perilaku pernapasan.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Kebiasaan Baik, Buruk',
    body: (
      <TextSlide
        title="Kebiasaan Baik, Buruk"
        italicBody
        citation="book"
        paragraphs={[
          'Pernapasan adalah perilaku dan didorong secara psikologis, bukan hanya secara fisik. Ini berarti kita semua mempelajari kebiasaan pernapasan, baik yang buruk maupun yang baik. Pernapasan yang baik mengoptimalkan fungsi pernapasan dan menyeimbangkan fisiologi asam-basa. Ini memerlukan pengelolaan refleks yang presisi terhadap CO₂ dalam darah (dan di tempat lain) yang mengatur pH tubuh dari waktu ke waktu. Kebiasaan pernapasan yang buruk mengganggu fisiologi ini dan dapat memicu dampak yang melemahkan secara diam-diam, misalnya serangan panik. Kebiasaan pernapasan yang baik dapat mengoptimalkan fisiologi ini serta meningkatkan kesehatan dan performa, baik secara langsung maupun jangka panjang, misalnya presentasi publik yang sukses.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Pernapasan yang Terganggu',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Pernapasan yang Terganggu</h2>
        <div className="space-y-4">
          <p>
            Statistik menunjukkan bahwa puluhan juta orang di seluruh dunia mengalami gejala dan defisit yang
            mendalam dan sering disalahpahami akibat kebiasaan pernapasan yang mengganggu fungsi pernapasan.
          </p>
          <p>
            Gangguan ini terutama disebabkan oleh{' '}
            <strong className="italic text-[rgb(77,0,77)]">hipokapnia perilaku</strong>, yaitu defisit
            karbon dioksida (CO₂) yang disebabkan oleh kebiasaan pernapasan yang membentuk lingkaran setan.
          </p>
          <p>
            Data survei menunjukkan bahwa hal ini menyumbang 60% panggilan ambulans di kota-kota besar AS dan
            gejala serta defisit yang tidak dapat dijelaskan pada hingga 25% populasi AS.
          </p>
          <p>
            Sayangnya, kebiasaan ini jarang teridentifikasi oleh praktisi, dampaknya sering keliru dikaitkan
            dengan penyebab lain, dan solusinya sebagian besar bersifat preskriptif, berfokus pada gejala
            alih-alih penyebabnya.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Hipokapnia Perilaku',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Hipokapnia Perilaku</h2>
        <p className="font-bold text-gray-900 mb-3">Dampak terhadap Kesehatan dan Performa</p>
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
    label: 'Psikofisiologi Pernapasan',
    body: (
      <TextSlide
        title="Psikofisiologi Pernapasan"
        italicBody
        citation="journal"
        paragraphs={[
          'Hubungan antara pernapasan sadar dan respirasi refleks, antara mekanika dan kimia, tidak dapat sepenuhnya dipahami tanpa memahami sifat psikologis dari fisiologi itu sendiri. Pernapasan, seperti perilaku lainnya, dimotivasi dan berubah sesuai hasilnya. Pernapasan bukan sekadar otomatisasi fisiologi tanpa pikiran yang dapat dimanipulasi secara sadar demi kepentingan pengembangan diri. Sesungguhnya, ia jauh lebih dari itu. Sekadar memanipulasi fisiologi pernapasan dengan niat baik, tanpa mempertimbangkan sifat psikologisnya, tidak dapat sepenuhnya menghargai kekayaan dan kompleksitas pernapasan.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Pernapasan Sadar & Respirasi Refleks',
    body: (
      <TextSlide
        title="Pernapasan Sadar & Respirasi Refleks"
        italicBody
        citation="book"
        paragraphs={[
          'Pernapasan sadar dan respirasi refleks bukanlah hal yang sama. Pernapasan sadar adalah perilaku. Respirasi refleks bersifat reflektif. Kebiasaan pernapasan beroperasi berdasarkan pemicu, motivasi, dan hasil psikologisnya. Ketika kebiasaan ini tidak selaras dengan kimia pernapasan, muncullah masalah - dan cukup banyak. Apakah kebiasaan Anda bekerja untuk Anda, atau justru melawan Anda? Bagaimana pengaruhnya terhadap Anda? Apa yang bisa Anda lakukan mengenai hal itu? Sayangnya, ada banyak kesalahpahaman tentang bagaimana pernapasan sadar dan respirasi refleks saling berhubungan, yang menimbulkan teknik pengembangan diri pernapasan yang keliru dan dipraktikkan di mana-mana.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Analisis Perilaku Pernapasan',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Analisis Perilaku Pernapasan</h2>
        <p>
          <strong className="italic text-gray-900">Analisis perilaku pernapasan</strong> menggabungkan
          fisiologi, psikologi, dan teknologi untuk menciptakan alat yang ampuh guna mengidentifikasi
          kebiasaan pernapasan baik dan buruk, mempelajari cara melepaskan kebiasaan yang mengganggu
          kemampuan fisik dan mental, serta mempelajari kebiasaan pernapasan baru yang mendukung kesehatan
          dan performa. Memahami pernapasan sebagai perilaku membuat semua ini menjadi mungkin.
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
          <strong className="italic text-gray-900">CapnoLearning</strong> mengintegrasikan prinsip-prinsip
          analisis perilaku pernapasan dengan biofeedback CO₂ untuk mengidentifikasi, menyesuaikan,
          mengelola, melepaskan, dan mempelajari kebiasaan pernapasan yang{' '}
          <strong className="italic text-gray-900">memengaruhi pernapasan</strong>. Ia menawarkan solusi
          perilaku untuk mempelajari kebiasaan pernapasan swaregulasi yang mengatasi pernapasan, hipokapnia
          perilaku, dan dampaknya terhadap optimalisasi pernapasan serta performa.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Edukasi',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Edukasi</h2>

        <h4 className="font-bold text-gray-900 mb-3">Aplikasi Pribadi</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Buku:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">Versi PDF disertakan dengan CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Perangkat lunak:</strong> Modul CapnoGO™:{' '}
            <strong className="text-gray-900">Practicums</strong>, salah satu dari 10 modul yang tersedia
            untuk dibeli dari Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Gunakan Modul ini bersamaan dengan buku.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Kursus akademik:</strong>{' '}
            <em>CapnoLearning®</em>, kursus daring otomatis yang ditawarkan oleh Professional School of
            Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Kunjungi{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              untuk mendaftar.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Aplikasi Profesional</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Sertifikasi:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, ditawarkan oleh Professional School of
            Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Kunjungi{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              untuk mendaftar.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Diploma profesional:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, ditawarkan oleh Professional School of Behavioral Health
            Sciences.{' '}
            <strong className="text-gray-900">
              Kunjungi{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              untuk informasi lebih lanjut.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default id
