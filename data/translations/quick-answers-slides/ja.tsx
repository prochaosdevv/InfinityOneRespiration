import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// TODO: translate. Only ids present here override the English base — see
// getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const ja: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'CapnoLearning®とは何ですか?',
    paragraphs: [
      'CapnoLearning®は、呼吸生理学、教育的カプノグラフィー、行動科学を融合させ、呼吸を最適化する呼吸行動や習慣を身につけるための呼吸行動分析学習プログラムです。',
    ],
  },
  capnogo: {
    question: 'CapnoGO™とは何ですか?',
    paragraphs: [
      'CapnoGO™は、ハードウェアとソフトウェアが一体となった画期的なウェアラブルテクノロジーであり、精神面・身体面を問わず、多様な生活場面や活動の中でCapnoLearning®の実践を可能にします。呼吸習慣を特定し、調整し、管理し、学習するための、他に類を見ない強力なツールセットを提供し、呼吸を妨げ、健康やパフォーマンスに即時的・深刻・微妙・長期的、そしてしばしば気づかぬうちに影響を及ぼす悪い習慣を手放すことも可能にします。',
      'CapnoGO™は、電子式CapnoSensorを備えたCapnoHeadset™、CapnoSoftware™(コンピューター、携帯電話、タブレット用)、そしてCapnoDatabase™(クラウド上)で構成されています。単に呼吸に関する興味深く重要な情報を提供するだけでなく、呼吸を最適化する習慣や行動を学ぶためのリアルタイムな行動改善ソリューションを提供します。',
    ],
  },
  'who-for': {
    question: 'CapnoGO™はどのような方に向いていますか?',
    paragraphs: [
      'CapnoGO™は、呼吸科学に強い関心を持つ幅広い知識層を対象に、個人・専門家・組織それぞれの用途を提供します。専門家とそのクライアントの双方が、共同でも独立してでも活用でき、対象には次のような方々が含まれます。競技コーチ、企業研修担当者、カウンセラー、緊急対応要員、フィットネストレーナー、健康教育者、医療従事者、対人支援サービス提供者、メンタルヘルスの専門家、パフォーマンスコンサルタント、パーソナルトレーナー、セルフヘルプ分野の専門家(ヨガ、瞑想など)、教師などです。',
    ],
  },
  module: {
    question: 'CapnoGO™モジュールとは何ですか?',
    paragraphs: [
      'CapnoSoftware™は、CapnoDatabase™と組み合わせることで、PCおよびApple製コンピューター、タブレット、携帯電話で使用できる12種類のソフトウェアアプリケーションモジュールからなる包括的かつカスタマイズ可能な構成となっており、呼吸行動分析とCapnoLearning®教育のための幅広い機能を提供します。',
    ],
  },
  system: {
    question: 'CapnoSystem™とは何ですか?',
    paragraphs: [
      '特定のCapnoSoftware™モジュール構成がCapnoSystems™です。システムは、お客様ご自身でカスタマイズすることも、あらかじめ構成されたシステムとして購入することも可能です。以下がその例です。',
      'CapnoGO™ Basic:995.00ドル — 自身の呼吸に関心のある方向けで、呼吸に関する自己Awareness(気づき)、自己Exploration(探求)、自己Regulation(調整)(AER)を学ぶことができます',
      'CapnoSystem™ Advanced:1,745.00ドル — より高い実用性を求める個人開業の実践者やユーザー向けで、他者への呼吸学習サービスの提供にも対応します',
      'CapnoSystem™ Professional System:2,495.00ドル — 呼吸学習サービスを提供する組織向けで、人・活動・テクノロジーの管理が不可欠な場合に適しています',
      'CapnoSystem™ Group(2〜6台構成):1台あたり1,745ドル — トレーニング、学習、デモンストレーションのセッション中に最大6名のクライアントを同時に観察できます',
    ],
  },
  'right-system': {
    question: '自分に合ったCapnoSystem™はどれですか?',
    paragraphs: [
      '以下の特徴や機能のいずれかに当てはまる場合は、CapnoSystem™ Professionalをおすすめします。',
      '・呼吸に関するサービスを包括的に管理できるシステムが理想的だと感じる。',
      '・フィットネスセンターなど、事業で複数の機器を使用する予定がある。',
      '・複数の実践者がCapnoGO™を使用する予定である。',
      '・現場での利用にとどまらず、フィールドでもデータを収集する予定がある。',
      '・クライアントが自分自身のデータやレポートを閲覧するための個別ログインが必要である。',
      '・CapnoGO™の機器をクライアントにレンタルする予定がある。',
      '・データレポートのカスタマイズや自動化を重視している。',
      '・クラウド上だけでなく、オフラインでもデータレポートを作成できることが不可欠である。',
      '・クライアントやトレーナー向けの組み込み型インタビューフォームがあると役立つ。',
      '・CapnoGO™を研究目的で使用する予定である。',
      '・EMGやHRVなど、複数のモダリティを扱う業務が中心である。',
      '・複数のクライアントと機器を用いたグループワークが、自社のサービスモデルに合致している。',
    ],
  },
  sensor: {
    question: 'CapnoSensor™とは何ですか?',
    paragraphs: [
      'CapnoSensorは使い捨て式のマイクロセンサーです。このCapnoSensor™は、細く柔軟なフラットワイヤーによって磁石でCapnoHeadset™に接続されており、必要または希望に応じて数秒で交換可能です。機器のキャリブレーションが外れている場合や、CO₂信号が正しく読み取られていないと思われる場合は、センサーを廃棄し、新しいものと交換してください。',
    ],
  },
  warranty: {
    question: 'CapnoGO™の保証内容はどのようなものですか?',
    paragraphs: [
      '保証の対象はCapnoGO Headset™です。CapnoSensors™は消耗品とみなされ、機器本体には含まれないため、保証の対象外です。',
      'CapnoGOの標準保証期間は1年間で、部品、作業工賃、そしてメーカーであるBetter Physiology Ltdが必要と判断した場合の返送費用が含まれます。保証はCapnoGOの出荷日から適用されます。',
      '145.00ドルで延長保証プログラムもご利用いただけます。',
    ],
  },
  'customer-help': {
    question: 'お客様としてサポートを受けるにはどうすればよいですか?',
    paragraphs: [
      'お客様専用のカスタマーサービスウェブサイト(www.capno.us)をご用意しています。',
      '多言語対応のAIやニュース情報から、トレーニングプログラム、個別コンサルティングセッションに至るまで、幅広いサービスをご利用いただけます。',
    ],
  },
  'learn-capnolearning': {
    question: 'CapnoLearning®を学ぶにはどうすればよいですか?',
    paragraphs: [
      '個人でご利用の場合、すべてのお客様に書籍『CapnoLearning: An Introductory Guide』のPDF版を提供しています。',
      '呼吸に関するサービスを提供する実践者の方は、www.bp.eduにアクセスするか、こちらをクリックしてパンフレットをご覧ください。Professional School of Behavioral Health Sciencesでは、CapnoLearning®の認定プログラムを提供しています。',
    ],
  },
}

export default ja
