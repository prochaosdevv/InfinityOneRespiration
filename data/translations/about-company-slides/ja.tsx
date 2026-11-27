import type { AboutCompanyContent } from '@/components/about-company-slides'

// TODO: translate. Only ids present here override the English base — see
// getAboutCompanySlides() in components/about-company-slides.tsx.
const ja: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: '企業ミッション',
    answer:
      '私たちのミッションは、生理学・心理学・テクノロジーを融合させ、良い呼吸習慣と悪い呼吸習慣を見極め、心身の能力を損なう悪習慣を手放し、健康とパフォーマンスを高める新しい習慣を身につけるための強力な学習ツールを生み出すことです。',
  },
  founded: {
    question: '当社はいつ設立されましたか?',
    answer:
      'Better Physiology, Ltd.は2000年5月にコロラド州で法人設立されました。現在は、当社の重要なミッションに賛同する世界各国の52名の株主が所有する、ワイオミング州の非公開企業です。',
  },
  why: {
    question: '当社を設立した理由は何ですか?',
    answer:
      '当社は、世界中で何百万人もの人々が、後天的に身についた機能不全な呼吸習慣による、深刻でありながら十分に理解されていない症状や機能低下に苦しんでいるという統計データをもとに設立されました。残念ながら、こうした習慣は臨床家によって見過ごされることが多く、その影響は誤って他の原因のせいにされ、対処法も原因ではなく症状に焦点を当てた対症療法にとどまっているのが現状です。',
  },
  product: {
    question: '当社の製品とは何ですか?',
    answer:
      '私たちは、行動分析の原則に基づいて機能不全な呼吸習慣を見極め、探求し、手放し、呼吸を最適化する新しい習慣を身につけるためのツールとして、CapnoTrainer®および最新モデルのCapnoGOを開発しました。',
  },
  customers: {
    question: '当社の顧客はどのような方々ですか?',
    answer:
      '当社のユーザーには、(1) 自身の呼吸習慣と、それが健康やパフォーマンスに与える影響について学びたいと考える個人の方々、(2) 幅広い医療・対人支援・パフォーマンス指導の分野に従事する専門家の方々、(3) スポーツクラブ、クリニック、コンサルティング会社、大企業、警察などの緊急対応機関、フィットネスセンター、政府機関、病院、軍関連機関、個人開業医、学校、大学、ヨガセンターなどの各種組織が含まれます。',
  },
  'customer-locations': {
    question: '当社の顧客はどこにいますか?',
    answer:
      '当社の顧客は世界60か国以上に広がっており、地球上のあらゆる大陸(南極を含む)に存在し、医療・対人支援・パフォーマンス指導の幅広い分野にわたっています。',
  },
  distributors: {
    question: '当社の販売代理店はどこにありますか?',
    answer:
      '当社の販売代理店は、アジア、オーストラリア、ヨーロッパ、北米、南米に所在しており、その一部は呼吸行動分析やCapnoLearning®に関するトレーニングや専門知識の提供も行っています。',
  },
}

export default ja
