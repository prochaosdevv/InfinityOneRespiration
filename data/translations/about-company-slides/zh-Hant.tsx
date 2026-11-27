import type { AboutCompanyContent } from '@/components/about-company-slides'

// TODO: translate. Only ids present here override the English base — see
// getAboutCompanySlides() in components/about-company-slides.tsx.
const zhHant: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: '公司使命',
    answer:
      '我們的使命是結合生理學、心理學與科技,打造強大的學習工具,協助人們辨識良好與不良的呼吸習慣,擺脫損害身心機能的不良習慣,並培養有益於健康與表現的新習慣。',
  },
  founded: {
    question: '我們公司是何時成立的?',
    answer:
      'Better Physiology, Ltd. 於2000年5月在美國科羅拉多州註冊成立。目前是一家總部設於懷俄明州的私人控股公司,由來自世界各地的52位股東共同持有,他們皆認同公司這項重要使命。',
  },
  why: {
    question: '我們為什麼要創立這家公司?',
    answer:
      '公司的創立源於相關統計數據:全球有數百萬人正承受著後天養成的功能失調性呼吸習慣所帶來的深遠卻常被誤解的症狀與機能缺陷。遺憾的是,這些習慣鮮少被從業人員辨識出來,其影響常被誤歸咎於其他原因,而所提出的解決方案大多僅針對症狀,而非根本原因。',
  },
  product: {
    question: '我們的產品是什麼?',
    answer:
      '我們研發了CapnoTrainer®及其最新版本CapnoGO,基於行為分析原理,協助人們辨識、探索並擺脫功能失調性呼吸習慣,同時培養有助於優化呼吸的新習慣。',
  },
  customers: {
    question: '我們的客戶是誰?',
    answer:
      '我們的使用者包括:(1) 希望了解自身呼吸習慣及其對個人健康與表現影響的人士;(2) 來自健康、社會服務及表現訓練等廣泛領域的專業從業人員;以及 (3) 各類機構,如運動俱樂部、診所、顧問公司、大型企業、緊急應變機構(如警方)、健身中心、政府機關、醫院、軍事機構、私人診所、學校、大學以及瑜伽中心。',
  },
  'customer-locations': {
    question: '我們的客戶分布在哪裡?',
    answer:
      '我們的客戶遍及60多個國家,遍布地球上每一個大洲(甚至包括南極洲),涉及健康、社會服務及表現訓練等廣泛領域的眾多專業。',
  },
  distributors: {
    question: '我們的經銷商分布在哪裡?',
    answer:
      '我們的經銷商遍布亞洲、澳洲、歐洲、北美洲和南美洲,其中部分經銷商亦提供呼吸行為分析與CapnoLearning®方面的培訓與專業指導。',
  },
}

export default zhHant
