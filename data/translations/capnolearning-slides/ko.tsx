import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['복부', '메스꺼움, 구토, 경련, 복부 팽만감'],
  ['자율신경·스트레스', '급성 피로, 만성 피로, 두통, 근육통, 무력감'],
  ['심혈관계', '두근거림, 빈맥, 부정맥, 협심증 유사 증상, 심전도 이상'],
  ['인지', '주의력 결핍, 학습 장애, 기억력 저하, 브레인 포그, 사고 불능'],
  ['의식', '해리, 의식 상태 변화, 어지러움, 실신, 혼란, 환각'],
  ['정서', '불안, 분노, 두려움, 공황, 공포증, 염려, 걱정, 울음, 우울한 기분'],
  ['운동', '협응력, 반응 시간, 균형 감각, 지각 판단력 저하'],
  ['수행 능력', '수면무호흡증, 불면증, 불안, 심상 연습, 집중력, 지구력, 근기능, 피로, 통증'],
  ['말초', '저림, 감각 저하, 떨림, 씰룩거림, 오한, 냉감, 발한'],
  ['심리', '성격, 자존감, 기억, 감정, 사고의 변화'],
  ['호흡기', '호흡곤란, 기도 저항, 기관지 수축, 천식 유사 증상'],
  ['감각', '시야 흐림, 소리가 멀게 느껴짐, 통증 역치 저하, 탈습관화, 입마름'],
  ['골격근', '테타니, 반사 항진, 경련, 무력감, 피로, 통증, 연하 곤란'],
  ['평활근', '뇌, 관상동맥, 기관지, 장, 안구, 내장, 태반의 혈관 수축'],
]

