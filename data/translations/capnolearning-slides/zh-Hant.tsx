import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['腹部', '噁心、嘔吐、絞痛、腹脹'],
  ['自律神經與壓力', '急性疲勞、慢性疲勞、頭痛、肌肉疼痛、無力'],
  ['心血管', '心悸、心搏過速、心律不整、類似心絞痛的症狀、心電圖異常'],
  ['認知', '注意力不集中、學習障礙、記憶力變差、腦霧、思考困難'],
  ['意識', '解離、意識狀態改變、頭暈、暈厥、意識混亂、幻覺'],
  ['情緒', '焦慮、憤怒、恐懼、恐慌、恐懼症、憂慮、擔心、愛哭、情緒低落'],
  ['動作', '協調能力下降、反應時間變慢、平衡感變差、知覺判斷力下降'],
  ['表現', '睡眠呼吸中止、失眠、焦慮、心理演練能力、專注力、耐力、肌肉功能、疲勞、疼痛'],
  ['末梢', '刺痛、麻木、顫抖、抽搐、發冷、寒意、多汗'],
  ['心理', '性格、自尊、記憶、情緒、思維方面的改變'],
  ['呼吸系統', '喘不過氣、氣道阻力增加、支氣管收縮、類似氣喘的症狀'],
  ['感官', '視力模糊、聽聲音感覺遙遠、痛閾降低、去敏感化、口乾'],
  ['骨骼肌', '手足抽搐、反射亢進、痙攣、無力、疲勞、疼痛、吞嚥困難'],
  ['平滑肌', '腦部、冠狀動脈、支氣管、腸道、眼部、內臟及胎盤血管收縮'],
]

