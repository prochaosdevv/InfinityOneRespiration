import type { CapnoDataTranslation } from '@/lib/capno-data'

// Traditional Chinese translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const zhHant: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: '進階功能模組',
      tagline: '包含許多實用功能,包括與其他使用者的連結(tethering)。',
      paragraphs: [
        '除了基礎模組的標準功能外,進階功能模組還提供許多額外的軟體功能,包括在即時訊號畫面上新增歷史圖表(例如每分鐘呼吸次數與二氧化碳指數)、在同一圖表上疊加多個訊號(例如PCO₂與HRV)、估算動脈PetCO₂(PaCO₂)生理回饋、替代視覺化生理回饋選項(訊號與背景顏色變化)、建立/儲存自動化任務序列(例如基準線、壓力源、恢復)、於即時圖表上方顯示多個平均值或中位數的數位讀數(名稱列)、於即時圖表上方顯示相關訊號值的數位呈現,例如每分鐘呼吸次數(附加資訊列)、「清除畫面」選項、替代訊號測量單位(mmHg、kPa、%)、Y軸定位(圖表左側或右側)、圖表格線顯示(開/關)、訊號顯示選項(例如線條、長條圖)、訊號顏色指派、訊號隱藏控制(開、關)、閾值顯示選項(例如顏色與背景)、儲存替代初始預設畫面選項,以及與其他CapnoGO™使用者的連結(tethering),即將來自客戶儀器的資料儲存至治療師的雲端帳戶中。',
      ],
      requires: '連結(Tethering)是指將您的CapnoGO™與他人的CapnoGO™連接起來,這需要Clients模組。',
    },
    cellphone: {
      name: '行動裝置模組',
      tagline: '隨時隨地練習CapnoLearning。',
      paragraphs: [
        '許多使用者偏好在平板電腦與手機上操作,而非電腦。在電腦上操作也可能不方便,甚至無法進行。此手機應用程式同時支援Android與iPhone,可從Apple App Store或Play Store下載。資料會儲存於Reports模組或Management模組中。',
        '行動裝置模組的即時監測、生理回饋與資料記錄包括原始PCO₂(呼氣末二氧化碳圖)、PetCO₂、二氧化碳指數、每分鐘呼吸次數,以及第三方SpO₂與HRV生理資料(§僅限使用HRV模組§)。',
        '應用程式功能包括呼吸範本訓練、測試協定(例如呼吸頻率)、任務挑戰選項、文字與語音記錄、螢幕擷取(快照)、訊號與閾值控制(例如凍結功能)、語音回饋設定、數位讀數(例如SpO₂)、Client與Trainer選擇(僅限使用Clients與Trainers模組),以及從CapnoHeadset™上傳資料的功能。',
      ],
    },
    clients: {
      name: 'Clients模組',
      tagline: '收集客戶資料、文字記錄、語音記錄與螢幕截圖,並產生報告。',
      paragraphs: [
        '提供呼吸評估與學習服務的治療師必然需要為特定客戶(或其他使用者,如家人、朋友與同事)收集療程資料並產生療程報告。此模組提供這項功能。若無此模組,您只能以單一名稱(Self)記錄資料並儲存資訊。您可以建立與編輯Client檔案,並將原始資料、療程記錄、螢幕截圖與語音記錄儲存於CapnoDatabase™的Reports模組中。您可以在進入即時畫面前後選擇現有的Client或建立新的Client。您也可以為您的Client提供專屬資料庫登入帳號,以便他們查看自己的資料與報告。',
      ],
    },
    basic: {
      name: '電腦模組',
      tagline: '包含PC與Apple軟體,所有CapnoSystem皆已內建此模組。',
      paragraphs: [
        '基礎模組包括呼吸測試協定、任務挑戰、即時訊號與歷史記錄顯示、顯示管理工具、螢幕管理工具、訊號管理工具、呼吸範本訓練、生理回饋訓練畫面、螢幕與圖表截圖(快照)、即時療程文字記錄、即時療程語音記錄、將記錄與截圖儲存至桌面資料夾(獨立於資料記錄)、聽覺回饋、語音回饋、背景監測(例如在您使用電腦處理其他事務時)、訊號閾值管理、即時圖表註記、第三方藍牙SpO₂感測器整合、在已記錄的療程中建立多筆資料記錄,以及許多螢幕與顯示功能,例如凍結訊號、X軸絕對時間與時鐘時間切換、字型大小調整,以及PetCO₂與估算PaCO₂的切換。',
      ],
    },
    esports: {
      name: '電競模組',
      tagline: '追蹤遊戲中失敗與成功時刻的呼吸(CO₂)變化。\n記錄反應時間、注意力持續時間與準確度。',
      paragraphs: [
        '此模組將CapnoLearning®與專業電競遊戲結合,包括《英雄聯盟》、《絕地要塞2》與《DOTA 2》。此模組於遊戲過程中即時追蹤CO₂數值,並識別由特定事件(例如失分)觸發、嚴重影響呼吸的呼吸習慣——即導致低碳酸血症的過度換氣。',
        '具體而言,它會測量低碳酸血症在遊戲關鍵時刻對反應時間、注意力持續時間與準確度的影響。接著,它會為玩家提供工具與自動化練習,協助他們學會擺脫功能失調的習慣、消除習慣觸發因子,並建立能優化呼吸、提升表現的新習慣。',
        '除上述表現指標外,它也可能改善短期記憶與策略決策能力,並減少表現焦慮及其他不利情緒,例如由低碳酸血症引發的憤怒。',
      ],
      requires: '注意:CapnoGO™電競系統也包含一個鎖定版本的基礎模組;使用附加模組需購買解鎖版本的基礎模組($250.00)。',
    },
    groupwork: {
      name: 'Groupwork模組',
      tagline: '在工作坊環境中,可同時使用多達六台CapnoGO儀器\n(包括HRV)進行操作。',
      paragraphs: [
        '許多治療師會以團體形式與客戶合作。在某些團體中,成員彼此分享個人呼吸生理資料,並在治療師的指導下相互學習,例如孕婦團體。在其他團體中,治療師會在成員面對相同挑戰或進行相同活動時監測其生理資料,例如緊急救護人員與運動員。此模組支援同時對多達六名對象進行呼吸行為與HRV的即時觀察。獨特的團體工作報告(包括數位與圖表報告)隨後可於CapnoDatabase™(Management模組)中取得。',
      ],
      requires: '此模組需要Clients模組與Management模組。',
    },
    hrv: {
      name: 'HRV模組',
      tagline: '將您的CapnoSoftware與行動裝置模組連接至第三方HRV裝置。\n將即時HRV與即時呼吸生理資料及資料報告整合。',
      paragraphs: [
        '世界各地的人都在進行HRV訓練,而呼吸訓練是其中重要的一環,用於壓力與情緒管理。HRV模組可從第三方藍牙感測器製造商(例如Amazon上有售的Polar心率帶)匯入心電圖(ECG)或光體積變化描記圖(PPG)資料,並擴充CapnoSoftware™的功能,使其能結合CapnoLearning®提供全面的HRV生理回饋訓練。',
        '它將HRV訓練的個人與專業應用,與電腦、平板電腦及手機上的PCO₂監測相結合。圖表包括即時逐搏心率、呼吸性竇性心律不整(RSA)振幅、訊號歷史記錄(平均值或中位數的即時串流)、R-R間期時間(心動週期圖)、FFT圖表(頻譜分析)、獨立頻段(VLF、LF與HF),以及活化指數、副交感神經張力與副交感神經儲備指數。',
        '畫面包括這些相同訊號與呼吸生理資料(例如原始PCO₂與PetCO₂)結合的多個圖表。行動裝置模組應用程式提供上述內容的簡化版本。',
      ],
      requires: '此模組需要第三方藍牙HRV裝置,例如Polar心率帶(H9與H10)。',
    },
    management: {
      name: 'Management模組',
      tagline: '為提供呼吸服務\n提供全面的執業管理功能。',
      paragraphs: [
        'Management模組取代了Reports模組,並與Clients、Trainers及Groupwork模組結合使用,可全面管理人員、活動與資料,包括客戶、療程、多位trainer、多台儀器、團體工作、外勤追蹤、儀器租賃、與獨立儀器的連結、表單及其填寫、自動整合報告以及作業指派。',
        '同事trainer擁有各自的登入帳號,可追蹤各自的客戶,客戶也可登入查看自己的療程資料、治療師報告與已填寫的表單。ADMIN(擁有者)可追蹤所有trainer、儀器、客戶與療程。此模組可透過電腦版CapnoSoftware™與手機應用程式存取。',
        '有許多預先設定的療程報告可供選擇,包括個人與團體報告,均可重新設定並儲存。治療師可選擇特定記錄,自動整合成一份完整報告,例如療程與報告記錄、療程與報告截圖、已填寫的表單、數值資料、圖表與註記。雲端CapnoDatabase™的報告產生工具也可用於使用電腦離線儲存的資料(而非雲端帳戶中的資料)建立相同的報告。',
      ],
    },
    muscles: {
      name: '肌肉(EMG)模組',
      tagline: '將CapnoSoftware與第三方藍牙EMG感測器整合。\n在CapnoLearning過程中觀察即時肌肉活動。',
      paragraphs: [
        '大多數生理回饋治療師在為客戶進行呼吸生理回饋時,會同時加入肌肉(EMG,肌電圖)生理回饋訓練。此模組可同時從第三方藍牙EMG感測器製造商匯入多達四路EMG訊號。',
        '此模組擴充了CapnoSoftware™的功能,可結合CapnoGO™的呼吸生理資料以及HRV模組(如已安裝)的HRV生理資料,進行多通道EMG生理回饋訓練。它提供多圖表EMG回饋畫面、EMG歷史圖表以及左右EMG訓練圖表。此模組也擴充了CapnoDatabase™,可產生結合呼吸(若已安裝HRV模組,亦包括HRV)生理資料的EMG資料報告。',
      ],
      requires: 'EMG感測器須直接向製造商購買,例如ANR(網址:www.anrcorp.com)。',
    },
    practicums: {
      name: 'Practicums模組',
      tagline: 'CapnoLearning書籍中介紹的實作練習已實現自動化,\n可用於個人學習與客戶作業。',
      paragraphs: [
        '《CapnoLearning: An Introductory Guide》(Litchfield & Reamer,2023年)一書介紹了14項用於自我及客戶呼吸習慣評估以及CapnoLearning®的實作練習。Practicums模組將全部14項實作練習的自動化版本引入CapnoSoftware™,並附有自動化逐步指導與練習後問卷。由於練習與問卷資料均透過重複的療程收集,進度(或缺乏進度)將以數位與圖表兩種形式呈現。',
        '報告可在電腦軟體內查看,也可在CapnoDatabase™的Reports與Management模組中查看。',
      ],
    },
    reports: {
      name: 'Reports模組',
      tagline: '為所有CapnoSystem提供PDF報告。\n若已安裝Management模組,則該模組將取代Reports模組。',
      paragraphs: [
        'Reports模組包括可自訂、儲存為PDF檔案並列印的預先設定報告;可存取療程記錄、語音記錄、截圖與Zoom錄影;許多圖表控制功能(例如註記、捲動、縮放);數值資料表的檢視與列印;圖表連結;檢視特定療程內的多筆資料記錄;即時訊號回放;以及記錄報告備註與已記錄資料的截圖,以納入PDF報告。此模組可透過電腦版CapnoSoftware™與手機應用程式存取。',
      ],
    },
    trainers: {
      name: 'Trainers模組',
      tagline: '將治療師與其客戶關聯起來,\n使其成為您CapnoSystem的一部分。',
      paragraphs: [
        '許多治療師與同一機構的同事合作,他們可能使用同一台CapnoGO™儀器,或該機構所擁有的其他儀器。',
        '此模組為多位治療師(trainer)提供各自的登入帳號,登入同一個ADMIN(擁有者)帳戶,以便與各自的客戶開展工作。這使得ADMIN可以依需要追蹤與審查同事治療師(trainer)與其客戶的工作情況。',
      ],
      requires: 'Trainers模組需要同時安裝Clients模組與Management模組。',
    },
  },
  systems: {
    basic: {
      subtitle: '適合任何對自身呼吸感興趣的人,\n用於呼吸自我覺察、自我探索與自我調節。',
      includes: [
        '配備一個CapnoSensor™的CapnoHeadset™',
        'CapnoSoftware™,電腦模組(Apple及/或PC軟體)',
        'CapnoDatabase™,Reports模組(含雲端帳戶)',
        '一年免費軟體與雲端訂閱服務(之後每年$60.00)',
      ],
      subscriptions: ['年度軟體與雲端訂閱服務:$60.00(首年免費)'],
    },
    esports: {
      subtitle: '適合專業及資深電競玩家\n提升表現——身體、認知與情緒層面。',
      includes: [
        '配備一個CapnoSensor™的CapnoHeadset™',
        'CapnoSoftware™,電競應用模組(Apple及/或PC軟體)',
        'CapnoDatabase™,Reports模組(雲端帳戶)',
        '一年免費軟體與雲端訂閱服務(之後每年$60.00)',
      ],
      subscriptions: ['年度軟體與雲端訂閱服務:$60.00(首年免費)'],
      note: '注意:購買附加模組的電競客戶還須購買解鎖版本的基礎模組。',
    },
    advanced: {
      name: 'CapnoGO™ 進階系統',
      subtitle: '適合為客戶提供\n呼吸學習服務的獨立治療師。',
      includes: [
        'CapnoGO Basic加四個附加模組:',
        '— 進階功能模組(免費)',
        '— 行動裝置模組',
        '— Clients模組',
        '— Practicums模組',
      ],
      subscriptions: ['年度軟體與雲端訂閱服務:$60.00(首年免費)'],
    },
    professional: {
      name: 'CapnoGO™ 專業系統',
      subtitle: '適合在提供呼吸學習服務的同時,\n還需管理人員、活動與技術的企業。',
      includes: [
        'CapnoGO Basic加七個附加模組及服務:',
        '— 進階功能模組(免費)',
        '— 行動裝置模組',
        '— Clients模組',
        '— HRV模組',
        '— Practicums模組',
        '— Management(資料庫)模組',
        '— Trainers模組',
        '— 延長保固(兩年,含意外損壞)',
      ],
      subscriptions: [
        '年度軟體與雲端訂閱服務:$60.00(首年免費)',
        '一年免費即時技術支援——四次預約(之後每次$195.00)',
      ],
    },
    group: {
      name: 'CapnoGO™ 團體系統',
      subtitle: '適合在團體互動中\n同時觀察多位參與者的呼吸生理資料。',
      includes: [
        '每台儀器均包含:',
        '配備一個CapnoSensor™的CapnoHeadset™',
        'CapnoSoftware™,電腦模組 + CapnoDatabase™ Reports模組',
        '四個附加模組,其中一個免費:',
        '— 進階功能模組(免費)',
        '— Clients模組',
        '— Group模組',
        '— Management模組',
      ],
      subscriptions: [
        '年度軟體與雲端訂閱服務:每台儀器$60.00(首年免費)',
        '2至6台CapnoGO儀器',
        '2至6個HRV藍牙感測器(需搭配HRV模組使用)',
      ],
    },
  },
  professionalCriteria: [
    '一套用於管理呼吸服務的全方位系統,聽起來相當理想。',
    '我們計劃在業務中使用多台儀器,例如在健身中心。',
    '將有不只一位治療師使用CapnoGO™。',
    '我們計劃在外勤現場(而不只是在場內)收集資料。',
    '客戶需要各自的登入帳號才能查看自己的資料與報告。',
    '我們計劃將CapnoGO™儀器出租給客戶。',
    '自訂並自動產生資料報告對我們而言很重要。',
    '我們必須能夠離線建立資料報告,而不只限於雲端。',
    '為客戶與trainer提供內建訪談表單,對我們會有幫助。',
    '我們將把CapnoGO™用於研究目的。',
    '多模式工作(即EMG與HRV)是我們服務的基礎。',
    '涉及多位客戶與多台儀器的團體工作,符合我們的服務模式。',
  ],
}

export default zhHant
