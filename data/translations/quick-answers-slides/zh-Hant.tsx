import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// TODO: translate. Only ids present here override the English base — see
// getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const zhHant: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'CapnoLearning®是什麼?',
    paragraphs: [
      'CapnoLearning®是一套呼吸行為分析學習計畫,結合了呼吸生理學、教育性二氧化碳監測技術與行為科學,協助人們學習有助於優化呼吸的行為與習慣。',
    ],
  },
  capnogo: {
    question: 'CapnoGO™是什麼?',
    paragraphs: [
      'CapnoGO™是一項革命性的穿戴式科技——硬體與軟體合而為一——使CapnoLearning®得以在各種截然不同的生活情境與活動中實現,無論是心理層面或身體層面皆然。它提供了一套獨特而強大的工具組,用於辨識、調整、管理與學習呼吸習慣,包括擺脫那些損害呼吸功能、並對健康與表現造成立即、深遠、細微、長期乃至潛移默化影響的不良習慣。',
      '它由搭載電子式CapnoSensor的CapnoHeadset™、CapnoSoftware™(適用於電腦、手機、平板電腦)以及CapnoDatabase™(雲端資料庫)所組成。它所做的遠不止提供有趣且重要的呼吸相關資訊,更提供即時的行為解決方案,協助人們學習有助於優化呼吸的習慣與行為。',
    ],
  },
  'who-for': {
    question: 'CapnoGO™適合哪些人使用?',
    paragraphs: [
      'CapnoGO™為對呼吸科學抱持高度興趣的廣大知識群體,提供個人、專業及機構層面的應用,對象既包括專業從業人員,也包括他們的客戶,可共同使用,亦可各自獨立使用,涵蓋範圍包括:運動教練、企業培訓師、諮商師、緊急應變人員、健身教練、健康教育工作者、醫療從業人員、社會服務提供者、心理健康專業人士、績效顧問、私人教練、自我提升領域專家(如瑜伽、冥想)以及教師。',
    ],
  },
  module: {
    question: 'CapnoGO™模組是什麼?',
    paragraphs: [
      'CapnoSoftware™結合CapnoDatabase™,構成一套全面且可自訂的12個軟體應用模組,可於PC與Apple電腦、平板電腦及手機上使用,共同提供廣泛的呼吸行為分析與CapnoLearning®教育功能。',
    ],
  },
  system: {
    question: 'CapnoSystem™是什麼?',
    paragraphs: [
      '特定的CapnoSoftware™模組組合即構成CapnoSystems™。客戶可自行客製化系統,亦可選購以下預先配置好的系統:',
      'CapnoGO™ Basic:995.00美元 — 適合任何對自身呼吸感興趣的人士,可學習呼吸的自我覺察(Awareness)、自我探索(Exploration)與自我調節(Regulation)(合稱AER)',
      'CapnoSystem™ Advanced:1,745.00美元 — 適合獨立執業的從業人員以及需要更多實用功能的使用者,可為他人提供呼吸學習服務',
      'CapnoSystem™ Professional System:2,495.00美元 — 適合提供呼吸學習服務的機構,可對人員、活動與技術進行有效管理',
      'CapnoSystem™ Group(2至6台設備):每台1,745美元 — 適合在培訓、學習與示範過程中同時觀察多達六位客戶',
    ],
  },
  'right-system': {
    question: '哪一款CapnoSystem™最適合我?',
    paragraphs: [
      '若以下任一特徵或需求與您相符,我們建議您選擇CapnoSystem™ Professional。',
      '• 一套能夠全面管理呼吸相關服務的系統聽起來非常理想。',
      '• 我們計畫在業務中使用多台設備,例如在健身中心。',
      '• 將有不只一位從業人員使用CapnoGO™。',
      '• 我們計畫在現場之外也進行資料蒐集,而不僅限於現場。',
      '• 客戶需要擁有各自獨立的登入帳號,以查看自己的資料與報告。',
      '• 我們計畫將CapnoGO™設備出租給客戶使用。',
      '• 資料報告的客製化與自動化功能對我們而言相當重要。',
      '• 我們必須能夠離線產生資料報告,而不僅限於在雲端完成。',
      '• 內建的客戶與訓練師訪談表單將對我們有所助益。',
      '• 我們計畫將CapnoGO™用於研究用途。',
      '• 多模態工作(如肌電圖EMG與心率變異性HRV)是我們服務的核心基礎。',
      '• 涉及多位客戶與多台設備的團體工作,符合我們的服務模式。',
    ],
  },
  sensor: {
    question: 'CapnoSensor™是什麼?',
    paragraphs: [
      'CapnoSensor是一款拋棄式微型感測器。這款CapnoSensor™透過一條細窄、柔軟的扁平導線以磁吸方式連接至CapnoHeadset™,如有需要,可在數秒內輕鬆更換。若您的設備出現校準偏差,或二氧化碳訊號讀數看似不正確,請丟棄該感測器並更換為新品。',
    ],
  },
  warranty: {
    question: 'CapnoGO™的保固內容為何?',
    paragraphs: [
      '保固適用於CapnoGO Headset™。保固範圍不包含CapnoSensors™,該產品被視為消耗品,不屬於設備本體的一部分。',
      'CapnoGO標準保固期為一年,涵蓋零件、工時費用,以及在製造商Better Physiology Ltd要求時所產生的退貨運費。保固自CapnoGO出貨日起生效。',
      '此外,我們也提供延長保固服務,費用為145.00美元。',
    ],
  },
  'customer-help': {
    question: '身為客戶,我該如何獲得協助?',
    paragraphs: [
      '我們特別為您設立了一個客戶服務網站(www.capno.us)!',
      '您可藉此取得多種服務,範圍涵蓋多語言人工智慧、新聞資訊,乃至培訓課程與一對一諮詢會談等內容。',
    ],
  },
  'learn-capnolearning': {
    question: '我該如何學習CapnoLearning®?',
    paragraphs: [
      '若您是個人使用者,我們會為所有客戶提供書籍《CapnoLearning: An Introductory Guide》的PDF版本。',
      '若您是提供呼吸相關服務的從業人員,請前往www.bp.edu或點選此處以取得宣傳手冊。Professional School of Behavioral Health Sciences開設有CapnoLearning®認證課程。',
    ],
  },
}

export default zhHant
