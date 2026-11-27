import type { ContentBlocksData } from './types'

// Traditional Chinese translations for the CapnoGO content blocks
// (components/capnogo-content-blocks.tsx). Where text overlaps with
// data/slideTranslations/zh-Hant.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34), the
// existing translations are reused/adapted for consistency.
const zhHant: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">專利申請中</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong>
        是一款健康裝置，從呼吸生理學和行為學的角度教導、學習、指導和探索呼吸行為。
      </p>
      <p>
        CapnoGO將呼吸生理學、CO₂技術和行為科學結合起來，幫助使用者學習優化呼吸和表現的呼吸行為與習慣。
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong>
        是一種用於識別、調整、擺脫和學習直接影響二氧化碳（CO₂）調節的呼吸習慣的技術；即
        <strong className="italic text-gray-900">CapnoLearning®</strong>。
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong>
        是一款電子健康耳機，與CapnoSensor™、CapnoSoftware™和CapnoDatabase™搭配使用，提供即時反饋，幫助學習自我調節CO₂並優化呼吸。
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong>
        所做的遠不止提供關於您呼吸的有趣重要資訊；它提供即時行為解決方案，以優化呼吸。
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">應用領域</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO可以幫助任何人</strong>
        ，無論是專業使用者還是個人使用者，只要他們從呼吸生理學和表現的角度對呼吸科學有濃厚興趣。CapnoGO™旨在幫助因行為性呼吸受損而存在缺陷和症狀的人們學習改善健康、優化表現的呼吸習慣。
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO的專業應用</strong>
        是執業者為客戶提供諮詢的場景，適用於運動教練、企業培訓師、心理諮詢師、急救人員、健身教練、健康教育工作者、醫療保健從業者、人類服務提供者、心理健康專業人士、表現顧問、私人教練、自助專家（如瑜伽、冥想）以及教師。
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO的個人應用</strong>
        是使用者探索自身呼吸的場景，適用於任何有興趣識別和了解影響個人健康與表現的呼吸行為、習慣和模式的人，包括特定的缺陷和症狀（例如考試期間的注意力缺陷）。
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>
        是呼吸學習系統。它由CapnoHeadset™、CapnoSensor™、CapnoSoftware™和CapnoDatabase™組成，共同為使用者提供全面的CapnoLearning課程，學習自我調節CO₂以優化呼吸和表現。
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>
        與電子<strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>
        一起，<span className="text-red-600">提供</span>
        創新突破性技術（專利申請中），可隨時隨地佩戴，用於學習呼吸自我調節，包括CO₂觀察、生理回饋和資料記錄（例如在運動活動期間）。
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong>
        是模組化的。它由10個特定的應用模組（CapnoModules™）組成，可在PC和Apple電腦、平板電腦和手機上使用。使用者可以根據自己的需求配置或客製化獨特的CapnoSystem，也可以購買建議的System：
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong>（個人使用者）、
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong>（遊戲玩家）、
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong>（獨立執業者）、Professional
        （企業）和<strong className="italic text-[rgb(77,0,77)]">Group</strong>（研討會主持人）。
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong>
        透過其兩個雲端模組，由兩個符合HIPAA標準的資料分析應用（Reports和Management模組）組成，用於建立、編輯和管理呼吸及相關生理資料報告。
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong>
        外觀時尚，是一款外表和功能都展現出色表現力的學習裝置。它輕便（28克）且舒適，佩戴在耳朵上，環繞頭部後方。
      </p>
      <p>
        它連接到可輕鬆拆卸的<strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong>
        （一種帶有微電子元件的微型CO₂感測器），可舒適地夾在鼻子上。兩者一起可將即時資料串流傳輸到電腦、平板電腦和手機上進行即時顯示和分析，還能獨立於外部裝置收集並保存資料，以便日後上傳。該CapnoSensor™透過窄而柔軟、半透明的扁平線以磁力方式連接到CapnoHeadset™，在需要或需要時可於幾秒鐘內更換。
      </p>
      <p>
        沒有耗材（如鼻導管），但您可以基於任何原因隨時更換CapnoSensor™，例如將其分配給特定人員。這些感測器不需要手動零點校準。水和顆粒物從不構成問題。無需進行CO₂校準；如有疑問，只需更換CapnoSensor™即可。
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor是一種一次性微型感測器。如果您的儀器校準失準或CO₂訊號讀數不正確，請丟棄該感測器並更換另一個。
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">個人使用</h4>
          <p className="text-sm text-gray-700">
            個人使用時，您可以無限期使用同一個感測器。您可以使用70%異丙醇清潔感測器，請使用噴霧瓶進行操作。請遵循CapnoSensor™附帶的說明。
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">專業使用</h4>
          <p className="text-sm text-gray-700">
            將CapnoSensor™分配給某位客戶。確保他們理解這僅供其本人使用。可將費用計入您的收費中，或單獨收取。將其交給或出售給您的客戶。在CapnoSensor™附帶的袋子上寫下他們的姓名。您可以與同一位客戶無限期使用該感測器。請勿將同一個CapnoSensor™用於多名客戶。
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        您可以以$295.00購買五個裝的CapnoSensor™。
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong>
          可在PC和Apple電腦上運行。其App模組可在手機（Android和iPhone）以及平板電腦（包括iPad）上運行。
        </p>
        <p>
          如其他地方所述，CapnoSoftware是模組化的。它由軟體應用
          <strong className="italic text-[rgb(77,0,77)]">模組</strong>
          組成，這些模組構成了呼吸學習系統，即
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>
          ，使用者可依自己的偏好進行自訂，或依建議配置購買。
        </p>
        <p>
          它包含眾多即時呼吸生理反饋畫面，包括原始PCO₂、二氧化碳描記圖圖形、呼氣末CO₂（PetCO₂）、呼吸頻率、二氧化碳過低指數（CO₂缺乏指數）、喘息、屏氣和中斷呼吸。
        </p>
        <p>
          <strong className="italic text-gray-900">
            它可以同時管理多達六台獨立的CapnoHeadsets™和HRV裝置
          </strong>
          ，用於團體工作（搭配Groupwork模組）。
          <strong className="italic text-gray-900">
            它可自動連接第三方可穿戴藍牙裝置以取得HRV、EMG和SpO₂資料，
          </strong>
          然後將其訊號輸出與即時及已記錄的CapnoGO™呼吸資料一起顯示、整合和記錄。
        </p>
        <p>
          <strong className="text-gray-900">說明：</strong>請閱讀《CapnoLearning: An Introductory
          Guide》一書（Litchfield &amp;
          Reamer，2023年），觀看軟體內提供的眾多影片教學，研讀詳細手冊，就軟體操作與功能向我們的人工智慧尋求解答，並訂閱我們的即時諮詢軟體支援服務。
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong>
        由兩個（互斥的）符合HIPAA標準的全面雲端資料庫系統組成：
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            基礎<span className="text-[rgb(77,0,77)]">Report模組</span>，用於：
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• 檢視資料報告；</li>
            <li>• 編輯資料報告；</li>
            <li>• 下載報告；以及</li>
            <li>• 列印資料報告。</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            全面<span className="text-[rgb(77,0,77)]">Management模組</span>，用於：
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• 建立、檢視、下載、彙編和列印報告；</li>
            <li>• 管理和追蹤多個Trainer及其Client；</li>
            <li>• 追蹤多個儀器及租賃業務詳情；</li>
            <li>• 團體工作資料報告；</li>
            <li>• 填寫、儲存、上傳、下載和列印課程表格；</li>
            <li>• 獨立的CLIENT登入，用於存取資料、報告和表格；</li>
            <li>• 獨立的TRAINER登入，用於存取資料、報告和表格；</li>
            <li>• 離線資料分析和報告製作工具；以及</li>
            <li>• 眾多資料報告編輯功能。</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem選項</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">基礎配置</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">適合任何對自身呼吸感興趣的人 — 呼吸自我意識、自我探索和自我調節</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">適合專業及認真的玩家 — 提升表現：身體、認知和情緒方面</p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">建議CapnoSystem</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ 進階系統</p>
            <p className="text-sm">適合為客戶提供呼吸學習服務的獨立執業者</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ 專業系統</p>
            <p className="text-sm">適合提供呼吸學習服務、同時管理人員、活動和技術的企業</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ 團體系統（2至6台儀器）</p>
            <p className="text-sm">用於在團體互動中同步觀察多名玩家的呼吸生理資料</p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>注意：</strong>您可以隨時為這些系統中的任何一個新增模組，例如肌肉（EMG）模組。
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">進階還是專業</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™專業版適用於將呼吸服務作為其業務組成部分的執業者、trainer和顧問，例如績效諮詢。如果以下任意數量的特點/功能符合您的情況，我們建議您選擇CapnoSystem™專業版。
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          '一套全面的呼吸服務管理系統對我們來說非常理想。',
          '我們計劃在業務中使用多台儀器，例如在健身中心。',
          '將有多名執業者使用CapnoGO™。',
          '我們計劃在現場收集資料，而不僅限於現場之外。',
          '客戶需要自己的登入帳戶來檢視自己的資料和報告。',
          '我們計劃將CapnoGO™儀器租給客戶。',
          '自訂並自動化資料報告對我們很重要。',
          '我們必須能夠離線建立資料報告，而不僅限於雲端。',
          '為客戶和trainer提供內建訪談表格會對我們很有幫助。',
          '我們將把CapnoGO™用於研究目的。',
          '多模態工作，即EMG和HRV，是我們服務的基礎。',
          '與多個客戶和儀器進行的團體工作符合我們的服務模式。',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">多台儀器</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        應用模組是特定儀器的組成部分。購買後，會分配給特定的CapnoHeadsets™。每台儀器都需要自己的模組配置。
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">如果您決定購買額外的儀器</strong>
        ，您可以選擇為每台儀器設定<strong>獨立</strong>帳戶，<strong>或</strong>
        將它們納入<strong>同一</strong>
        帳戶。如果將它們納入同一帳戶，所有儀器的資料將使用相同的登入憑證一起管理。若要在同一帳戶內配置多個系統，請為每台CapnoGO儀器至少配置以下三個模組：
        <strong className="italic">進階功能、Clients和Management</strong>。
      </p>
      <p className="text-gray-700 leading-relaxed">
        例如，如果您為一台CapnoGO系統新增了HRV模組，而未為其他系統新增，則只有使用該儀器時才能進行HRV工作。例如，連結兩台配置為進階系統的CapnoGO™儀器需要購買兩個Management模組，每個進階系統一個。
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">產品</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic：</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports：</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>

      <p className="font-bold italic mt-6">建議的預先配置CapnoSystem™：</p>
      <p>購買System可免費獲得進階功能模組。</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> 進階系統：{' '}
          <strong className="text-black">$1,745.00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> 專業系統：{' '}
          <strong className="text-black">$2,495.00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> 團體系統（2至6台儀器）：{' '}
          <strong className="text-black">每台$1,745</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>個別模組：</span> <strong className="text-black">每個$250.00</strong>
        </p>
        <p>
          CapnoSensors：<strong className="text-black">$295.00</strong> 每五個裝一包
        </p>
      </div>

      <div className="mt-6">
        <p>
          延長保固：<strong className="text-black">$145.00</strong>
        </p>
        <p>必須與CapnoGO™一同購買</p>
        <p>兩年，意外損壞</p>
        <p>不包括一次性CapnoSensor™</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">年度訂閱</h2>

      <p className="font-bold">
        軟體與雲端訂閱：<strong className="text-black">$60.00</strong>
      </p>
      <p className="italic mt-4">包含以下服務：</p>
      <p>AI支援</p>
      <p>軟體更新</p>
      <p>軟體修訂</p>
      <p>資料庫雲端帳戶</p>

      <p className="font-bold mt-6">
        即時技術支援：<strong className="text-black">$195.00</strong>
      </p>
      <p className="mt-2">預約即時軟體和應用程式支援</p>
      <p>包含四次預約</p>
      <p>此服務不包括呼吸諮詢。</p>
    </div>
  ),

  'system-detail': {
    price: '價格',
    includes: '包含',
  },

  'products-label': '產品',
  'annual-subscriptions-label': '年度訂閱',
}

export default zhHant
