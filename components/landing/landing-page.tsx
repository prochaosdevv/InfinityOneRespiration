import type { ReactNode } from 'react'
import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import { BRAND_THEME_CLASS, NAV, SHOP_HREF } from '@/components/site-theme'
import { AmbientSound, AudienceTabs, BreathDemo, ContactForm, LiveCard, VideoFeature } from './landing-widgets'
import './landing.css'

const CO2 = (
  <>
    CO<sub>2</sub>
  </>
)

const STEPS: { title: string; body: ReactNode }[] = [
  {
    title: 'Wear it',
    body: <>A light nasal sampling headset and a micro {CO2} sensor. It fits under helmets, eyewear, and masks — in the gym, the classroom, or scenario training.</>,
  },
  {
    title: 'See it live',
    body: <>End-tidal {CO2}, the capnogram waveform, breaths per minute, and the Capnia Index stream by Bluetooth to your phone, tablet, or computer — breath by breath.</>,
  },
  {
    title: 'Observe the pattern',
    body: 'Breathing patterns are habits you can learn to notice. With the number and the trace on screen, you can observe your pattern during practice and review how it varies from session to session.',
  },
]

const SIGNALS = [
  'PetCO₂ — end-tidal CO₂',
  'Capnogram waveform',
  'Breaths / minute',
  'Capnia Index',
  'Gasps · breath-holds · aborted breaths',
  'HRV with paired belt',
]

