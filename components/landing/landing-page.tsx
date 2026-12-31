'use client'

import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import { BRAND_THEME_CLASS, NAV, SHOP_HREF } from '@/components/site-theme'
import { AddItem, ContentImage, ItemTools, OptionalImage, T, useContent } from './content'
import { AmbientSound, AudienceTabs, BreathDemo, ContactForm, LiveCard, VideoFeature } from './landing-widgets'
import './landing.css'

/** The texts, images and videos live in lib/landing-content.ts and can be changed at /admin. */
export default function LandingPage() {
  const { plain, items, edit, content } = useContent()

  return (
    <div className={`io-landing ${BRAND_THEME_CLASS}`} id="top">
      <SiteHeader />

      <main>
        {/* Hero */}
        <div className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="eyebrow"><T k="hero.eyebrow" /></p>
              <h1><T k="hero.title" /></h1>
              <p className="lede"><T k="hero.lede" /></p>
              <div className="cta-row">
                <Link className="btn btn-primary" href={SHOP_HREF}><T k="hero.shopButton" /></Link>
                <a className="btn btn-ghost" href="#interviews"><T k="hero.videoButton" /></a>
              </div>
              <div className="hero-stats">
                {items('stats').map((s) => (
                  <div className="stat" key={s}>
                    <b><T k={`${s}.value`} /></b>
                    <span><T k={`${s}.label`} /></span>
                    <ItemTools list="stats" id={s} />
                  </div>
                ))}
                <AddItem list="stats" label="Add fact" />
              </div>
            </div>
            <div className="hero-photo">
              <ContentImage k="hero.image" alt={plain('hero.imageAlt')} priority />
              <LiveCard />
            </div>
          </div>
        </div>

        {/* Five elements strip */}
        <div className="elements">
          <div className="wrap">
            <p className="elements-lead"><T k="elements.lead" /></p>
            <p className="elements-list"><T k="elements.list" /></p>
            <p className="elements-note"><T k="elements.note" /></p>
          </div>
        </div>

        {/* How it works */}
        <section id="how">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow"><T k="how.eyebrow" /></p>
              <h2 id="capnogo"><T k="how.title" /></h2>
              <p><T k="how.body" /></p>
            </div>
            <div className="steps">
              {items('steps').map((s, i) => (
                <div className="step" key={s}>
                  <div className="step-num">{i + 1}</div>
                  <OptionalImage k={`${s}.image`} />
                  <h3><T k={`${s}.title`} /></h3>
                  <p><T k={`${s}.body`} /></p>
                  <ItemTools list="steps" id={s} />
                </div>
              ))}
              <AddItem list="steps" label="Add step" />
            </div>
            <div className="signals">
              {items('signals').map((s) => (
                <span key={s}><T k={`${s}.text`} /><ItemTools list="signals" id={s} /></span>
              ))}
              <AddItem list="signals" label="Add tag" />
            </div>
          </div>
        </section>

        {/* Breathing demo */}
        <section className="alt">
          <div className="wrap breath-grid">
            <BreathDemo />
            <div className="takeaway">
              <p className="eyebrow" style={{ color: '#e9a426' }}><T k="lesson.eyebrow" /></p>
              <h3><T k="lesson.title" /></h3>
              <p className="big"><T k="lesson.quote" /></p>
              <p><T k="lesson.body" /></p>
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section id="who">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow"><T k="who.eyebrow" /></p>
              <h2><T k="who.title" /></h2>
            </div>
            <AudienceTabs />
          </div>
        </section>

        {/* Interviews */}
        <section id="interviews" className="alt">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow"><T k="videos.eyebrow" /></p>
              <h2><T k="videos.title" /></h2>
              <p><T k="videos.body" /></p>
            </div>
            <VideoFeature />
          </div>
        </section>

        {/* About */}
        <section id="about">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow"><T k="about.eyebrow" /></p>
              <h2><T k="about.title" /></h2>
            </div>
            <div className="about-grid">
              {items('about').map((card) => (
                <article className="about-card" key={card}>
                  <OptionalImage k={`${card}.image`} />
                  <h3><T k={`${card}.title`} /></h3>
                  <p><T k={`${card}.body1`} /></p>
                  {content[`${card}.body2`] !== undefined && <p><T k={`${card}.body2`} /></p>}
                  <ItemTools list="about" id={card} />
                </article>
              ))}
              <AddItem list="about" label="Add card" />
            </div>
          </div>
        </section>

        {/* Sections added in the editor */}
        {items('sections').map((id, i) => (
          <section key={id} className={i % 2 ? undefined : 'alt'}>
            <div className="wrap">
              <div className="sec-head">
                <h2><T k={`${id}.title`} /></h2>
                <p><T k={`${id}.body`} /></p>
              </div>
              <OptionalImage k={`${id}.image`} />
              <ItemTools list="sections" id={id} />
            </div>
          </section>
        ))}
        {edit && (
          <section>
            <div className="wrap"><AddItem list="sections" label="Add section" /></div>
          </section>
        )}
      </main>

      {/* Contact + footer */}
      <footer className="sitefoot" id="contact">
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <h3><T k="contact.title" /></h3>
              <p><T k="contact.address" /></p>
              <nav className="foot-links" aria-label="Footer" style={{ marginTop: 18 }}>
                {NAV.map((l) => (
                  <Link key={l.href} href={l.href}>
                    <T k={l.text} />
                  </Link>
                ))}
              </nav>
            </div>
            <ContactForm />
          </div>
          <div className="foot-bottom">
            <span><T k="footer.copyright" /></span>
            <span><T k="footer.trademark" /></span>
          </div>
        </div>
      </footer>

      <AmbientSound />
    </div>
  )
}
