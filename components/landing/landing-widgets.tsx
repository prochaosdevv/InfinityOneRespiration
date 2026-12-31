'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { escapeText } from '@/lib/landing-content'
import { VideoModal } from '@/components/ui/video-modal'
import { ActionButton, AddItem, ContentImage, ItemTools, OptionalImage, T, UploadButton, useContent } from './content'

/** Illustrative readout over the hero photo — simulated values, not sensor data. */
export function LiveCard() {
  const { edit } = useContent()
  const [t, setT] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setT((v) => v + 0.4), 700)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="live-card" aria-hidden={!edit}>
      <div className="live-card-top">
        <b><T k="live.title" /></b>
        <span className="petco">
          {(38.2 + Math.sin(t) * 1.1).toFixed(1)} <small><T k="live.unit" /></small>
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
        <span><T k="live.breaths" /> {(13.8 + Math.sin(t * 0.7) * 0.9).toFixed(1)}</span>
        <span><T k="live.index" /></span>
        <span><T k="live.pattern" /></span>
      </div>
    </div>
  )
}

type BreathPhase = 'idle' | 'inhale' | 'hold' | 'exhale' | 'done' | 'paused'

const BREATH_IDLE: { phase: BreathPhase; scale: number } = { phase: 'idle', scale: 1 }

export function BreathDemo() {
  const [running, setRunning] = useState(false)
  const [step, setStep] = useState(BREATH_IDLE)

  useEffect(() => {
    if (!running) return
    let timers: ReturnType<typeof setTimeout>[] = []

    const cycle = () => {
      setStep({ phase: 'inhale', scale: 1.18 })
      timers = [
        setTimeout(() => setStep({ phase: 'hold', scale: 1.22 }), 4000),
        setTimeout(() => setStep({ phase: 'exhale', scale: 1 }), 5500),
        setTimeout(cycle, 9500),
      ]
    }
    cycle()

    const end = setTimeout(() => {
      setStep({ phase: 'done', scale: 1 })
      setRunning(false)
    }, 60000)

    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(end)
    }
  }, [running])

  const toggle = () => {
    if (running) setStep({ phase: 'paused', scale: 1 })
    setRunning(!running)
  }

  return (
    <div className="breath-stage">
      <div>
        <div className="breath-circle" style={{ transform: `scale(${step.scale})`, margin: '0 auto' }}>
          <div>
            <span><T k={`breath.${step.phase}.phase`} /></span>
            <b><T k={`breath.${step.phase}.label`} /></b>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: 18 }}>
          <ActionButton className="btn btn-teal" onClick={toggle}>
            <T k={running ? 'breath.stop' : 'breath.start'} />
          </ActionButton>
        </div>
      </div>
    </div>
  )
}

export function AudienceTabs() {
  const audiences = useContent().items('audiences')
  const [selected, setSelected] = useState(audiences[0])
  const active = audiences.includes(selected) ? selected : audiences[0]

  return (
    <>
      <div className="aud-tabs" role="group" aria-label="Audiences">
        {audiences.map((a) => (
          <ActionButton
            key={a}
            activeInEditor
            aria-pressed={a === active}
            className={`aud-tab${a === active ? ' active' : ''}`}
            onClick={() => setSelected(a)}
          >
            <T k={`${a}.tab`} />
          </ActionButton>
        ))}
        <AddItem list="audiences" label="Add tab" />
      </div>
      {active && (
      <div className="aud-panel" aria-live="polite">
        <div>
          <OptionalImage key={active} k={`${active}.image`} />
          <h3><T k={`${active}.title`} /></h3>
          <p><T k={`${active}.body`} /></p>
        </div>
        <div>
          <p className="aud-quote">
            <T k={`${active}.quote`} />
            <small><T k={`${active}.cite`} /></small>
          </p>
        </div>
        <ItemTools list="audiences" id={active} />
      </div>
      )}
    </>
  )
}

