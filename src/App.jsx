import React, { useEffect, useMemo, useRef, useState } from 'react'
import { content, LINKS } from './content.js'
import { techIcons } from './icons.js'
import { UI } from './ui.jsx'
import avatar from './assets/avatar.webp'
import shotAklil1 from './assets/shots/aklil_1.webp'
import shotAklil2 from './assets/shots/aklil_2.webp'
import shotChat1 from './assets/shots/chat_1.webp'
import shotChat2 from './assets/shots/chat_2.webp'
import shotDigikala1 from './assets/shots/digikala_1.webp'
import shotDigikala2 from './assets/shots/digikala_2.webp'
import shotDigikala3 from './assets/shots/digikala_3.webp'
import shotDigikala4 from './assets/shots/digikala_4.webp'
import shotCrypto1 from './assets/shots/crypto_1.webp'
import shotCrypto2 from './assets/shots/crypto_2.webp'

const SHOTS = {
  aklil_1: shotAklil1,
  aklil_2: shotAklil2,
  chat_1: shotChat1,
  chat_2: shotChat2,
  digikala_1: shotDigikala1,
  digikala_2: shotDigikala2,
  digikala_3: shotDigikala3,
  digikala_4: shotDigikala4,
  crypto_1: shotCrypto1,
  crypto_2: shotCrypto2,
}

/* ---------------- helpers ---------------- */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  })
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const onScroll = () => {
      let cur = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 120) cur = id
      }
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ids])
  return active
}

/* Typewriter that cycles through role strings */
function Typewriter({ words }) {
  const [i, setI] = useState(0)
  const [txt, setTxt] = useState('')
  const [del, setDel] = useState(false)

  useEffect(() => {
    const word = words[i % words.length]
    let t
    if (!del && txt.length < word.length) {
      t = setTimeout(() => setTxt(word.slice(0, txt.length + 1)), 55)
    } else if (!del && txt.length === word.length) {
      t = setTimeout(() => setDel(true), 1900)
    } else if (del && txt.length > 0) {
      t = setTimeout(() => setTxt(word.slice(0, txt.length - 1)), 28)
    } else {
      t = setTimeout(() => {
        setDel(false)
        setI((v) => (v + 1) % words.length)
      }, 320)
    }
    return () => clearTimeout(t)
  }, [txt, del, i, words])

  return (
    <span className="type">
      {txt}
      <span className="caret" aria-hidden="true" />
    </span>
  )
}

/* Small tech chip with optional icon */
function Chip({ label, icon, small }) {
  const src = icon && techIcons[icon]
  return (
    <span className={`chip ${small ? 'chip-sm' : ''}`}>
      {src && <img src={src} alt="" loading="lazy" />}
      {label}
    </span>
  )
}

/* ---------------- sections ---------------- */

