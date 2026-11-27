import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['腹部', '恶心、呕吐、绞痛、腹胀'],
  ['自主神经与应激', '急性疲劳、慢性疲劳、头痛、肌肉疼痛、乏力'],
  ['心血管', '心悸、心动过速、心律失常、类似心绞痛的症状、心电图异常'],
  ['认知', '注意力不集中、学习障碍、记忆力差、脑雾、思维困难'],
  ['意识', '解离、意识状态改变、头晕、晕厥、意识混乱、幻觉'],
  ['情绪', '焦虑、愤怒、恐惧、惊恐、恐惧症、忧虑、担心、爱哭、情绪低落'],
  ['运动', '协调能力下降、反应时间变慢、平衡能力变差、知觉判断力下降'],
  ['表现', '睡眠呼吸暂停、失眠、焦虑、心理演练能力、专注力、耐力、肌肉功能、疲劳、疼痛'],
  ['末梢', '刺痛、麻木、颤抖、抽动、发冷、寒意、多汗'],
  ['心理', '性格、自尊、记忆、情绪、思维方面的变化'],
  ['呼吸系统', '气短、气道阻力增加、支气管收缩、类似哮喘的症状'],
  ['感觉', '视力模糊、听声音感觉遥远、痛阈降低、脱敏反应、口干'],
  ['骨骼肌', '手足搐搦、反射亢进、痉挛、乏力、疲劳、疼痛、吞咽困难'],
  ['平滑肌', '脑部、冠状动脉、支气管、肠道、眼部、内脏及胎盘血管收缩'],
]

