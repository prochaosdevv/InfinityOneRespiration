import type { SlideData } from '../slides'

// Traditional Chinese slide translations. Only slide ids present here
// override the English base — see getSlides() in data/slides.tsx.
const zhHant: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p><strong className="text-brand">CapnoHeadset™</strong>外觀時尚，是一款外表和功能都展現出色表現力的學習裝置。它輕便（28克）且舒適，佩戴在耳朵上，環繞頭部後方。</p>
        <p>它連接到可輕鬆拆卸的<strong className="text-brand">CapnoSensor™</strong>（一種帶有微電子元件的微型CO₂感測器），可舒適地夾在鼻子上。兩者一起可將即時資料串流傳輸到電腦、平板電腦和手機上進行即時顯示和分析，還能<em><strong>獨立於外部裝置收集並保存資料，以便日後上傳。</strong></em>該CapnoSensor™透過窄而柔軟、半透明的扁平線以磁力方式連接到CapnoHeadset™，在需要或需要時可於幾秒鐘內更換。</p>
        <p>沒有耗材（如鼻導管），但您可以基於任何原因隨時更換CapnoSensor™，例如將其分配給特定人員。這些感測器不需要手動零點校準。水和顆粒物從不構成問題。無需進行CO₂校準；如有疑問，只需更換CapnoSensor™即可。</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™可在PC和Apple電腦上運行。其App模組可在手機（Android和iPhone）以及平板電腦（包括iPad）上運行。</p>
        <p>如其他地方所述，CapnoSoftware是模組化的。它由軟體應用<strong className="text-brand">模組</strong>組成，這些模組構成了呼吸學習系統，即<strong className="text-brand">CapnoSystem</strong>，使用者可依自己的偏好進行自訂，或依建議配置購買。</p>
        <p>它包含眾多即時呼吸生理反饋畫面，包括原始PCO₂、二氧化碳描記圖圖形、呼氣末CO₂（PetCO₂）、呼吸頻率、二氧化碳過低指數（CO₂缺乏指數）、喘息、屏氣和中斷呼吸。</p>
        <p><em><strong>它可以同時管理多達六台獨立的CapnoHeadset™和HRV裝置</strong></em>，用於團體工作（搭配Groupwork模組）。</p>
        <p><em><strong>它可自動連接第三方可穿戴藍牙裝置</strong></em>以取得HRV、EMG和SpO₂資料，然後將其訊號輸出與即時及已記錄的CapnoGO™呼吸資料一起顯示、整合和記錄。</p>
        <p><strong>說明：</strong>請閱讀《CapnoLearning: An Introductory Guide》一書（Litchfield &amp; Reamer，2023年），觀看軟體內提供的眾多影片教學，研讀詳細手冊，就軟體操作與功能向我們的人工智慧尋求解答，並訂閱我們的即時諮詢軟體支援服務。</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoDatabase™由兩個（互斥的）符合HIPAA標準的全面雲端資料庫系統組成：</p>
        <p><strong>(1) 基礎Report模組，用於：</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>檢視資料報告</li>
          <li>編輯資料報告</li>
          <li>下載報告</li>
          <li>列印資料報告</li>
        </ul>
        <p><strong>(2) 全面Management模組，用於：</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>建立、檢視、下載、彙編和列印報告</li>
          <li>管理和追蹤多個Trainer及其Client</li>
          <li>追蹤多個儀器及租賃業務詳情</li>
          <li>團體工作資料報告</li>
          <li>填寫、儲存、上傳、下載和列印課程表格</li>
          <li>獨立的CLIENT登入，用於存取資料、報告和表格</li>
          <li>獨立的TRAINER登入，用於存取資料、報告和表格</li>
          <li>離線資料分析和報告製作工具</li>
          <li>眾多資料報告編輯功能</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: '基礎模組',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">包含PC和Apple軟體，並隨所有CapnoSystem提供。</p>
        <p>基礎模組包括呼吸測試方案、任務挑戰、即時訊號和歷史顯示、顯示管理工具、螢幕管理工具、訊號管理工具、呼吸範本訓練、生理回饋訓練畫面、螢幕和圖表影像擷取（快照）、即時課程中的文字筆記、即時課程中的語音筆記、將筆記和快照儲存到桌面資料夾（獨立於資料記錄）、聽覺回饋、語言回饋、背景監測（例如在電腦上工作時）、訊號閾值管理、即時圖表註解、第三方藍牙SpO₂感測器整合、在已記錄課程中建立多個資料記錄，以及眾多螢幕和顯示功能，如凍結訊號、絕對時間與時鐘時間的X軸、字型大小調整，以及PetCO₂與估計PaCO₂之間的切換。</p>
      </div>
    ),
  },
  13: {
    title: '進階功能模組',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">包含眾多實用功能，包括與其他使用者連結（tethering）。</p>
        <p>除了基礎模組的標準功能外，進階功能模組還提供眾多額外軟體功能，包括在即時訊號畫面上新增伴隨歷史圖表（例如每分鐘呼吸次數和二氧化碳過低指數）、在同一圖表上疊加多個訊號（例如PCO₂與HRV）、估計動脈PetCO₂（PaCO₂）生理回饋、替代視覺生理回饋選項（訊號和背景顏色變化）、建立/儲存自動化任務序列（例如基線、壓力源、恢復）、即時圖表上方多個平均值或中位數的數位顯示（名稱列）、即時圖表上方相關訊號值的數位呈現，例如每分鐘呼吸次數（推論列）、「清除螢幕」選項、替代訊號計量單位（mmHg、kPa、%）、Y軸定位（圖表左側或右側）、圖表上的格線呈現（是/否）、訊號顯示選項（例如線條、長條）、訊號顏色分配、訊號隱藏控制（開、關）、閾值顯示選項（例如顏色和背景）、儲存替代預設初始畫面選項，<strong>以及與其他CapnoGO™擁有者進行連結（tethering）</strong>，即將來自客戶儀器的資料儲存到執業者的雲端帳戶中。</p>
        <p className="italic font-semibold">連結（Tethering）是指將您的CapnoGO™與另一人的CapnoGO™連結起來。這需要Clients模組。</p>
      </div>
    ),
  },
  14: {
    title: '手機模組',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">隨時隨地實踐CapnoLearning。</p>
        <p>許多使用者更喜歡在平板電腦和手機上工作，而不是在電腦上。在電腦上操作也可能不便，甚至無法實現。手機應用程式可透過從Apple App Store或Play Store下載，在Android和iPhone上使用。資料儲存在Report模組或Management模組中。</p>
        <p>手機模組的即時監測、生理回饋和資料記錄包括原始PCO₂（二氧化碳描記圖）、PetCO₂、二氧化碳過低指數、每分鐘呼吸次數，以及第三方SpO₂和HRV生理資料<b>（僅限HRV模組）</b>。
        </p>
        <p>
           應用程式功能包括呼吸範本訓練、測試方案（例如呼吸頻率）、任務挑戰選項、文字和語音筆記、螢幕擷取（快照）、訊號和閾值控制（例如凍結功能）、語言回饋設定、數位讀數（例如SpO₂）、Client和Trainer選擇（僅限Clients和Trainers模組），以及從CapnoHeadset™上傳資料的功能。
        </p>
      </div>
    ),
  },
  15: {
    title: 'Clients模組',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">收集客戶資料、文字筆記、語音筆記和快照。建立報告。</p>
        <p>提供呼吸評估和學習服務的執業者必然希望為特定客戶（或對其他使用者而言——家人、朋友和同事）收集課程資料並產生課程報告。此模組提供此功能。沒有它，您只能在單一名稱（Self）下記錄資料並儲存資訊。</p>
        <p>您可以建立和編輯Client檔案，並將原始資料、課程筆記、螢幕快照和語音筆記儲存到您的CapnoDatabase™ Report模組中。您可以在進入即時畫面之前或之後選擇現有Client或建立新Client。您還可以為您的Client提供獨特的資料庫登入，以便他們檢視自己的資料和報告。</p>
      </div>
    ),
  },
  16: {
    title: 'E-sports模組',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">追蹤遊戲中失敗和成功時刻的呼吸（CO₂）。記錄反應時間、注意力時間和準確性。</p>
        <p>該模組將CapnoLearning®與專業電子競技遊戲（包括<em>《英雄聯盟》</em>、<em>《絕對武力2》</em>和<em>《DOTA 2》</em>）相結合。該模組在遊戲過程中即時追蹤CO₂，並識別由特定事件（例如失分）引發的呼吸習慣，這些習慣會嚴重損害呼吸——即導致低碳酸血症的過度換氣。</p>
        <p>具體而言，它測量低碳酸血症在遊戲關鍵時刻對反應時間、注意力時間和準確性的影響。接著，它為玩家提供工具和自動化練習，幫助他們學會擺脫功能失調的習慣，停用習慣觸發因素，並建立能夠優化呼吸和提升表現的新習慣。</p>
        <p>除上述表現測量外，它還可能改善短期記憶和策略決策，並減少表現焦慮和其他有害情緒，例如由低碳酸血症引發的憤怒。</p>
        <p className="font-semibold italic text-gray-600">注意：CapnoGO™ E-sports系統還包括一個鎖定版本的基礎模組；使用其他模組需要購買解鎖版的基礎模組（250.00美元）。</p>
      </div>
    ),
  },
  17: {
    title: 'Groupwork模組',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">在工作坊環境中，最多可同時使用六台CapnoGO儀器，包括HRV。</p>
        <p>許多執業者以團體形式與客戶合作。在某些團體中，成員之間相互分享各自的個人呼吸生理資料，並在執業者的指導下相互學習，例如孕婦團體。在其他團體中，執業者監測成員面對相同挑戰或進行相同活動時的生理資料，例如急救人員和運動員。此模組可即時觀察最多六名受試者的呼吸行為和HRV。獨特的團體工作報告（包括數位和圖表形式）隨後可在CapnoDatabase™（Management模組）中檢視。</p>
        <p className="italic font-semibold">此模組需要Clients和Management模組。</p>
      </div>
    ),
  },
  18: {
    title: 'HRV模組',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">將您的CapnoSoftware和手機模組連接到第三方HRV裝置。將即時HRV與即時呼吸生理資料和資料報告整合。</p>
        <p>全球人們都在進行HRV訓練，其中呼吸訓練是重要組成部分，用於壓力和情緒管理。HRV模組可從第三方藍牙感測器製造商（例如Amazon上有售的Polar心率帶）匯入ECG或PPG資料，並擴展CapnoSoftware™的功能，使其包含與CapnoLearning®相結合的全面HRV生理回饋訓練。</p>
        <p>它將HRV訓練的個人和專業應用與電腦、平板電腦和手機上的PCO₂監測相結合。圖表包括即時逐次心跳心率、呼吸性竇性心律不整（RSA）振幅、訊號歷史（平均值或中位數的即時串流）、R-R間期時間（心動週期圖）、FFT圖形（頻譜分析）、個別頻帶（VLF、LF和HF），以及活化、副交感神經張力和副交感神經儲備的指數。</p>
        <p>畫面包括這些相同訊號與呼吸生理資料（例如原始PCO₂和PetCO₂）的多個圖表。手機模組應用程式提供上述內容的簡化版本。</p>
        <p className="italic font-semibold">此模組需要第三方HRV藍牙裝置，例如Polar心率帶（H9和H10）。</p>
      </div>
    ),
  },
  19: {
    title: 'Management模組',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">為提供呼吸服務提供全面的機構管理功能。</p>
        <p>Management模組取代了Reports模組，並與Client、Trainer和Groupwork模組結合，提供人員、活動和資料的全面管理，包括客戶、課程、多個trainer、多個儀器、團體工作、現場追蹤、儀器租賃、連結到獨立儀器、表格及其填寫、自動化報告彙編和作業分配。</p>
        <p>同行trainer擁有自己的登入帳戶，可以追蹤自己的客戶，客戶也可以登入檢視自己的課程資料、執業者報告和已填寫的表格。ADMIN（擁有者）可以追蹤所有trainer、儀器、客戶和課程。此模組可從電腦CapnoSoftware™和手機應用程式中存取。</p>
        <p>有眾多預先配置的課程報告可供選擇，包括個人和團體報告，可以重新配置和儲存。執業者可以選擇特定記錄並自動將其彙編成一份綜合報告，例如課程與報告筆記、課程與報告快照、已填寫的表格、數字資料、圖表和註解。</p>
        <p>雲端的CapnoDatabase™報告製作工具<strong>也可用於使用電腦上離線資料建立相同的報告</strong>，而不僅限於雲端帳戶中的資料。</p>
      </div>
    ),
  },
  20: {
    title: '肌肉（EMG）模組',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">將CapnoSoftware與第三方藍牙EMG感測器整合。在CapnoLearning期間即時觀察肌肉活動。</p>
        <p>大多數生理回饋執業者在與客戶進行呼吸生理回饋的同時，也會納入肌肉（EMG，肌電圖）生理回饋訓練。此模組可從第三方EMG藍牙感測器製造商同時匯入多達四個EMG訊號。</p>
        <p>該模組擴展了CapnoSoftware™的功能，使其包含與CapnoGO™的呼吸生理資料和HRV模組（若有）的HRV生理資料相結合的多通道EMG生理回饋訓練。它提供多圖EMG回饋畫面、EMG歷史圖表和左右EMG訓練圖表。該模組還擴展了CapnoDatabase™，使其包含與呼吸生理資料（以及HRV，若有）相結合的EMG資料報告。</p>
        <p className="italic font-semibold">EMG感測器必須直接向製造商購買，例如ANR，網址為<a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Practicums模組',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">CapnoLearning書籍中介紹的實習練習已自動化，用於個人學習和客戶作業指派。</p>
        <p>《CapnoLearning: An Introductory Guide》一書（Litchfield &amp; Reamer，2023年）描述了14項實習練習（practicums），用於自我和客戶呼吸習慣評估以及CapnoLearning®。Practicums模組將所有14項實習練習的自動化版本引入CapnoSoftware™，並配有自動化的逐步說明和實習後問卷。隨著實習和問卷資料在重複課程中不斷收集，進展（或缺乏進展）將以數位和圖表形式呈現。</p>
        <p>報告既可以在電腦軟體本身中存取，也可以在CapnoDatabase™的Report和Management模組中存取。</p>
      </div>
    ),
  },
  22: {
    title: 'Reports模組',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">為所有CapnoSystem提供PDF報告。若有Management模組，則由其取代Reports模組。</p>
        <p>Reports模組包括可自訂、儲存為PDF檔案並列印的預先配置報告；存取課程筆記、語音筆記、快照和Zoom錄影；眾多圖表控制功能（例如註解、捲動、縮放）、數字資料表檢視和列印、圖表連結、在特定課程中檢視多個資料記錄以及即時訊號回放；以及製作報告筆記和記錄資料快照，以納入PDF報告。此模組可從電腦CapnoSoftware™和手機應用程式中存取。</p>
      </div>
    ),
  },
  23: {
    title: 'Trainers模組',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">將執業者及其客戶關聯起來，使其成為您CapnoSystem的一部分。</p>
        <p>許多執業者與同一組織的同事合作，這些同事可能使用同一台CapnoGO™儀器或同一組織擁有的其他儀器。</p>
        <p>此模組為多個執業者（Trainer）提供在同一ADMIN（擁有者）帳戶下的獨立登入，以便與自己的客戶合作。這使得追蹤和審查同事執業者（trainer）及其客戶的工作成為可能，可根據ADMIN的要求/意願進行。</p>
        <p className="italic font-semibold">Trainers模組需要同時具備Clients模組和Management模組。</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">適合任何對自身呼吸感興趣的人<br />呼吸自我意識、自我探索和自我調節</p>
        <div>
          <p className="font-bold underline mb-2">包含：</p>
          <ul className="space-y-1">
            <li>配一個CapnoSensor™的CapnoHeadset™</li>
            <li>CapnoSoftware™，Computer模組（Apple和/或PC軟體）</li>
            <li>CapnoDatabase™，Report模組（含雲端帳戶）</li>
            <li>一年免費軟體與雲端訂閱</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">價格：$995.00</p> */}
          <p className="text-gray-500 text-xs">年度軟體與雲端訂閱：$60.00（首年免費）</p>
          <p className="text-gray-500 text-xs">（修訂、更新、雲端帳戶）</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sports',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">適合專業及認真的玩家<br />提升表現 - 身體、認知和情緒方面</p>
        <div>
          <p className="font-bold underline mb-2">包含：</p>
          <ul className="space-y-1">
            <li>配一個CapnoSensor™的CapnoHeadset™</li>
            <li>CapnoSoftware™，E-sports應用模組（Apple和/或PC軟體）</li>
            <li>CapnoDatabase™，Report模組（雲端帳戶）</li>
            <li>一年免費軟體與雲端訂閱</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">注意：購買額外模組的E-sports客戶也必須購買解鎖版基礎模組。</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">價格：$995.00</p> */}
          <p className="text-gray-500 text-xs">年度軟體與雲端訂閱：$60.00（首年免費）</p>
          <p className="text-gray-500 text-xs">（修訂、更新、雲端帳戶）</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ 進階系統',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">適合為客戶提供<br />呼吸學習服務的獨立執業者</p>
        <div>
          <p className="font-bold underline mb-2">包含：</p>
          <p>CapnoGO Basic，附加</p>
          <p className="font-bold italic mt-1">四個額外模組</p>
          <ul className="space-y-1 mt-1">
            <li>進階功能模組（免費）</li>
            <li>手機模組</li>
            <li>Clients模組</li>
            <li>Practicums模組</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">價格：$1,745.00</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ 專業系統',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">適合提供呼吸學習服務、<br />同時管理人員、活動和技術的企業</p>
        <div>
          <p className="font-bold underline mb-2">包含：</p>
          <p>CapnoGO Basic，附加</p>
          <p className="font-bold italic mt-1">七個附加額外服務的額外模組</p>
          <ul className="space-y-1 mt-1">
            <li>進階功能模組（免費）</li>
            <li>手機模組</li>
            <li>Clients模組</li>
            <li>HRV模組</li>
            <li>Practicums模組</li>
            <li>Management模組（資料庫）</li>
            <li>Trainers模組</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>延長保固（兩年，含意外損壞）</li>
            <li>一年免費即時技術支援 - 四次預約（之後$195.00）</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">價格：$2,495.00</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: '選擇哪種CapnoSystem™ — 進階還是專業？',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSystem™專業版適用於將呼吸服務作為其業務組成部分的執業者、trainer和顧問，例如績效諮詢。如果以下<strong>任意數量</strong>的特點/功能符合您的情況，我們建議您選擇CapnoSystem™專業版。</p>
        <ul className="space-y-2">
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
    title: 'CapnoGO™ 團體系統',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">用於在團體互動中<br />同步觀察多名玩家的呼吸生理資料</p>
        <div>
          <p className="font-bold underline mb-2">包含：</p>
          <p>CapnoGO Basic，附加</p>
          <p className="font-bold italic mt-1">四個額外模組</p>
          <ul className="space-y-1 mt-1">
            <li>進階功能模組（免費）</li>
            <li>Clients模組</li>
            <li>Group模組</li>
            <li>Management模組</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">價格：每台CapnoGO™ $1,745.00</p> */}
          <p className="font-bold text-base text-brand">每台CapnoGO™</p>
          <p className="text-gray-500 text-xs">2至6台CapnoGO儀器</p>
          <p className="text-gray-500 text-xs">2至6個HRV藍牙感測器（搭配HRV模組）</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'CapnoSensor™介紹',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSensor是一種一次性微型感測器。如果您的儀器校準失準或CO₂訊號讀數不正確，請丟棄該感測器並更換另一個。</p>
        <p><strong>個人使用：</strong>個人使用時，您可以無限期使用同一個感測器。您可以使用70%異丙醇清潔感測器，請使用噴霧瓶進行操作。請遵循CapnoSensor™附帶的說明。</p>
        <p><strong>專業使用：</strong>將CapnoSensor™分配給某位客戶。確保他們理解這僅供其本人使用。可將費用計入您的收費中，或單獨收取。將其交給或出售給您的客戶。在CapnoSensor™附帶的袋子上寫下他們的姓名。您可以與同一位客戶無限期使用該感測器。請勿將同一個CapnoSensor™用於多名客戶。</p>
        {/* <p className="font-semibold text-brand">您可以以$295.00購買五個裝的CapnoSensor™。</p> */}
      </div>
    ),
  },
  32: {
    title: '多台儀器',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>應用模組是特定儀器的組成部分。購買後，會分配給特定的CapnoHeadset™。每台儀器都需要自己的模組配置。</p>
        <p><em><strong>如果您決定購買額外的儀器</strong></em>，您可以選擇為每台儀器設定<strong>獨立</strong>帳戶，<strong>或</strong>將它們納入<strong>同一</strong>帳戶。如果將它們納入同一帳戶，所有儀器的資料將使用相同的登入憑證一起管理。若要在同一帳戶內配置多個系統，請為每台CapnoGO儀器至少配置以下三個模組：進階功能、Clients和Management。</p>
        <p>例如，如果您為一台CapnoGO系統新增了HRV模組，而未為其他系統新增，則只有使用該儀器時才能進行HRV工作。例如，連結兩台配置為進階系統的CapnoGO™儀器需要購買兩個Management模組，每個進階系統一個。</p>
      </div>
    ),
  },
  33: {
    title: '年度訂閱',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">軟體與雲端訂閱：$60.00</p>
          <p className="italic mb-2">包含以下服務：</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>AI支援</li>
            <li>軟體更新</li>
            <li>軟體修訂</li>
            <li>資料庫雲端帳戶</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">即時技術支援：$195.00</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>預約即時軟體和應用程式支援</li>
            <li>包含四次預約</li>
            <li className="text-red-600 font-medium">此服務不包括呼吸諮詢。</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: '延長保固',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">升級</p>
          <ul className="space-y-1">
            <li>基礎版升級至進階版：$750.00</li>
            <li>基礎版升級至專業版：$1,500</li>
            <li>進階版升級至專業版：$750.00</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>五個裝：$295.00（每個$59.00）</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">延長保固</p> */}
          <ul className="space-y-1">
            <li>必須與CapnoGO™一同購買</li>
            <li>兩年，$145.00</li>
            <li>意外損壞</li>
            <li>不包括一次性CapnoSensor™</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default zhHant
