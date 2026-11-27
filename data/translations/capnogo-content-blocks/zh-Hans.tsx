import type { ContentBlocksData } from './types'

// Simplified Chinese translations for the CapnoGO content blocks
// (components/capnogo-content-blocks.tsx). Where text overlaps with
// data/slideTranslations/zh-Hans.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34), the
// existing translations are reused/adapted for consistency.
const zhHans: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">专利申请中</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong>
        是一款健康设备，从呼吸生理学和行为学的角度教授、学习、指导和探索呼吸行为。
      </p>
      <p>
        CapnoGO将呼吸生理学、CO₂技术和行为科学结合起来，帮助用户学习优化呼吸和表现的呼吸行为和习惯。
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong>
        是一种用于识别、调整、摆脱和学习直接影响二氧化碳（CO₂）调节的呼吸习惯的技术；即
        <strong className="italic text-gray-900">CapnoLearning®</strong>。
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong>
        是一款电子健康耳机，与CapnoSensor™、CapnoSoftware™和CapnoDatabase™配合使用，提供实时反馈，帮助学习自我调节CO₂并优化呼吸。
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong>
        所做的远不止提供关于您呼吸的有趣重要信息；它提供实时行为解决方案，以优化呼吸。
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">应用领域</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO可以帮助任何人</strong>
        ，无论是专业用户还是个人用户，只要他们从呼吸生理学和表现的角度对呼吸科学有浓厚兴趣。CapnoGO™旨在帮助因行为性呼吸受损而存在缺陷和症状的人们学习改善健康、优化表现的呼吸习惯。
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO的专业应用</strong>
        是执业者为客户提供咨询的场景，适用于运动教练、企业培训师、心理咨询师、急救人员、健身教练、健康教育工作者、医疗保健从业者、人类服务提供者、心理健康专业人士、表现顾问、私人教练、自助专家（如瑜伽、冥想）以及教师。
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO的个人应用</strong>
        是用户探索自身呼吸的场景，适用于任何有兴趣识别和了解影响个人健康与表现的呼吸行为、习惯和模式的人，包括特定的缺陷和症状（例如考试期间的注意力缺陷）。
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>
        是呼吸学习系统。它由CapnoHeadset™、CapnoSensor™、CapnoSoftware™和CapnoDatabase™组成，共同为用户提供全面的CapnoLearning课程，学习自我调节CO₂以优化呼吸和表现。
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>
        与电子<strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>
        一起，<span className="text-red-600">提供</span>
        创新突破性技术（专利申请中），可随时随地佩戴，用于学习呼吸自我调节，包括CO₂观察、生物反馈和数据记录（例如在运动活动期间）。
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong>
        是模块化的。它由10个特定的应用模块（CapnoModules™）组成，可在PC和Apple电脑、平板电脑和手机上使用。用户可以根据自己的需求配置或定制独特的CapnoSystem，也可以购买推荐的System：
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong>（个人用户）、
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong>（游戏玩家）、
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong>（独立执业者）、Professional
        （企业）和<strong className="italic text-[rgb(77,0,77)]">Group</strong>（研讨会主持人）。
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong>
        通过其两个云端模块，由两个符合HIPAA标准的数据分析应用（Reports和Management模块）组成，用于创建、编辑和管理呼吸及相关生理数据报告。
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong>
        外观时尚，是一款外表和功能都体现出色的表现力学习设备。它轻便（28克）且舒适，佩戴在耳朵上，环绕头部后方。
      </p>
      <p>
        它连接到可轻松拆卸的<strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong>
        （一种带有微电子器件的微型CO₂传感器），可舒适地夹在鼻子上。两者一起可将实时数据流传输到电脑、平板电脑和手机上进行即时显示和分析，还能独立于外部设备收集和保存数据，以便日后上传。该CapnoSensor™通过窄而柔软、半透明的扁平线以磁力方式连接到CapnoHeadset™，在需要或需要时可在几秒钟内更换。
      </p>
      <p>
        没有耗材（如鼻导管），但您可以随时因任何原因更换CapnoSensor™，例如将其分配给特定人员。这些传感器不需要手动零点校准。水和颗粒物从不构成问题。无需进行CO₂校准；如有疑问，只需更换CapnoSensor™即可。
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor是一种一次性微型传感器。如果您的仪器校准失准或CO₂信号读数不正确，请丢弃该传感器并更换另一个。
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">个人使用</h4>
          <p className="text-sm text-gray-700">
            个人使用时，您可以无限期使用同一个传感器。您可以使用70%异丙醇清洁传感器，请使用喷雾瓶进行操作。请遵循CapnoSensor™附带的说明。
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">专业使用</h4>
          <p className="text-sm text-gray-700">
            将CapnoSensor™分配给某位客户。确保他们理解这仅供其本人使用。可将费用计入您的收费中，或单独收取。将其交给或出售给您的客户。在CapnoSensor™附带的袋子上写下他们的姓名。您可以与同一位客户无限期使用该传感器。请勿将同一个CapnoSensor™用于多名客户。
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        您可以以$295.00购买五个装的CapnoSensor™。
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong>
          可在PC和Apple电脑上运行。其App模块可在手机（Android和iPhone）以及平板电脑（包括iPad）上运行。
        </p>
        <p>
          正如别处所述，CapnoSoftware是模块化的。它由软件应用
          <strong className="italic text-[rgb(77,0,77)]">模块</strong>
          组成，这些模块构成了呼吸学习系统，即
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>
          ，用户可以根据自己的偏好进行自定义，或按推荐配置购买。
        </p>
        <p>
          它包含众多即时实时呼吸生理反馈屏幕，包括原始PCO₂、二氧化碳描记图图形、呼气末CO₂（PetCO₂）、呼吸频率、二氧化碳过低指数（CO₂缺乏指数）、喘息、屏气和中断呼吸。
        </p>
        <p>
          <strong className="italic text-gray-900">
            它可以同时管理多达六台独立的CapnoHeadsets™和HRV设备
          </strong>
          ，用于团体工作（配合Groupwork模块）。
          <strong className="italic text-gray-900">
            它可自动连接第三方可穿戴蓝牙设备以获取HRV、EMG和SpO₂数据，
          </strong>
          然后将其信号输出与实时及已记录的CapnoGO™呼吸数据一起显示、整合和记录。
        </p>
        <p>
          <strong className="text-gray-900">帮助：</strong>请阅读《CapnoLearning: An Introductory
          Guide》一书（Litchfield &amp;
          Reamer，2023年），观看软件内提供的众多视频教程，学习详细手册，就软件操作和功能向我们的人工智能寻求答案，并订阅我们的实时咨询软件支持服务。
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong>
        由两个（互斥的）符合HIPAA标准的全面云端数据库系统组成：
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            基础<span className="text-[rgb(77,0,77)]">Report模块</span>，用于：
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• 查看数据报告；</li>
            <li>• 编辑数据报告；</li>
            <li>• 下载报告；以及</li>
            <li>• 打印数据报告。</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            全面<span className="text-[rgb(77,0,77)]">Management模块</span>，用于：
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• 创建、查看、下载、汇编和打印报告；</li>
            <li>• 管理和跟踪多个Trainer及其Client；</li>
            <li>• 跟踪多个仪器及租赁业务详情；</li>
            <li>• 团体工作数据报告；</li>
            <li>• 填写、保存、上传、下载和打印课程表格；</li>
            <li>• 独立的CLIENT登录，用于访问数据、报告和表格；</li>
            <li>• 独立的TRAINER登录，用于访问数据、报告和表格；</li>
            <li>• 离线数据分析和报告制作工具；以及</li>
            <li>• 众多数据报告编辑功能。</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem选项</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">基础配置</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">适合任何对自身呼吸感兴趣的人 — 呼吸自我意识、自我探索和自我调节</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">适合专业及认真的玩家 — 提升表现：身体、认知和情绪方面</p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">推荐CapnoSystem</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ 高级系统</p>
            <p className="text-sm">适合为客户提供呼吸学习服务的独立执业者</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ 专业系统</p>
            <p className="text-sm">适合提供呼吸学习服务、同时管理人员、活动和技术的企业</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ 团体系统（2至6台仪器）</p>
            <p className="text-sm">用于在团体互动中同步观察多名玩家的呼吸生理数据</p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>注意：</strong>您可以随时为这些系统中的任何一个添加模块，例如肌肉（EMG）模块。
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">高级还是专业</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™专业版适用于将呼吸服务作为其业务组成部分的执业者、trainer和顾问，例如绩效咨询。如果以下任意数量的特点/功能符合您的情况，我们建议您选择CapnoSystem™专业版。
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          '一套全面的呼吸服务管理系统对我们来说非常理想。',
          '我们计划在业务中使用多台仪器，例如在健身中心。',
          '将有多名执业者使用CapnoGO™。',
          '我们计划在现场收集数据，而不仅限于现场之外。',
          '客户需要自己的登录账户来查看自己的数据和报告。',
          '我们计划将CapnoGO™仪器租给客户。',
          '自定义并自动化数据报告对我们很重要。',
          '我们必须能够离线创建数据报告，而不仅限于云端。',
          '为客户和trainer提供内置访谈表格会对我们很有帮助。',
          '我们将把CapnoGO™用于研究目的。',
          '多模态工作，即EMG和HRV，是我们服务的基础。',
          '与多个客户和仪器进行的团体工作符合我们的服务模式。',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">多台仪器</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        应用模块是特定仪器的组成部分。购买后，会分配给特定的CapnoHeadsets™。每台仪器都需要自己的模块配置。
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">如果您决定购买额外的仪器</strong>
        ，您可以选择为每台仪器设置<strong>独立</strong>账户，<strong>或</strong>
        将它们纳入<strong>同一</strong>
        账户。如果将它们纳入同一账户，所有仪器的数据将使用相同的登录凭证一起管理。要在同一账户内配置多个系统，请为每台CapnoGO仪器至少配置以下三个模块：
        <strong className="italic">高级功能、Clients和Management</strong>。
      </p>
      <p className="text-gray-700 leading-relaxed">
        例如，如果您为一台CapnoGO系统添加了HRV模块，而未为其他系统添加，则只有使用该仪器时才能进行HRV工作。例如，链接两台配置为高级系统的CapnoGO™仪器需要购买两个Management模块，每个高级系统一个。
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">产品</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic：</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports：</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>

      <p className="font-bold italic mt-6">推荐的预配置CapnoSystem™：</p>
      <p>购买System可免费获得高级功能模块。</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> 高级系统：{' '}
          <strong className="text-black">$1,745.00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> 专业系统：{' '}
          <strong className="text-black">$2,495.00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> 团体系统（2至6台仪器）：{' '}
          <strong className="text-black">每台$1,745</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>单独模块：</span> <strong className="text-black">每个$250.00</strong>
        </p>
        <p>
          CapnoSensors：<strong className="text-black">$295.00</strong> 每五个装一包
        </p>
      </div>

      <div className="mt-6">
        <p>
          延长保修：<strong className="text-black">$145.00</strong>
        </p>
        <p>必须与CapnoGO™一同购买</p>
        <p>两年，意外损坏</p>
        <p>不包括一次性CapnoSensor™</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">年度订阅</h2>

      <p className="font-bold">
        软件与云端订阅：<strong className="text-black">$60.00</strong>
      </p>
      <p className="italic mt-4">包含以下服务：</p>
      <p>AI支持</p>
      <p>软件更新</p>
      <p>软件修订</p>
      <p>数据库云端账户</p>

      <p className="font-bold mt-6">
        实时技术支持：<strong className="text-black">$195.00</strong>
      </p>
      <p className="mt-2">预约实时软件和应用程序支持</p>
      <p>包含四次预约</p>
      <p>此服务不包括呼吸咨询。</p>
    </div>
  ),

  'system-detail': {
    price: '价格',
    includes: '包含',
  },

  'products-label': '产品',
  'annual-subscriptions-label': '年度订阅',
}

export default zhHans
