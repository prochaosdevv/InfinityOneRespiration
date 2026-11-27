import type { SlideData } from '../slides'

// Simplified Chinese slide translations. Only slide ids present here
// override the English base — see getSlides() in data/slides.tsx.
const zhHans: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p><strong className="text-brand">CapnoHeadset™</strong>外观时尚，是一款外表和功能都体现出色的表现力学习设备。它轻便（28克）且舒适，佩戴在耳朵上，环绕头部后方。</p>
        <p>它连接到可轻松拆卸的<strong className="text-brand">CapnoSensor™</strong>（一种带有微电子器件的微型CO₂传感器），可舒适地夹在鼻子上。两者一起可将实时数据流传输到电脑、平板电脑和手机上进行即时显示和分析，还能<em><strong>独立于外部设备收集和保存数据，以便日后上传。</strong></em>该CapnoSensor™通过窄而柔软、半透明的扁平线以磁力方式连接到CapnoHeadset™，在需要或需要时可在几秒钟内更换。</p>
        <p>没有耗材（如鼻导管），但您可以随时因任何原因更换CapnoSensor™，例如将其分配给特定人员。这些传感器不需要手动零点校准。水和颗粒物从不构成问题。无需进行CO₂校准；如有疑问，只需更换CapnoSensor™即可。</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™可在PC和Apple电脑上运行。其App模块可在手机（Android和iPhone）以及平板电脑（包括iPad）上运行。</p>
        <p>正如别处所述，CapnoSoftware是模块化的。它由软件应用<strong className="text-brand">模块</strong>组成，这些模块构成了呼吸学习系统，即<strong className="text-brand">CapnoSystem</strong>，用户可以根据自己的偏好进行自定义，或按推荐配置购买。</p>
        <p>它包含众多即时实时呼吸生理反馈屏幕，包括原始PCO₂、二氧化碳描记图图形、呼气末CO₂（PetCO₂）、呼吸频率、二氧化碳过低指数（CO₂缺乏指数）、喘息、屏气和中断呼吸。</p>
        <p><em><strong>它可以同时管理多达六台独立的CapnoHeadset™和HRV设备</strong></em>，用于团体工作（配合Groupwork模块）。</p>
        <p><em><strong>它可自动连接第三方可穿戴蓝牙设备</strong></em>以获取HRV、EMG和SpO₂数据，然后将其信号输出与实时及已记录的CapnoGO™呼吸数据一起显示、整合和记录。</p>
        <p><strong>帮助：</strong>请阅读《CapnoLearning: An Introductory Guide》一书（Litchfield &amp; Reamer，2023年），观看软件内提供的众多视频教程，学习详细手册，就软件操作和功能向我们的人工智能寻求答案，并订阅我们的实时咨询软件支持服务。</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoDatabase™由两个（互斥的）符合HIPAA标准的全面云端数据库系统组成：</p>
        <p><strong>(1) 基础Report模块，用于：</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>查看数据报告</li>
          <li>编辑数据报告</li>
          <li>下载报告</li>
          <li>打印数据报告</li>
        </ul>
        <p><strong>(2) 全面Management模块，用于：</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>创建、查看、下载、汇编和打印报告</li>
          <li>管理和跟踪多个Trainer及其Client</li>
          <li>跟踪多个仪器及租赁业务详情</li>
          <li>团体工作数据报告</li>
          <li>填写、保存、上传、下载和打印课程表格</li>
          <li>独立的CLIENT登录，用于访问数据、报告和表格</li>
          <li>独立的TRAINER登录，用于访问数据、报告和表格</li>
          <li>离线数据分析和报告制作工具</li>
          <li>众多数据报告编辑功能</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: '基础模块',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">包含PC和Apple软件，并随所有CapnoSystem提供。</p>
        <p>基础模块包括呼吸测试方案、任务挑战、实时信号和历史显示、显示管理工具、屏幕管理工具、信号管理工具、呼吸模板训练、生物反馈训练屏幕、屏幕和图表图像捕获（快照）、实时课程中的文字笔记、实时课程中的语音笔记、将笔记和快照保存到桌面文件夹（独立于数据记录）、听觉反馈、语言反馈、后台监测（例如在电脑上工作时）、信号阈值管理、实时图表注释、第三方蓝牙SpO₂传感器集成、在已记录课程中创建多个数据记录，以及众多屏幕和显示功能，如冻结信号、绝对时间与时钟时间的X轴、字体大小调整，以及PetCO₂与估计PaCO₂之间的切换。</p>
      </div>
    ),
  },
  13: {
    title: '高级功能模块',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">包含众多实用功能，包括与其他用户绑定（tethering）。</p>
        <p>除了基础模块的标准功能外，高级功能模块还提供众多额外软件功能，包括在实时信号屏幕上添加伴随历史图表（例如每分钟呼吸次数和二氧化碳过低指数）、在同一图表上叠加多个信号（例如PCO₂与HRV）、估计动脉PetCO₂（PaCO₂）生物反馈、替代视觉生物反馈选项（信号和背景颜色变化）、创建/保存自动化任务序列（例如基线、压力源、恢复）、实时图表上方多个平均值或中位数的数字显示（名称栏）、实时图表上方相关信号值的数字呈现，例如每分钟呼吸次数（推论栏）、"清除屏幕"选项、替代信号计量单位（mmHg、kPa、%）、Y轴定位（图表左侧或右侧）、图表上的网格线呈现（是/否）、信号显示选项（例如线条、条形）、信号颜色分配、信号隐藏控制（开、关）、阈值显示选项（例如颜色和背景）、保存替代默认初始屏幕选项，<strong>以及与其他CapnoGO™拥有者进行绑定（tethering）</strong>，即将来自客户仪器的数据保存到执业者的云端账户中。</p>
        <p className="italic font-semibold">绑定（Tethering）是指将您的CapnoGO™与另一人的CapnoGO™链接起来。这需要Clients模块。</p>
      </div>
    ),
  },
  14: {
    title: '手机模块',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">在户外实践CapnoLearning。</p>
        <p>许多用户更喜欢在平板电脑和手机上工作，而不是在电脑上。在电脑上操作也可能不方便，甚至无法实现。手机应用程序可通过从Apple App Store或Play Store下载，在Android和iPhone上使用。数据存储在Report模块或Management模块中。</p>
        <p>手机模块的实时监测、生物反馈和数据记录包括原始PCO₂（二氧化碳描记图）、PetCO₂、二氧化碳过低指数、每分钟呼吸次数，以及第三方SpO₂和HRV生理数据<b>（仅限HRV模块）</b>。
        </p>
        <p>
           应用程序功能包括呼吸模板训练、测试方案（例如呼吸频率）、任务挑战选项、文字和语音笔记、屏幕捕获（快照）、信号和阈值控制（例如冻结功能）、语言反馈设置、数字读数（例如SpO₂）、Client和Trainer选择（仅限Clients和Trainers模块），以及从CapnoHeadset™上传数据的功能。
        </p>
      </div>
    ),
  },
  15: {
    title: 'Clients模块',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">收集客户数据、文字笔记、语音笔记和快照。生成报告。</p>
        <p>提供呼吸评估和学习服务的执业者必然希望为特定客户（或对其他用户而言——家人、朋友和同事）收集课程数据并生成课程报告。此模块提供此功能。没有它，您只能在单一名称（Self）下记录数据并保存信息。</p>
        <p>您可以创建和编辑Client档案，并将原始数据、课程笔记、屏幕快照和语音笔记保存到您的CapnoDatabase™ Report模块中。您可以在进入实时屏幕之前或之后选择现有Client或创建新Client。您还可以为您的Client提供独特的数据库登录，以便他们查看自己的数据和报告。</p>
      </div>
    ),
  },
  16: {
    title: 'E-sports模块',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">追踪游戏中失败和成功时刻的呼吸（CO₂）。记录反应时间、注意力时间和准确性。</p>
        <p>该模块将CapnoLearning®与专业电子竞技游戏（包括<em>《英雄联盟》</em>、<em>《反恐精英2》</em>和<em>《刀塔2》</em>）相结合。该模块在游戏过程中实时追踪CO₂，并识别由特定事件（例如失分）引发的呼吸习惯，这些习惯会严重损害呼吸——即导致低碳酸血症的过度换气。</p>
        <p>具体而言，它测量低碳酸血症在游戏关键时刻对反应时间、注意力时间和准确性的影响。然后，它为玩家提供工具和自动化练习，帮助他们学会摆脱功能失调的习惯，禁用习惯触发因素，并建立能够优化呼吸和提升表现的新习惯。</p>
        <p>除上述表现测量外，它还可能改善短期记忆和策略决策，并减少表现焦虑和其他有害情绪，例如由低碳酸血症引发的愤怒。</p>
        <p className="font-semibold italic text-gray-600">注意：CapnoGO™ E-sports系统还包括一个锁定版本的基础模块；使用其他模块需要购买解锁版的基础模块（250.00美元）。</p>
      </div>
    ),
  },
  17: {
    title: 'Groupwork模块',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">在工作坊环境中，最多可同时使用六台CapnoGO仪器，包括HRV。</p>
        <p>许多执业者以团体形式与客户合作。在某些团体中，成员之间相互分享各自的个人呼吸生理数据，并在执业者的指导下相互学习，例如孕妇团体。在其他团体中，执业者监测成员面对相同挑战或进行相同活动时的生理数据，例如急救人员和运动员。此模块可实时观察最多六名受试者的呼吸行为和HRV。独特的团体工作报告（包括数字和图表形式）随后可在CapnoDatabase™（Management模块）中查看。</p>
        <p className="italic font-semibold">此模块需要Clients和Management模块。</p>
      </div>
    ),
  },
  18: {
    title: 'HRV模块',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">将您的CapnoSoftware和手机模块连接到第三方HRV设备。将实时HRV与实时呼吸生理数据和数据报告相结合。</p>
        <p>全球人们都在进行HRV训练，其中呼吸训练是重要组成部分，用于压力和情绪管理。HRV模块可从第三方蓝牙传感器制造商（例如Amazon上有售的Polar心率带）导入ECG或PPG数据，并扩展CapnoSoftware™的功能，使其包含与CapnoLearning®相结合的全面HRV生物反馈训练。</p>
        <p>它将HRV训练的个人和专业应用与电脑、平板电脑和手机上的PCO₂监测相结合。图表包括实时逐次心跳心率、呼吸性窦性心律不齐（RSA）振幅、信号历史（平均值或中位数的实时流式传输）、R-R间期时间（心动周期图）、FFT图形（频谱分析）、单独的频带（VLF、LF和HF），以及激活、副交感神经张力和副交感神经储备的指数。</p>
        <p>屏幕包括这些相同信号与呼吸生理数据（例如原始PCO₂和PetCO₂）的多个图表。手机模块应用程序提供上述内容的简化版本。</p>
        <p className="italic font-semibold">此模块需要第三方HRV蓝牙设备，例如Polar心率带（H9和H10）。</p>
      </div>
    ),
  },
  19: {
    title: 'Management模块',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">为提供呼吸服务提供全面的机构管理功能。</p>
        <p>Management模块取代了Reports模块，并与Client、Trainer和Groupwork模块结合，提供人员、活动和数据的全面管理，包括客户、课程、多个trainer、多个仪器、团体工作、现场追踪、仪器租赁、绑定到独立仪器、表格及其填写、自动化报告汇编和作业分配。</p>
        <p>同行trainer拥有自己的登录账户，可以追踪自己的客户，客户也可以登录查看自己的课程数据、执业者报告和已填写的表格。ADMIN（所有者）可以追踪所有trainer、仪器、客户和课程。此模块可从电脑CapnoSoftware™和手机应用程序中访问。</p>
        <p>有众多预配置的课程报告可供选择，包括个人和团体报告，可以重新配置和保存。执业者可以选择特定记录并将其自动汇编成一份综合报告，例如课程和报告笔记、课程和报告快照、已填写的表格、数字数据、图表和注释。</p>
        <p>云端的CapnoDatabase™报告制作工具<strong>也可用于使用电脑上离线数据创建同样的报告</strong>，而不仅限于云端账户中的数据。</p>
      </div>
    ),
  },
  20: {
    title: '肌肉（EMG）模块',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">将CapnoSoftware与第三方蓝牙EMG传感器集成。在CapnoLearning期间实时观察肌肉活动。</p>
        <p>大多数生物反馈执业者在与客户进行呼吸生物反馈的同时，也会纳入肌肉（EMG，肌电图）生物反馈训练。此模块可从第三方EMG蓝牙传感器制造商同时导入多达四个EMG信号。</p>
        <p>该模块扩展了CapnoSoftware™的功能，使其包含与CapnoGO™的呼吸生理数据和HRV模块（如存在）的HRV生理数据相结合的多通道EMG生物反馈训练。它提供多图EMG反馈屏幕、EMG历史图表和左右EMG训练图表。该模块还扩展了CapnoDatabase™，使其包含与呼吸生理数据（以及HRV，如存在）相结合的EMG数据报告。</p>
        <p className="italic font-semibold">EMG传感器必须直接从制造商购买，例如ANR，网址为<a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Practicums模块',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">CapnoLearning书籍中介绍的实习练习已实现自动化，用于个人学习和客户作业布置。</p>
        <p>《CapnoLearning: An Introductory Guide》一书（Litchfield &amp; Reamer，2023年）描述了14项实习练习（practicums），用于自我和客户呼吸习惯评估以及CapnoLearning®。Practicums模块将所有14项实习练习的自动化版本引入CapnoSoftware™，并配有自动化的分步说明和实习后问卷。随着实习和问卷数据在重复课程中不断收集，进展（或缺乏进展）将以数字和图表形式呈现。</p>
        <p>报告既可以在电脑软件本身中访问，也可以在CapnoDatabase™的Report和Management模块中访问。</p>
      </div>
    ),
  },
  22: {
    title: 'Reports模块',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">为所有CapnoSystem提供PDF报告。如存在Management模块，则由其取代Reports模块。</p>
        <p>Reports模块包括可自定义、保存为PDF文件并打印的预配置报告；访问课程笔记、语音笔记、快照和Zoom录像；众多图表控制功能（例如注释、滚动、缩放）、数字数据表查看和打印、图表链接、在特定课程中查看多个数据记录以及实时信号回放；以及制作报告笔记和记录数据快照，以纳入PDF报告。此模块可从电脑CapnoSoftware™和手机应用程序中访问。</p>
      </div>
    ),
  },
  23: {
    title: 'Trainers模块',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">将执业者及其客户关联起来，使其成为您CapnoSystem的一部分。</p>
        <p>许多执业者与同一组织的同事合作，这些同事可能使用同一台CapnoGO™仪器或同一组织拥有的其他仪器。</p>
        <p>此模块为多个执业者（Trainer）提供在同一ADMIN（所有者）账户下的独立登录，以便与自己的客户合作。这使得追踪和审查同事执业者（trainer）及其客户的工作成为可能，可根据ADMIN的要求/意愿进行。</p>
        <p className="italic font-semibold">Trainers模块需要同时具备Clients模块和Management模块。</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">适合任何对自身呼吸感兴趣的人<br />呼吸自我意识、自我探索和自我调节</p>
        <div>
          <p className="font-bold underline mb-2">包含：</p>
          <ul className="space-y-1">
            <li>配一个CapnoSensor™的CapnoHeadset™</li>
            <li>CapnoSoftware™，Computer模块（Apple和/或PC软件）</li>
            <li>CapnoDatabase™，Report模块（含云端账户）</li>
            <li>一年免费软件与云端订阅</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">价格：$995.00</p> */}
          <p className="text-gray-500 text-xs">年度软件与云端订阅：$60.00（首年免费）</p>
          <p className="text-gray-500 text-xs">（修订、更新、云端账户）</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sports',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">适合专业及认真的玩家<br />提升表现 - 身体、认知和情绪方面</p>
        <div>
          <p className="font-bold underline mb-2">包含：</p>
          <ul className="space-y-1">
            <li>配一个CapnoSensor™的CapnoHeadset™</li>
            <li>CapnoSoftware™，E-sports应用模块（Apple和/或PC软件）</li>
            <li>CapnoDatabase™，Report模块（云端账户）</li>
            <li>一年免费软件与云端订阅</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">注意：购买额外模块的E-sports客户也必须购买解锁版基础模块。</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">价格：$995.00</p> */}
          <p className="text-gray-500 text-xs">年度软件与云端订阅：$60.00（首年免费）</p>
          <p className="text-gray-500 text-xs">（修订、更新、云端账户）</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ 高级系统',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">适合为客户提供<br />呼吸学习服务的独立执业者</p>
        <div>
          <p className="font-bold underline mb-2">包含：</p>
          <p>CapnoGO Basic，附加</p>
          <p className="font-bold italic mt-1">四个额外模块</p>
          <ul className="space-y-1 mt-1">
            <li>高级功能模块（免费）</li>
            <li>手机模块</li>
            <li>Clients模块</li>
            <li>Practicums模块</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">价格：$1,745.00</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ 专业系统',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">适合提供呼吸学习服务、<br />同时管理人员、活动和技术的企业</p>
        <div>
          <p className="font-bold underline mb-2">包含：</p>
          <p>CapnoGO Basic，附加</p>
          <p className="font-bold italic mt-1">七个附带额外服务的额外模块</p>
          <ul className="space-y-1 mt-1">
            <li>高级功能模块（免费）</li>
            <li>手机模块</li>
            <li>Clients模块</li>
            <li>HRV模块</li>
            <li>Practicums模块</li>
            <li>Management模块（数据库）</li>
            <li>Trainers模块</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>延长保修（两年，含意外损坏）</li>
            <li>一年免费实时技术支持 - 四次预约（之后$195.00）</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">价格：$2,495.00</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: '选择哪种CapnoSystem™ — 高级还是专业？',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSystem™专业版适用于将呼吸服务作为其业务组成部分的执业者、trainer和顾问，例如绩效咨询。如果以下<strong>任意数量</strong>的特点/功能符合您的情况，我们建议您选择CapnoSystem™专业版。</p>
        <ul className="space-y-2">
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
    title: 'CapnoGO™ 团体系统',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">用于在团体互动中<br />同步观察多名玩家的呼吸生理数据</p>
        <div>
          <p className="font-bold underline mb-2">包含：</p>
          <p>CapnoGO Basic，附加</p>
          <p className="font-bold italic mt-1">四个额外模块</p>
          <ul className="space-y-1 mt-1">
            <li>高级功能模块（免费）</li>
            <li>Clients模块</li>
            <li>Group模块</li>
            <li>Management模块</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">价格：每台CapnoGO™ $1,745.00</p> */}
          <p className="font-bold text-base text-brand">每台CapnoGO™</p>
          <p className="text-gray-500 text-xs">2至6台CapnoGO仪器</p>
          <p className="text-gray-500 text-xs">2至6个HRV蓝牙传感器（配合HRV模块）</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'CapnoSensor™介绍',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSensor是一种一次性微型传感器。如果您的仪器校准失准或CO₂信号读数不正确，请丢弃该传感器并更换另一个。</p>
        <p><strong>个人使用：</strong>个人使用时，您可以无限期使用同一个传感器。您可以使用70%异丙醇清洁传感器，请使用喷雾瓶进行操作。请遵循CapnoSensor™附带的说明。</p>
        <p><strong>专业使用：</strong>将CapnoSensor™分配给某位客户。确保他们理解这仅供其本人使用。可将费用计入您的收费中，或单独收取。将其交给或出售给您的客户。在CapnoSensor™附带的袋子上写下他们的姓名。您可以与同一位客户无限期使用该传感器。请勿将同一个CapnoSensor™用于多名客户。</p>
        {/* <p className="font-semibold text-brand">您可以以$295.00购买五个装的CapnoSensor™。</p> */}
      </div>
    ),
  },
  32: {
    title: '多台仪器',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>应用模块是特定仪器的组成部分。购买后，会分配给特定的CapnoHeadset™。每台仪器都需要自己的模块配置。</p>
        <p><em><strong>如果您决定购买额外的仪器</strong></em>，您可以选择为每台仪器设置<strong>独立</strong>账户，<strong>或</strong>将它们纳入<strong>同一</strong>账户。如果将它们纳入同一账户，所有仪器的数据将使用相同的登录凭证一起管理。要在同一账户内配置多个系统，请为每台CapnoGO仪器至少配置以下三个模块：高级功能、Clients和Management。</p>
        <p>例如，如果您为一台CapnoGO系统添加了HRV模块，而未为其他系统添加，则只有使用该仪器时才能进行HRV工作。例如，链接两台配置为高级系统的CapnoGO™仪器需要购买两个Management模块，每个高级系统一个。</p>
      </div>
    ),
  },
  33: {
    title: '年度订阅',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">软件与云端订阅：$60.00</p>
          <p className="italic mb-2">包含以下服务：</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>AI支持</li>
            <li>软件更新</li>
            <li>软件修订</li>
            <li>数据库云端账户</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">实时技术支持：$195.00</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>预约实时软件和应用程序支持</li>
            <li>包含四次预约</li>
            <li className="text-red-600 font-medium">此服务不包括呼吸咨询。</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: '延长保修',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">升级</p>
          <ul className="space-y-1">
            <li>基础版升级至高级版：$750.00</li>
            <li>基础版升级至专业版：$1,500</li>
            <li>高级版升级至专业版：$750.00</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>五个装：$295.00（每个$59.00）</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">延长保修</p> */}
          <ul className="space-y-1">
            <li>必须与CapnoGO™一同购买</li>
            <li>两年，$145.00</li>
            <li>意外损坏</li>
            <li>不包括一次性CapnoSensor™</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default zhHans
