import {
  ArrowUpRight,
  AtSign,
  ChevronRight,
  ExternalLink,
  Mail,
  Menu,
  MoveRight,
  Quote,
  Sparkles,
  X,
} from 'lucide-react';
import type { CSSProperties } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { features, formats, navItems, profile, projectNotes, proofPoints, signals } from './content';

type RevealStyle = CSSProperties & { '--delay': string };

const revealDelay = (delay: number): RevealStyle => ({ '--delay': `${delay}ms` });

function useReveal() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

    if (!('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const year = useMemo(() => new Date().getFullYear(), []);

  useReveal();

  return (
    <div className="site-shell">
      <Navigation menuOpen={menuOpen} onMenuToggle={() => setMenuOpen((value) => !value)} />
      <main>
        <Hero onNavigate={() => setMenuOpen(false)} />
        <SignalSection />
        <PointOfView />
        <Formats />
        <Collaborate />
      </main>
      <footer className="footer">
        <p>{profile.name}</p>
        <p>{profile.handle}</p>
        <p>Spec concept, {year}</p>
      </footer>
    </div>
  );
}

type NavigationProps = {
  menuOpen: boolean;
  onMenuToggle: () => void;
};

function Navigation({ menuOpen, onMenuToggle }: NavigationProps) {
  return (
    <header className="topbar" data-menu-open={menuOpen}>
      <a className="brand-mark" href="#top" aria-label="Rakshit Singh home">
        RS
      </a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="topbar-cta" href={profile.instagramUrl} target="_blank" rel="noreferrer">
        <AtSign aria-hidden="true" size={17} />
        Instagram
      </a>
      <button
        className="icon-button menu-button"
        type="button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        onClick={onMenuToggle}
      >
        {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
      </button>
      <div className="mobile-menu" aria-hidden={!menuOpen}>
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={onMenuToggle}>
            {item.label}
            <ChevronRight aria-hidden="true" size={17} />
          </a>
        ))}
        <a href={profile.instagramUrl} target="_blank" rel="noreferrer" onClick={onMenuToggle}>
          Instagram
          <ExternalLink aria-hidden="true" size={17} />
        </a>
      </div>
    </header>
  );
}

function Hero({ onNavigate }: { onNavigate: () => void }) {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const update = () => {
      const progress = Math.min(window.scrollY / Math.max(hero.offsetHeight, 1), 1);
      hero.style.setProperty('--hero-progress', progress.toFixed(3));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <section className="hero" id="top" ref={heroRef}>
      <img
        className="hero-image"
        src="/editorial-hero.jpg"
        alt="Luxury editorial still life with couture fabric, tailoring, pearls, and metallic details"
        width="1815"
        height="866"
        fetchPriority="high"
      />
      <div className="hero-scrim" aria-hidden="true" />
      <AnimatedHeroStage />
      <div className="hero-content">
        <p className="kicker">{profile.handle}</p>
        <h1>{profile.name}</h1>
        <p className="hero-line">{profile.line}</p>
        <p className="hero-statement">{profile.statement}</p>
        <div className="hero-actions" aria-label="Primary actions">
          <a className="primary-link" href="#collaborate" onClick={onNavigate}>
            Build this presence
            <MoveRight aria-hidden="true" size={18} />
          </a>
          <a className="secondary-link" href={profile.instagramUrl} target="_blank" rel="noreferrer">
            View Instagram
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
      </div>
      <div className="hero-bottom">
        <p>Editorial website concept for luxury fashion commentary</p>
        <span aria-hidden="true" />
      </div>
    </section>
  );
}