function Navbar({ t, lang, setLang, active, ids }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  const close = () => setOpen(false)
  const items = ids.map((id) => ({ id, label: t.nav[id] }))

  return (
    <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#home" className="brand" onClick={close}>
          <span className="brand-mark">A</span>
          <span className="brand-name">{t.brand}</span>
        </a>

        <nav className="nav-links" aria-label="primary">
          {items.map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              className={active === it.id ? 'active' : ''}
            >
              {it.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="lang-btn"
            onClick={() => setLang(lang === 'fa' ? 'en' : 'fa')}
            aria-label="Change language"
            title={lang === 'fa' ? 'Switch to English' : 'تغییر به فارسی'}
          >
            {UI.globe}
            <span>{lang === 'fa' ? 'EN' : 'فا'}</span>
          </button>
          <button
            className="menu-btn"
            onClick={() => setOpen(!open)}
            aria-label="menu"
            aria-expanded={open}
          >
            {open ? UI.close : UI.menu}
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu" onClick={close}>
          {items.map((it) => (
            <a key={it.id} href={`#${it.id}`} className={active === it.id ? 'active' : ''}>
              {it.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

function Hero({ t }) {
  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="grid-overlay" />
      </div>

      <div className="container hero-inner">
        <div className="hero-text">
          <span className="pill hero-pill">
            <span className="dot" /> {t.hero.badge}
          </span>

          <h1>
            <span className="hello">{t.hero.hello}</span>
            <span className="hero-name">{t.hero.name}</span>
          </h1>

          <div className="hero-role">
            <Typewriter words={t.hero.roles} />
          </div>

          <p className="hero-desc">{t.hero.desc}</p>

          <div className="hero-cta">
            <a className="btn btn-primary" href={LINKS.resume} target="_blank" rel="noreferrer">
              {UI.doc}
              {t.hero.cv}
            </a>
            <a className="btn btn-ghost" href="#contact">
              {t.hero.contact}
            </a>
          </div>

          <div className="hero-social">
            <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <img src={techIcons.githubSi} alt="GitHub" />
            </a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <img src={techIcons.linkedin} alt="LinkedIn" />
            </a>
            <a href={LINKS.medium} target="_blank" rel="noreferrer" aria-label="Medium">
              <img src={techIcons.medium} alt="Medium" />
            </a>
            <a href={LINKS.telegram} target="_blank" rel="noreferrer" aria-label="Telegram">
              <img src={techIcons.telegram} alt="Telegram" />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="avatar-wrap">
            <div className="avatar-ring" />
            <img className="avatar" src={avatar} alt={t.hero.name} />
          </div>

          <div className="float-chip fc-1">
            <img src={techIcons.kotlin} alt="" />
            <span>Kotlin</span>
          </div>
          <div className="float-chip fc-2">
            <img src={techIcons.flutter} alt="" />
            <span>Flutter</span>
          </div>
          <div className="float-chip fc-3">
            <img src={techIcons.compose} alt="" />
            <span>Compose</span>
          </div>

          <div className="avail-badge">
            <span className="dot" />
            {t.hero.available}
          </div>
        </div>
      </div>
    </section>
  )
}

function Stats({ t }) {
  return (
    <section className="stats-wrap">
      <div className="container">
        <div className="stats reveal">
          {t.stats.map((s, i) => (
            <div className="stat" key={i}>
              <div className="stat-v">{s.v}</div>
              <div className="stat-l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SectionHead({ eyebrow, title, desc }) {
  return (
    <div className="sec-head reveal">
      <span className="eyebrow">
        <span className="eyebrow-line" />
        {eyebrow}
      </span>
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </div>
  )
}

function About({ t }) {
  const a = t.about
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead eyebrow={a.eyebrow} title={a.title} />

        <div className="about-grid">
          <div className="about-text reveal">
            <p>{a.p1}</p>
            <p>{a.p2}</p>
            <p>{a.p3}</p>

            <ul className="facts">
              {a.facts.map((f, i) => (
                <li key={i}>
                  <span className="fact-k">{f.k}</span>
                  <span className="fact-v">{f.v}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="services">
            {a.services.map((s, i) => (
              <div className={`service reveal delay-${i + 1}`} key={i}>
                <div className="service-ic">{UI[s.g]}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills({ t }) {
  const s = t.skills
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHead eyebrow={s.eyebrow} title={s.title} desc={s.desc} />

        <div className="skills-grid">
          {s.cats.map((c, i) => (
            <div className={`skill-card reveal delay-${i + 1}`} key={i}>
              <div className="skill-head">
                <img src={techIcons[c.ic]} alt="" />
                <h3>{c.t}</h3>
              </div>
              <div className="skill-chips">
                {c.items.map((it, j) => (
                  <Chip key={j} label={it.t} icon={it.i} small />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="learning reveal">
          <div className="learning-ic">{UI.spark}</div>
          <div className="learning-txt">
            <strong>{s.learning.t}</strong>
            <span>{s.learning.d}</span>
          </div>
          <div className="learning-items">
            {s.learning.items.map((it, i) => (
              <Chip key={i} label={it.t} icon={it.i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Experience({ t }) {
  const e = t.experience
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <SectionHead eyebrow={e.eyebrow} title={e.title} />

        <div className="timeline">
          {e.items.map((it, i) => (
            <div className="tl-item reveal" key={i}>
              <div className="tl-marker">
                <span className="tl-dot">{UI.briefcase}</span>
              </div>
              <div className="tl-card">
                <div className="tl-top">
                  <div>
                    <h3>{it.role}</h3>
                    <div className="tl-company">
                      <strong>{it.company}</strong>
                      <span className="tl-loc">
                        {UI.pin} {it.loc}
                      </span>
                    </div>
                  </div>
                  <span className="tl-period">
                    {UI.calendar} {it.period}
                  </span>
                </div>
                <ul className="tl-list">
                  {it.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
                <div className="tl-tags">
                  {it.tags.map((tg, j) => (
                    <span className="tag" key={j}>
                      {tg}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Screenshot carousel inside a phone frame */
function PhoneShots({ shots }) {
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    if (!shots || shots.length < 2) return
    const t = setInterval(() => setIdx((v) => (v + 1) % shots.length), 3800)
    return () => clearInterval(t)
  }, [shots])

  if (!shots || !shots.length) return null
  return (
    <div className="phone">
      <div className="phone-notch" />
      <div className="phone-screen">
        {shots.map((s, i) => (
          <img
            key={s}
            src={SHOTS[s]}
            alt=""
            className={i === idx ? 'on' : ''}
            loading="lazy"
          />
        ))}
      </div>
      {shots.length > 1 && (
        <div className="phone-dots">
          {shots.map((_, i) => (
            <button
              key={i}
              className={i === idx ? 'on' : ''}
              onClick={() => setIdx(i)}
              aria-label={`screenshot ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function Projects({ t }) {
  const p = t.projects
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <SectionHead eyebrow={p.eyebrow} title={p.title} desc={p.desc} />

        <div className="projects">
          {p.featured.map((pr, i) => (
            <article
              className={`proj reveal ${
                pr.shots || pr.logo ? 'proj-with-shots' : 'proj-plain'
              } ${i % 2 ? 'proj-flip' : ''}`}
              key={pr.id}
            >
              <div className="proj-body">
                <span className="proj-badge">{pr.badge}</span>
                <h3>{pr.title}</h3>
                <div className="proj-sub">{pr.sub}</div>
                <p>{pr.desc}</p>

                <div className="proj-tags">
                  {pr.tags.map((tg, j) => (
                    <span className="tag" key={j}>
                      {tg}
                    </span>
                  ))}
                </div>

                <a className="proj-link" href={pr.link.href} target="_blank" rel="noreferrer">
                  {pr.link.icon === 'github' ? (
                    <img className="gl" src={techIcons.githubSi} alt="" />
                  ) : (
                    UI.globe
                  )}
                  {pr.link.label}
                  {UI.arrow}
                </a>
              </div>

              {pr.shots && (
                <div className="proj-visual">
                  <PhoneShots shots={pr.shots} />
                </div>
              )}

              {pr.logo && (
                <div className="proj-visual">
                  <div className="browser">
                    <div className="browser-bar">
                      <span className="bdot" />
                      <span className="bdot" />
                      <span className="bdot" />
                      <span className="burl">aklill.ir</span>
                    </div>
                    <div className="browser-body">
                      <img src={SHOTS[pr.logo]} alt={pr.title} loading="lazy" />
                    </div>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Articles({ t }) {
  const a = t.articles
  return (
    <section id="articles" className="section">
      <div className="container">
        <SectionHead eyebrow={a.eyebrow} title={a.title} desc={a.desc} />

        <div className="articles">
          {a.items.map((it, i) => (
            <a
              className={`article reveal delay-${(i % 4) + 1}`}
              key={i}
              href={it.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className="art-date">{it.d}</span>
              <h3>{it.t}</h3>
              <span className="art-read">
                {a.read} {UI.arrow}
              </span>
            </a>
          ))}
        </div>

        <div className="center reveal">
          <a className="btn btn-ghost" href={LINKS.medium} target="_blank" rel="noreferrer">
            <img className="btn-ic" src={techIcons.medium} alt="" />
            {a.all}
          </a>
        </div>
      </div>
    </section>
  )
}

function Education({ t }) {
  const e = t.education
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <SectionHead eyebrow={e.eyebrow} title={e.title} />

        <div className="edu-grid">
          <div className="edu-cards">
            {e.items.map((it, i) => (
              <div className={`edu-card reveal delay-${i + 1}`} key={i}>
                <span className="edu-ic">{UI.cap}</span>
                <div>
                  <h3>{it.deg}</h3>
                  <div className="edu-school">{it.school}</div>
                  <div className="edu-period">{it.period}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="langs reveal delay-2">
            <h3>{e.langsTitle}</h3>
            {e.langs.map((l, i) => (
              <div className="lang-row" key={i}>
                <div className="lang-top">
                  <span className="lang-name">{l.n}</span>
                  <span className="lang-lv">{l.lv}</span>
                </div>
                <div className="lang-bar">
                  <span style={{ width: `${l.w}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact({ t }) {
  const c = t.contact
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${LINKS.email}`
    }
  }

  const socials = [
    { n: 'GitHub', href: LINKS.github, ic: techIcons.githubSi },
    { n: 'LinkedIn', href: LINKS.linkedin, ic: techIcons.linkedin },
    { n: 'Medium', href: LINKS.medium, ic: techIcons.medium },
    { n: 'Telegram', href: LINKS.telegram, ic: techIcons.telegram },
    { n: 'Instagram', href: LINKS.instagram, ic: techIcons.instagram },
  ]

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-card reveal">
          <div className="contact-glow" aria-hidden="true" />
          <span className="eyebrow center-eyebrow">
            <span className="eyebrow-line" />
            {c.eyebrow}
            <span className="eyebrow-line" />
          </span>
          <h2>{c.title}</h2>
          <p>{c.desc}</p>

          <div className="email-box">
            <span className="email-label">{c.emailLabel}</span>
            <a className="email-addr" href={`mailto:${LINKS.email}`} dir="ltr">
              {LINKS.email}
            </a>
            <button className="btn btn-primary" onClick={copy}>
              {copied ? UI.check : UI.copy}
              {copied ? c.copied : c.copy}
            </button>
          </div>

          <div className="contact-socials">
            {socials.map((s, i) => (
              <a key={i} href={s.href} target="_blank" rel="noreferrer" className="soc-card">
                <img src={s.ic} alt="" />
                <span>{s.n}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer({ t }) {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="f-brand">
          <a href="#home" className="brand">
            <span className="brand-mark">A</span>
            <span className="brand-name">{t.brand}</span>
          </a>
          <p>{t.footer.tagline}</p>
        </div>

        <div className="f-col">
          <h4>{t.footer.links}</h4>
          {['about', 'experience', 'projects', 'articles'].map((id) => (
            <a key={id} href={`#${id}`}>
              {t.nav[id]}
            </a>
          ))}
        </div>

        <div className="f-col">
          <h4>{t.footer.social}</h4>
          <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={LINKS.medium} target="_blank" rel="noreferrer">Medium</a>
          <a href={LINKS.telegram} target="_blank" rel="noreferrer">Telegram</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>{t.footer.rights}</span>
        <span className="sep">·</span>
        <span>{t.footer.built}</span>
      </div>
    </footer>
  )
}

/* ---------------- App ---------------- */

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('lang') || 'en'
    } catch {
      return 'en'
    }
  })
  const t = content[lang]
  const ids = useMemo(
    () => ['home', 'about', 'experience', 'skills', 'projects', 'articles', 'contact'],
    []
  )
  const active = useActiveSection(ids)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = t.dir
    document.title = t.title
    try {
      localStorage.setItem('lang', lang)
    } catch {}
  }, [lang, t])

  useReveal()

  return (
    <div className={`site ${lang === 'fa' ? 'fa' : 'en'}`}>
      <div className="noise" aria-hidden="true" />
      <Navbar t={t} lang={lang} setLang={setLang} active={active} ids={ids} />
      <main>
        <Hero t={t} />
        <Stats t={t} />
        <About t={t} />
        <Experience t={t} />
        <Skills t={t} />
        <Projects t={t} />
        <Articles t={t} />
        <Education t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
      <a className="to-top" href="#home" aria-label={t.footer.top} title={t.footer.top}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </a>
    </div>
  )
}
