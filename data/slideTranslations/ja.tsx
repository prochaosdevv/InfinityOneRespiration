import type { SlideData } from '../slides'

// Japanese slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const ja: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p><strong className="text-brand">CapnoHeadset™</strong>はクールな見た目です。見た目通り、パフォーマンス向上のための学習デバイスとして機能します。軽量（28g）で快適です。耳にかけて、頭の後ろを回すように装着します。</p>
        <p>手間のかからない着脱式の<strong className="text-brand">CapnoSensor™</strong>（マイクロエレクトロニクスを備えたマイクロCO₂センサー）に接続し、鼻に快適にクリップします。この2つが揃うことで、コンピューター、タブレット、携帯電話でのリアルタイム表示・分析用にデータをストリーミングし、<em><strong>外部デバイスに依存せずデータを独立して収集・保存し、後でアップロードすることもできます。</strong></em>このCapnoSensor™は、細くて柔軟な半透明のフラットワイヤーで磁石によりCapnoHeadset™に接続され、必要または希望する場合、数秒で交換できます。</p>
        <p>消耗品（カニューレなど）は不要ですが、CapnoSensor™は理由を問わずいつでも交換可能です（例：特定の個人への割り当て）。これらのセンサーは手動のゼロキャリブレーションを必要としません。水や粒子は問題になりません。CO₂キャリブレーションは不要です。疑わしい場合は、単にCapnoSensor™を交換してください。</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™は、PCおよびApple製コンピューターで動作します。そのAppモジュールは、携帯電話（AndroidおよびiPhone）とタブレット（iPadを含む）で動作します。</p>
        <p>他の箇所で説明した通り、CapnoSoftwareはモジュール式です。呼吸学習システムである<strong className="text-brand">CapnoSystem</strong>を構成するソフトウェアアプリケーション<strong className="text-brand">モジュール</strong>で構成されており、ユーザーは自分の好みに応じてカスタマイズしたり、推奨構成で購入したりできます。</p>
        <p>生のPCO₂、カプノグラムグラフィック、呼気終末CO₂（PetCO₂）、呼吸数、カプニア指数（CO₂欠乏指数）、あえぎ、息止め、中断呼吸など、即時のリアルタイム呼吸生理学のフィードバック画面を多数含みます。</p>
        <p><em><strong>最大6台の独立したCapnoHeadset™およびHRVデバイスを同時に管理します</strong></em>（Groupworkモジュールを使用したグループワーク用）。</p>
        <p><em><strong>HRV、EMG、SpO₂用のサードパーティ製ウェアラブルBluetoothデバイスに自動接続し</strong></em>、それらの信号出力をライブおよび記録されたCapnoGO™呼吸データと共に表示、統合、記録します。</p>
        <p><strong>ヘルプ：</strong>書籍<em>CapnoLearning: An Introductory Guide</em>（Litchfield &amp; Reamer 2023）を読むか、ソフトウェア内で利用可能な数多くのビデオチュートリアルを視聴するか、詳細なマニュアルを学習するか、ソフトウェアの操作や機能について当社のAIに回答を求めるか、ライブコンサルテーションによるソフトウェアサポートサービスを購読してください。</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoDatabase™は、HIPAA準拠の包括的なクラウドベースのデータベースシステム2つ（相互排他的）で構成されています：</p>
        <p><strong>(1) 基本のReportモジュール：</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>データレポートの閲覧</li>
          <li>データレポートの編集</li>
          <li>レポートのダウンロード</li>
          <li>データレポートの印刷</li>
        </ul>
        <p><strong>(2) 包括的なManagementモジュール：</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>レポートの作成、閲覧、ダウンロード、組み立て、印刷</li>
          <li>複数のTrainerとそのClientの管理・追跡</li>
          <li>複数の機器とレンタル事業の詳細の追跡</li>
          <li>グループワークのデータレポート</li>
          <li>セッションフォームの記入、保存、アップロード、ダウンロード、印刷</li>
          <li>データ、レポート、フォームにアクセスするための独立したCLIENTログイン</li>
          <li>データ、レポート、フォームにアクセスするための独立したTRAINERログイン</li>
          <li>オフラインでのデータ分析・レポート作成ツール</li>
          <li>データレポートの多数の編集機能</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'ベーシックモジュール',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">PCおよびApple用ソフトウェアを含み、すべてのCapnoSystemに付属しています。</p>
        <p>ベーシックモジュールには、呼吸テストプロトコル、タスクチャレンジ、ライブ信号・履歴表示、表示管理ツール、画面管理ツール、信号管理ツール、呼吸テンプレートトレーニング、バイオフィードバックトレーニング画面、画面・グラフ画像のキャプチャ（スナップショット）、ライブセッション中のテキストメモ作成、ライブセッション中の音声メモ作成、メモとスナップショットのデスクトップフォルダへの保存（データ記録とは独立）、聴覚フィードバック、言語フィードバック、バックグラウンドモニタリング（コンピューター作業中など）、信号閾値管理、ライブグラフ注釈、サードパーティ製BluetoothSpO₂センサー統合、記録されたセッション内での複数データレコード作成、そして信号凍結、絶対時間対時計時間のX軸、フォントサイズ調整、PetCO₂と推定PaCO₂の切り替えなど、多数の画面・表示機能が含まれます。</p>
      </div>
    ),
  },
  13: {
    title: 'アドバンスド機能モジュール',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">他のユーザーとのテザリングを含む、多数の便利な機能が含まれています。</p>
        <p>ベーシックモジュールの標準機能に加え、アドバンスド機能モジュールは多数の追加ソフトウェア機能を提供します。これには、ライブ信号画面への履歴グラフの追加表示（1分あたりの呼吸数やカプニア指数など）、同一グラフ上での複数信号の重ね合わせ（PCO₂とHRVなど）、推定動脈PetCO₂（PaCO₂）バイオフィードバック、代替の視覚的バイオフィードバックオプション（信号・背景色の変更）、自動化されたタスクシーケンスの作成・保存（ベースライン、ストレッサー、回復など）、ライブグラフ上の平均値または中央値の複数デジタル表示（ネームバー）、ライブグラフ上の関連信号値のデジタル表示（例：1分あたりの呼吸数、コロラリーバー）、「画面クリア」オプション、代替信号測定単位（mmHg、kPa、%）、Y軸の位置調整（グラフの左右）、グラフ上のグリッドライン表示（あり/なし）、信号表示オプション（線、棒など）、信号カラー割り当て、信号非表示制御（ON、OFF）、閾値表示オプション（色や背景など）、代替初期画面デフォルトオプションの保存、そして<strong>他のCapnoGO™所有者とのテザリング</strong>、すなわち、クライアントの機器からのデータを施術者のクラウドアカウントに保存することが含まれます。</p>
        <p className="italic font-semibold">テザリングとは、あなたのCapnoGO™を他の人のCapnoGO™にリンクすることを意味します。Clientsモジュールが必要です。</p>
      </div>
    ),
  },
  14: {
    title: 'セルフォンモジュール',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">現場でCapnoLearningを実践しましょう。</p>
        <p>コンピューターよりもタブレットや携帯電話での作業を好むユーザーが多くいます。コンピューターでの作業は不便、あるいは不可能な場合もあります。携帯電話アプリは、Apple App StoreまたはPlay Storeからダウンロードすることで、AndroidとiPhoneの両方で動作します。データはReportモジュールまたはManagementモジュールに保存されます。</p>
        <p>セルフォンモジュールのリアルタイムモニタリング、バイオフィードバック、データ記録には、生のPCO₂（カプノグラム）、PetCO₂、カプニア指数、1分あたりの呼吸数、およびサードパーティ製SpO₂とHRV生理機能<b>（HRVモジュールのみ）</b>が含まれます。
        </p>
        <p>
           アプリの機能には、呼吸テンプレートトレーニング、テストプロトコル（呼吸数など）、タスクチャレンジオプション、テキスト・音声メモ作成、画面キャプチャ（スナップショット）、信号・閾値制御（フリーズ機能など）、言語フィードバック設定、デジタル読み取り（SpO₂など）、Client・Trainer選択（Client・Trainerモジュールのみ）、CapnoHeadset™からのデータアップロード機能が含まれます。
        </p>
      </div>
    ),
  },
  15: {
    title: 'Clientsモジュール',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">クライアントデータ、テキストメモ、音声メモ、スナップショットを収集。レポートを作成します。</p>
        <p>呼吸評価・学習サービスを提供する施術者は、特定のクライアント、または他のユーザーの場合は家族、友人、同僚のためにセッションデータを収集し、セッションレポートを生成することが必要になります。このモジュールはこの機能を提供します。これがないと、単一の名前（Self）でのみデータを記録し、情報を保存できます。</p>
        <p>クライアントプロファイルを作成・編集し、生データ、セッションメモ、画面スナップショット、音声メモをCapnoDatabase™ Reportモジュールに保存できます。ライブ画面に入る前後どちらでも、既存のClientを選択したり、新規に作成したりできます。また、Clientが自分自身のデータとレポートを閲覧できるよう、独自のデータベースログインを提供することもできます。</p>
      </div>
    ),
  },
  16: {
    title: 'E-sportsモジュール',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">ゲーム中の失敗と成功の瞬間の呼吸（CO₂）を追跡。反応時間、注意時間、正確性を記録します。</p>
        <p>このモジュールは、CapnoLearning®をプロのE-sportsゲーム（<em>League of Legends</em>、<em>Counter-Strike 2</em>、<em>Dota 2</em>など）と統合します。このモジュールはプレイ中にCO₂をリアルタイムで追跡し、呼吸を著しく損なう特定のイベント（ポイントの喪失など）によって引き起こされる呼吸習慣を特定します。すなわち、低炭酸ガス血症をもたらす過呼吸です。</p>
        <p>具体的には、ゲームの重要な場面における反応時間、注意時間、正確性への低炭酸ガス血症の影響を測定します。その後、選手が機能不全な習慣を解消し、習慣のトリガーを無効にし、呼吸を最適化しパフォーマンスを向上させる新しい習慣を確立するためのツールと自動化された練習を提供します。</p>
        <p>上記のパフォーマンス測定に加えて、短期記憶や戦略的意思決定の改善、パフォーマンス不安やその他の妨げとなる感情（低炭酸ガス血症によって引き起こされる怒りなど）の軽減にも役立つ場合があります。</p>
        <p className="font-semibold italic text-gray-600">注：CapnoGO™ E-sportsシステムには、ロックされたバージョンのベーシックモジュールも含まれています。追加モジュールを使用するには、ロック解除版のベーシックモジュール（$250.00）を購入する必要があります。</p>
      </div>
    ),
  },
  17: {
    title: 'Groupworkモジュール',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">HRVを含め、ワークショップ環境で最大6台のCapnoGO機器を同時に使用できます。</p>
        <p>多くの施術者はグループ環境でクライアントと関わります。あるグループでは、メンバーは互いに自分の呼吸生理機能を共有し、施術者の指導の下で互いに学び合います（妊婦など）。他のグループでは、施術者は同じ課題に直面したり同じ活動を行ったりするメンバーの生理機能を監視します（救急隊員やアスリートなど）。このモジュールは、最大6名の被験者の呼吸行動とHRVをライブで同時観察できるようにします。デジタルおよびグラフィックの両方によるユニークなグループワークレポートは、CapnoDatabase™（Managementモジュール）で利用可能です。</p>
        <p className="italic font-semibold">このモジュールにはClientsおよびManagementモジュールが必要です。</p>
      </div>
    ),
  },
  18: {
    title: 'HRVモジュール',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">CapnoSoftwareとセルフォンモジュールをサードパーティ製HRVデバイスに接続。ライブHRVをライブ呼吸生理機能とデータレポートに統合します。</p>
        <p>世界中の人々が、ストレス・感情管理のために、呼吸トレーニングが重要な要素であるHRVトレーニングを行っています。HRVモジュールは、サードパーティ製Bluetoothセンサーメーカー（Amazonで入手可能なPolarベルトなど）からECGまたはPPGデータをインポートし、CapnoSoftware™の機能を拡張して、CapnoLearning®と組み合わせた包括的なHRVバイオフィードバックトレーニングを含めます。</p>
        <p>コンピューター、タブレット、携帯電話でのPCO₂モニタリングと、HRVトレーニングの個人的・専門的応用を統合します。グラフには、リアルタイムの心拍ごとの心拍数、呼吸性洞性不整脈（RSA）振幅、信号履歴（平均値または中央値のライブストリーミング）、R-R間隔時間（タコグラム）、FFTグラフィック（スペクトル解析）、個々の周波数帯域（VLF、LF、HF）、活性化指数、副交感神経緊張、副交感神経予備能が含まれます。</p>
        <p>画面には、これらの信号の複数のグラフが、生のPCO₂やPetCO₂など呼吸生理機能とともに含まれます。セルフォンモジュールのアプリは、上記の簡易版を提供します。</p>
        <p className="italic font-semibold">このモジュールには、サードパーティ製HRV Bluetoothデバイス（Polarベルト H9・H10など）が必要です。</p>
      </div>
    ),
  },
  19: {
    title: 'Managementモジュール',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">呼吸サービスを提供するための包括的な業務管理機能を提供します。</p>
        <p>Managementモジュールは、Reportsモジュールに代わるもので、Client、Trainer、Groupworkモジュールと組み合わせることで、クライアント、セッション、複数のTrainer、複数の機器、グループワーク、フィールド追跡、機器レンタル、独立機器へのテザリング、フォームとその記入、自動化されたレポート組み立て、宿題の割り当てなど、人、活動、データの包括的な管理を提供します。</p>
        <p>同僚Trainerは独自のログインを持ち、自分自身のClientを追跡できます。ClientもログインしてセッションデータやTrainerのレポート、記入済みのフォームを閲覧できます。ADMIN（オーナー）はすべてのTrainer、機器、Client、セッションを追跡できます。このモジュールは、コンピューターのCapnoSoftware™とセルフォンアプリの両方からアクセス可能です。</p>
        <p>個人用・グループ用ともに、再設定・保存可能な、事前設定済みのセッションレポートが多数用意されています。施術者は特定の記録を選択し、セッション・レポートメモ、セッション・レポートのスナップショット、記入済みフォーム、数値データ、グラフ、注釈などを、単一の包括的なレポートに自動的に組み立てることができます。</p>
        <p>クラウド上のCapnoDatabase™レポート作成ツールは、<strong>クラウドアカウントではなくコンピューター上のオフラインデータを使用して同じレポートを作成するためにも使用できます。</strong></p>
      </div>
    ),
  },
  20: {
    title: '筋肉（EMG）モジュール',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">CapnoSoftwareをサードパーティ製Bluetooth EMGセンサーに統合。CapnoLearning中に筋肉活動をライブで観察します。</p>
        <p>ほとんどのバイオフィードバック施術者は、クライアントとの呼吸バイオフィードバックと同時に、筋肉（EMG、筋電図）バイオフィードバックトレーニングを取り入れています。このモジュールは、サードパーティ製EMG Bluetoothセンサーメーカーから最大4つのEMG信号を同時にインポートします。</p>
        <p>このモジュールは、CapnoGO™の呼吸生理機能とHRVモジュール（存在する場合）のHRV生理機能と組み合わせて、マルチチャンネルEMGバイオフィードバックトレーニングを含むようCapnoSoftware™の機能を拡張します。マルチグラフEMGフィードバック画面、EMG履歴グラフ、左右EMGトレーニンググラフを提供します。このモジュールはまた、呼吸生理機能（および存在する場合はHRV）と組み合わせたEMGデータレポートを含むようCapnoDatabase™を拡張します。</p>
        <p className="italic font-semibold">EMGセンサーは、製造元（例：ANR、<a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a>）から直接購入する必要があります。</p>
      </div>
    ),
  },
  21: {
    title: 'Practicumsモジュール',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">CapnoLearningの書籍で紹介されている実習は、個人学習とクライアントの宿題のために自動化されています。</p>
        <p>書籍<em>CapnoLearning: An Introductory Guide</em>（Litchfield &amp; Reamer 2023）には、自己およびクライアントの呼吸習慣評価とCapnoLearning®のための14の実習（practicums）が記載されています。Practicumsモジュールは、自動化されたステップバイステップの指示と実習後のアンケートとともに、14の実習すべての自動化バージョンをCapnoSoftware™にもたらします。実習とアンケートの両方のデータが繰り返しセッションにわたって収集されるにつれて、進捗（またはその欠如）はデジタルおよびグラフィック形式の両方で表示されます。</p>
        <p>レポートは、コンピューターソフトウェア自体の中と、CapnoDatabase™のReportおよびManagementモジュールの両方でアクセスできます。</p>
      </div>
    ),
  },
  22: {
    title: 'Reportsモジュール',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">すべてのCapnoSystem用のPDFレポートを提供します。存在する場合、Managementモジュールが Reportsモジュールに代わります。</p>
        <p>Reportsモジュールには、カスタマイズ、PDFファイルとしての保存、印刷が可能な事前設定済みレポート、セッションメモ、音声メモ、スナップショット、Zoom録画へのアクセス、多数のグラフ制御（注釈付け、スクロール、ズームなど）、数値データ表の閲覧・印刷、グラフのリンク、特定のセッション内での複数データレコードの閲覧、ライブ信号再生、記録データのレポートメモとスナップショットの作成（PDFレポートに含めるため）が含まれます。このモジュールは、コンピューターのCapnoSoftware™と携帯電話アプリの両方からアクセス可能です。</p>
      </div>
    ),
  },
  23: {
    title: 'Trainersモジュール',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">施術者とそのクライアントを結び付け、あなたのCapnoSystemの一部にします。</p>
        <p>多くの施術者は、同じCapnoGO™機器または同じ組織が所有する追加機器を使用している可能性のある同じ組織の同僚と協力しています。</p>
        <p>このモジュールは、複数の施術者（Trainer）が同じADMIN（オーナー）アカウントに独自のログインを持ち、自分自身のClientと作業できるようにします。これにより、ADMINが必要とする、または希望する形で、同僚施術者（Trainer）とそのClientの作業を追跡・確認することが可能になります。</p>
        <p className="italic font-semibold">Trainersモジュールには、ClientsモジュールとManagementモジュールの両方が必要です。</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">自身の呼吸に関心のあるすべての方に<br />呼吸の自己認識、自己探求、自己調整</p>
        <div>
          <p className="font-bold underline mb-2">内容：</p>
          <ul className="space-y-1">
            <li>CapnoSensor™ 1個付きCapnoHeadset™</li>
            <li>CapnoSoftware™、Computerモジュール（Appleおよび/またはPCソフトウェア）</li>
            <li>CapnoDatabase™、Reportモジュール（クラウドアカウント付き）</li>
            <li>1年間無料のソフトウェア＆クラウドサブスクリプション</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">価格：$995.00</p> */}
          <p className="text-gray-500 text-xs">年間ソフトウェア＆クラウドサブスクリプション：$60.00（初年度無料）</p>
          <p className="text-gray-500 text-xs">（改訂、アップデート、クラウドアカウント）</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sports',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">プロおよび真剣なゲーマー向け<br />パフォーマンス向上 - 身体的、認知的、感情的</p>
        <div>
          <p className="font-bold underline mb-2">内容：</p>
          <ul className="space-y-1">
            <li>CapnoSensor™ 1個付きCapnoHeadset™</li>
            <li>CapnoSoftware™、E-sportsアプリケーションモジュール（Appleおよび/またはPCソフトウェア）</li>
            <li>CapnoDatabase™、Reportモジュール（クラウドアカウント）</li>
            <li>1年間無料のソフトウェア＆クラウドサブスクリプション</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">注：追加モジュールを購入するE-sportsのお客様は、ロック解除版のベーシックモジュールも購入する必要があります。</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">価格：$995.00</p> */}
          <p className="text-gray-500 text-xs">年間ソフトウェア＆クラウドサブスクリプション：$60.00（初年度無料）</p>
          <p className="text-gray-500 text-xs">（改訂、アップデート、クラウドアカウント）</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ アドバンストシステム',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">クライアントに呼吸学習サービスを提供する<br />個人開業の施術者向け</p>
        <div>
          <p className="font-bold underline mb-2">内容：</p>
          <p>CapnoGO Basicに</p>
          <p className="font-bold italic mt-1">4つの追加モジュール</p>
          <ul className="space-y-1 mt-1">
            <li>アドバンスド機能モジュール（無料）</li>
            <li>セルフォンモジュール</li>
            <li>Clientsモジュール</li>
            <li>Practicumsモジュール</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">価格：$1,745.00</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ プロフェッショナルシステム',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">呼吸学習サービスを提供し、<br />人、活動、テクノロジーを管理する企業向け</p>
        <div>
          <p className="font-bold underline mb-2">内容：</p>
          <p>CapnoGO Basicに</p>
          <p className="font-bold italic mt-1">追加サービス付きの7つの追加モジュール</p>
          <ul className="space-y-1 mt-1">
            <li>アドバンスド機能モジュール（無料）</li>
            <li>セルフォンモジュール</li>
            <li>Clientsモジュール</li>
            <li>HRVモジュール</li>
            <li>Practicumsモジュール</li>
            <li>Managementモジュール（データベース）</li>
            <li>Trainersモジュール</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>延長保証（2年間、偶発的な損傷を含む）</li>
            <li>1年間無料のライブテクニカルサポート - 4回の予約（以降$195.00）</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">価格：$2,495.00</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'どのCapnoSystem™ — アドバンストかプロフェッショナルか？',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSystem™ プロフェッショナルは、パフォーマンスコンサルティングなど、ビジネスの不可欠な一部として呼吸サービスを提供する施術者、Trainer、コンサルタント向けです。以下の特徴・機能の<strong>いくつでも</strong>当てはまる場合は、CapnoSystem™ プロフェッショナルをお勧めします。</p>
        <ul className="space-y-2">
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
    title: 'CapnoGO™ グループシステム',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">グループでのやり取りにおいて<br />複数のプレイヤーの呼吸生理機能を同時観察するために</p>
        <div>
          <p className="font-bold underline mb-2">内容：</p>
          <p>CapnoGO Basicに</p>
          <p className="font-bold italic mt-1">4つの追加モジュール</p>
          <ul className="space-y-1 mt-1">
            <li>アドバンスド機能モジュール（無料）</li>
            <li>Clientsモジュール</li>
            <li>Groupモジュール</li>
            <li>Managementモジュール</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">価格：CapnoGO™ 1台あたり$1,745.00</p> */}
          <p className="font-bold text-base text-brand">CapnoGO™ 1台あたり</p>
          <p className="text-gray-500 text-xs">CapnoGO機器2〜6台</p>
          <p className="text-gray-500 text-xs">HRV Bluetoothセンサー2〜6台（HRVモジュール使用時）</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'CapnoSensor™について',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSensorは使い捨てのマイクロセンサーです。機器のキャリブレーションが外れている場合、またはCO₂信号が正しく読み取れない場合は、センサーを廃棄して別のものと交換してください。</p>
        <p><strong>個人使用：</strong>個人使用の場合、1つのセンサーを無期限に使用できます。センサーは70%イソプロピルアルコールで清掃できます。スプレーボトルを使用してください。CapnoSensor™に付属の説明書に従ってください。</p>
        <p><strong>専門的使用：</strong>CapnoSensor™をクライアントに割り当ててください。それが自分専用であることを理解してもらってください。費用を料金に含めるか、別途請求してください。クライアントに渡すか、販売してください。CapnoSensor™に付属の袋に名前を書いてください。同じクライアントとであれば無期限に使用できます。同じCapnoSensor™を複数のクライアントで使用しないでください。</p>
        {/* <p className="font-semibold text-brand">CapnoSensor™は5個パックを$295.00で購入できます。</p> */}
      </div>
    ),
  },
  32: {
    title: '複数の機器',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>アプリケーションモジュールは特定の機器のコンポーネントです。購入すると、特定のCapnoHeadset™に割り当てられます。各機器には独自のモジュール構成が必要です。</p>
        <p><em><strong>追加の機器を購入することに決めた場合</strong></em>、それぞれに<strong>独立した</strong>アカウントを設定するか、<strong>同じ</strong>アカウントに含めるかを選択できます。同じアカウントに含める場合、すべてのデータは同じログイン認証情報で一緒に管理されます。同じアカウント内で複数のシステムを構成するには、各CapnoGO機器に少なくともアドバンスド機能、Clients、Managementの3つのモジュールを構成してください。</p>
        <p>例えば、あるCapnoGOシステムにはHRVモジュールを追加し、他には追加しない場合、HRVの作業はその機器を使用しているときにのみ可能になります。例えば、アドバンストシステムとして構成された2台のCapnoGO™機器をリンクするには、アドバンストシステムごとに1つずつ、計2つのManagementモジュールを購入する必要があります。</p>
      </div>
    ),
  },
  33: {
    title: '年間サブスクリプション',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">ソフトウェア＆クラウドサブスクリプション：$60.00</p>
          <p className="italic mb-2">以下のサービスが含まれます：</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>AIサポート</li>
            <li>ソフトウェアアップデート</li>
            <li>ソフトウェア改訂</li>
            <li>データベースクラウドアカウント</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">ライブテクニカルサポート：$195.00</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>予約制のライブソフトウェア・アプリサポート</li>
            <li>4回の予約が含まれます</li>
            <li className="text-red-600 font-medium">このサービスには呼吸コンサルテーションは含まれません。</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: '延長保証',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">アップグレード</p>
          <ul className="space-y-1">
            <li>ベーシックからアドバンストへのアップグレード：$750.00</li>
            <li>ベーシックからプロフェッショナルへのアップグレード：$1,500</li>
            <li>アドバンストからプロフェッショナルへのアップグレード：$750.00</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>5個パック：$295.00（1個あたり$59.00）</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">延長保証</p> */}
          <ul className="space-y-1">
            <li>CapnoGO™と同時に購入する必要があります</li>
            <li>2年間、$145.00</li>
            <li>偶発的な損傷</li>
            <li>使い捨てのCapnoSensor™は含まれません</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default ja