/** Upload a video or paste a link to one. Editor only. */
function VideoSource({ id }: { id: string }) {
  const { plain, edit } = useContent()
  if (!edit) return null
  const key = `${id}.url`
  return (
    <div className="io-video">
      <UploadButton k={key} accept="video/mp4,video/webm" label={plain(key) ? 'Replace video' : 'Upload video'} />
      <span>or link</span>
      <input
        type="url"
        aria-label="Video link"
        placeholder="YouTube, Vimeo or MP4 link"
        value={plain(key)}
        onChange={(e) => edit.set(key, escapeText(e.target.value.trim()))}
      />
      {!plain(key) && <em>Visitors won&apos;t see this until it has a video.</em>}
    </div>
  )
}

export function VideoFeature() {
  const { plain, items, edit } = useContent()
  const videos = items('videos').filter((v) => edit || plain(`${v}.url`))
  const [active, setActive] = useState<{ title: string; url: string } | null>(null)
  const play = (v: string) => setActive({ title: plain(`${v}.title`), url: plain(`${v}.url`) })

  return (
    <div className="int-grid">
      <figure style={{ margin: 0 }}>
        <ActionButton
          className="int-photo"
          disabled={!videos.length}
          onClick={() => play(videos[0])}
          aria-label={`Play video: ${plain(`${videos[0]}.title`)}`}
        >
          <ContentImage k="videos.image" alt="" />
          {videos.length > 0 && <span className="playbadge" aria-hidden="true">▶</span>}
        </ActionButton>
        <figcaption style={{ fontSize: 13, color: 'var(--muted)', marginTop: 8 }}>
          <T k="videos.caption" />
        </figcaption>
      </figure>
      <div>
        <div className="episodes">
          {videos.map((v, i) => (
            <ActionButton className="episode" key={v} onClick={() => play(v)}>
              <span className="ep-num">{String(i + 1).padStart(2, '0')}</span>
              <span>
                <span className="ep-status"><T k="videos.watch" /> · <T k={`${v}.duration`} /></span>
                <span className="ep-title"><T k={`${v}.title`} /></span>
                <span className="ep-body"><T k={`${v}.body`} /></span>
                <VideoSource id={v} />
              </span>
              <ItemTools list="videos" id={v} />
            </ActionButton>
          ))}
          <AddItem list="videos" label="Add video" />
        </div>
        <div className="bookend">
          <b><T k="videos.signoff" /></b>
        </div>
      </div>
      <VideoModal video={active} onClose={() => setActive(null)} />
    </div>
  )
}

/** Opens the visitor's email app with the message pre-filled; nothing is sent from the page itself. */
export function ContactForm() {
  const { plain } = useContent()
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const field = (name: string) => String(data.get(name) ?? '').trim()
    const subject = `${plain('contact.subject')} — ${field('name')}`
    const body = `Name: ${field('name')}\nEmail: ${field('email')}\n\n${field('message')}`
    window.location.href = `mailto:${plain('contact.email')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  return (
    <form className="foot-form" onSubmit={onSubmit}>
      <input type="text" name="name" placeholder={plain('contact.namePlaceholder')} aria-label={plain('contact.namePlaceholder')} autoComplete="name" required />
      <input type="email" name="email" placeholder={plain('contact.emailPlaceholder')} aria-label={plain('contact.emailPlaceholder')} autoComplete="email" required />
      <textarea
        name="message"
        rows={4}
        placeholder={plain('contact.messagePlaceholder')}
        aria-label="Message"
      />
      <ActionButton className="btn btn-teal" type="submit" style={{ justifySelf: 'start' }}>
        <T k="contact.button" />
      </ActionButton>
      <p role="status" style={{ fontSize: 13.5 }}>
        {submitted && plain('contact.sent')}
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
    <ActionButton className={`soundbtn${on ? ' playing' : ''}`} aria-pressed={on} onClick={toggle}>
      <span className="dot" aria-hidden="true" />
      <span><T k={on ? 'sound.on' : 'sound.off'} /></span>
    </ActionButton>
  )
}
