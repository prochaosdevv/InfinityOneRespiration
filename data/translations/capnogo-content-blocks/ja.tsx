import type { ContentBlocksData } from './types'

// Japanese translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/ja.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const ja: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">特許出願中</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong>
        は、呼吸生理学と行動科学の両方の観点から呼吸行動を教え、学び、導き、探求するためのウェルネスデバイスです。
      </p>
      <p>
        CapnoGOは、呼吸生理学、CO₂テクノロジー、行動科学を組み合わせることで、ユーザーが呼吸と運動能力を最適化する呼吸行動と習慣を学ぶことを支援します。
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong>
        は、二酸化炭素（CO₂）の調節に直接影響を与える呼吸習慣を特定し、修正し、解消し、学ぶためのテクノロジーです。すなわち、
        <strong className="italic text-gray-900">CapnoLearning®</strong>です。
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong>
        は電子式ウェルネスヘッドセットであり、CapnoSensor™、CapnoSoftware™、CapnoDatabase™と共に、CO₂の自己調節を学び呼吸を最適化するためのリアルタイムフィードバックを提供します。
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong>
        は、あなたの呼吸について興味深く重要な情報を提供するだけではありません。呼吸を最適化するためのリアルタイムの行動ソリューションを提供します。
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">用途</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGOはあらゆる人に役立ちます</strong>
        。呼吸生理学とパフォーマンスの観点から呼吸科学に真剣な関心を持つ、プロフェッショナルユーザーとパーソナルユーザーの両方が対象です。CapnoGO™は、行動的に損なわれた呼吸による欠陥や症状を持つ人々が、健康を改善し運動能力を最適化する呼吸習慣を学ぶのを支援するように設計されています。
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGOのプロフェッショナル用途</strong>
        （施術者がクライアントにコンサルティングを行う場合）は、スポーツコーチ、企業研修担当者、カウンセラー、救急隊員、フィットネストレーナー、健康教育者、医療従事者、ヒューマンサービス提供者、メンタルヘルス専門家、パフォーマンスコンサルタント、パーソナルトレーナー、セルフヘルプ専門家（ヨガ、瞑想など）、教師に関連しています。
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGOの個人用途</strong>
        （ユーザーが自身の呼吸を探求する場合）は、個人の健康やパフォーマンスに影響を与える呼吸行動、習慣、パターンの特定と学習に関心のあるすべての人に関連しています。試験中の注意欠陥など、特定の欠陥や症状も含まれます。
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>
        は呼吸学習システムです。CapnoHeadset™、CapnoSensor™、CapnoSoftware™、CapnoDatabase™で構成され、これらが一体となって、呼吸とパフォーマンスを最適化するためのCO₂自己調節を学ぶ包括的なCapnoLearningカリキュラムをユーザーに提供します。
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>は、電子式の
        <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>と共に、
        <span className="text-red-600">提供</span>
        する革新的な画期的テクノロジー（特許出願中）により、CO₂の観察、バイオフィードバック、データ記録（スポーツ活動中など）を含む呼吸自己調節を、いつでもどこでも学ぶことができます。
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong>
        はモジュール式です。PCおよびAppleコンピューター、タブレット、携帯電話で使用可能な10種類の特定のアプリケーションモジュール、CapnoModules™で構成されています。ユーザーは自身の要件に応じて独自のCapnoSystemを構成またはカスタマイズしたり、推奨のSystemを購入したりできます：
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong>（個人ユーザー向け）、
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong>（ゲーマー向け）、
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong>
        （個人開業の施術者向け）、Professional（企業向け）、
        <strong className="italic text-[rgb(77,0,77)]">Group</strong>（ワークショップ主催者向け）です。
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong>は、2つのクラウドベースのモジュールを備え、呼吸と関連生理学のデータレポートを作成、編集、管理するための2つのHIPAA準拠のデータ分析アプリケーション（ReportsおよびManagementモジュール）で構成されています。
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong>
        はクールな見た目です。見た目通り、パフォーマンス向上のための学習デバイスとして機能します。軽量（28g）で快適です。耳にかけて、頭の後ろを回すように装着します。
      </p>
      <p>
        手間のかからない着脱式の
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong>
        （マイクロエレクトロニクスを備えたマイクロCO₂センサー）に接続し、鼻に快適にクリップします。この2つが揃うことで、コンピューター、タブレット、携帯電話でのリアルタイム表示・分析用にデータをストリーミングし、外部デバイスに依存せずデータを独立して収集・保存し、後でアップロードすることもできます。このCapnoSensor™は、細くて柔軟な半透明のフラットワイヤーで磁石によりCapnoHeadset™に接続され、必要または希望する場合、数秒で交換できます。
      </p>
      <p>
        消耗品（カニューレなど）は不要ですが、CapnoSensor™は理由を問わずいつでも交換可能です（例：特定の個人への割り当て）。これらのセンサーは手動のゼロキャリブレーションを必要としません。水や粒子は問題になりません。CO₂キャリブレーションは不要です。疑わしい場合は、単にCapnoSensor™を交換してください。
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensorは使い捨てのマイクロセンサーです。機器のキャリブレーションが外れている場合、またはCO₂信号が正しく読み取れない場合は、センサーを廃棄して別のものと交換してください。
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">個人使用</h4>
          <p className="text-sm text-gray-700">
            個人使用の場合、1つのセンサーを無期限に使用できます。センサーは70%イソプロピルアルコールで清掃できます。スプレーボトルを使用してください。CapnoSensor™に付属の説明書に従ってください。
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">専門的使用</h4>
          <p className="text-sm text-gray-700">
            CapnoSensor™をクライアントに割り当ててください。それが自分専用であることを理解してもらってください。費用を料金に含めるか、別途請求してください。クライアントに渡すか、販売してください。CapnoSensor™に付属の袋に名前を書いてください。同じクライアントとであれば無期限に使用できます。同じCapnoSensor™を複数のクライアントで使用しないでください。
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        CapnoSensor™は5個パックを$295.00で購入できます。
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong>
          は、PCおよびApple製コンピューターで動作します。そのAppモジュールは、携帯電話（AndroidおよびiPhone）とタブレット（iPadを含む）で動作します。
        </p>
        <p>
          他の箇所で説明した通り、CapnoSoftwareはモジュール式です。呼吸学習システムである
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>
          を構成するソフトウェアアプリケーション
          <strong className="italic text-[rgb(77,0,77)]">モジュール</strong>
          で構成されており、ユーザーは自分の好みに応じてカスタマイズしたり、推奨構成で購入したりできます。
        </p>
        <p>
          生のPCO₂、カプノグラムグラフィック、呼気終末CO₂（PetCO₂）、呼吸数、カプニア指数（CO₂欠乏指数）、あえぎ、息止め、中断呼吸など、即時のリアルタイム呼吸生理学のフィードバック画面を多数含みます。
        </p>
        <p>
          <strong className="italic text-gray-900">
            最大6台の独立したCapnoHeadsets™およびHRVデバイスを同時に管理します
          </strong>
          （Groupworkモジュールを使用したグループワーク用）。
          <strong className="italic text-gray-900">
            HRV、EMG、SpO₂用のサードパーティ製ウェアラブルBluetoothデバイスに自動接続し、
          </strong>
          それらの信号出力をライブおよび記録されたCapnoGO™呼吸データと共に表示、統合、記録します。
        </p>
        <p>
          <strong className="text-gray-900">ヘルプ：</strong>書籍
          <em>CapnoLearning: An Introductory Guide</em>
          （Litchfield &amp; Reamer
          2023）を読むか、ソフトウェア内で利用可能な数多くのビデオチュートリアルを視聴するか、詳細なマニュアルを学習するか、ソフトウェアの操作や機能について当社のAIに回答を求めるか、ライブコンサルテーションによるソフトウェアサポートサービスを購読してください。
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong>
        は、HIPAA準拠の包括的なクラウドベースのデータベースシステム2つ（相互排他的）で構成されています：
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            基本の<span className="text-[rgb(77,0,77)]">Reportモジュール</span>：
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• データレポートの閲覧</li>
            <li>• データレポートの編集</li>
            <li>• レポートのダウンロード</li>
            <li>• データレポートの印刷</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            包括的な<span className="text-[rgb(77,0,77)]">Managementモジュール</span>：
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• レポートの作成、閲覧、ダウンロード、組み立て、印刷</li>
            <li>• 複数のTrainerとそのClientの管理・追跡</li>
            <li>• 複数の機器とレンタル事業の詳細の追跡</li>
            <li>• グループワークのデータレポート</li>
            <li>• セッションフォームの記入、保存、アップロード、ダウンロード、印刷</li>
            <li>• データ、レポート、フォームにアクセスするための独立したCLIENTログイン</li>
            <li>• データ、レポート、フォームにアクセスするための独立したTRAINERログイン</li>
            <li>• オフラインでのデータ分析・レポート作成ツール</li>
            <li>• データレポートの多数の編集機能</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystemオプション</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">ベーシック構成</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              自身の呼吸に関心のあるすべての方に — 呼吸の自己認識、自己探求、自己調整
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">
              プロおよび真剣なゲーマー向け — パフォーマンス向上：身体的、認知的、感情的
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">推奨CapnoSystem</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ アドバンストシステム</p>
            <p className="text-sm">クライアントに呼吸学習サービスを提供する個人開業の施術者向け</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ プロフェッショナルシステム</p>
            <p className="text-sm">
              呼吸学習サービスを提供し、人、活動、テクノロジーを管理する企業向け
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ グループシステム（2〜6台）</p>
            <p className="text-sm">
              グループでのやり取りにおいて複数のプレイヤーの呼吸生理機能を同時観察するために
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>注：</strong>
        いつでもこれらのシステムのいずれかにモジュールを追加できます（筋肉（EMG）モジュールなど）。
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">アドバンストかプロフェッショナルか</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™
        プロフェッショナルは、パフォーマンスコンサルティングなど、ビジネスの不可欠な一部として呼吸サービスを提供する施術者、Trainer、コンサルタント向けです。以下の特徴・機能のいくつでも当てはまる場合は、CapnoSystem™
        プロフェッショナルをお勧めします。
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          '呼吸サービスを管理するための包括的なシステムが理想的だと感じます。',
          'フィットネスセンターなど、事業で複数の機器を使用する予定です。',
          '複数の施術者がCapnoGO™を使用します。',
          '現場だけでなくオンサイトでもデータを収集する予定です。',
          'クライアントは自分のデータとレポートを見るために独自のログインが必要です。',
          'CapnoGO™機器をクライアントにレンタルする予定です。',
          'データレポートのカスタマイズと自動化が私たちにとって重要です。',
          'クラウドだけでなくオフラインでもデータレポートを作成できることが不可欠です。',
          'クライアントとTrainer向けの組み込みインタビューフォームがあると便利です。',
          '研究目的でCapnoGO™を使用します。',
          'EMGとHRVなどのマルチモーダルな作業は、私たちのサービスの基本です。',
          '複数のクライアントと機器を使ったグループワークは、私たちのサービスモデルに合っています。',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">複数の機器</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        アプリケーションモジュールは特定の機器のコンポーネントです。購入すると、特定のCapnoHeadsets™に割り当てられます。各機器には独自のモジュール構成が必要です。
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">追加の機器を購入することに決めた場合</strong>
        、それぞれに<strong>独立した</strong>アカウントを設定するか、
        <strong>同じ</strong>
        アカウントに含めるかを選択できます。同じアカウントに含める場合、すべてのデータは同じログイン認証情報で一緒に管理されます。同じアカウント内で複数のシステムを構成するには、各CapnoGO機器に少なくとも
        <strong className="italic">アドバンスド機能、Clients、Management</strong>
        の3つのモジュールを構成してください。
      </p>
      <p className="text-gray-700 leading-relaxed">
        例えば、あるCapnoGOシステムにはHRVモジュールを追加し、他には追加しない場合、HRVの作業はその機器を使用しているときにのみ可能になります。例えば、アドバンストシステムとして構成された2台のCapnoGO™機器をリンクするには、アドバンストシステムごとに1つずつ、計2つのManagementモジュールを購入する必要があります。
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">製品</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic：</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports：</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>

      <p className="font-bold italic mt-6">推奨の事前構成済みCapnoSystem™：</p>
      <p>Systemの購入にはアドバンスド機能モジュールが無料で含まれます。</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> アドバンストシステム：{' '}
          <strong className="text-black">$1,745.00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> プロフェッショナルシステム：{' '}
          <strong className="text-black">$2,495.00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> グループシステム（2〜6台）：{' '}
          <strong className="text-black">1台あたり$1,745</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>個別モジュール：</span> <strong className="text-black">1個あたり$250.00</strong>
        </p>
        <p>
          CapnoSensors：<strong className="text-black">$295.00</strong> / 5個パック
        </p>
      </div>

      <div className="mt-6">
        <p>
          延長保証：<strong className="text-black">$145.00</strong>
        </p>
        <p>CapnoGO™と同時に購入する必要があります</p>
        <p>2年間、偶発的な損傷</p>
        <p>使い捨てのCapnoSensor™は含まれません</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">年間サブスクリプション</h2>

      <p className="font-bold">
        ソフトウェア＆クラウドサブスクリプション：<strong className="text-black">$60.00</strong>
      </p>
      <p className="italic mt-4">以下のサービスが含まれます：</p>
      <p>AIサポート</p>
      <p>ソフトウェアアップデート</p>
      <p>ソフトウェア改訂</p>
      <p>データベースクラウドアカウント</p>

      <p className="font-bold mt-6">
        ライブテクニカルサポート：<strong className="text-black">$195.00</strong>
      </p>
      <p className="mt-2">予約制のライブソフトウェア・アプリサポート</p>
      <p>4回の予約が含まれます</p>
      <p>このサービスには呼吸コンサルテーションは含まれません。</p>
    </div>
  ),

  'system-detail': {
    price: '価格',
    includes: '内容',
  },

  'products-label': '製品',
  'annual-subscriptions-label': '年間サブスクリプション',
}

export default ja
