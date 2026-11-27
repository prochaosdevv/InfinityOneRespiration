import type { SlideData } from '../slides'

// Korean slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const ko: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p><strong className="text-brand">CapnoHeadset™</strong>는 멋진 디자인을 자랑합니다. 외관과 기능 모두 퍼포먼스 학습 기기다운 제품입니다. 가볍고(28g) 착용감이 편안합니다. 귀에 걸쳐 머리 뒤쪽을 감싸는 형태로 착용합니다.</p>
        <p>손쉽게 탈부착 가능한 <strong className="text-brand">CapnoSensor™</strong>(마이크로일렉트로닉스가 탑재된 마이크로 CO₂ 센서)에 연결되며, 코에 편안하게 고정됩니다. 두 기기가 함께 컴퓨터, 태블릿, 휴대폰에서 실시간 표시 및 분석을 위한 데이터를 스트리밍하며, <em><strong>외부 기기와 독립적으로 데이터를 수집·저장하여 나중에 업로드할 수도 있습니다.</strong></em> 이 CapnoSensor™는 좁고 유연하며 반투명한 평면 와이어를 통해 자석으로 CapnoHeadset™에 연결되며, 필요하거나 원할 경우 몇 초 만에 교체할 수 있습니다.</p>
        <p>소모품(예: 캐뉼라)은 필요하지 않지만, CapnoSensor™는 특정 개인에게 배정하는 등 어떤 이유로든 언제든지 교체할 수 있습니다. 이 센서들은 수동 영점 교정이 필요하지 않습니다. 물이나 미세 입자는 전혀 문제가 되지 않습니다. CO₂ 교정은 필요하지 않으며, 의심스러운 경우 CapnoSensor™를 교체하기만 하면 됩니다.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™는 PC 및 Apple 컴퓨터에서 작동합니다. 앱 모듈은 휴대폰(Android 및 iPhone)과 태블릿(iPad 포함)에서 작동합니다.</p>
        <p>다른 곳에서 설명한 바와 같이, CapnoSoftware는 모듈식입니다. 사용자가 자신의 취향에 맞게 커스터마이징하거나 권장 구성으로 구매할 수 있는, 호흡 학습 시스템인 <strong className="text-brand">CapnoSystem</strong>을 구성하는 소프트웨어 애플리케이션 <strong className="text-brand">모듈</strong>로 이루어져 있습니다.</p>
        <p>원시 PCO₂, 카프노그램 그래픽, 호기말 CO₂(PetCO₂), 호흡수, 카프니아 지수(CO₂ 결핍 지수), 헐떡임, 숨 참기, 중단된 호흡을 포함한 즉각적인 실시간 호흡 생리학 피드백 화면을 다수 제공합니다.</p>
        <p><em><strong>최대 6대의 독립적인 CapnoHeadset™ 및 HRV 기기를 동시에 관리합니다</strong></em>（Groupwork 모듈을 사용한 그룹 작업용）.</p>
        <p><em><strong>HRV, EMG, SpO₂용 타사 웨어러블 블루투스 기기에 자동으로 연결되며</strong></em>, 이후 해당 신호 출력을 실시간 및 기록된 CapnoGO™ 호흡 데이터와 함께 표시, 통합, 기록합니다.</p>
        <p><strong>도움말:</strong> 도서 <em>CapnoLearning: An Introductory Guide</em>（Litchfield &amp; Reamer 2023）를 읽거나, 소프트웨어 내 제공되는 다양한 비디오 튜토리얼을 시청하거나, 상세 매뉴얼을 학습하거나, 소프트웨어 작동 및 기능에 대해 저희 AI에게 답변을 요청하거나, 저희 실시간 상담 소프트웨어 지원 서비스를 구독하십시오.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoDatabase™는 HIPAA를 준수하는 포괄적인 클라우드 기반 데이터베이스 시스템 두 가지（상호 배타적）로 구성됩니다:</p>
        <p><strong>(1) 기본 Report 모듈, 용도:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>데이터 보고서 보기</li>
          <li>데이터 보고서 편집</li>
          <li>보고서 다운로드</li>
          <li>데이터 보고서 인쇄</li>
        </ul>
        <p><strong>(2) 포괄적인 Management 모듈, 용도:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>보고서 생성, 보기, 다운로드, 조합 및 인쇄</li>
          <li>여러 Trainer와 해당 Client 관리 및 추적</li>
          <li>여러 기기 및 대여 사업 세부 정보 추적</li>
          <li>그룹 작업 데이터 보고서</li>
          <li>세션 양식 작성, 저장, 업로드, 다운로드 및 인쇄</li>
          <li>데이터, 보고서, 양식에 접근하기 위한 독립적인 CLIENT 로그인</li>
          <li>데이터, 보고서, 양식에 접근하기 위한 독립적인 TRAINER 로그인</li>
          <li>오프라인 데이터 분석 및 보고서 작성 도구</li>
          <li>수많은 데이터 보고서 편집 기능</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: '기본 모듈',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">PC 및 Apple용 소프트웨어를 포함하며, 모든 CapnoSystem에 기본 제공됩니다.</p>
        <p>기본 모듈에는 호흡 테스트 프로토콜, 과제 챌린지, 실시간 신호 및 기록 표시, 표시 관리 도구, 화면 관리 도구, 신호 관리 도구, 호흡 템플릿 훈련, 바이오피드백 훈련 화면, 화면·그래프 이미지 캡처(스냅샷), 실시간 세션 중 텍스트 메모 작성, 실시간 세션 중 음성 메모 작성, 데스크톱 폴더에 메모 및 스냅샷 저장(데이터 기록과 독립적), 청각 피드백, 언어 피드백, 백그라운드 모니터링(예: 컴퓨터 작업 중), 신호 임계값 관리, 실시간 그래프 주석, 타사 블루투스 SpO₂ 센서 통합, 기록된 세션 내 여러 데이터 레코드 생성, 그리고 신호 고정, 절대 시간 대 시계 시간의 X축, 글꼴 크기 조정, PetCO₂와 예상 PaCO₂ 간 전환 등 다양한 화면 및 표시 기능이 포함됩니다.</p>
      </div>
    ),
  },
  13: {
    title: '고급 기능 모듈',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">다른 사용자와의 테더링을 포함하여 다양한 유용한 기능이 포함되어 있습니다.</p>
        <p>기본 모듈의 표준 기능 외에도, 고급 기능 모듈은 다양한 추가 소프트웨어 기능을 제공합니다. 실시간 신호 화면에 동반 기록 그래프 추가(예: 분당 호흡수 및 카프니아 지수), 동일 그래프 상 여러 신호 중첩(예: PCO₂와 HRV), 예상 동맥 PetCO₂(PaCO₂) 바이오피드백, 대체 시각적 바이오피드백 옵션(신호·배경 색상 변경), 자동화된 과제 시퀀스 생성/저장(예: 기준선, 스트레스 요인, 회복), 실시간 그래프 위 평균값 또는 중앙값의 다중 디지털 표시(이름 표시줄), 실시간 그래프 위 관련 신호 값의 디지털 표시(예: 분당 호흡수, 코롤러리 표시줄), "화면 지우기" 옵션, 대체 신호 측정 단위(mmHg, kPa, %), Y축 위치 지정(그래프 좌측 또는 우측), 그래프의 격자선 표시(예/아니오), 신호 표시 옵션(예: 선, 막대), 신호 색상 지정, 신호 숨김 제어(켜기, 끄기), 임계값 표시 옵션(예: 색상 및 배경), 대체 기본 초기 화면 옵션 저장, <strong>그리고 다른 CapnoGO™ 소유자와의 테더링</strong>, 즉 클라이언트 기기에서 발생한 데이터를 전문가의 클라우드 계정에 저장하는 기능이 포함됩니다.</p>
        <p className="italic font-semibold">테더링이란 여러분의 CapnoGO™를 다른 사람의 CapnoGO™와 연결하는 것을 의미합니다. Clients 모듈이 필요합니다.</p>
      </div>
    ),
  },
  14: {
    title: '휴대폰 모듈',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">현장에서 CapnoLearning을 실천하세요.</p>
        <p>많은 사용자가 컴퓨터보다 태블릿과 휴대폰에서 작업하는 것을 선호합니다. 컴퓨터에서 작업하는 것은 불편하거나 심지어 불가능할 수도 있습니다. 모바일 앱은 Apple App Store 또는 Play Store에서 다운로드하여 Android와 iPhone 모두에서 작동합니다. 데이터는 Report 모듈 또는 Management 모듈에 저장됩니다.</p>
        <p>휴대폰 모듈의 실시간 모니터링, 바이오피드백, 데이터 기록에는 원시 PCO₂(카프노그램), PetCO₂, 카프니아 지수, 분당 호흡수, 그리고 타사 SpO₂ 및 HRV 생리학 데이터<b>（HRV 모듈에서만）</b>가 포함됩니다.
        </p>
        <p>
           앱 기능으로는 호흡 템플릿 훈련, 테스트 프로토콜(예: 호흡수), 과제 챌린지 옵션, 텍스트·음성 메모 작성, 화면 캡처(스냅샷), 신호 및 임계값 제어(예: 고정 기능), 언어 피드백 설정, 디지털 판독값(예: SpO₂), Client 및 Trainer 선택(Client 및 Trainer 모듈에서만), CapnoHeadset™에서 데이터 업로드 기능이 있습니다.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Clients 모듈',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">클라이언트 데이터, 텍스트 메모, 음성 메모, 스냅샷을 수집합니다. 보고서를 작성합니다.</p>
        <p>호흡 평가 및 학습 서비스를 제공하는 전문가는 필연적으로 특정 클라이언트（또는 다른 사용자의 경우 가족, 친구, 동료）를 위한 세션 데이터를 수집하고 세션 보고서를 생성하고자 할 것입니다. 이 모듈은 이러한 기능을 제공합니다. 이것이 없으면 단일 이름（Self）으로만 데이터를 기록하고 정보를 저장할 수 있습니다.</p>
        <p>Client 프로필을 생성·편집하고, 원시 데이터, 세션 메모, 화면 스냅샷, 음성 메모를 CapnoDatabase™ Report 모듈에 저장할 수 있습니다. 실시간 화면 진입 전 또는 후에 기존 Client를 선택하거나 새로 생성할 수 있습니다. 또한 Client에게 고유한 데이터베이스 로그인을 제공하여 자신의 데이터와 보고서를 볼 수 있도록 할 수도 있습니다.</p>
      </div>
    ),
  },
  16: {
    title: 'E-sports 모듈',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">게임 중 실패와 성공의 순간에 호흡（CO₂）을 추적합니다. 반응 시간, 주의 시간, 정확도를 기록합니다.</p>
        <p>이 모듈은 CapnoLearning®을 <em>리그 오브 레전드</em>, <em>카운터-스트라이크 2</em>, <em>도타 2</em>를 포함한 프로 e스포츠 게임과 통합합니다. 이 모듈은 게임 중 CO₂를 실시간으로 추적하고, 점수 손실 등（특정 이벤트）으로 인해 유발되어 호흡을 심각하게 저해하는 호흡 습관—즉 저탄산증을 유발하는 과호흡—을 식별합니다.</p>
        <p>구체적으로, 게임의 중요한 순간에 저탄산증이 반응 시간, 주의 시간, 정확도에 미치는 영향을 측정합니다. 이후 게이머에게 역기능적인 습관을 해제하고, 습관 유발 요인을 비활성화하며, 호흡을 최적화하고 성과를 향상시키는 새로운 습관을 확립하는 방법을 배울 수 있는 도구와 자동화된 연습을 제공합니다.</p>
        <p>위에 나열된 성과 측정 외에도, 단기 기억력과 전략적 의사 결정을 개선하고, 성과 불안 및 저탄산증으로 유발되는 분노와 같은 기타 저해 감정을 줄이는 데 도움이 될 수 있습니다.</p>
        <p className="font-semibold italic text-gray-600">참고: CapnoGO™ E-sports 시스템에는 기본 모듈의 잠금 버전도 포함되어 있습니다. 추가 모듈을 사용하려면 잠금 해제된 기본 모듈（$250.00）을 구매해야 합니다.</p>
      </div>
    ),
  },
  17: {
    title: 'Groupwork 모듈',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">워크숍 환경에서 HRV를 포함하여 최대 6대의 CapnoGO 기기를 동시에 사용할 수 있습니다.</p>
        <p>많은 전문가가 그룹 환경에서 클라이언트와 함께 작업합니다. 일부 그룹에서는 구성원들이 서로 자신의 개인적인 호흡 생리학을 공유하며, 전문가의 지도 아래 서로에게서 배웁니다（예: 임산부）. 다른 그룹에서는 전문가가 동일한 도전에 직면하거나 동일한 활동을 수행하는 구성원의 생리학을 모니터링합니다（예: 응급 구조원과 운동선수）. 이 모듈을 통해 최대 6명의 대상자를 동시에 실시간으로 호흡 행동과 HRV를 관찰할 수 있습니다. 디지털 및 그래픽 형식의 독특한 그룹 작업 보고서는 CapnoDatabase™（Management 모듈）에서 확인할 수 있습니다.</p>
        <p className="italic font-semibold">이 모듈에는 Clients 및 Management 모듈이 필요합니다.</p>
      </div>
    ),
  },
  18: {
    title: 'HRV 모듈',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">CapnoSoftware와 휴대폰 모듈을 타사 HRV 기기에 연결하세요. 실시간 HRV를 실시간 호흡 생리학 및 데이터 보고서와 통합합니다.</p>
        <p>전 세계 사람들이 스트레스 및 감정 관리를 위해 호흡 훈련이 중요한 부분을 차지하는 HRV 훈련을 하고 있습니다. HRV 모듈은 타사 블루투스 센서 제조업체（예: Amazon에서 구매 가능한 Polar 밴드）로부터 ECG 또는 PPG 데이터를 가져와 CapnoSoftware™의 기능을 확장하여 CapnoLearning®과 결합된 포괄적인 HRV 바이오피드백 훈련을 제공합니다.</p>
        <p>컴퓨터, 태블릿, 휴대폰에서 PCO₂ 모니터링과 HRV 훈련의 개인적·전문적 응용을 통합합니다. 그래프에는 실시간 박동 간 심박수, 호흡성 동성 부정맥（RSA）진폭, 신호 기록（평균값 또는 중앙값의 실시간 스트리밍）, R-R 간격 시간（타코그램）, FFT 그래픽（스펙트럼 분석）, 개별 주파수 대역（VLF, LF, HF）, 그리고 활성화, 부교감신경 긴장도, 부교감신경 예비력 지수가 포함됩니다.</p>
        <p>화면에는 이러한 동일 신호에 대한 여러 그래프가 원시 PCO₂ 및 PetCO₂와 같은 호흡 생리학과 함께 포함됩니다. 휴대폰 모듈 앱은 위 기능의 간소화된 버전을 제공합니다.</p>
        <p className="italic font-semibold">이 모듈에는 타사 HRV 블루투스 기기（예: Polar 밴드 H9, H10）가 필요합니다.</p>
      </div>
    ),
  },
  19: {
    title: 'Management 모듈',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">호흡 서비스 제공을 위한 포괄적인 업무 관리 기능을 제공합니다.</p>
        <p>Management 모듈은 Reports 모듈을 대체하며, Client, Trainer, Groupwork 모듈과 결합되면 클라이언트, 세션, 여러 trainer, 여러 기기, 그룹 작업, 현장 추적, 기기 대여, 독립 기기와의 테더링, 양식 및 작성, 자동화된 보고서 조합, 과제 할당 등 사람, 활동, 데이터의 포괄적인 관리를 제공합니다.</p>
        <p>동료 trainer는 자신의 로그인을 가지고 있으며 자신의 클라이언트를 추적할 수 있고, 클라이언트 역시 로그인하여 자신의 세션 데이터, 전문가 보고서, 작성된 양식을 볼 수 있습니다. ADMIN（소유자）은 모든 trainer, 기기, 클라이언트, 세션을 추적할 수 있습니다. 이 모듈은 컴퓨터 CapnoSoftware™와 휴대폰 앱 모두에서 접근할 수 있습니다.</p>
        <p>재구성 및 저장이 가능한 개인 및 그룹용 사전 구성된 세션 보고서가 다양하게 제공됩니다. 전문가는 세션 및 보고서 메모, 세션 및 보고서 스냅샷, 작성된 양식, 수치 데이터, 그래프, 주석 등 특정 레코드를 선택하여 자동으로 하나의 포괄적인 보고서로 조합할 수 있습니다.</p>
        <p>클라우드의 CapnoDatabase™ 보고서 작성 도구는 <strong>클라우드 계정이 아닌 컴퓨터에 오프라인으로 저장된 데이터로도 동일한 보고서를 작성하는 데 사용할 수 있습니다.</strong></p>
      </div>
    ),
  },
  20: {
    title: '근육（EMG）모듈',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">CapnoSoftware를 타사 블루투스 EMG 센서와 통합하세요. CapnoLearning 중 근육 활동을 실시간으로 관찰합니다.</p>
        <p>대부분의 바이오피드백 전문가는 클라이언트와 호흡 바이오피드백을 수행하는 동시에 근육（EMG, 근전도）바이오피드백 훈련을 포함합니다. 이 모듈은 타사 EMG 블루투스 센서 제조업체로부터 최대 4개의 EMG 신호를 동시에 가져옵니다.</p>
        <p>이 모듈은 CapnoGO™의 호흡 생리학 및 （존재하는 경우）HRV 모듈의 HRV 생리학과 결합된 다채널 EMG 바이오피드백 훈련을 포함하도록 CapnoSoftware™의 기능을 확장합니다. 다중 그래프 EMG 피드백 화면, EMG 기록 그래프, 좌우 EMG 훈련 그래프를 제공합니다. 이 모듈은 또한 호흡 생리학（및 존재하는 경우 HRV）과 결합된 EMG 데이터 보고서를 포함하도록 CapnoDatabase™를 확장합니다.</p>
        <p className="italic font-semibold">EMG 센서는 제조업체（예: ANR, <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a>）로부터 직접 구매해야 합니다.</p>
      </div>
    ),
  },
  21: {
    title: 'Practicums 모듈',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">CapnoLearning 도서에 소개된 실습은 개인 학습 및 클라이언트 과제를 위해 자동화되어 있습니다.</p>
        <p>도서 <em>CapnoLearning: An Introductory Guide</em>（Litchfield &amp; Reamer 2023）는 자기 및 클라이언트 호흡 습관 평가와 CapnoLearning®을 위한 14개의 실습（practicums）을 설명합니다. Practicums 모듈은 자동화된 단계별 안내와 실습 후 설문지와 함께 14개 실습 모두의 자동화된 버전을 CapnoSoftware™에 제공합니다. 실습과 설문지 데이터가 반복 세션에 걸쳐 수집됨에 따라 진행 상황（또는 부족 여부）이 디지털 및 그래픽 형식 모두로 표시됩니다.</p>
        <p>보고서는 컴퓨터 소프트웨어 자체와 CapnoDatabase™의 Report 및 Management 모듈 모두에서 접근할 수 있습니다.</p>
      </div>
    ),
  },
  22: {
    title: 'Reports 모듈',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">모든 CapnoSystem에 대한 PDF 보고서를 제공합니다. Management 모듈이 있는 경우 Reports 모듈을 대체합니다.</p>
        <p>Reports 모듈에는 사용자 지정, PDF 파일로 저장, 인쇄가 가능한 사전 구성된 보고서; 세션 메모, 음성 메모, 스냅샷, Zoom 녹화에 대한 접근; 다양한 그래프 제어（예: 주석, 스크롤, 확대/축소）, 수치 데이터 표 보기 및 인쇄, 그래프 연결, 특정 세션 내 여러 데이터 레코드 보기 및 실시간 신호 재생; 그리고 PDF 보고서에 포함할 보고서 메모 및 기록된 데이터의 스냅샷 작성이 포함됩니다. 이 모듈은 컴퓨터 CapnoSoftware™와 모바일 앱 모두에서 접근할 수 있습니다.</p>
      </div>
    ),
  },
  23: {
    title: 'Trainers 모듈',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">전문가와 그 클라이언트를 연결하여 여러분의 CapnoSystem의 일부가 되게 합니다.</p>
        <p>많은 전문가가 동일한 CapnoGO™ 기기 또는 동일 조직이 소유한 추가 기기를 사용할 수 있는 동일 조직의 동료와 함께 작업합니다.</p>
        <p>이 모듈은 여러 전문가（Trainer）에게 동일한 ADMIN（소유자）계정에 대한 자체 로그인을 제공하여 자신의 클라이언트와 함께 작업할 수 있도록 합니다. 이를 통해 ADMIN이 요구하거나 원하는 방식으로 동료 전문가（trainer）와 그들의 클라이언트 작업을 추적하고 검토할 수 있습니다.</p>
        <p className="italic font-semibold">Trainers 모듈에는 Clients 모듈과 Management 모듈이 모두 필요합니다.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">자신의 호흡에 관심 있는 모든 사람을 위한 제품<br />호흡 자기 인식, 자기 탐구, 자기 조절</p>
        <div>
          <p className="font-bold underline mb-2">포함 사항:</p>
          <ul className="space-y-1">
            <li>CapnoSensor™ 1개가 포함된 CapnoHeadset™</li>
            <li>CapnoSoftware™, Computer 모듈（Apple 및/또는 PC 소프트웨어）</li>
            <li>CapnoDatabase™, Report 모듈（클라우드 계정 포함）</li>
            <li>1년 무료 소프트웨어 및 클라우드 구독</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">가격: $995.00</p> */}
          <p className="text-gray-500 text-xs">연간 소프트웨어 및 클라우드 구독: $60.00（첫해 무료）</p>
          <p className="text-gray-500 text-xs">（수정, 업데이트, 클라우드 계정）</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sports',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">프로 및 진지한 게이머를 위한 제품<br />성과 향상 - 신체적, 인지적, 정서적</p>
        <div>
          <p className="font-bold underline mb-2">포함 사항:</p>
          <ul className="space-y-1">
            <li>CapnoSensor™ 1개가 포함된 CapnoHeadset™</li>
            <li>CapnoSoftware™, E-sports 애플리케이션 모듈（Apple 및/또는 PC 소프트웨어）</li>
            <li>CapnoDatabase™, Report 모듈（클라우드 계정）</li>
            <li>1년 무료 소프트웨어 및 클라우드 구독</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">참고: 추가 모듈을 구매하는 E-sports 고객은 잠금 해제된 기본 모듈도 구매해야 합니다.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">가격: $995.00</p> */}
          <p className="text-gray-500 text-xs">연간 소프트웨어 및 클라우드 구독: $60.00（첫해 무료）</p>
          <p className="text-gray-500 text-xs">（수정, 업데이트, 클라우드 계정）</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ 어드밴스드 시스템',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">클라이언트에게<br />호흡 학습 서비스를 제공하는 1인 전문가를 위한 제품</p>
        <div>
          <p className="font-bold underline mb-2">포함 사항:</p>
          <p>CapnoGO Basic에</p>
          <p className="font-bold italic mt-1">추가 모듈 4개</p>
          <ul className="space-y-1 mt-1">
            <li>고급 기능 모듈（무료）</li>
            <li>휴대폰 모듈</li>
            <li>Clients 모듈</li>
            <li>Practicums 모듈</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">가격: $1,745.00</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ 프로페셔널 시스템',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">호흡 학습 서비스를 제공하며<br />사람, 활동, 기술을 관리하는 기업을 위한 제품</p>
        <div>
          <p className="font-bold underline mb-2">포함 사항:</p>
          <p>CapnoGO Basic에</p>
          <p className="font-bold italic mt-1">추가 서비스가 포함된 추가 모듈 7개</p>
          <ul className="space-y-1 mt-1">
            <li>고급 기능 모듈（무료）</li>
            <li>휴대폰 모듈</li>
            <li>Clients 모듈</li>
            <li>HRV 모듈</li>
            <li>Practicums 모듈</li>
            <li>Management 모듈（데이터베이스）</li>
            <li>Trainers 모듈</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>연장 보증（2년, 우발적 손상 포함）</li>
            <li>1년 무료 실시간 기술 지원 - 4회 예약（이후 $195.00）</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">가격: $2,495.00</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: '어떤 CapnoSystem™ — 어드밴스드 또는 프로페셔널?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSystem™ 프로페셔널은 성과 컨설팅 등 호흡 서비스를 비즈니스의 필수 부분으로 제공하는 전문가, trainer, 컨설턴트를 위한 제품입니다. 다음 특징/기능 중 <strong>몇 가지라도</strong> 해당된다면 CapnoSystem™ 프로페셔널을 권장합니다.</p>
        <ul className="space-y-2">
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
    title: 'CapnoGO™ 그룹 시스템',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">그룹 상호작용 중<br />여러 플레이어의 호흡 생리학을 동시에 관찰하기 위한 제품</p>
        <div>
          <p className="font-bold underline mb-2">포함 사항:</p>
          <p>CapnoGO Basic에</p>
          <p className="font-bold italic mt-1">추가 모듈 4개</p>
          <ul className="space-y-1 mt-1">
            <li>고급 기능 모듈（무료）</li>
            <li>Clients 모듈</li>
            <li>Group 모듈</li>
            <li>Management 모듈</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">가격: CapnoGO™ 1대당 $1,745.00</p> */}
          <p className="font-bold text-base text-brand">CapnoGO™ 1대당</p>
          <p className="text-gray-500 text-xs">CapnoGO 기기 2~6대</p>
          <p className="text-gray-500 text-xs">HRV 블루투스 센서 2~6개（HRV 모듈 사용 시）</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'CapnoSensor™ 소개',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSensor는 일회용 마이크로센서입니다. 기기의 교정이 맞지 않거나 CO₂ 신호가 올바르게 읽히지 않으면 센서를 폐기하고 다른 것으로 교체하십시오.</p>
        <p><strong>개인용:</strong> 개인용으로는 단일 센서를 무기한 사용할 수 있습니다. 70% 이소프로필 알코올로 센서를 세척할 수 있습니다. 스프레이 병을 사용하십시오. CapnoSensor™에 동봉된 지침을 따르십시오.</p>
        <p><strong>전문가용:</strong> 클라이언트에게 CapnoSensor™를 배정하십시오. 이것이 본인 전용임을 이해시키십시오. 비용을 요금에 포함하거나 별도로 청구하십시오. 클라이언트에게 제공하거나 판매하십시오. CapnoSensor™에 동봉된 봉투에 이름을 적으십시오. 동일한 클라이언트와는 무기한 사용할 수 있습니다. 동일한 CapnoSensor™를 여러 클라이언트와 함께 사용하지 마십시오.</p>
        {/* <p className="font-semibold text-brand">CapnoSensor™ 5개 팩을 $295.00에 구매할 수 있습니다.</p> */}
      </div>
    ),
  },
  32: {
    title: '여러 기기',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>애플리케이션 모듈은 특정 기기의 구성 요소입니다. 구매 시 특정 CapnoHeadset™에 배정됩니다. 각 기기에는 자체 모듈 구성이 필요합니다.</p>
        <p><em><strong>추가 기기를 구매하기로 결정한 경우</strong></em>, 각각에 대해 <strong>독립적인</strong> 계정을 설정하거나 <strong>동일한</strong> 계정에 포함시키는 것을 선택할 수 있습니다. 동일한 계정에 포함시키는 경우, 모든 기기의 데이터는 동일한 로그인 자격 증명으로 함께 관리됩니다. 동일한 계정 내에서 여러 시스템을 구성하려면 각 CapnoGO 기기에 최소한 고급 기능, Clients, Management의 세 가지 모듈을 구성하십시오.</p>
        <p>예를 들어, 한 CapnoGO 시스템에는 HRV 모듈을 추가하고 다른 시스템에는 추가하지 않은 경우, 해당 기기를 사용할 때만 HRV 작업이 가능합니다. 예를 들어, 어드밴스드 시스템으로 구성된 두 개의 CapnoGO™ 기기를 연결하려면 각 어드밴스드 시스템에 하나씩, 총 두 개의 Management 모듈을 구매해야 합니다.</p>
      </div>
    ),
  },
  33: {
    title: '연간 구독',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">소프트웨어 및 클라우드 구독: $60.00</p>
          <p className="italic mb-2">다음 서비스를 포함합니다:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>AI 지원</li>
            <li>소프트웨어 업데이트</li>
            <li>소프트웨어 수정</li>
            <li>데이터베이스 클라우드 계정</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">실시간 기술 지원: $195.00</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>예약제 실시간 소프트웨어 및 앱 지원</li>
            <li>4회 예약 포함</li>
            <li className="text-red-600 font-medium">이 서비스는 호흡 상담을 포함하지 않습니다.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: '연장 보증',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">업그레이드</p>
          <ul className="space-y-1">
            <li>Basic에서 Advanced로 업그레이드: $750.00</li>
            <li>Basic에서 Professional로 업그레이드: $1,500</li>
            <li>Advanced에서 Professional로 업그레이드: $750.00</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>5개 팩: $295.00（개당 $59.00）</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">연장 보증</p> */}
          <ul className="space-y-1">
            <li>CapnoGO™와 함께 구매해야 합니다</li>
            <li>2년, $145.00</li>
            <li>우발적 손상</li>
            <li>일회용 CapnoSensor™는 포함되지 않습니다</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default ko
