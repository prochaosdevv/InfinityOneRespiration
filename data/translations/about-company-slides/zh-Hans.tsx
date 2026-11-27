import type { AboutCompanyContent } from '@/components/about-company-slides'

// TODO: translate. Only ids present here override the English base — see
// getAboutCompanySlides() in components/about-company-slides.tsx.
const zhHans: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: '公司使命',
    answer:
      '我们的使命是将生理学、心理学与技术相结合,打造强大的学习工具,帮助人们识别良好与不良的呼吸习惯,摆脱损害身心机能的不良习惯,并培养有益于健康和表现的新习惯。',
  },
  founded: {
    question: '我们公司是什么时候成立的?',
    answer:
      'Better Physiology, Ltd. 于2000年5月在美国科罗拉多州注册成立。目前是一家总部位于怀俄明州的私人控股公司,由来自世界各地的52位股东共同持有,他们都认同公司这一重要使命。',
  },
  why: {
    question: '我们为什么要创立这家公司?',
    answer:
      '公司的创立源于相关统计数据:全球有数百万人正遭受着后天养成的功能失调性呼吸习惯所带来的深远却常被误解的症状与机能缺陷。遗憾的是,这些习惯很少被从业者识别出来,其影响常被错误地归咎于其他原因,而所提出的解决方案大多只是针对症状而非根本原因的对症处理。',
  },
  product: {
    question: '我们的产品是什么?',
    answer:
      '我们研发了CapnoTrainer®及其最新版本CapnoGO,基于行为分析原理,帮助人们识别、探索并摆脱功能失调性呼吸习惯,同时培养有助于优化呼吸的新习惯。',
  },
  customers: {
    question: '我们的客户是谁?',
    answer:
      '我们的用户包括:(1) 希望了解自身呼吸习惯及其对个人健康与表现影响的人士;(2) 来自健康、社会服务及表现训练等广泛领域的专业从业者;以及 (3) 各类机构,如运动俱乐部、诊所、咨询公司、大型企业、应急救援机构(如警方)、健身中心、政府部门、医院、军事机构、私人诊所、学校、大学以及瑜伽中心。',
  },
  'customer-locations': {
    question: '我们的客户分布在哪里?',
    answer:
      '我们的客户遍及60多个国家,覆盖地球上的每一个大洲(甚至包括南极洲),涉及健康、社会服务及表现训练等广泛领域的众多专业。',
  },
  distributors: {
    question: '我们的经销商分布在哪里?',
    answer:
      '我们的经销商遍布亚洲、澳大利亚、欧洲、北美洲和南美洲,其中一些经销商还提供呼吸行为分析和CapnoLearning®方面的培训与专业指导。',
  },
}

export default zhHans
