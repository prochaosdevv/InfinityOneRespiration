'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { VideoModal } from '@/components/ui/video-modal'

const CONTACT_EMAIL = 'andrewleybasells@gmail.com'

/** Illustrative readout over the hero photo — simulated values, not sensor data. */
export function LiveCard() {
  const [t, setT] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setT((v) => v + 0.4), 700)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="live-card" aria-hidden="true">
      <div className="live-card-top">
        <b>Live breathing</b>
        <span className="petco">
          {(38.2 + Math.sin(t) * 1.1).toFixed(1)} <small>PetCO₂ mmHg</small>
        </span>
      </div>
      <svg viewBox="0 0 320 56" width="100%" height="56">
        <path
          d="M0,42 C20,42 26,10 46,10 C66,10 72,42 92,42 C112,42 118,10 138,10 C158,10 164,42 184,42 C204,42 210,10 230,10 C250,10 256,42 276,42 C296,42 302,10 320,10"
          fill="none"
          stroke="#9a6206"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <div className="live-meta">
        <span>Breaths/min {(13.8 + Math.sin(t * 0.7) * 0.9).toFixed(1)}</span>
        <span>Capnia Index 92</span>
        <span>Pattern: Steady</span>
      </div>
    </div>
  )
}

const BREATH_IDLE = { phase: 'Try it', label: 'Breathe with the circle', scale: 1 }

export function BreathDemo() {
  const [running, setRunning] = useState(false)
  const [step, setStep] = useState(BREATH_IDLE)

  useEffect(() => {
    if (!running) return
    let timers: ReturnType<typeof setTimeout>[] = []

    const cycle = () => {
      setStep({ phase: 'Inhale', label: 'Slow, small breath in', scale: 1.18 })
      timers = [
        setTimeout(() => setStep({ phase: 'Let go', label: 'No forcing — just release', scale: 1.22 }), 4000),
        setTimeout(() => setStep({ phase: 'Exhale', label: 'Easy breath out', scale: 1 }), 5500),
        setTimeout(cycle, 9500),
      ]
    }
    cycle()

    const end = setTimeout(() => {
      setStep({ phase: 'Done', label: 'Session complete', scale: 1 })
      setRunning(false)
    }, 60000)

    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(end)
    }
  }, [running])

  const toggle = () => {
    if (running) setStep({ phase: 'Paused', label: 'Breathe normally', scale: 1 })
    setRunning(!running)
  }

  return (
    <div className="breath-stage">
      <div>
        <div className="breath-circle" style={{ transform: `scale(${step.scale})`, margin: '0 auto' }}>
          <div>
            <span>{step.phase}</span>
            <b>{step.label}</b>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: 18 }}>
          <button className="btn btn-teal" type="button" onClick={toggle}>
            {running ? 'Stop' : 'Start a 1-minute reset'}
          </button>
        </div>
      </div>
    </div>
  )
}

const AUDIENCES = [
  {
    tab: 'Athletes & performance',
    title: 'Observe your breathing in training',
    body: 'Athletes and coaches use CapnoGO in training to display end-tidal CO2, breath rate, and breathing pattern live on screen. Sessions can be recorded and reviewed afterwards, so learners can connect what they were doing with what the display showed.',
    quote: "“Breathing harder isn't breathing better. The display lets you observe your pattern while you train.”",
    cite: 'Education use: live display for learning and review during training',
  },
  {
    tab: 'First responders & tactical',
    title: 'Observe breathing during training',
    body: 'In classroom and scenario training, responders can observe end-tidal CO2, breath rate, and breathing pattern live on screen while they practise breathing exercises. Instructors and learners can review the recorded trace together afterwards. CapnoGO is presented for education and measurement during training.',
    quote: '“Seeing the trace live helps learners connect what they are doing with what the display shows during training.”',
    cite: 'Education use: display for learning and review in training — not field monitoring',
  },
  {
    tab: 'Therapists — anxiety & panic',
    title: 'Observe breathing patterns in session',
    body: 'Therapists who include breathing education in their work can use CapnoGO to display end-tidal CO2 and breathing pattern during guided practice, so client and practitioner can observe the same trace together. Sessions can be saved and reviewed as part of that educational work.',
    quote: '“Seeing the same trace together gives client and practitioner a shared reference for discussing breathing patterns.”',
    cite: 'Education use: shared display for learning and review. Wellness learning device — not a medical monitor',
  },
  {
    tab: 'Birthing & hospitals',
    title: 'Teach labor breathing you can actually see',
    body: 'Labor breathing is often taught in prenatal classes. CapnoGO can be used in prenatal education and staff training to display breathing pattern and end-tidal CO2 during classroom practice, so learners can observe the trace while they practise, before labor day.',
    quote: '“Practice with feedback in the classroom, so learners can see their breathing pattern while they learn.”',
    cite: 'Framing: education & training — not bedside monitoring',
  },
  {
    tab: 'Wellness & recovery',
    title: 'Learn about your own breathing pattern',
    body: 'Wellness and recovery settings use CapnoGO for breathing education. Learners record a short practice session — at rest, talking, and during recovery — and review end-tidal CO2, breath rate, and pattern together. It is a way to learn about your own breathing behavior.',
    quote: '“Learning to observe your breathing pattern is the starting point — the display makes that observation concrete.”',
    cite: 'Wellness learning device — not a medical monitor',
  },
]

