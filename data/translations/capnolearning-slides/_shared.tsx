// Shared, language-independent building blocks for the CapnoLearning slide
// deck (components/capnolearning-slides.tsx) and its per-language overrides
// in this directory. Living here — rather than in the component file itself
// — avoids a runtime circular import between the component (which imports
// every language file to build its translation map) and the language files
// (which need these helpers to build their JSX).

export function JournalCitation() {
  return (
    <p className="mt-6 border-t border-gray-100 pt-4 text-xs text-gray-400">
      Litchfield, P. M. &amp; Reamer, S. (2022). Embodied breathing habits: aligning breathing
      mechanics with respiratory chemistry.{' '}
      <em>Journal of Holistic Healthcare and Integrative Medicine</em>. 19 (22), pp. 37-42.
    </p>
  )
}

export function BookCitation() {
  return (
    <p className="mt-6 border-t border-gray-100 pt-4 text-xs text-gray-400">
      Litchfield, P. M. &amp; Reamer, S. <em>CapnoLearning: An Introductory Guide</em>. Breathing
      Science, Inc., 2023. Cheyenne.
    </p>
  )
}

export function TextSlide({
  title,
  paragraphs,
  citation,
  italicBody,
}: {
  title: string
  paragraphs: string[]
  citation?: 'journal' | 'book'
  italicBody?: boolean
}) {
  return (
    <div className="text-gray-700 leading-relaxed text-center">
      <h2 className="text-3xl font-bold text-black mb-6">{title}</h2>
      <div className={`space-y-4 ${italicBody ? 'italic' : ''}`}>
        {paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>
      {citation === 'journal' && <JournalCitation />}
      {citation === 'book' && <BookCitation />}
    </div>
  )
}

export type CapnoLearningSlideId =
  | 'breathing-behavior'
  | 'breathing-habits'
  | 'good-bad-habits'
  | 'compromised-respiration'
  | 'behavioral-hypocapnia'
  | 'breathing-psychophysiology'
  | 'breathing-respiration'
  | 'breathing-behavior-analysis'
  | 'capnolearning'
  | 'education'

export interface CapnoLearningSlideData {
  /** Sidebar label — normally the same text as the slide's on-page heading. */
  label: string
  /** Full slide content, including its own heading element. */
  body: React.ReactElement
}

export type CapnoLearningSlideOverrides = Partial<Record<CapnoLearningSlideId, CapnoLearningSlideData>>
