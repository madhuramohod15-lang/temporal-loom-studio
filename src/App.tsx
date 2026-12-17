import { useState } from 'react'
import { ArrowDown, ArrowUpRight, AudioWaveform, CircleDot, Menu, MoveUpRight, Orbit, Sparkles, X } from 'lucide-react'
import TemporalLoom from './components/ui/temporal-loom'

const chapters = [
  { number: '01', title: 'The intake', text: 'A thousand separate paths enter as noise. Each one carries its own direction, rhythm, and colour.' },
  { number: '02', title: 'The convergence', text: 'As the field narrows, motion becomes structure. Difference does not disappear — it finds a shared language.' },
  { number: '03', title: 'The braid', text: 'What leaves the instrument is no longer a collection of lines, but one living, continuous signal.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [muted, setMuted] = useState(false)
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Temporal Loom home">
          <span className="brand-mark"><AudioWaveform size={18} /></span>
          <span>TEMPORAL <b>LOOM</b></span>
        </a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <button onClick={() => scrollTo('about')}>The concept</button>
          <button onClick={() => scrollTo('chapters')}>Explore</button>
          <button onClick={() => scrollTo('specimen')}>The instrument</button>
        </nav>
        <div className="top-actions">
          <span className="live-indicator"><i /> LIVE FIELD</span>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
          <button className="top-cta" onClick={() => scrollTo('specimen')}>Enter the field <MoveUpRight size={14} /></button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-scene">
          <TemporalLoom className="loom-canvas" quality="auto" intro showControls zoomOnScroll={false} title="" />
        </div>
        <div className="hero-vignette" />
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-line" /> AN INTERACTIVE STUDY OF MOTION & MATTER</div>
          <h1>Everything is<br /><em>connected.</em></h1>
          <p className="hero-copy">A living instrument for the invisible — where thousands of individual timelines converge into a single, luminous thread.</p>
          <div className="hero-buttons">
            <button className="button-primary" onClick={() => scrollTo('specimen')}>Explore the loom <ArrowUpRight size={16} /></button>
            <button className="button-quiet" onClick={() => scrollTo('about')}><span className="play-dot"><ArrowDown size={13} /></span> Discover the idea</button>
          </div>
        </div>
        <div className="hero-meta"><span>FIG. 001 — TEMPORAL FIELD</span><span>INTERACTIVE / REAL-TIME / 3D</span></div>
        <div className="scroll-cue"><span>SCROLL TO EXPLORE</span><div /></div>
      </section>

      <section className="intro-section section-wrap" id="about">
        <div className="section-kicker"><span>01 / THE IDEA</span><span className="kicker-rule" /></div>
        <div className="intro-grid">
          <h2>A universe of<br /><em>moving parts.</em></h2>
          <div className="intro-copy">
            <p className="lead">What if you could see the invisible connections that shape a moment?</p>
            <p>Temporal Loom turns that question into an experience. A field of thousands of coloured strands moves through a sculptural instrument, shifting from beautiful chaos into a precise, braided signal.</p>
            <p>Move your pointer through the field. Send a surge. Change your perspective. The system responds in real time.</p>
          </div>
        </div>
        <div className="stat-row">
          <div><strong>3,800</strong><span>INDIVIDUAL THREADS</span></div>
          <div><strong>60<span className="stat-plus">+</span></strong><span>FRAMES / SECOND*</span></div>
          <div><strong>∞</strong><span>POSSIBLE PATHS</span></div>
          <small>*Depending on your device and graphics capability.</small>
        </div>
      </section>

      <section className="chapters-section" id="chapters">
        <div className="section-wrap">
          <div className="section-kicker"><span>02 / THE TRANSFORMATION</span><span className="kicker-rule" /></div>
          <div className="chapter-heading"><h2>From noise<br />to <em>harmony.</em></h2><p>Three stages. One continuous system.<br />Follow the movement from origin to output.</p></div>
          <div className="chapter-grid">
            {chapters.map((chapter) => <article className="chapter-card" key={chapter.number}>
              <span className="chapter-number">{chapter.number}</span>
              <div className="chapter-icon">{chapter.number === '01' ? <Sparkles /> : chapter.number === '02' ? <CircleDot /> : <Orbit />}</div>
              <h3>{chapter.title}</h3><p>{chapter.text}</p>
              <span className="card-index">FIELD NOTE — {chapter.number}</span>
            </article>)}
          </div>
        </div>
      </section>

      <section className="specimen-section" id="specimen">
        <div className="section-wrap specimen-head">
          <div className="section-kicker"><span>03 / THE INSTRUMENT</span><span className="kicker-rule" /></div>
          <div className="specimen-title"><div><h2>Enter the <em>field.</em></h2><p>The instrument is yours. Interact with the living system below.</p></div><span className="specimen-tag"><i /> REAL-TIME SIMULATION</span></div>
        </div>
        <div className="instrument-frame">
          <TemporalLoom className="instrument-canvas" quality="auto" intro={false} showControls zoomOnScroll />
          <div className="instrument-caption"><span>FIG. 002 / LIVE SIMULATION</span><span>MOVE TO DISTURB · CLICK TO SEND A SURGE · O TO ORBIT · R TO REPLAY</span></div>
        </div>
      </section>

      <section className="closing-section">
        <div className="closing-orb"><div /></div>
        <span className="eyebrow"><span className="eyebrow-line" /> THE FIELD IS ALWAYS IN MOTION</span>
        <h2>One thread leads<br />to <em>another.</em></h2>
        <button className="button-primary" onClick={() => scrollTo('top')}>Return to the beginning <ArrowUpRight size={16} /></button>
      </section>

      <footer className="footer">
        <a className="brand" href="#top"><span className="brand-mark"><AudioWaveform size={18} /></span><span>TEMPORAL <b>LOOM</b></span></a>
        <span>AN EXPERIMENT IN CONNECTION, COLOUR & TIME.</span>
        <span>© 2026 TEMPORAL LOOM</span>
      </footer>
    </main>
  )
}

export default App