export function AudienceTabs() {
  const [index, setIndex] = useState(0)
  const active = AUDIENCES[index]

  return (
    <>
      <div className="aud-tabs" role="group" aria-label="Audiences">
        {AUDIENCES.map((a, i) => (
          <button
            key={a.tab}
            type="button"
            aria-pressed={i === index}
            className={`aud-tab${i === index ? ' active' : ''}`}
            onClick={() => setIndex(i)}
          >
            {a.tab}
          </button>
        ))}
      </div>
      <div className="aud-panel" aria-live="polite">
        <div>
          <h3>{active.title}</h3>
          <p>{active.body}</p>
        </div>
        <div>
          <p className="aud-quote">
            {active.quote}
            <small>{active.cite}</small>
          </p>
        </div>
      </div>
    </>
  )
}

// Add new conversations here; the first one also plays from the photo.
const VIDEOS = [
  {
    title: 'Your Breathing Could Be the Source of Your Problems',
    body: 'A short on-camera introduction, followed by an interview clip about breathing and the problems people rarely connect to it.',
    duration: '3 min 16 sec',
    url: '/landing/breathing-causing-stress-with-oncamera-intro.mp4',
  },
]

export function VideoFeature() {
  const [active, setActive] = useState<(typeof VIDEOS)[number] | null>(null)

  return (
    <div className="int-grid">
      <figure style={{ margin: 0 }}>
        <button
          type="button"
          className="int-photo"
          onClick={() => setActive(VIDEOS[0])}
          aria-label={`Play video: ${VIDEOS[0].title}`}
        >
          <img src="/landing/interview.webp" alt="" loading="lazy" />
          <span className="playbadge" aria-hidden="true">▶</span>
        </button>
        <figcaption style={{ fontSize: 13, color: 'var(--muted)', marginTop: 8 }}>
          Andrew Leyba with Dr. Peter Litchfield — new conversations posted here first.
        </figcaption>
      </figure>
      <div>
        <div className="episodes">
          {VIDEOS.map((v, i) => (
            <button type="button" className="episode" key={v.url} onClick={() => setActive(v)}>
              <span className="ep-num">{String(i + 1).padStart(2, '0')}</span>
              <span>
                <span className="ep-status">▶ Watch · {v.duration}</span>
                <span className="ep-title">{v.title}</span>
                <span className="ep-body">{v.body}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="bookend">
          <b>
            “I&apos;m Andrew Leyba, here with Dr. Peter Litchfield. For more information, come to
            infinityone.respiration.com. We&apos;ll see you there.”
          </b>
        </div>
      </div>
      <VideoModal video={active} onClose={() => setActive(null)} />
    </div>
  )
}

/** Opens the visitor's email app with the message pre-filled; nothing is sent from the page itself. */
export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const field = (name: string) => String(data.get(name) ?? '').trim()
    const subject = `CapnoGO inquiry from infinityone.respiration.com — ${field('name')}`
    const body = `Name: ${field('name')}\nEmail: ${field('email')}\n\n${field('message')}`
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  return (
    <form className="foot-form" onSubmit={onSubmit}>
      <input type="text" name="name" placeholder="Your name" aria-label="Your name" autoComplete="name" required />
      <input type="email" name="email" placeholder="Email" aria-label="Email" autoComplete="email" required />
      <textarea
        name="message"
        rows={4}
        placeholder="What are you breathing for? Training, therapy, birthing education, a department…"
        aria-label="Message"
      />
      <button className="btn btn-teal" type="submit" style={{ justifySelf: 'start' }}>
        Send message
      </button>
      <p role="status" style={{ fontSize: 13.5 }}>
        {submitted && 'Your message is ready in your email app — press send there to reach us.'}
      </p>
    </form>
  )
}

function buildDrone() {
  const ctx = new AudioContext()
  const master = ctx.createGain()
  master.gain.value = 0
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 620
  filter.Q.value = 0.6
  master.connect(filter)
  filter.connect(ctx.destination)

  const addTone = (type: OscillatorType, frequency: number, level: number) => {
    const osc = ctx.createOscillator()
    osc.type = type
    osc.frequency.value = frequency
    const gain = ctx.createGain()
    gain.gain.value = level
    osc.connect(gain)
    gain.connect(master)
    osc.start()
  }
  // Low root, fifth, octave, plus a soft shimmer
  const tones = [[110, 0.5], [164.81, 0.28], [220, 0.32], [330, 0.07]]
  tones.forEach(([frequency, level]) => {
    addTone('sine', frequency, level)
    addTone('triangle', frequency * 1.003, level * 0.18)
  })
  return { ctx, master }
}

export function AmbientSound() {
  const [on, setOn] = useState(false)
  const drone = useRef<ReturnType<typeof buildDrone> | null>(null)

  useEffect(
    () => () => {
      drone.current?.ctx.close()
      drone.current = null
    },
    []
  )

  const toggle = () => {
    const next = !on
    drone.current ??= buildDrone()
    const { ctx, master } = drone.current
    ctx.resume()
    const now = ctx.currentTime
    master.gain.cancelScheduledValues(now)
    master.gain.setValueAtTime(master.gain.value, now)
    master.gain.linearRampToValueAtTime(next ? 0.055 : 0, now + (next ? 2.2 : 0.6))
    setOn(next)
  }

  return (
    <button className={`soundbtn${on ? ' playing' : ''}`} type="button" aria-pressed={on} onClick={toggle}>
      <span className="dot" aria-hidden="true" />
      <span>{on ? 'Ambient drone on — tap to mute' : 'Sound off — tap for ambient drone'}</span>
    </button>
  )
}