const zhHans: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: '呼吸行为',
    body: (
      <TextSlide
        title="呼吸行为"
        paragraphs={[
          '呼吸所涉及的范围远比你想象的要大得多。它远不止是机械层面的好坏之分，比如是否用横膈膜呼吸。它也远不止是吸入氧气、呼出二氧化碳这么简单。如果只关注让人感觉更好的呼吸技巧，例如以慢呼吸来放松，就会忽视呼吸作为一种行为在健康与表现中所扮演的巨大角色。',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: '呼吸习惯',
    body: (
      <TextSlide
        title="呼吸习惯"
        italicBody
        citation="journal"
        paragraphs={[
          '我们每个人都有自己的呼吸习惯，其中一些可能会损害呼吸功能，使呼吸力学与呼吸化学失调。这些习惯对生理机能的影响可能非常深远，会导致令人衰弱的身体症状、心理变化以及表现下降。遗憾的是，损害呼吸功能的习惯很少被识别出来，其影响常被错误地归因于其他原因，其解决方案也大多是对症式的，只关注症状而非成因，例如放松技巧。将呼吸理解为一种同时受生理与行为原则支配的行为，能让我们正确看待这些不足，并基于呼吸行为分析提出解决方案。',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: '好习惯与坏习惯',
    body: (
      <TextSlide
        title="好习惯与坏习惯"
        italicBody
        citation="book"
        paragraphs={[
          '呼吸是一种行为，其驱动力主要来自心理层面，而不仅仅是身体层面。这意味着我们都会习得各种呼吸习惯，有好的，也有坏的。良好的呼吸能优化呼吸功能，平衡酸碱生理状态，它需要对血液（及其他部位）中的二氧化碳进行精确的反射性调节，从而逐时调控体内的酸碱度。不良的呼吸习惯会损害这一生理机能，并可能悄然引发令人衰弱的后果，例如惊恐发作。良好的呼吸习惯则能优化这一生理机能，无论是即时还是长期，都能提升健康与表现，例如在一次成功的公开演讲中。',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: '受损的呼吸功能',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">受损的呼吸功能</h2>
        <div className="space-y-4">
          <p>
            统计数据表明，全球有数以千万计的人正遭受着由损害呼吸功能的呼吸习惯所导致的、深重且常被误解的症状与功能缺陷。
          </p>
          <p>
            这种损害主要源于<strong className="italic text-[rgb(77,0,77)]">行为性低碳酸血症</strong>
            ，即由恶性循环式呼吸习惯引发的二氧化碳（CO₂）不足。
          </p>
          <p>
            调查数据显示，它占美国主要城市救护车出车原因的60%，并在多达25%的美国人口中造成了无法解释的症状与功能缺陷。
          </p>
          <p>
            遗憾的是，从业者很少能识别出这些习惯，其影响常被错误地归因于其他原因，而其解决方案也大多是对症式的，关注症状而非成因。
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: '行为性低碳酸血症',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">行为性低碳酸血症</h2>
        <p className="font-bold text-gray-900 mb-3">对健康与表现的影响</p>
        <ul className="space-y-1.5 text-sm text-left">
          {hypocapniaEffects.map(([label, text]) => (
            <li key={label}>
              • {label}：{text}
            </li>
          ))}
        </ul>
        <JournalCitation />
      </div>
    ),
  },
  'breathing-psychophysiology': {
    label: '呼吸心理生理学',
    body: (
      <TextSlide
        title="呼吸心理生理学"
        italicBody
        citation="journal"
        paragraphs={[
          '若不理解生理机能本身所具有的心理属性，就无法充分理解主动呼吸与反射性呼吸、机械层面与化学层面之间的关系。与其他任何行为一样，呼吸也受动机驱动，并会随其结果而改变。呼吸并非仅仅是一种可以出于自助目的而被有意识操控的、盲目的生理自动过程，它的意义远不止于此。仅仅出于良好意图去操控呼吸生理，而不考虑其心理属性，无法真正呈现呼吸的丰富性与复杂性。',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: '主动呼吸与反射性呼吸',
    body: (
      <TextSlide
        title="主动呼吸与反射性呼吸"
        italicBody
        citation="book"
        paragraphs={[
          '主动呼吸与反射性呼吸并非同一回事。主动呼吸是一种行为，反射性呼吸则是反射性的。呼吸习惯的运作取决于其触发因素、动机以及心理层面的结果。当这些习惯与呼吸化学失调时，麻烦便会随之而来——而且往往不少。你的呼吸习惯究竟是在帮助你，还是在拖累你？它们对你产生了怎样的影响？你又能做些什么？遗憾的是，人们对主动呼吸与反射性呼吸之间关系存在诸多误解，这也导致各种误导性的自助呼吸技巧在各处广泛流传。',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: '呼吸行为分析',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">呼吸行为分析</h2>
        <p>
          <strong className="italic text-gray-900">呼吸行为分析</strong>
          将生理学、心理学与技术融为一体，打造出强大的工具，用以识别好的与坏的呼吸习惯，学习摆脱损害身心机能的习惯，并学习能够促进健康与表现的新呼吸习惯。将呼吸理解为一种行为，正是实现这一切的关键。
        </p>
      </div>
    ),
  },
  capnolearning: {
    label: 'CapnoLearning®',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold italic text-[rgb(77,0,77)] mb-6 text-center">CapnoLearning®</h2>
        <p>
          <strong className="italic text-gray-900">CapnoLearning</strong>
          将呼吸行为分析的原理与二氧化碳生物反馈相结合，用以识别、调整、管理、消除并学习
          <strong className="italic text-gray-900">影响呼吸功能</strong>
          的呼吸习惯。它提供了一套行为解决方案，帮助人们学习自我调节的呼吸习惯，从而改善呼吸功能、行为性低碳酸血症及其对优化呼吸与表现的影响。
        </p>
      </div>
    ),
  },
  education: {
    label: '教育资源',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">教育资源</h2>

        <h4 className="font-bold text-gray-900 mb-3">个人应用</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">书籍：</strong>Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">CapnoGO™ 会随附提供该书的 PDF 版本。</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">软件：</strong>CapnoGO™ 模块：
            <strong className="text-gray-900">Practicums</strong>
            ，这是可从 Better Physiology Ltd. 购买的 10 个模块之一。
            <strong className="text-gray-900">建议将该模块与书籍搭配使用。</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">学术课程：</strong>
            <em>CapnoLearning®</em>，由 Professional School of Behavioral Health Sciences 提供的自动化在线课程。
            <strong className="text-gray-900">
              请访问{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              进行注册。
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">专业应用</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">认证：</strong>
            <em>Certified CapnoLearning® Breathing Practitioner</em>，由 Professional School of
            Behavioral Health Sciences 提供。
            <strong className="text-gray-900">
              请访问{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              进行注册。
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">专业文凭：</strong>
            <em>Breathing Behavior Analysis</em>，由 Professional School of Behavioral Health Sciences 提供。
            <strong className="text-gray-900">
              请访问{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              了解更多信息。
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default zhHans
