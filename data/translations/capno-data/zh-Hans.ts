import type { CapnoDataTranslation } from '@/lib/capno-data'

// Simplified Chinese translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const zhHans: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: '高级功能模块',
      tagline: '包含许多实用功能,包括与其他用户的绑定连接(tethering)。',
      paragraphs: [
        '除了基础模块的标准功能外,高级功能模块还提供众多附加软件功能,包括在实时信号画面上添加配套历史图表(例如每分钟呼吸次数和二氧化碳指数)、在同一图表上叠加多个信号(例如PCO₂与HRV)、估算动脉PetCO₂(PaCO₂)生物反馈、备选可视化生物反馈选项(信号和背景颜色变化)、创建/保存自动化任务序列(例如基线、应激源、恢复)、在实时图表上方显示多个均值或中位数数字读数(名称栏)、在实时图表上方显示相关信号值的数字呈现,例如每分钟呼吸次数(附加信息栏)、"清除屏幕"选项、备选信号测量单位(mmHg、kPa、%)、Y轴定位(图表左侧或右侧)、图表网格线显示(开/关)、信号显示选项(例如线条、条形图)、信号颜色分配、信号隐藏控制(开、关)、阈值显示选项(例如颜色和背景)、保存备选初始默认画面选项,以及与其他CapnoGO™用户的绑定连接,即将来自客户仪器的数据保存到从业者的云端账户中。',
      ],
      requires: '绑定连接(Tethering)是指将您的CapnoGO™与他人的CapnoGO™连接起来。这需要Clients模块。',
    },
    cellphone: {
      name: '手机模块',
      tagline: '随时随地练习CapnoLearning。',
      paragraphs: [
        '许多用户更喜欢在平板电脑和手机上操作,而不是在电脑上。在电脑上操作也可能不方便,甚至无法实现。该手机应用同时支持Android和iPhone,可从Apple App Store或Play Store下载。数据存储在Reports模块或Management模块中。',
        '手机模块的实时监测、生物反馈和数据记录包括原始PCO₂(呼气末二氧化碳图)、PetCO₂、二氧化碳指数、每分钟呼吸次数,以及第三方SpO₂和HRV生理数据(§仅限使用HRV模块§)。',
        '应用功能包括呼吸模板训练、测试方案(例如呼吸频率)、任务挑战选项、文字和语音记录、屏幕捕捉(快照)、信号和阈值控制(例如冻结功能)、语音反馈设置、数字读数(例如SpO₂)、Client和Trainer选择(仅限使用Clients和Trainers模块),以及从CapnoHeadset™上传数据的功能。',
      ],
    },
    clients: {
      name: 'Clients模块',
      tagline: '收集客户数据、文字记录、语音记录和屏幕截图,生成报告。',
      paragraphs: [
        '提供呼吸评估和学习服务的从业者必然需要为特定客户(或其他用户,如家人、朋友和同事)收集会话数据并生成会话报告。此模块提供这一功能。如果没有此模块,您只能以单一名称(Self)记录数据和保存信息。您可以创建和编辑Client档案,并将原始数据、会话记录、屏幕截图和语音记录保存在CapnoDatabase™的Reports模块中。您可以在进入实时画面之前或之后选择现有Client或创建新Client。您还可以为您的Client提供专属数据库登录账户,以便他们查看自己的数据和报告。',
      ],
    },
    basic: {
      name: '电脑模块',
      tagline: '包含PC和Apple软件,所有CapnoSystem均已内置此模块。',
      paragraphs: [
        '基础模块包括呼吸测试方案、任务挑战、实时信号和历史记录显示、显示管理工具、屏幕管理工具、信号管理工具、呼吸模板训练、生物反馈训练画面、屏幕和图表截图(快照)、实时会话文字记录、实时会话语音记录、将记录和截图保存到桌面文件夹(独立于数据记录)、听觉反馈、语音反馈、后台监测(例如在您使用电脑处理其他事务时)、信号阈值管理、实时图表注释、第三方蓝牙SpO₂传感器集成、在已记录的会话中创建多条数据记录,以及众多屏幕和显示功能,例如冻结信号、X轴绝对时间与时钟时间切换、字体大小调整,以及PetCO₂与估算PaCO₂的切换。',
      ],
    },
    esports: {
      name: '电竞模块',
      tagline: '追踪游戏中失败与成功时刻的呼吸(CO₂)变化。\n记录反应时间、注意力持续时间和准确度。',
      paragraphs: [
        '该模块将CapnoLearning®与专业电竞游戏相结合,包括《英雄联盟》、《反恐精英2》和《DOTA 2》。该模块在游戏过程中实时追踪CO₂水平,并识别由特定事件(例如失分)触发、严重影响呼吸的呼吸习惯——即导致低碳酸血症的过度换气。',
        '具体而言,它测量低碳酸血症在游戏关键时刻对反应时间、注意力持续时间和准确度的影响。随后,它为玩家提供工具和自动化练习,帮助他们学会摆脱功能失调的习惯、消除习惯触发因素,并建立能优化呼吸、提升表现的新习惯。',
        '除上述表现指标外,它还可能改善短期记忆和战略决策能力,并减少表现焦虑及其他不利情绪,例如由低碳酸血症引发的愤怒。',
      ],
      requires: '注意:CapnoGO™电竞系统还包含一个锁定版本的基础模块;使用附加模块需要购买解锁版本的基础模块($250.00)。',
    },
    groupwork: {
      name: 'Groupwork模块',
      tagline: '在工作坊环境中同时使用多达六台CapnoGO仪器\n(包括HRV)进行操作。',
      paragraphs: [
        '许多从业者以小组形式与客户合作。在某些小组中,成员彼此分享个人呼吸生理数据,并在从业者的指导下相互学习,例如孕妇群体。在其他小组中,从业者会在成员面对相同挑战或进行相同活动时监测其生理数据,例如急救人员和运动员。此模块支持对多达六名对象同时进行呼吸行为和HRV的实时观察。独特的团体工作报告(包括数字和图表报告)随后可在CapnoDatabase™(Management模块)中获取。',
      ],
      requires: '此模块需要Clients模块和Management模块。',
    },
    hrv: {
      name: 'HRV模块',
      tagline: '将您的CapnoSoftware和手机模块与第三方HRV设备连接。\n将实时HRV与实时呼吸生理数据及数据报告相结合。',
      paragraphs: [
        '世界各地的人们都在进行HRV训练,而呼吸训练是其中重要的组成部分,用于压力和情绪管理。HRV模块从第三方蓝牙传感器制造商(例如Amazon上有售的Polar心率带)导入心电图(ECG)或光电容积脉搏波(PPG)数据,并扩展CapnoSoftware™的功能,使其能够结合CapnoLearning®提供全面的HRV生物反馈训练。',
        '它将HRV训练的个人和专业应用与电脑、平板电脑和手机上的PCO₂监测相结合。图表包括实时逐搏心率、呼吸性窦性心律不齐(RSA)振幅、信号历史记录(均值或中位数的实时流式显示)、R-R间期时间(心动周期图)、FFT图表(频谱分析)、独立频段(VLF、LF和HF),以及激活指数、副交感神经张力和副交感神经储备指数。',
        '画面包括这些相同信号与呼吸生理数据(例如原始PCO₂和PetCO₂)相结合的多个图表。手机模块应用提供上述内容的简化版本。',
      ],
      requires: '此模块需要第三方蓝牙HRV设备,例如Polar心率带(H9和H10)。',
    },
    management: {
      name: 'Management模块',
      tagline: '为提供呼吸服务\n提供全面的执业管理功能。',
      paragraphs: [
        'Management模块取代了Reports模块,并与Clients、Trainers和Groupwork模块结合使用,可全面管理人员、活动和数据,包括客户、会话、多名trainer、多台仪器、团体工作、外勤跟踪、仪器租赁、与独立仪器的绑定连接、表格及其填写、自动生成报告以及作业分配。',
        '同事trainer拥有各自的登录账户,可跟踪各自的客户,客户也可登录查看自己的会话数据、从业者报告和已填写的表格。ADMIN(所有者)可跟踪所有trainer、仪器、客户和会话。此模块可通过电脑版CapnoSoftware™和手机应用访问。',
        '有众多预配置的会话报告可供选择,包括个人和团体报告,均可重新配置和保存。从业者可以选择特定记录,自动整合成一份完整报告,例如会话和报告记录、会话和报告截图、已填写的表格、数值数据、图表和注释。云端CapnoDatabase™的报告生成工具也可用于使用电脑离线保存的数据(而非云端账户中的数据)创建相同的报告。',
      ],
    },
    muscles: {
      name: '肌肉(EMG)模块',
      tagline: '将CapnoSoftware与第三方蓝牙EMG传感器集成。\n在CapnoLearning过程中观察实时肌肉活动。',
      paragraphs: [
        '大多数生物反馈从业者在为客户进行呼吸生物反馈时,会同时加入肌肉(EMG,肌电图)生物反馈训练。此模块可同时从第三方蓝牙EMG传感器制造商导入多达四路EMG信号。',
        '此模块扩展了CapnoSoftware™的功能,可结合CapnoGO™的呼吸生理数据以及HRV模块(如已安装)的HRV生理数据,进行多通道EMG生物反馈训练。它提供多图表EMG反馈画面、EMG历史图表以及左右EMG训练图表。此模块还扩展了CapnoDatabase™,可生成结合呼吸(如已安装HRV模块,则还包括HRV)生理数据的EMG数据报告。',
      ],
      requires: 'EMG传感器必须直接从制造商处购买,例如ANR(网址:www.anrcorp.com)。',
    },
    practicums: {
      name: 'Practicums模块',
      tagline: 'CapnoLearning图书中介绍的实践训练已实现自动化,\n可用于个人学习和客户作业。',
      paragraphs: [
        '《CapnoLearning: An Introductory Guide》(Litchfield & Reamer,2023年)一书介绍了14项用于自我及客户呼吸习惯评估以及CapnoLearning®的实践训练。Practicums模块将全部14项实践训练的自动化版本引入CapnoSoftware™,并配有自动化分步指导和训练后问卷。由于实践训练和问卷数据均通过重复的会话收集,进展情况(或缺乏进展)将以数字和图表两种形式呈现。',
        '报告既可在电脑软件内查看,也可在CapnoDatabase™的Reports和Management模块中查看。',
      ],
    },
    reports: {
      name: 'Reports模块',
      tagline: '为所有CapnoSystem提供PDF报告。\n如已安装Management模块,则该模块将取代Reports模块。',
      paragraphs: [
        'Reports模块包括可自定义、保存为PDF文件并打印的预配置报告;可访问会话记录、语音记录、截图和Zoom录像;众多图表控制功能(例如注释、滚动、缩放);数值数据表的查看和打印;图表关联;查看特定会话内的多条数据记录;实时信号回放;以及记录报告备注和已记录数据的截图,以纳入PDF报告。此模块可通过电脑版CapnoSoftware™和手机应用访问。',
      ],
    },
    trainers: {
      name: 'Trainers模块',
      tagline: '将从业者及其客户关联起来,\n使其成为您CapnoSystem的一部分。',
      paragraphs: [
        '许多从业者与同一机构的同事合作,他们可能使用同一台CapnoGO™仪器,或该机构拥有的其他仪器。',
        '此模块为多名从业者(trainer)提供各自的登录账户,登录同一个ADMIN(所有者)账户,以便与各自的客户开展工作。这使得ADMIN可以根据需要跟踪和审查同事从业者(trainer)与其客户的工作情况。',
      ],
      requires: 'Trainers模块需要同时安装Clients模块和Management模块。',
    },
  },
  systems: {
    basic: {
      subtitle: '适合任何对自身呼吸感兴趣的人\n用于呼吸自我觉察、自我探索和自我调节。',
      includes: [
        '配备一个CapnoSensor™的CapnoHeadset™',
        'CapnoSoftware™,电脑模块(Apple和/或PC软件)',
        'CapnoDatabase™,Reports模块(含云端账户)',
        '一年免费软件与云端订阅服务(之后每年$60.00)',
      ],
      subscriptions: ['年度软件与云端订阅服务:$60.00(首年免费)'],
    },
    esports: {
      subtitle: '适合专业及资深电竞玩家\n提升表现——身体、认知与情绪层面。',
      includes: [
        '配备一个CapnoSensor™的CapnoHeadset™',
        'CapnoSoftware™,电竞应用模块(Apple和/或PC软件)',
        'CapnoDatabase™,Reports模块(云端账户)',
        '一年免费软件与云端订阅服务(之后每年$60.00)',
      ],
      subscriptions: ['年度软件与云端订阅服务:$60.00(首年免费)'],
      note: '注意:购买附加模块的电竞客户还必须购买解锁版本的基础模块。',
    },
    advanced: {
      name: 'CapnoGO™ 高级系统',
      subtitle: '适合为客户提供\n呼吸学习服务的独立从业者。',
      includes: [
        'CapnoGO Basic加四个附加模块:',
        '— 高级功能模块(免费)',
        '— 手机模块',
        '— Clients模块',
        '— Practicums模块',
      ],
      subscriptions: ['年度软件与云端订阅服务:$60.00(首年免费)'],
    },
    professional: {
      name: 'CapnoGO™ 专业系统',
      subtitle: '适合在提供呼吸学习服务的同时,\n还需管理人员、活动和技术的企业。',
      includes: [
        'CapnoGO Basic加七个附加模块及服务:',
        '— 高级功能模块(免费)',
        '— 手机模块',
        '— Clients模块',
        '— HRV模块',
        '— Practicums模块',
        '— Management(数据库)模块',
        '— Trainers模块',
        '— 延长保修(两年,含意外损坏)',
      ],
      subscriptions: [
        '年度软件与云端订阅服务:$60.00(首年免费)',
        '一年免费实时技术支持——四次预约(之后每次$195.00)',
      ],
    },
    group: {
      name: 'CapnoGO™ 团体系统',
      subtitle: '适合在团体互动中\n同时观察多名参与者的呼吸生理数据。',
      includes: [
        '每台仪器均包含:',
        '配备一个CapnoSensor™的CapnoHeadset™',
        'CapnoSoftware™,电脑模块 + CapnoDatabase™ Reports模块',
        '四个附加模块,其中一个免费:',
        '— 高级功能模块(免费)',
        '— Clients模块',
        '— Group模块',
        '— Management模块',
      ],
      subscriptions: [
        '年度软件与云端订阅服务:每台仪器$60.00(首年免费)',
        '2至6台CapnoGO仪器',
        '2至6个HRV蓝牙传感器(需配合HRV模块使用)',
      ],
    },
  },
  professionalCriteria: [
    '一个用于管理呼吸服务的全面系统,听起来非常理想。',
    '我们计划在业务中使用多台仪器,例如在健身中心。',
    '将有不止一名从业者使用CapnoGO™。',
    '我们计划在外勤现场(而不仅仅是在场内)收集数据。',
    '客户需要各自的登录账户才能查看自己的数据和报告。',
    '我们计划将CapnoGO™仪器出租给客户。',
    '自定义并自动生成数据报告对我们而言很重要。',
    '我们必须能够离线创建数据报告,而不仅限于云端。',
    '为客户和trainer提供内置访谈表格对我们会有帮助。',
    '我们将把CapnoGO™用于研究目的。',
    '多模式工作(即EMG和HRV)是我们服务的基础。',
    '涉及多名客户和多台仪器的团体工作符合我们的服务模式。',
  ],
}

export default zhHans
