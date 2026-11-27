import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['腹部', '吐き気、嘔吐、けいれん、膨満感'],
  ['自律神経・ストレス', '急性疲労、慢性疲労、頭痛、筋肉痛、脱力感'],
  ['循環器', '動悸、頻脈、不整脈、狭心症様症状、心電図異常'],
  ['認知機能', '注意力低下、学習障害、記憶力低下、頭がぼんやりする感覚、思考困難'],
  ['意識', '解離、意識状態の変化、めまい、失神、錯乱、幻覚'],
  ['感情', '不安、怒り、恐怖、パニック、恐怖症、懸念、心配、涙もろさ、気分の落ち込み'],
  ['運動機能', '協調運動、反応時間、バランス、知覚判断の低下'],
  ['パフォーマンス', '睡眠時無呼吸、不眠、不安、イメージトレーニング、集中力、持久力、筋機能、疲労、痛み'],
  ['末梢神経', 'しびれ、感覚麻痺、震え、けいれん様のぴくつき、悪寒、冷え、発汗'],
  ['心理面', '性格、自己肯定感、記憶、感情、思考の変化'],
  ['呼吸器', '息切れ、気道抵抗の増加、気管支収縮、喘息様症状'],
  ['感覚', 'かすみ目、音が遠く感じる、痛覚閾値の低下、脱馴化、口渇'],
  ['骨格筋', 'テタニー、反射亢進、けいれん、脱力、疲労、痛み、嚥下困難'],
  ['平滑筋', '脳、冠動脈、気管支、腸管、眼、内臓、胎盤の血管収縮'],
]

