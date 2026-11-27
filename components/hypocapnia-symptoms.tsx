const hypocapniaCategories = [
  { label: 'Abdominal', items: 'nausea, vomiting, cramping, bloatedness' },
  { label: 'Autonomic-stress', items: 'acute fatigue, chronic fatigue, headache, muscle pain, weakness' },
  { label: 'Cardiovascular', items: 'palpitations, tachycardia, arrhythmias, angina symptoms, ECG abnormalities' },
  { label: 'Cognitive', items: 'attention deficit, learning deficits, poor memory, brain fog, inability to think' },
  { label: 'Consciousness', items: 'dissociation, state change, dizziness, fainting, confusion, hallucinations' },
  { label: 'Emotional', items: 'anxiety, anger, fear, panic, phobia, apprehension, worry, crying, low mood' },
  { label: 'Movement', items: 'diminished coordination, reaction time, balance, perceptual judgment' },
  { label: 'Performance', items: 'sleep apnea, insomnia, anxiety, rehearsal, focus, endurance, muscle function, fatigue, pain' },
  { label: 'Peripheral', items: 'tingling, numbness, trembling, twitching, shivering, coldness, sweatiness' },
  { label: 'Psychological', items: 'shifts in personality, self-esteem, memory, emotion, thought' },
  { label: 'Respiratory', items: 'shortness of breath, airway resistance, bronchial constriction, asthma symptoms' },
  { label: 'Sensory', items: 'blurred vision, sound seems distant, reduced pain threshold, dishabituation, dry mouth' },
  { label: 'Skeletal muscles', items: 'tetany, hyperreflexia, spasm, weakness, fatigue, pain, difficult to swallow, chest discomfort' },
  { label: 'Smooth muscles', items: 'cerebral, coronary, bronchial, gut, ocular, splanchnic, and placental vasoconstriction' },
]

export default function HypocapniaSymptoms() {
  return (
    <section>
      <div className="p-4 sm:p-6">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">
          Hypocapnia — Symptoms and Deficits
        </h2>
        <ul className="grid grid-cols-1 gap-0.5">
          {hypocapniaCategories.map((c) => (
            <li key={c.label} className="flex items-start">
              <span className="text-black mr-3 font-bold">•</span>
              <span className="text-gray-700">
                <strong className="text-gray-900">{c.label}:</strong> {c.items}
              </span>
            </li>
          ))}
        </ul>
        {/* <p className="text-sm text-gray-500 border-t border-gray-100 pt-4">
          Litchfield, P. M. &amp; Reamer, S. (2022) Embodied breathing habits: aligning breathing
          mechanics with respiratory chemistry. <em>Journal of Holistic Healthcare and Integrative
          Medicine.</em> 19 (22) pp 37-42.
        </p> */}
      </div>
    </section>
  )
}
