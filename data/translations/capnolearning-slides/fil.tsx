import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Abdominal', 'pagduduwal, pagsusuka, pamumulikat, pamamaga'],
  ['Awtonomiko-stress', 'matinding pagkapagod, malalang pagkapagod, sakit ng ulo, sakit ng kalamnan, kahinaan'],
  ['Cardiovascular', 'palpitations, mabilis na tibok ng puso, arrhythmia, sintomas ng angina, abnormalidad sa ECG'],
  ['Kognitibo', 'kakulangan sa atensyon, kahirapan sa pag-aaral, mahinang memorya, brain fog, kawalan ng kakayahang mag-isip'],
  ['Kamalayan', 'dissociation, pagbabago ng estado, pagkahilo, pagkahimatay, pagkalito, guni-guni'],
  ['Emosyonal', 'pagkabalisa, galit, takot, panic, phobia, pangamba, pag-aalala, pag-iyak, mababang mood'],
  ['Kilos', 'nabawasang koordinasyon, reaction time, balanse, perceptual judgment'],
  ['Performance', 'sleep apnea, insomnia, pagkabalisa, mental rehearsal, konsentrasyon, tatag, function ng kalamnan, pagkapagod, sakit'],
  ['Peripheral', 'pangingimay, pamamanhid, panginginig, pagkusot-kusot ng kalamnan, panlalamig, lamig, pagpapawis'],
  ['Sikolohikal', 'pagbabago sa personalidad, self-esteem, memorya, emosyon, pag-iisip'],
  ['Respiratoryo', 'kakapusan sa paghinga, resistensya ng daanan ng hangin, pagpiga ng bronchial, sintomas ng hika'],
  ['Sensory', 'malabong paningin, tila malayo ang tunog, nabawasang pain threshold, dishabituation, tuyong bibig'],
  ['Kalamnang Skeletal', 'tetany, hyperreflexia, pangingisay, kahinaan, pagkapagod, sakit, kahirapan sa paglunok'],
  ['Makinis na Kalamnan', 'vasoconstriction sa cerebral, coronary, bronchial, bituka, mata, splanchnic, at placental'],
]