const ja: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: '呼吸行動',
    body: (
      <TextSlide
        title="呼吸行動"
        paragraphs={[
          '呼吸は、これまで想像していたよりもはるかに大きなテーマです。それは、横隔膜を使って呼吸しているかどうかといった、良し悪しのある単純なメカニクスだけの話ではありません。酸素を取り込み二酸化炭素を排出するという働きだけの話でもありません。リラックスのためにゆっくり呼吸するといった、気分を良くするための呼吸法だけに注目していると、健康とパフォーマンスにおいて呼吸が行動として果たす大きな役割を見落としてしまいます。',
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
          '誰もが呼吸習慣を持っており、その中には呼吸のメカニクスが呼吸化学と噛み合わなくなることで、呼吸機能を損なうものもあります。その生理機能への影響は深刻で、消耗性の身体症状、心理的変化、パフォーマンスの低下を引き起こすことがあります。残念ながら、呼吸を損なう習慣が特定されることはほとんどなく、その影響は誤って他の原因のせいにされ、対処法もリラクゼーション法のように症状に着目した対症療法的なものにとどまりがちです。呼吸を、生理学的原則と行動原則の両方に支配された行動として理解することで、こうした欠点を的確に捉え、呼吸行動分析に基づいた解決策を提示することができます。',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: '良い習慣、悪い習慣',
    body: (
      <TextSlide
        title="良い習慣、悪い習慣"
        italicBody
        citation="book"
        paragraphs={[
          '呼吸は行動であり、身体的にだけでなく心理的にも動機づけられています。つまり、私たちは皆、良い呼吸習慣も悪い呼吸習慣も学習しているのです。良い呼吸は呼吸機能を最適化し、酸塩基生理をバランスよく保ちます。それには、瞬間ごとに体内のpHを調整する、血液中(その他の部位)のCO₂の精密な反射的な管理が必要です。悪い呼吸習慣はこの生理機能を損ない、パニック発作のように、気づかぬうちに消耗性の結果を引き起こすことがあります。良い呼吸習慣はこの生理機能を最適化し、人前でのプレゼンテーションを成功させるといったように、即座にも長期的にも健康とパフォーマンスを高めることができます。',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: '呼吸機能の低下',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">呼吸機能の低下</h2>
        <div className="space-y-4">
          <p>
            統計によれば、世界中で数千万人もの人々が、呼吸機能を損なう呼吸習慣による、深刻で誤解され
            がちな症状や機能低下に苦しんでいます。
          </p>
          <p>
            この機能低下は主に<strong className="italic text-[rgb(77,0,77)]">行動性低炭酸血症</strong>
            ――悪循環的な呼吸習慣によって引き起こされる二酸化炭素(CO₂)の不足――によるものです。
          </p>
          <p>
            調査データによれば、これは米国主要都市における救急出動の60%、そして米国人口の最大25%に
            おける原因不明の症状や機能低下の原因となっていると考えられます。
          </p>
          <p>
            残念ながら、こうした習慣が専門家によって特定されることはほとんどなく、その影響は誤って他
            の原因のせいにされ、対処法も多くの場合、原因ではなく症状に着目した対症療法的なものにとど
            まっています。
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: '行動性低炭酸血症',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">行動性低炭酸血症</h2>
        <p className="font-bold text-gray-900 mb-3">健康とパフォーマンスへの影響</p>
        <ul className="space-y-1.5 text-sm text-left">
          {hypocapniaEffects.map(([label, text]) => (
            <li key={label}>
              • {label}: {text}
            </li>
          ))}
        </ul>
        <JournalCitation />
      </div>
    ),
  },
  'breathing-psychophysiology': {
    label: '呼吸の心理生理学',
    body: (
      <TextSlide
        title="呼吸の心理生理学"
        italicBody
        citation="journal"
        paragraphs={[
          '随意呼吸と反射性呼吸、メカニクスと化学の関係は、生理機能そのものが持つ心理的な性質を理解しなければ、十分に理解することはできません。呼吸は、他のあらゆる行動と同様に、動機づけられており、その結果に応じて変化します。呼吸は、自己啓発の名のもとに意識的に操作できるような、単なる無意識の生理的自動作用ではありません。実際には、それよりもはるかに豊かなものです。呼吸の心理的な性質を考慮せずに、善意から呼吸生理を単に操作するだけでは、呼吸が持つ豊かさと複雑さを正しく捉えることはできません。',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: '随意呼吸と反射性呼吸',
    body: (
      <TextSlide
        title="随意呼吸と反射性呼吸"
        italicBody
        citation="book"
        paragraphs={[
          '随意呼吸と反射性呼吸は同じものではありません。随意呼吸は行動です。反射性呼吸は不随意です。呼吸習慣は、そのきっかけ、動機、心理的な結果によって働きます。これらの習慣が呼吸化学と噛み合わなくなると、数多くのトラブルが生じます。あなたの習慣はあなたに味方していますか、それとも敵対していますか。それはあなたにどのような影響を与えていますか。それに対して何ができるでしょうか。残念ながら、随意呼吸と反射性呼吸の関係については多くの誤解があり、それが至るところで実践されている見当違いの呼吸セルフヘルプ法を生み出しています。',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: '呼吸行動分析',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">呼吸行動分析</h2>
        <p>
          <strong className="italic text-gray-900">呼吸行動分析</strong>
          は、生理学、心理学、テクノロジーを結びつけ、良い呼吸習慣と悪い呼吸習慣を見分け、身体的・精
          神的な能力を損なう習慣を手放す方法を学び、健康とパフォーマンスを高める新しい呼吸習慣を身に
          つけるための強力なツールを生み出します。呼吸を行動として理解することで、これが可能になりま
          す。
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
          は、呼吸行動分析の原則とCO₂バイオフィードバックを統合し、
          <strong className="italic text-gray-900">呼吸機能に影響を与える</strong>
          呼吸習慣を特定し、修正し、管理し、手放し、新たに身につけるためのプログラムです。呼吸機能、
          行動性低炭酸血症、そしてそれらが呼吸とパフォーマンスの最適化に及ぼす影響に対処する、自己調
          整的な呼吸習慣を学ぶための行動学的な解決策を提供します。
        </p>
      </div>
    ),
  },
  education: {
    label: '教育',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">教育</h2>

        <h4 className="font-bold text-gray-900 mb-3">個人向けの活用</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">書籍：</strong>Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">CapnoGO™にはPDF版が付属します。</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">ソフトウェア：</strong>CapnoGO™モジュール：{' '}
            <strong className="text-gray-900">Practicums</strong>。Better Physiology
            Ltdから購入可能な10種類のモジュールのひとつです。{' '}
            <strong className="text-gray-900">本書と併せてこのモジュールをご利用ください。</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">学術コース：</strong>
            <em>CapnoLearning®</em>。Professional School of Behavioral Health
            Sciencesが提供する自動進行型のオンラインコースです。{' '}
            <strong className="text-gray-900">
              登録するには{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              にアクセスしてください。
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">専門家向けの活用</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">認定資格：</strong>
            <em>Certified CapnoLearning® Breathing Practitioner</em>。Professional School of
            Behavioral Health Sciencesが提供します。{' '}
            <strong className="text-gray-900">
              登録するには{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              にアクセスしてください。
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">専門ディプロマ：</strong>
            <em>Breathing Behavior Analysis</em>。Professional School of Behavioral Health
            Sciencesが提供します。{' '}
            <strong className="text-gray-900">
              詳細については{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              をご覧ください。
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default ja
