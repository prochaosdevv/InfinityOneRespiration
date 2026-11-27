import type { ContentBlocksData } from './types'

// Korean translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/ko.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const ko: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">특허 출원 중</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong>는 호흡 및 행동 관점에서 호흡 행동을
        가르치고, 배우고, 안내하고, 탐구하기 위한 웰니스 기기입니다.
      </p>
      <p>
        CapnoGO는 호흡 생리학, CO₂ 기술, 행동과학을 결합하여 사용자가 호흡과 성과를 최적화하는
        호흡 행동과 습관을 배울 수 있도록 돕습니다.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong>는 이산화탄소(CO₂) 조절에 직접적으로
        영향을 미치는 호흡 습관을 식별하고, 수정하고, 분리하고, 학습하기 위한 기술입니다. 즉,{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>입니다.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong>는 전자식 웰니스 헤드셋으로,
        CapnoSensor™, CapnoSoftware™, CapnoDatabase™와 함께 CO₂를 자기 조절하는 방법을 배우고
        호흡을 최적화하기 위한 실시간 피드백을 제공합니다.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong>는 단순히 호흡에 대한 흥미롭고
        중요한 정보를 제공하는 것 이상의 일을 합니다. 호흡을 최적화하기 위한 실시간 행동
        솔루션을 제공합니다.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">활용 분야</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO는 누구에게나 도움이 될 수 있습니다</strong>
        . 호흡 및 성과 관점에서 호흡 과학에 진지한 관심이 있는 전문 사용자와 개인 사용자 모두에게
        해당됩니다. CapnoGO™는 행동적으로 손상된 호흡으로 인한 결핍과 증상을 가진 사람들이
        건강을 개선하고 성과를 최적화하는 호흡 습관을 배우도록 돕기 위해 설계되었습니다.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO의 전문적 활용</strong>은 전문가가 고객과
        상담하는 경우로, 스포츠 코치, 기업 트레이너, 상담사, 응급 구조원, 피트니스 트레이너, 건강
        교육자, 의료 전문가, 인간 서비스 제공자, 정신 건강 전문가, 성과 컨설턴트, 개인 트레이너,
        자기계발 전문가(예: 요가, 명상), 교사와 관련이 있습니다.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO의 개인적 활용</strong>은 사용자가 자신의
        호흡을 탐구하는 경우로, 개인의 건강과 성과에 영향을 미치는 호흡 행동, 습관, 패턴을
        식별하고 배우는 데 관심이 있는 모든 사람과 관련이 있으며, 특정 결핍과 증상(예: 시험 중
        주의력 결핍)도 포함됩니다.
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>은 호흡 학습
        시스템입니다. CapnoHeadset™, CapnoSensor™, CapnoSoftware™, CapnoDatabase™로 구성되며,
        이들이 함께 호흡과 성과를 최적화하기 위한 CO₂ 자기 조절 학습을 위한 포괄적인
        CapnoLearning 커리큘럼을 사용자에게 제공합니다.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>는 전자식{' '}
        <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>와 함께{' '}
        <span className="text-red-600">제공</span>하는 혁신적인 획기적 기술(특허 출원 중)로,
        언제 어디서나 착용할 수 있으며 CO₂ 관찰, 바이오피드백, 데이터 기록(예: 운동 활동 중)을
        포함한 호흡 자기 조절을 학습할 수 있습니다.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong>는 모듈식입니다.
        PC 및 Apple 컴퓨터, 태블릿, 휴대폰에서 사용할 수 있는 10개의 특정 애플리케이션 모듈인
        CapnoModules™로 구성됩니다. 사용자는 자신의 요구에 맞게 고유한 CapnoSystem을 구성하거나
        커스터마이징할 수 있으며, 권장 System을 구매할 수도 있습니다:{' '}
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong>(개인 사용자),{' '}
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong>(게이머),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong>(1인 전문가),
        Professional(기업), <strong className="italic text-[rgb(77,0,77)]">Group</strong>(워크숍
        진행자).
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong>는 두 개의 클라우드 기반 모듈로
        구성되며, 호흡 및 관련 생리학 데이터 보고서를 생성, 편집, 관리하기 위한 두 개의
        HIPAA 준수 데이터 분석 애플리케이션(Reports 및 Management 모듈)으로 이루어져 있습니다.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong>는 멋진 디자인을
        자랑합니다. 외관과 기능 모두 퍼포먼스 학습 기기다운 제품입니다. 가볍고(28g) 착용감이
        편안합니다. 귀에 걸쳐 머리 뒤쪽을 감싸는 형태로 착용합니다.
      </p>
      <p>
        손쉽게 탈부착 가능한 <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong>
        (마이크로일렉트로닉스가 탑재된 마이크로 CO₂ 센서)에 연결되며, 코에 편안하게 고정됩니다.
        두 기기가 함께 컴퓨터, 태블릿, 휴대폰에서 실시간 표시 및 분석을 위한 데이터를
        스트리밍하며, 외부 기기와 독립적으로 데이터를 수집·저장하여 나중에 업로드할 수도
        있습니다. 이 CapnoSensor™는 좁고 유연하며 반투명한 평면 와이어를 통해 자석으로
        CapnoHeadset™에 연결되며, 필요하거나 원할 경우 몇 초 만에 교체할 수 있습니다.
      </p>
      <p>
        소모품(예: 캐뉼라)은 필요하지 않지만, CapnoSensor™는 특정 개인에게 배정하는 등 어떤
        이유로든 언제든지 교체할 수 있습니다. 이 센서들은 수동 영점 교정이 필요하지 않습니다.
        물이나 미세 입자는 전혀 문제가 되지 않습니다. CO₂ 교정은 필요하지 않으며, 의심스러운
        경우 CapnoSensor™를 교체하기만 하면 됩니다.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor는 일회용 마이크로센서입니다. 기기의 교정이 맞지 않거나 CO₂ 신호가 올바르게
        읽히지 않으면 센서를 폐기하고 다른 것으로 교체하십시오.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">개인용</h4>
          <p className="text-sm text-gray-700">
            개인용으로는 단일 센서를 무기한 사용할 수 있습니다. 70% 이소프로필 알코올로 센서를
            세척할 수 있습니다. 스프레이 병을 사용하십시오. CapnoSensor™에 동봉된 지침을
            따르십시오.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">전문가용</h4>
          <p className="text-sm text-gray-700">
            클라이언트에게 CapnoSensor™를 배정하십시오. 이것이 본인 전용임을 이해시키십시오.
            비용을 요금에 포함하거나 별도로 청구하십시오. 클라이언트에게 제공하거나 판매하십시오.
            CapnoSensor™에 동봉된 봉투에 이름을 적으십시오. 동일한 클라이언트와는 무기한 사용할
            수 있습니다. 동일한 CapnoSensor™를 여러 클라이언트와 함께 사용하지 마십시오.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        CapnoSensor™ 5개 팩을 $295.00에 구매할 수 있습니다.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong>는 PC 및 Apple 컴퓨터에서
          작동합니다. 앱 모듈은 휴대폰(Android 및 iPhone)과 태블릿(iPad 포함)에서 작동합니다.
        </p>
        <p>
          다른 곳에서 설명한 바와 같이, CapnoSoftware는 모듈식입니다. 사용자가 자신의 취향에
          맞게 커스터마이징하거나 권장 구성으로 구매할 수 있는, 호흡 학습 시스템인{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>을 구성하는 소프트웨어
          애플리케이션 <strong className="italic text-[rgb(77,0,77)]">모듈</strong>로 이루어져
          있습니다.
        </p>
        <p>
          원시 PCO₂, 카프노그램 그래픽, 호기말 CO₂(PetCO₂), 호흡수, 카프니아 지수(CO₂ 결핍
          지수), 헐떡임, 숨 참기, 중단된 호흡을 포함한 즉각적인 실시간 호흡 생리학 피드백 화면을
          다수 제공합니다.
        </p>
        <p>
          <strong className="italic text-gray-900">
            최대 6대의 독립적인 CapnoHeadsets™ 및 HRV 기기를 동시에 관리합니다
          </strong>
          (Groupwork 모듈을 사용한 그룹 작업용).{' '}
          <strong className="italic text-gray-900">
            HRV, EMG, SpO₂용 타사 웨어러블 블루투스 기기에 자동으로 연결되며,
          </strong>{' '}
          이후 해당 신호 출력을 실시간 및 기록된 CapnoGO™ 호흡 데이터와 함께 표시, 통합,
          기록합니다.
        </p>
        <p>
          <strong className="text-gray-900">도움말:</strong> 도서{' '}
          <em>CapnoLearning: An Introductory Guide</em>(Litchfield &amp; Reamer 2023)를 읽거나,
          소프트웨어 내 제공되는 다양한 비디오 튜토리얼을 시청하거나, 상세 매뉴얼을
          학습하거나, 소프트웨어 작동 및 기능에 대해 저희 AI에게 답변을 요청하거나, 저희 실시간
          상담 소프트웨어 지원 서비스를 구독하십시오.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong>는 HIPAA를 준수하는 포괄적인
        클라우드 기반 데이터베이스 시스템 두 가지(상호 배타적)로 구성됩니다:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            기본 <span className="text-[rgb(77,0,77)]">Report 모듈</span>, 용도:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• 데이터 보고서 보기</li>
            <li>• 데이터 보고서 편집</li>
            <li>• 보고서 다운로드</li>
            <li>• 데이터 보고서 인쇄</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            포괄적인 <span className="text-[rgb(77,0,77)]">Management 모듈</span>, 용도:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• 보고서 생성, 보기, 다운로드, 조합 및 인쇄</li>
            <li>• 여러 Trainer와 해당 Client 관리 및 추적</li>
            <li>• 여러 기기 및 대여 사업 세부 정보 추적</li>
            <li>• 그룹 작업 데이터 보고서</li>
            <li>• 세션 양식 작성, 저장, 업로드, 다운로드 및 인쇄</li>
            <li>• 데이터, 보고서, 양식에 접근하기 위한 독립적인 CLIENT 로그인</li>
            <li>• 데이터, 보고서, 양식에 접근하기 위한 독립적인 TRAINER 로그인</li>
            <li>• 오프라인 데이터 분석 및 보고서 작성 도구</li>
            <li>• 수많은 데이터 보고서 편집 기능</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem 옵션</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">기본 구성</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              자신의 호흡에 관심 있는 모든 사람을 위한 제품 — 호흡 자기 인식, 자기 탐구, 자기
              조절
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">
              프로 및 진지한 게이머를 위한 제품 — 성과 향상: 신체적, 인지적, 정서적
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">권장 CapnoSystem</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ 어드밴스드 시스템</p>
            <p className="text-sm">클라이언트에게 호흡 학습 서비스를 제공하는 1인 전문가를 위한 제품</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ 프로페셔널 시스템</p>
            <p className="text-sm">
              호흡 학습 서비스를 제공하며 사람, 활동, 기술을 관리하는 기업을 위한 제품
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ 그룹 시스템(2~6대)</p>
            <p className="text-sm">
              그룹 상호작용 중 여러 플레이어의 호흡 생리학을 동시에 관찰하기 위한 제품
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>참고:</strong> 언제든지 이러한 시스템 중 하나에 모듈을 추가할 수 있습니다(예:
        근육(EMG) 모듈).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">어드밴스드 또는 프로페셔널</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ 프로페셔널은 성과 컨설팅 등 호흡 서비스를 비즈니스의 필수 부분으로
        제공하는 전문가, trainer, 컨설턴트를 위한 제품입니다. 다음 특징/기능 중 몇 가지라도
        해당된다면 CapnoSystem™ 프로페셔널을 권장합니다.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          '호흡 서비스를 관리하기 위한 포괄적인 시스템이 이상적이라고 생각합니다.',
          '피트니스 센터 등 사업체에서 여러 기기를 사용할 계획입니다.',
          '두 명 이상의 전문가가 CapnoGO™를 사용할 예정입니다.',
          '현장뿐만 아니라 현장 밖에서도 데이터를 수집할 계획입니다.',
          '클라이언트가 자신의 데이터와 보고서를 보기 위해 자체 로그인이 필요합니다.',
          'CapnoGO™ 기기를 클라이언트에게 대여할 계획입니다.',
          '데이터 보고서를 사용자 지정하고 자동화하는 것이 저희에게 중요합니다.',
          '클라우드뿐만 아니라 오프라인에서도 데이터 보고서를 작성할 수 있어야 합니다.',
          '클라이언트와 trainer를 위한 내장 인터뷰 양식이 있으면 도움이 될 것입니다.',
          '연구 목적으로 CapnoGO™를 사용할 예정입니다.',
          'EMG와 HRV 등 다중 방식의 작업이 저희 서비스의 기본입니다.',
          '여러 클라이언트와 기기를 활용한 그룹 작업이 저희 서비스 모델에 적합합니다.',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">여러 기기</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        애플리케이션 모듈은 특정 기기의 구성 요소입니다. 구매 시 특정 CapnoHeadsets™에
        배정됩니다. 각 기기에는 자체 모듈 구성이 필요합니다.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">추가 기기를 구매하기로 결정한 경우</strong>, 각각에 대해{' '}
        <strong>독립적인</strong> 계정을 설정하거나 <strong>동일한</strong> 계정에 포함시키는
        것을 선택할 수 있습니다. 동일한 계정에 포함시키는 경우, 모든 기기의 데이터는 동일한
        로그인 자격 증명으로 함께 관리됩니다. 동일한 계정 내에서 여러 시스템을 구성하려면 각
        CapnoGO 기기에 최소한{' '}
        <strong className="italic">고급 기능, Clients, Management</strong>의 세 가지 모듈을
        구성하십시오.
      </p>
      <p className="text-gray-700 leading-relaxed">
        예를 들어, 한 CapnoGO 시스템에는 HRV 모듈을 추가하고 다른 시스템에는 추가하지 않은
        경우, 해당 기기를 사용할 때만 HRV 작업이 가능합니다. 예를 들어, 어드밴스드 시스템으로
        구성된 두 개의 CapnoGO™ 기기를 연결하려면 각 어드밴스드 시스템에 하나씩, 총 두 개의
        Management 모듈을 구매해야 합니다.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">제품</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports:</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>

      <p className="font-bold italic mt-6">권장 사전 구성 CapnoSystem™:</p>
      <p>System 구매 시 고급 기능 모듈이 무료로 제공됩니다.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> 어드밴스드 시스템:{' '}
          <strong className="text-black">$1,745.00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> 프로페셔널 시스템:{' '}
          <strong className="text-black">$2,495.00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> 그룹 시스템(2~6대):{' '}
          <strong className="text-black">대당 $1,745</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>개별 모듈:</span> <strong className="text-black">개당 $250.00</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">$295.00</strong> / 5개 팩
        </p>
      </div>

      <div className="mt-6">
        <p>
          연장 보증: <strong className="text-black">$145.00</strong>
        </p>
        <p>CapnoGO™와 함께 구매해야 합니다</p>
        <p>2년, 우발적 손상</p>
        <p>일회용 CapnoSensor™는 포함되지 않습니다</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">연간 구독</h2>

      <p className="font-bold">
        소프트웨어 및 클라우드 구독: <strong className="text-black">$60.00</strong>
      </p>
      <p className="italic mt-4">다음 서비스를 포함합니다:</p>
      <p>AI 지원</p>
      <p>소프트웨어 업데이트</p>
      <p>소프트웨어 수정</p>
      <p>데이터베이스 클라우드 계정</p>

      <p className="font-bold mt-6">
        실시간 기술 지원: <strong className="text-black">$195.00</strong>
      </p>
      <p className="mt-2">예약제 실시간 소프트웨어 및 앱 지원</p>
      <p>4회 예약 포함</p>
      <p>이 서비스는 호흡 상담을 포함하지 않습니다.</p>
    </div>
  ),

  'system-detail': {
    price: '가격',
    includes: '포함 사항',
  },

  'products-label': '제품',
  'annual-subscriptions-label': '연간 구독',
}

export default ko