const fil: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Pag-uugali sa Paghinga',
    body: (
      <TextSlide
        title="Pag-uugali sa Paghinga"
        paragraphs={[
          'Ang paghinga ay isang paksang mas malawak kaysa sa maaaring maisip mo. Higit pa ito sa simpleng mekanika, na maaaring maganda o hindi gaanong maganda, hal., paghinga gamit ang diaphragm o hindi. Higit pa rin ito sa pagpasok ng oxygen at paglabas ng carbon dioxide. Ang pagtutok lamang sa mga teknik ng paghinga para makaramdam ng ginhawa, hal., mabagal na paghinga para sa relaxation, ay hindi nakikita ang napakalaking papel ng paghinga bilang pag-uugali sa kalusugan at performance.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Mga Ugali sa Paghinga',
    body: (
      <TextSlide
        title="Mga Ugali sa Paghinga"
        italicBody
        citation="journal"
        paragraphs={[
          'Lahat tayo ay may mga ugali sa paghinga, kung saan ang ilan sa mga ito ay maaaring makasira sa respirasyon, kung saan ang mekanika ng paghinga ay nawawalan na ng pagkakatugma sa kimika ng respirasyon. Malalim ang epekto nito sa physiology, na nagdudulot ng nakakapanghinang mga sintomas pisikal, pagbabago sa sikolohiya, at kakulangan sa performance. Sa kasamaang-palad, ang mga ugaling nakakasira sa respirasyon ay bihirang matukoy, ang mga epekto nito ay maling iniuugnay sa ibang dahilan, at ang mga solusyon dito ay prescriptive ang katangian, kung saan nakatuon ito sa mga sintomas sa halip na sa mga sanhi, hal., mga teknik sa relaxation. Ang pag-unawa sa paghinga bilang pag-uugali na pinamamahalaan ng mga prinsipyong physiological at behavioral ay naglalagay sa mga kakulangang ito sa tamang perspektibo at nag-aalok ng mga solusyon batay sa breathing behavior analysis.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Magandang Ugali, Masamang Ugali',
    body: (
      <TextSlide
        title="Magandang Ugali, Masamang Ugali"
        italicBody
        citation="book"
        paragraphs={[
          'Ang paghinga ay pag-uugali at pinapatakbo ng sikolohiya, hindi lamang ng pisikal na aspeto. Ibig sabihin, lahat tayo ay natututo ng mga ugali sa paghinga, masama man o mabuti. Ang mabuting paghinga ay nag-o-optimize sa respirasyon at nagpapabalanse sa acid-base physiology. Nangangailangan ito ng eksaktong reflex management ng CO₂ sa dugo (at sa ibang bahagi ng katawan) na kumokontrol sa pH ng katawan sa bawat sandali. Ang masamang ugali sa paghinga ay nakakasira sa physiology na ito at maaaring magdulot ng palihim na nakakapanghinang resulta, hal., isang panic attack. Ang mabuting ugali sa paghinga naman ay maaaring mag-optimize sa physiology na ito at magpahusay sa kalusugan at performance, kaagad man o sa mahabang panahon, hal., isang matagumpay na public presentation.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Nasisirang Respirasyon',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Nasisirang Respirasyon</h2>
        <div className="space-y-4">
          <p>
            Iminumungkahi ng mga istatistika na sampu-sampung milyong tao sa buong mundo ang
            dumaranas ng malalim at hindi gaanong nauunawaang mga sintomas at kakulangan mula sa
            mga ugali sa paghinga na nakakasira sa respirasyon.
          </p>
          <p>
            Ang pagkasirang ito ay pangunahing resulta ng{' '}
            <strong className="italic text-[rgb(77,0,77)]">hipocapniyang pag-uugali</strong>, isang
            kakulangan sa carbon dioxide (CO₂) na dulot ng mga ugali sa paghinga na parang
            bisyosong siklo.
          </p>
          <p>
            Iminumungkahi ng datos mula sa mga survey na ito ang sanhi ng 60% ng mga pagtawag sa
            ambulansya sa mga pangunahing lungsod ng USA at ng hindi maipaliwanag na mga sintomas
            at kakulangan sa halos 25% ng populasyon ng USA.
          </p>
          <p>
            Sa kasamaang-palad, bihirang matukoy ng mga practitioner ang mga ugaling ito, ang mga
            epekto nito ay maling iniuugnay sa ibang sanhi, at ang mga solusyon dito ay
            kadalasang prescriptive ang katangian, na nakatuon sa mga sintomas sa halip na sa mga
            sanhi.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Hipocapniyang Pag-uugali',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Hipocapniyang Pag-uugali</h2>
        <p className="font-bold text-gray-900 mb-3">Mga Epekto sa Kalusugan at Performance</p>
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
    label: 'Sikopisyolohiya ng Paghinga',
    body: (
      <TextSlide
        title="Sikopisyolohiya ng Paghinga"
        italicBody
        citation="journal"
        paragraphs={[
          'Ang relasyon sa pagitan ng paghinga at respirasyon, mekanika at kimika, ay hindi lubos na mauunawaan nang hindi naiintindihan ang sikolohikal na katangian ng physiology mismo. Ang paghinga, tulad ng ibang pag-uugali, ay may motibasyon at nagbabago batay sa mga resulta nito. Ang paghinga ay hindi lamang basta-bastang automation ng physiology na maaaring bahaging kontrolin nang sinasadya sa ngalan ng self-help. Higit pa ito rito. Ang basta pagbabago sa physiology ng paghinga para sa mabuting layunin, nang hindi isinasaalang-alang ang sikolohikal na katangian nito, ay hindi ganap na kumikilala sa kayamanan at pagkakumplikado ng paghinga.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Paghinga at Respirasyon',
    body: (
      <TextSlide
        title="Paghinga at Respirasyon"
        italicBody
        citation="book"
        paragraphs={[
          'Ang paghinga at ang respirasyon ay hindi pareho. Ang paghinga ay pag-uugali. Ang respirasyon ay reflexive. Ang mga ugali sa paghinga ay gumagana batay sa kanilang mga trigger, motibasyon, at sikolohikal na resulta. Kapag ang mga ugaling ito ay hindi naaayon sa kimika ng respirasyon, magkakaroon ng problema - marami nito. Nakatutulong ba sa iyo ang iyong mga ugali, o laban ito sa iyo? Paano ka naaapektuhan nito? Ano ang magagawa mo tungkol dito? Sa kasamaang-palad, maraming maling pagkaunawa tungkol sa relasyon ng paghinga at respirasyon na nagbubunga ng maling patnubay sa mga self-help na teknik sa paghinga na ginagawa saanman.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Pagsusuri sa Pag-uugali sa Paghinga',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Pagsusuri sa Pag-uugali sa Paghinga</h2>
        <p>
          Pinagsasama ng <strong className="italic text-gray-900">pagsusuri sa pag-uugali sa paghinga</strong>{' '}
          ang physiology, sikolohiya, at teknolohiya upang lumikha ng makapangyarihang mga
          kasangkapan para sa pagtukoy ng magandang at masamang ugali sa paghinga, para sa
          pagkatuto na tigilan ang mga ugaling nakakasira sa pisikal at mental na kakayahan, at
          para sa pagkatuto ng mga bagong ugali sa paghinga na nagtataguyod ng kalusugan at
          performance. Ginagawa itong posible ng pag-unawa sa paghinga bilang pag-uugali.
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
          Ang <strong className="italic text-gray-900">CapnoLearning</strong> ay pinagsasama ang
          mga prinsipyo ng breathing behavior analysis sa CO₂ biofeedback upang tukuyin, i-edit,
          pamahalaan, tigilan, at matutuhan ang mga ugali sa paghinga na{' '}
          <strong className="italic text-gray-900">nakaaapekto sa respirasyon</strong>. Nag-aalok
          ito ng mga behavioral na solusyon para sa pagkatuto ng mga self-regulation na ugali sa
          paghinga na tumutugon sa respirasyon, hipocapniyang pag-uugali, at sa kanilang mga
          epekto sa pag-optimize ng respirasyon at performance.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Edukasyon',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Edukasyon</h2>

        <h4 className="font-bold text-gray-900 mb-3">Personal na Aplikasyon</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Aklat:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">Kasama ang bersyong PDF sa CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Software:</strong> CapnoGO™ Module:{' '}
            <strong className="text-gray-900">Practicums</strong>, isa sa 10 modules na available
            para bilhin mula sa Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Gamitin ang Module kasabay ng aklat.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Kursong Akademiko:</strong>{' '}
            <em>CapnoLearning®</em>, isang automated online course na inaalok ng Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Pumunta sa{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              para magrehistro.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Propesyonal na Aplikasyon</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Sertipikasyon:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, inaalok ng Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Pumunta sa{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              para magrehistro.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Propesyonal na Diploma:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, inaalok ng Professional School of Behavioral
            Health Sciences.{' '}
            <strong className="text-gray-900">
              Pumunta sa{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              para malaman pa.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default fil