const zhHant: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: '呼吸行為',
    body: (
      <TextSlide
        title="呼吸行為"
        paragraphs={[
          '呼吸所涉及的範圍遠比你想像的要大得多。它遠不只是機械層面的好壞之分，例如是否用橫膈膜呼吸。它也遠不只是吸入氧氣、呼出二氧化碳這麼簡單。若只關注讓人感覺更好的呼吸技巧，例如以慢呼吸來放鬆，就會忽略呼吸作為一種行為在健康與表現上所扮演的重大角色。',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: '呼吸習慣',
    body: (
      <TextSlide
        title="呼吸習慣"
        italicBody
        citation="journal"
        paragraphs={[
          '我們每個人都有自己的呼吸習慣，其中一些可能會損害呼吸功能，使呼吸力學與呼吸化學失調。這些習慣對生理機能的影響可能相當深遠，會導致令人衰弱的身體症狀、心理變化以及表現下滑。遺憾的是，損害呼吸功能的習慣很少被辨識出來，其影響常被錯誤地歸咎於其他原因，其解決方案也多半是對症式的，只著重症狀而非成因，例如放鬆技巧。將呼吸理解為一種同時受生理與行為原則支配的行為，能讓我們正確看待這些不足之處，並基於呼吸行為分析提出解決方案。',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: '好習慣、壞習慣',
    body: (
      <TextSlide
        title="好習慣、壞習慣"
        italicBody
        citation="book"
        paragraphs={[
          '呼吸是一種行為，其驅動力主要來自心理層面，而不僅僅是身體層面。這意味著我們都會學到各種呼吸習慣，有好的，也有壞的。良好的呼吸能優化呼吸功能，並平衡酸鹼生理狀態，它需要對血液（及其他部位）中的二氧化碳進行精確的反射性調節，藉此逐時調控體內酸鹼度。不良的呼吸習慣會損害這項生理機能，並可能悄悄引發令人衰弱的後果，例如恐慌發作。良好的呼吸習慣則能優化這項生理機能，無論是立即還是長期，都能提升健康與表現，例如成功完成一場公開演說。',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: '受損的呼吸功能',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">受損的呼吸功能</h2>
        <div className="space-y-4">
          <p>
            統計數據顯示，全球有數以千萬計的人正承受著由損害呼吸功能的呼吸習慣所導致的、深重且常被誤解的症狀與功能缺陷。
          </p>
          <p>
            這種損害主要源於<strong className="italic text-[rgb(77,0,77)]">行為性低碳酸血症</strong>
            ，即由惡性循環式呼吸習慣所引發的二氧化碳（CO₂）不足。
          </p>
          <p>
            調查資料顯示，它佔美國主要城市救護車出勤原因的60%，並在多達25%的美國人口中造成了無法解釋的症狀與功能缺陷。
          </p>
          <p>
            遺憾的是，執業人員很少能辨識出這些習慣，其影響常被錯誤地歸咎於其他原因，而其解決方案也多半是對症式的，著重症狀而非成因。
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: '行為性低碳酸血症',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">行為性低碳酸血症</h2>
        <p className="font-bold text-gray-900 mb-3">對健康與表現的影響</p>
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
    label: '呼吸心理生理學',
    body: (
      <TextSlide
        title="呼吸心理生理學"
        italicBody
        citation="journal"
        paragraphs={[
          '若不理解生理機能本身所具有的心理屬性，就無法充分理解主動呼吸與反射性呼吸、機械層面與化學層面之間的關係。與其他任何行為一樣，呼吸也受動機驅動，並會隨其結果而改變。呼吸並非僅僅是一種可以出於自助目的而被有意識操控的、盲目的生理自動過程，它的意義遠不止於此。僅僅出於良好意圖去操控呼吸生理，而不考慮其心理屬性，並無法真正呈現呼吸的豐富性與複雜性。',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: '主動呼吸與反射性呼吸',
    body: (
      <TextSlide
        title="主動呼吸與反射性呼吸"
        italicBody
        citation="book"
        paragraphs={[
          '主動呼吸與反射性呼吸並非同一回事。主動呼吸是一種行為，反射性呼吸則是反射性的。呼吸習慣的運作取決於其觸發因素、動機以及心理層面的結果。當這些習慣與呼吸化學失調時，麻煩便會隨之而來——而且往往不少。你的呼吸習慣究竟是在幫助你，還是在拖累你？它們對你造成了怎樣的影響？你又能做些什麼？遺憾的是，人們對主動呼吸與反射性呼吸之間的關係存在許多誤解，這也導致各種誤導性的自助呼吸技巧四處流傳。',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: '呼吸行為分析',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">呼吸行為分析</h2>
        <p>
          <strong className="italic text-gray-900">呼吸行為分析</strong>
          結合生理學、心理學與技術，打造出強大的工具，用以辨識好的與壞的呼吸習慣，學習擺脫損害身心機能的習慣，並學習能夠促進健康與表現的新呼吸習慣。將呼吸理解為一種行為，正是實現這一切的關鍵。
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
          將呼吸行為分析的原理與二氧化碳生物回饋結合，用以辨識、調整、管理、戒除並學習
          <strong className="italic text-gray-900">影響呼吸功能</strong>
          的呼吸習慣。它提供一套行為解決方案，協助人們學習自我調節的呼吸習慣，藉此改善呼吸功能、行為性低碳酸血症及其對優化呼吸與表現的影響。
        </p>
      </div>
    ),
  },
  education: {
    label: '教育資源',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">教育資源</h2>

        <h4 className="font-bold text-gray-900 mb-3">個人應用</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">書籍：</strong>Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">CapnoGO™ 會隨附提供該書的 PDF 版本。</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">軟體：</strong>CapnoGO™ 模組：
            <strong className="text-gray-900">Practicums</strong>
            ，這是可從 Better Physiology Ltd. 購買的 10 個模組之一。
            <strong className="text-gray-900">建議將此模組與書籍搭配使用。</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">學術課程：</strong>
            <em>CapnoLearning®</em>，由 Professional School of Behavioral Health Sciences 提供的自動化線上課程。
            <strong className="text-gray-900">
              請前往{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              註冊。
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">專業應用</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">認證：</strong>
            <em>Certified CapnoLearning® Breathing Practitioner</em>，由 Professional School of
            Behavioral Health Sciences 提供。
            <strong className="text-gray-900">
              請前往{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              註冊。
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">專業文憑：</strong>
            <em>Breathing Behavior Analysis</em>，由 Professional School of Behavioral Health Sciences 提供。
            <strong className="text-gray-900">
              請前往{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              了解更多資訊。
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default zhHant
