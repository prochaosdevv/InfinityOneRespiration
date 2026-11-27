import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// TODO: translate. Only ids present here override the English base — see
// getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const zhHans: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'CapnoLearning®是什么?',
    paragraphs: [
      'CapnoLearning®是一套呼吸行为分析学习项目,融合了呼吸生理学、教育性二氧化碳描记术与行为科学,帮助人们学习有助于优化呼吸的行为与习惯。',
    ],
  },
  capnogo: {
    question: 'CapnoGO™是什么?',
    paragraphs: [
      'CapnoGO™是一项革命性的可穿戴技术——硬件与软件合二为一——使CapnoLearning®能够在各种各样的生活场景与活动中实现,无论是心理层面还是身体层面。它提供了一套独特而强大的工具箱,用于识别、调整、管理和学习呼吸习惯,包括摆脱那些损害呼吸功能、并对健康和表现产生即时、深远、隐微、长期乃至潜移默化影响的不良习惯。',
      '它由带有电子式CapnoSensor的CapnoHeadset™、CapnoSoftware™(适用于电脑、手机、平板电脑)以及CapnoDatabase™(云端数据库)组成。它所做的远不止提供有关呼吸的有趣且重要的信息,更提供了实时的行为解决方案,帮助人们学习有助于优化呼吸的习惯与行为。',
    ],
  },
  'who-for': {
    question: 'CapnoGO™适合哪些人使用?',
    paragraphs: [
      'CapnoGO™为对呼吸科学有着浓厚兴趣的广大高知人群提供个人、专业及机构层面的应用,既面向专业从业者,也面向他们的客户,既可共同使用,也可各自独立使用,适用对象包括:运动教练、企业培训师、心理咨询师、应急响应人员、健身教练、健康教育工作者、医疗从业者、社会服务提供者、心理健康专业人士、绩效顾问、私人教练、自助领域专家(如瑜伽、冥想)以及教师。',
    ],
  },
  module: {
    question: 'CapnoGO™模块是什么?',
    paragraphs: [
      'CapnoSoftware™与CapnoDatabase™相结合,构成了一套全面且可自定义的12个软件应用模块,可在PC和Apple电脑、平板电脑及手机上使用,共同提供广泛的呼吸行为分析与CapnoLearning®教育功能。',
    ],
  },
  system: {
    question: 'CapnoSystem™是什么?',
    paragraphs: [
      '特定的CapnoSoftware™模块组合即构成CapnoSystems™。客户既可以自行定制系统,也可以购买以下预先配置好的系统:',
      'CapnoGO™ Basic:995.00美元 — 适合任何对自身呼吸感兴趣的人士,可学习呼吸的自我觉察(Awareness)、自我探索(Exploration)与自我调节(Regulation)(合称AER)',
      'CapnoSystem™ Advanced:1,745.00美元 — 适合独立执业的从业者以及希望获得更多实用功能的用户,可为他人提供呼吸学习服务',
      'CapnoSystem™ Professional System:2,495.00美元 — 适合提供呼吸学习服务的机构,可对人员、活动和技术进行有效管理',
      'CapnoSystem™ Group(2至6台设备):每台1,745美元 — 适合在培训、学习和演示过程中同时观察多达六名客户',
    ],
  },
  'right-system': {
    question: '哪款CapnoSystem™最适合我?',
    paragraphs: [
      '如果以下任意几项特征或需求与您相符,我们建议您选择CapnoSystem™ Professional。',
      '• 一套能够全面管理呼吸相关服务的系统听起来非常理想。',
      '• 我们计划在业务中使用多台设备,例如在健身中心。',
      '• 将有不止一位从业者使用CapnoGO™。',
      '• 我们计划在现场之外的地方也进行数据采集,而不仅限于现场。',
      '• 客户需要拥有各自独立的登录账号,以查看自己的数据和报告。',
      '• 我们计划将CapnoGO™设备出租给客户使用。',
      '• 对我们而言,数据报告的自定义与自动化功能非常重要。',
      '• 我们需要能够离线生成数据报告,而不仅限于在云端完成。',
      '• 内置的客户与培训师访谈表单会对我们很有帮助。',
      '• 我们计划将CapnoGO™用于研究用途。',
      '• 多模态工作(如肌电图EMG和心率变异性HRV)是我们服务的基础。',
      '• 涉及多名客户与多台设备的团体工作契合我们的服务模式。',
    ],
  },
  sensor: {
    question: 'CapnoSensor™是什么?',
    paragraphs: [
      'CapnoSensor是一种一次性微型传感器。这款CapnoSensor™通过一根细窄、柔软的扁平导线以磁吸方式连接至CapnoHeadset™,如有需要,可在几秒钟内轻松更换。如果您的设备出现校准偏差,或二氧化碳信号读数似乎不正确,请弃用该传感器并更换一个新的。',
    ],
  },
  warranty: {
    question: 'CapnoGO™的保修范围是什么?',
    paragraphs: [
      '保修适用于CapnoGO Headset™。保修范围不包括CapnoSensors™,该产品被视为耗材,不属于设备本体的一部分。',
      'CapnoGO标准保修期为一年,涵盖零件、人工费用,以及在制造商Better Physiology Ltd要求的情况下产生的退货运费。保修自CapnoGO发货之日起生效。',
      '此外,我们还提供延长保修服务,价格为145.00美元。',
    ],
  },
  'customer-help': {
    question: '作为客户,我该如何获得帮助?',
    paragraphs: [
      '我们为您专门提供了一个客户服务网站(www.capno.us)!',
      '您可以借此获取多种服务,涵盖多语言人工智能、资讯报道,乃至培训课程和一对一咨询会谈等内容。',
    ],
  },
  'learn-capnolearning': {
    question: '我该如何学习CapnoLearning®?',
    paragraphs: [
      '如果您是个人用户,我们会为所有客户提供图书《CapnoLearning: An Introductory Guide》的PDF版本。',
      '如果您是提供呼吸相关服务的从业者,请访问www.bp.edu或点击此处获取宣传手册。Professional School of Behavioral Health Sciences开设了CapnoLearning®认证课程。',
    ],
  },
}

export default zhHans