export default function LandingPage() {
  return (
    <div className={`io-landing ${BRAND_THEME_CLASS}`} id="top">
      <SiteHeader />

      <main>
        {/* Hero */}
        <div className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="eyebrow">Better Physiology Ltd. · CapnoLearning®</p>
              <h1>
                You can&apos;t manage what you can&apos;t measure. <em>Now you can see your breathing.</em>
              </h1>
              <p className="lede">
                CapnoGO® shows you your {CO2} — <strong>live, breath by breath</strong> — so you can stop guessing about
                your breathing. A wearable learning instrument, 26 years in development, from Dr. Peter Litchfield and
                Better Physiology.
              </p>
              <div className="cta-row">
                <Link className="btn btn-primary" href={SHOP_HREF}>Shop CapnoGO® — $995</Link>
                <a className="btn btn-ghost" href="#interviews">Watch the videos</a>
              </div>
              <div className="hero-stats">
                <div className="stat"><b>26 yrs</b><span>in development</span></div>
                <div className="stat"><b>Live</b><span>breath-by-breath display</span></div>
                <div className="stat"><b>1 year</b><span>replacement warranty</span></div>
              </div>
            </div>
            <div className="hero-photo">
              <img
                src="/landing/capnogo-device.webp"
                alt="CapnoGO wearable CO2 sensor and nasal headset beside a phone showing a live breathing waveform"
                fetchPriority="high"
              />
              <LiveCard />
            </div>
          </div>
        </div>

        {/* Five elements strip */}
        <div className="elements">
          <div className="wrap">
            <p className="elements-lead">
              Breath is the oldest teacher — the life-force carried on the breath, moving through the five elements.
            </p>
            <p className="elements-list">Earth &nbsp;·&nbsp; Water &nbsp;·&nbsp; Fire &nbsp;·&nbsp; Air &nbsp;·&nbsp; Space</p>
            <p className="elements-note">
              Ancient teachers mapped breathing thousands of years ago. CapnoGO does not replace that wisdom — it
              measures it, breath by breath, so you can see what they felt.
            </p>
          </div>
        </div>

        {/* How it works */}
        <section id="how">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">CapnoLearning®</p>
              <h2 id="capnogo">You cannot feel {CO2}. The screen makes the invisible visible.</h2>
              <p>
                Most breathing coaching relies on feel. Capnometry measures: CapnoGO displays end-tidal {CO2} and
                breathing pattern live, so learners can observe their own breathing behavior during practice and review it
                afterwards. CapnoGO is a wellness device for teaching, learning, guiding, and exploring breathing
                behavior — not a medical monitor.
              </p>
            </div>
            <div className="steps">
              {STEPS.map((s, i) => (
                <div className="step" key={s.title}>
                  <div className="step-num">{i + 1}</div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
            <div className="signals">
              {SIGNALS.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Breathing demo */}
        <section className="alt">
          <div className="wrap breath-grid">
            <BreathDemo />
            <div className="takeaway">
              <p className="eyebrow" style={{ color: '#e9a426' }}>The free lesson</p>
              <h3>The simplest lesson costs nothing</h3>
              <p className="big">
                “You don&apos;t need to control your breathing. You need to stop interfering with it.”
              </p>
              <p>
                The starting point is noticing: big breaths, forced exhales, sighs, and breath-holds are patterns you can
                learn to spot as they happen. The idea is free. The instrument lets you observe those patterns live on
                screen, because feel alone can be hard to judge.
              </p>
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section id="who">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">Who it&apos;s for</p>
              <h2>One instrument. Five settings where breathing is part of the work.</h2>
            </div>
            <AudienceTabs />
          </div>
        </section>

        {/* Interviews */}
        <section id="interviews" className="alt">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">Videos</p>
              <h2>Andrew Leyba with Dr. Peter Litchfield</h2>
              <p>
                Free guidance, on camera — no product pitch. Peter teaches, the product sells itself. New conversations
                are posted here first.
              </p>
            </div>
            <VideoFeature />
          </div>
        </section>

        {/* About */}
        <section id="about">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">About</p>
              <h2>Santa Fe, built on 26 years of breathing science.</h2>
            </div>
            <div className="about-grid">
              <article className="about-card">
                <h3>Infinity One Respiration</h3>
                <p>
                  Founded and owned by <strong>Andrew Leyba</strong> in Santa Fe, New Mexico, Infinity One Respiration is
                  the authorized distributor for CapnoGO® and CapnoLearning® — bringing the instrument, the modules, and
                  free interview-based guidance to athletes, responders, therapists, hospitals, and anyone who breathes.
                </p>
                <p>
                  Andrew signed the Better Physiology distributorship for CapnoGO on December 8, 2026 — and interviews
                  Dr. Litchfield on camera so the teaching reaches people free, before anyone buys anything.
                </p>
              </article>
              <article className="about-card">
                <h3>Dr. Peter Litchfield &amp; Better Physiology</h3>
                <p>
                  Dr. Peter M. Litchfield is the breathing-science expert behind CapnoTrainer® and CapnoGO® at Better
                  Physiology Ltd. His work reframes breathing as <em>behavior</em> — habits that can be seen and measured.
                </p>
                <p>
                  CapnoGO is presented for what it is: a wellness learning device for teaching and exploring breathing
                  behavior. Wellness learning device — not a medical monitor.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      {/* Contact + footer */}
      <footer className="sitefoot" id="contact">
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <h3>Ask about CapnoGO® for your team, practice, or hospital.</h3>
              <p>
                Infinity One Respiration · Santa Fe, New Mexico
                <br />
                infinityone.respiration.com
              </p>
              <nav className="foot-links" aria-label="Footer" style={{ marginTop: 18 }}>
                {NAV.map((l) => (
                  <Link key={l.href} href={l.href}>
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>
            <ContactForm />
          </div>
          <div className="foot-bottom">
            <span>
              © 2026 Infinity One Respiration — a DBA of Infinity Real Estate Investments Inc., Santa Fe, NM ·
              infinityone.respiration.com
            </span>
            <span>
              CapnoGO® &amp; CapnoLearning® are trademarks of Better Physiology Ltd. Wellness learning device — not a
              medical monitor.
            </span>
          </div>
        </div>
      </footer>

      <AmbientSound />
    </div>
  )
}