const ko: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: '호흡 행동',
    body: (
      <TextSlide
        title="호흡 행동"
        paragraphs={[
          '호흡은 여러분이 상상했던 것보다 훨씬 더 폭넓은 주제입니다. 예를 들어 횡격막으로 호흡하는지 여부처럼 좋거나 그다지 좋지 않은 단순한 역학의 문제만이 아닙니다. 산소를 들이마시고 이산화탄소를 내보내는 문제만도 아닙니다. 이완을 위한 느린 호흡처럼 기분을 좋게 하기 위한 호흡법에만 초점을 맞추면, 건강과 수행 능력에서 행동으로서의 호흡이 차지하는 커다란 역할을 간과하게 됩니다.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: '호흡 습관',
    body: (
      <TextSlide
        title="호흡 습관"
        italicBody
        citation="journal"
        paragraphs={[
          '우리 모두는 호흡 습관을 가지고 있으며, 그중 일부는 호흡 역학이 호흡 화학과 어긋나면서 호흡 기능을 저해할 수 있습니다. 그 영향은 생리적으로 심각할 수 있어 쇠약하게 만드는 신체 증상, 심리적 변화, 수행 능력 저하로 이어질 수 있습니다. 안타깝게도 호흡을 저해하는 습관은 좀처럼 정확히 파악되지 않고, 그 영향은 다른 원인 탓으로 잘못 돌려지며, 해결책도 원인보다는 이완 기법처럼 증상에 초점을 맞춘 처방적인 성격에 그치는 경우가 많습니다. 생리학적 원리와 행동 원리 모두의 지배를 받는 행동으로서 호흡을 이해하면 이러한 한계를 제대로 바라볼 수 있고, 호흡 행동 분석에 기반한 해결책을 제시할 수 있습니다.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: '좋은 습관, 나쁜 습관',
    body: (
      <TextSlide
        title="좋은 습관, 나쁜 습관"
        italicBody
        citation="book"
        paragraphs={[
          '호흡은 행동이며, 신체적으로뿐만 아니라 심리적으로도 동기가 부여됩니다. 이는 우리 모두가 나쁜 습관이든 좋은 습관이든 호흡 습관을 학습한다는 것을 의미합니다. 좋은 호흡은 호흡 기능을 최적화하고 산-염기 생리를 균형 있게 유지합니다. 이를 위해서는 순간순간 체내 pH를 조절하는, 혈액(및 다른 부위)의 CO₂에 대한 정밀한 반사적 조절이 필요합니다. 나쁜 호흡 습관은 이러한 생리 기능을 저해하며, 공황 발작처럼 서서히 쇠약하게 만드는 결과를 은밀하게 촉발할 수 있습니다. 좋은 호흡 습관은 이러한 생리 기능을 최적화하여, 성공적인 대중 연설처럼 즉각적으로도 장기적으로도 건강과 수행 능력을 높일 수 있습니다.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: '저하된 호흡 기능',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">저하된 호흡 기능</h2>
        <div className="space-y-4">
          <p>
            통계에 따르면 전 세계 수천만 명의 사람들이 호흡 기능을 저해하는 호흡 습관으로 인한, 깊고
            잘 이해되지 않는 증상과 기능 저하로 고통받고 있습니다.
          </p>
          <p>
            이러한 기능 저하는 주로{' '}
            <strong className="italic text-[rgb(77,0,77)]">행동성 저탄산혈증</strong>—악순환적인
            호흡 습관으로 인해 발생하는 이산화탄소(CO₂) 결핍—에서 비롯됩니다.
          </p>
          <p>
            설문 조사 데이터에 따르면 이는 미국 주요 도시 구급차 출동의 60%, 그리고 미국 인구의 최대
            25%에서 나타나는 원인 불명의 증상과 기능 저하를 설명하는 것으로 보입니다.
          </p>
          <p>
            안타깝게도 이러한 습관은 전문가들에 의해서도 좀처럼 정확히 파악되지 않으며, 그 영향은
            다른 원인 탓으로 잘못 돌려지고, 해결책도 대부분 원인보다는 증상에 초점을 맞춘 처방적인
            성격에 그칩니다.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: '행동성 저탄산혈증',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">행동성 저탄산혈증</h2>
        <p className="font-bold text-gray-900 mb-3">건강과 수행 능력에 미치는 영향</p>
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
    label: '호흡 심리생리학',
    body: (
      <TextSlide
        title="호흡 심리생리학"
        italicBody
        citation="journal"
        paragraphs={[
          '수의적 호흡과 반사적 호흡, 즉 역학과 화학의 관계는 생리 기능 자체가 지닌 심리적 본질을 이해하지 않고는 온전히 파악할 수 없습니다. 호흡은 다른 모든 행동과 마찬가지로 동기에 의해 유발되며 그 결과에 따라 변화합니다. 호흡은 자기계발이라는 명목으로 의식적으로 조작할 수 있는, 생각 없는 자동화된 생리 작용에 불과한 것이 아닙니다. 실제로는 그보다 훨씬 더 깊은 무언가입니다. 심리적 본질을 고려하지 않은 채 좋은 의도만으로 호흡 생리를 조작하는 것은 호흡이 지닌 풍부함과 복잡함을 온전히 담아내지 못합니다.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: '수의적 호흡과 반사적 호흡',
    body: (
      <TextSlide
        title="수의적 호흡과 반사적 호흡"
        italicBody
        citation="book"
        paragraphs={[
          '수의적 호흡과 반사적 호흡은 같은 것이 아닙니다. 수의적 호흡은 행동입니다. 반사적 호흡은 불수의적입니다. 호흡 습관은 그것의 계기, 동기, 심리적 결과에 따라 작동합니다. 이러한 습관이 호흡 화학과 어긋나면 문제가 생기며, 그것도 많이 생깁니다. 여러분의 습관은 여러분에게 도움이 되고 있습니까, 아니면 방해가 되고 있습니까? 그것이 여러분에게 어떤 영향을 미치고 있습니까? 이에 대해 무엇을 할 수 있습니까? 안타깝게도 수의적 호흡과 반사적 호흡이 어떻게 관련되는지에 대한 많은 오해가 있으며, 이는 어디서나 실천되고 있는 잘못된 방향의 호흡 자가 요법을 낳고 있습니다.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: '호흡 행동 분석',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">호흡 행동 분석</h2>
        <p>
          <strong className="italic text-gray-900">호흡 행동 분석</strong>은 생리학, 심리학, 기술을
          하나로 모아 좋은 호흡 습관과 나쁜 호흡 습관을 파악하고, 신체적·정신적 역량을 저해하는
          습관을 해제하는 법을 배우며, 건강과 수행 능력을 증진하는 새로운 호흡 습관을 익히기 위한
          강력한 도구를 만들어 냅니다. 호흡을 행동으로 이해함으로써 이것이 가능해집니다.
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
          <strong className="italic text-gray-900">CapnoLearning</strong>은 호흡 행동 분석의 원리와
          CO₂ 바이오피드백을 통합하여,{' '}
          <strong className="italic text-gray-900">호흡 기능에 영향을 미치는</strong> 호흡 습관을
          파악하고, 조정하고, 관리하고, 소거하고, 새롭게 익히도록 돕습니다. 호흡 기능, 행동성
          저탄산혈증, 그리고 이들이 호흡과 수행 능력 최적화에 미치는 영향을 다루는 자기 조절 호흡
          습관을 학습하기 위한 행동학적 해결책을 제공합니다.
        </p>
      </div>
    ),
  },
  education: {
    label: '교육',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">교육</h2>

        <h4 className="font-bold text-gray-900 mb-3">개인 활용</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">도서:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">PDF 버전은 CapnoGO™에 포함되어 제공됩니다.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">소프트웨어:</strong> CapnoGO™ 모듈:{' '}
            <strong className="text-gray-900">Practicums</strong>, Better Physiology Ltd에서 구매할
            수 있는 10개 모듈 중 하나입니다.{' '}
            <strong className="text-gray-900">이 모듈은 도서와 함께 사용하세요.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">학술 과정:</strong> <em>CapnoLearning®</em>,
            Professional School of Behavioral Health Sciences에서 제공하는 자동화된 온라인
            과정입니다.{' '}
            <strong className="text-gray-900">
              등록하려면{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              로 이동하세요.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">전문가 활용</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">자격 인증:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, Professional School of
            Behavioral Health Sciences에서 제공합니다.{' '}
            <strong className="text-gray-900">
              등록하려면{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              로 이동하세요.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">전문 디플로마:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, Professional School of Behavioral Health
            Sciences에서 제공합니다.{' '}
            <strong className="text-gray-900">
              자세히 알아보려면{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              로 이동하세요.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default ko
