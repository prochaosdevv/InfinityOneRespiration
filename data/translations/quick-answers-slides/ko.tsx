import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// TODO: translate. Only ids present here override the English base — see
// getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const ko: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'CapnoLearning®이란 무엇인가요?',
    paragraphs: [
      'CapnoLearning®은 호흡기 생리학, 교육용 카프노그래피, 행동과학을 하나로 통합하여 호흡을 최적화하는 호흡 행동과 습관을 학습할 수 있도록 돕는 호흡 행동분석 학습 프로그램입니다.',
    ],
  },
  capnogo: {
    question: 'CapnoGO™란 무엇인가요?',
    paragraphs: [
      'CapnoGO™는 하드웨어와 소프트웨어가 결합된 혁신적인 웨어러블 기술로, 정신적·신체적으로 다양한 생활 환경과 활동 속에서 CapnoLearning®을 가능하게 합니다. 이는 호흡 습관을 파악하고, 편집하고, 관리하고, 학습하기 위한 강력한 도구 상자를 제공하며, 건강과 수행 능력에 즉각적이고 심대하며 미묘하고 장기적이며 종종 은밀한 영향을 미치는 나쁜 습관을 버리는 것도 포함합니다.',
      'CapnoGO™는 전자 CapnoSensor가 탑재된 CapnoHeadset™, CapnoSoftware™(컴퓨터, 휴대폰, 태블릿), 그리고 (클라우드 상의) CapnoDatabase™로 구성됩니다. 단순히 호흡에 관한 흥미롭고 중요한 정보를 제공하는 데 그치지 않고, 호흡을 최적화하는 호흡 습관과 행동을 학습할 수 있는 실시간 행동 솔루션을 제공합니다.',
    ],
  },
  'who-for': {
    question: 'CapnoGO™는 누구를 위한 것인가요?',
    paragraphs: [
      'CapnoGO™는 호흡 과학에 진지한 관심을 가진 폭넓은 전문가 및 일반 사용자를 위한 개인용, 전문가용, 조직용 애플리케이션을 포함하며, 전문가와 그 고객 모두가 함께 또는 독립적으로 사용할 수 있습니다: 운동 코치, 기업 트레이너, 상담사, 응급 대응 요원, 피트니스 트레이너, 건강 교육자, 의료 전문가, 인적 서비스 제공자, 정신건강 전문가, 퍼포먼스 컨설턴트, 퍼스널 트레이너, (요가, 명상 등의) 셀프헬프 전문가, 그리고 교사가 포함됩니다.',
    ],
  },
  module: {
    question: 'CapnoGO™ 모듈이란 무엇인가요?',
    paragraphs: [
      'CapnoSoftware™는 CapnoDatabase™와 결합하여 PC, Apple 컴퓨터, 태블릿, 휴대폰에서 사용할 수 있는 12개의 포괄적이고 맞춤 설정이 가능한 소프트웨어 애플리케이션 모듈 모음으로 구성되며, 이를 통해 호흡 행동분석과 CapnoLearning® 교육을 위한 다양한 폭넓은 기능을 제공합니다.',
    ],
  },
  system: {
    question: 'CapnoSystem™이란 무엇인가요?',
    paragraphs: [
      '특정 CapnoSoftware™ 모듈 구성을 CapnoSystems™라고 합니다. 시스템은 고객이 직접 맞춤 구성하거나, 다음과 같이 사전 구성된 시스템으로 구매할 수 있습니다:',
      'CapnoGO™ Basic: $995.00 — 자기 인식(self-Awareness), 자기 탐구(self-Exploration), 자기 조절(self-Regulation, AER)을 포함하여 자신의 호흡에 관심 있는 모든 분을 위한 시스템',
      'CapnoSystem™ Advanced: $1,745.00 — 더 많은 활용성을 원하는 개인 실무자 및 사용자를 위한 시스템으로, 타인을 돕는 호흡 학습 서비스 제공도 포함',
      'CapnoSystem™ Professional System: $2,495.00 — 사람, 활동, 기술 관리가 필수적인, 호흡 학습 서비스를 제공하는 조직을 위한 시스템',
      'CapnoSystem™ Group (2 to 6 instruments): 대당 $1,745 — 훈련, 학습, 시연 세션에서 최대 6명의 고객을 동시에 관찰하기 위한 시스템',
    ],
  },
  'right-system': {
    question: '나에게 맞는 CapnoSystem™은 무엇인가요?',
    paragraphs: [
      '다음 특징이나 기능 중 해당하는 것이 있다면 CapnoSystem™ Professional을 권장합니다.',
      '• 호흡 서비스를 관리할 수 있는 종합적인 시스템이 이상적으로 들린다.',
      '• 피트니스 센터 등 사업장에서 여러 대의 기기를 사용할 계획이다.',
      '• 두 명 이상의 실무자가 CapnoGO™를 사용할 예정이다.',
      '• 현장에서도 데이터를 수집할 계획이며, 현장 외에서도 사용할 것이다.',
      '• 고객이 자신의 데이터와 리포트를 확인할 수 있도록 개별 로그인이 필요하다.',
      '• CapnoGO™ 기기를 고객에게 대여할 계획이다.',
      '• 데이터 리포트를 맞춤화하고 자동화하는 것이 중요하다.',
      '• 클라우드뿐 아니라 오프라인에서도 데이터 리포트를 생성할 수 있어야 한다.',
      '• 고객 및 트레이너를 위한 내장형 인터뷰 양식이 있으면 도움이 될 것이다.',
      '• 연구 목적으로 CapnoGO™를 사용할 예정이다.',
      '• EMG, HRV 등 다중 모달리티 작업이 우리 서비스의 기본이다.',
      '• 여러 고객과 기기를 활용한 그룹 워크가 우리의 서비스 모델에 적합하다.',
    ],
  },
  sensor: {
    question: 'CapnoSensor™란 무엇인가요?',
    paragraphs: [
      'CapnoSensor는 일회용 마이크로센서입니다. 이 CapnoSensor™는 좁고 유연한 플랫 와이어를 통해 자석으로 CapnoHeadset™에 연결되며, 필요하거나 원할 경우 몇 초 만에 교체할 수 있습니다. 기기가 보정에서 벗어났거나 CO₂ 신호가 잘못 측정되는 것 같다면, 센서를 폐기하고 새 센서로 교체하십시오.',
    ],
  },
  warranty: {
    question: 'CapnoGO™ 보증은 어떻게 되나요?',
    paragraphs: [
      '보증은 CapnoGO Headset™에 적용됩니다. 보증에는 소모품으로 간주되어 기기의 일부가 아닌 CapnoSensors™는 포함되지 않습니다.',
      '표준 CapnoGO 보증 기간은 1년이며, 부품, 인건비, 그리고 제조사인 Better Physiology Ltd.가 요구할 경우 반품 배송비를 포함합니다. 보증은 CapnoGO 발송일부터 시작됩니다.',
      '$145.00에 연장 보증 프로그램도 이용하실 수 있습니다.',
    ],
  },
  'customer-help': {
    question: '고객으로서 어떻게 도움을 받을 수 있나요?',
    paragraphs: [
      '고객님만을 위한 고객 서비스 웹사이트(www.capno.us)를 제공합니다!',
      '다국어 AI 및 뉴스 리포트부터 교육 프로그램, 개인 컨설팅 세션에 이르기까지 다양한 서비스를 이용하실 수 있습니다.',
    ],
  },
  'learn-capnolearning': {
    question: 'CapnoLearning®을 배우려면 어떻게 해야 하나요?',
    paragraphs: [
      '개인 사용자이신 경우, 도서 CapnoLearning: An Introductory Guide의 PDF 버전이 모든 고객에게 제공됩니다.',
      '호흡 서비스를 제공하는 실무자이신 경우, www.bp.edu를 방문하시거나 여기를 클릭하여 브로슈어를 확인하세요. Professional School of Behavioral Health Sciences에서 CapnoLearning® 자격 인증 프로그램을 제공합니다.',
    ],
  },
}

export default ko