function AnimatedHeroStage() {
  return (
    <div className="hero-stage" aria-hidden="true">
      <svg className="motion-grid" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="goldPulse" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e1c681" stopOpacity="0.75" />
            <stop offset="55%" stopColor="#c4a46b" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#080807" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="threadGold" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#fff4d6" />
            <stop offset="46%" stopColor="#c4a46b" />
            <stop offset="100%" stopColor="#6d2029" />
          </linearGradient>
          <filter id="softGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g className="svg-panel panel-a">
          <path d="M254 114 C160 206 166 418 280 548 C408 690 646 666 748 492 C834 344 752 156 594 92 C466 40 334 42 254 114Z" />
          <path d="M370 130 C286 232 278 372 352 494 C422 610 566 642 656 548 C738 462 716 318 632 210 C556 112 444 42 370 130Z" />
        </g>

        <g className="couture-lines">
          <path d="M180 522 C304 460 312 290 456 216 C564 160 682 190 774 92" />
          <path d="M226 166 C338 246 352 358 496 402 C650 450 750 386 908 458" />
          <path d="M148 368 C326 320 446 338 580 476 C666 566 774 612 1016 558" />
          <path d="M456 88 C530 196 522 300 466 418 C434 484 454 546 536 626" />
        </g>

        <g className="measurement measurement-one">
          <path d="M96 106 H438" />
          <path d="M96 106 V146 M182 106 V130 M268 106 V146 M354 106 V130 M438 106 V146" />
        </g>
        <g className="measurement measurement-two">
          <path d="M812 156 V568" />
          <path d="M812 156 H852 M812 238 H838 M812 320 H852 M812 402 H838 M812 484 H852 M812 568 H838" />
        </g>

        <g className="orbit orbit-one">
          <ellipse cx="660" cy="330" rx="340" ry="138" />
          <circle cx="1000" cy="330" r="8" />
          <circle cx="320" cy="330" r="5" />
        </g>
        <g className="orbit orbit-two">
          <ellipse cx="612" cy="342" rx="250" ry="320" />
          <circle cx="612" cy="22" r="7" />
          <circle cx="612" cy="662" r="4" />
        </g>

        <g className="bead-ring">
          {Array.from({ length: 20 }).map((_, index) => {
            const angle = (Math.PI * 2 * index) / 20;
            const cx = 886 + Math.cos(angle) * 82;
            const cy = 222 + Math.sin(angle) * 82;
            return <circle key={index} cx={cx.toFixed(2)} cy={cy.toFixed(2)} r={index % 5 === 0 ? 5 : 3.2} />;
          })}
        </g>

        <g className="editorial-cards">
          <rect x="826" y="422" width="230" height="150" />
          <line x1="852" y1="456" x2="1014" y2="456" />
          <line x1="852" y1="492" x2="986" y2="492" />
          <line x1="852" y1="528" x2="930" y2="528" />
        </g>

        <g className="monogram-shards">
          <path d="M940 84 L1054 132 L990 234 L872 190Z" />
          <path d="M114 438 L234 400 L254 548 L132 584Z" />
          <path d="M694 570 L788 626 L708 696 L622 632Z" />
        </g>

        <circle className="pulse-core" cx="620" cy="326" r="212" fill="url(#goldPulse)" />
      </svg>

      <div className="stage-label label-one">
        <span>Archive</span>
        <strong>Decode</strong>
      </div>
      <div className="stage-label label-two">
        <span>House</span>
        <strong>Codes</strong>
      </div>
      <div className="stage-ticker">
        <span>Runway</span>
        <span>Craft</span>
        <span>Culture</span>
        <span>Critique</span>
      </div>
    </div>
  );
}

function SignalSection() {
  return (
    <section className="section signal-section" id="signal">
      <div className="section-heading" data-reveal>
        <p className="kicker">Signal</p>
        <h2>Built around taste, context, and the speed of social video.</h2>
      </div>
      <div className="signal-grid">
        {signals.map((signal, index) => (
          <article className="signal-item" key={signal.value} data-reveal style={revealDelay(index * 70)}>
            <p>{signal.value}</p>
            <span>{signal.label}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function PointOfView() {
  return (
    <section className="section pov-section" id="point-of-view">
      <div className="pov-copy" data-reveal>
        <p className="kicker">Point of View</p>
        <h2>Not a profile page. A polished editorial system for authority.</h2>
        <p>
          The website presents Rakshit as a fashion-literate guide for audiences and partners who want luxury explained
          with sharpness, taste, and cultural memory. Every section is designed to make a brand team understand the
          creative lane in seconds.
        </p>
      </div>
      <div className="feature-stack">
        {features.map((feature, index) => (
          <article className="feature-panel" key={feature.title} data-reveal style={revealDelay(index * 90)}>
            <span>{feature.eyebrow}</span>
            <h3>{feature.title}</h3>
            <p>{feature.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Formats() {
  return (
    <section className="section formats-section" id="formats">
      <div className="formats-intro" data-reveal>
        <p className="kicker">Formats</p>
        <h2>Repeatable editorial modules for a creator who moves between critique and commerce.</h2>
      </div>
      <div className="formats-grid">
        {formats.map((format) => (
          <article className="format-tile" key={format.title} data-reveal>
            <span>{format.number}</span>
            <h3>{format.title}</h3>
            <p>{format.description}</p>
          </article>
        ))}
      </div>
      <aside className="proof-strip" data-reveal>
        <Quote aria-hidden="true" size={24} />
        <div>
          {proofPoints.map((point) => (
            <p key={point}>{point}</p>
          ))}
        </div>
      </aside>
    </section>
  );
}

function Collaborate() {
  return (
    <section className="collaborate-section" id="collaborate">
      <div className="collaborate-inner" data-reveal>
        <p className="kicker">Collaborate</p>
        <h2>A premium web presence that makes the creator feel brand-ready.</h2>
        <p>
          The final site can expand into campaign pages, press rooms, booking workflows, look archives, and private media
          kits once approved assets and live collaboration details are available.
        </p>
        <div className="note-row" aria-label="Project notes">
          {projectNotes.map((note) => (
            <span key={note}>
              <Sparkles aria-hidden="true" size={14} />
              {note}
            </span>
          ))}
        </div>
        <div className="collaborate-actions">
          <a
            className="primary-link light"
            href="mailto:?subject=Rakshit%20Singh%20website%20collaboration"
          >
            Draft enquiry
            <Mail aria-hidden="true" size={18} />
          </a>
          <a className="secondary-link light" href={profile.instagramUrl} target="_blank" rel="noreferrer">
            Open profile
            <AtSign aria-hidden="true" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default App;
