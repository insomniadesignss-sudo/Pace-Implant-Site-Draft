import React from 'react';
import ReactDOM from 'react-dom/client';
import gsap from 'gsap';
import './index.css';

const HERO_VIDEO = '/assets/pace-implant-hero.mp4';
const HERO_POSTER = '/assets/pace-implant.png';
const PACE_LOGO = '/assets/pace-logo.png';
const FAMILY_SMOKE_VIDEO = '/assets/implant-family-smoke.mp4';

const RENDERS = {
  small: '/assets/implant-small.png',
  medium: '/assets/implant-medium.png',
  large: '/assets/implant-large.png',
  xl: '/assets/implant-xl.png',
} as const;

const ECOSYSTEM_ASSETS = {
  implants: RENDERS.medium,
  abutments: '/assets/ecosystem-abutments.png',
  kit: '/assets/ecosystem-kit.png',
  digital: '/assets/ecosystem-digital.png',
} as const;

type HotspotId = 'neck' | 'threads' | 'apex';
type RenderKey = keyof typeof RENDERS;

type Hotspot = {
  id: HotspotId;
  label: string;
  title: string;
  description: string;
  x: number;
  y: number;
  card: 'left' | 'right';
};

const HOTSPOTS: Hotspot[] = [
  {
    id: 'neck',
    label: 'Implant Neck',
    title: 'Ultra-Slim Neck',
    description: 'Helps minimize crestal bone stress and supports biological harmony.',
    x: 35,
    y: 29,
    card: 'right',
  },
  {
    id: 'threads',
    label: 'Thread Geometry',
    title: 'Progressive Thread Geometry',
    description: 'Designed to deliver exceptional primary stability and optimized load distribution.',
    x: 48,
    y: 41,
    card: 'right',
  },
  {
    id: 'apex',
    label: 'Apex',
    title: 'Self-Cutting Apex',
    description: 'Facilitates insertion and improves torque control during placement.',
    x: 83,
    y: 25,
    card: 'right',
  },
];

const DIAMETERS: Array<{ label: string; value: string; render: RenderKey }> = [
  { label: 'Ø3.5', value: '3.5', render: 'small' },
  { label: 'Ø4.0', value: '4.0', render: 'small' },
  { label: 'Ø4.5', value: '4.5', render: 'medium' },
  { label: 'Ø5.0', value: '5.0', render: 'medium' },
  { label: 'Ø5.5', value: '5.5', render: 'large' },
  { label: 'Ø6.0', value: '6.0', render: 'large' },
  { label: 'Ø7.0', value: '7.0', render: 'xl' },
];

const LENGTHS = ['6 mm', '8 mm', '10 mm', '12 mm', '14 mm'];
const AVAILABLE_LENGTHS: Record<string, string[]> = Object.fromEntries(DIAMETERS.map((diameter) => [diameter.value, LENGTHS]));
const SIZE_MATRIX: Array<{ length: string; skus: Record<string, string> }> = [
  {
    length: '6 mm',
    skus: {
      '3.5': 'S-PBFR3506',
      '4.0': 'S-PBFR4006',
      '4.5': 'S-PBFR4006',
      '5.0': 'S-PBFR5006',
      '5.5': 'S-PBFR5006',
      '6.0': 'S-PBFR6006',
      '7.0': 'S-PBFR7006',
    },
  },
  {
    length: '8 mm',
    skus: {
      '3.5': 'S-PBFR3508',
      '4.0': 'S-PBFR3008',
      '4.5': 'S-PBFR4508',
      '5.0': 'S-PBFR4508',
      '5.5': 'S-PBFR5508',
      '6.0': 'S-PBFR6008',
      '7.0': 'S-PBFR7008',
    },
  },
  {
    length: '10 mm',
    skus: {
      '3.5': 'S-PBFR3510',
      '4.0': 'S-PBFR4010',
      '4.5': 'S-PBFR4010',
      '5.0': 'S-PBFR4510',
      '5.5': 'S-PBFR5510',
      '6.0': 'S-PBFR6010',
      '7.0': 'S-PBFR7010',
    },
  },
  {
    length: '12 mm',
    skus: {
      '3.5': 'S-PBFR3512',
      '4.0': 'S-PBFR4012',
      '4.5': 'S-PBFR4512',
      '5.0': 'S-PBFR5012',
      '5.5': 'S-PBFR5512',
      '6.0': 'S-PBFR6012',
      '7.0': 'S-PBFR7012',
    },
  },
  {
    length: '14 mm',
    skus: {
      '3.5': 'S-PBFR3514',
      '4.0': 'S-PBFR4014',
      '4.5': 'S-PBFR4514',
      '5.0': 'S-PBFR5014',
      '5.5': 'S-PBFR5514',
      '6.0': 'S-PBFR6014',
      '7.0': 'S-PBFR7014',
    },
  },
];

type EcosystemKey = keyof typeof ECOSYSTEM_ASSETS;

const ECOSYSTEM_PRODUCTS: Array<{
  id: EcosystemKey;
  tab: string;
  title: string;
  description: string;
}> = [
  {
    id: 'implants',
    tab: 'Implants',
    title: 'Implants',
    description: 'Engineered for exceptional primary stability and immediate loading protocols.',
  },
  {
    id: 'abutments',
    tab: 'Abutments',
    title: 'Abutments & Prosthetic Components',
    description:
      'A comprehensive restorative portfolio designed for precision, flexibility and long-term prosthetic success.',
  },
  {
    id: 'kit',
    tab: 'Surgical Kit',
    title: 'Surgical Kit',
    description:
      'A complete surgical workflow system featuring color-coded instrumentation and precision-engineered components.',
  },
  {
    id: 'digital',
    tab: 'Digital Workflow',
    title: 'Digital Workflow',
    description: 'Designed for modern digital dentistry with streamlined restorative planning and CAD/CAM integration.',
  },
];

type EngineeringFeatureId = 'stability' | 'load' | 'cutting' | 'neck';

const ENGINEERING_FEATURES: Array<{
  id: EngineeringFeatureId;
  number: string;
  title: string;
  description: string;
}> = [
  {
    id: 'stability',
    number: '01',
    title: 'Primary Stability',
    description: 'Progressive thread architecture is engineered to support confident fixation in immediate protocols.',
  },
  {
    id: 'load',
    number: '02',
    title: 'Load Distribution',
    description: 'A controlled macro design helps guide occlusal forces through the implant body with balanced transfer.',
  },
  {
    id: 'cutting',
    number: '03',
    title: 'Self-Cutting Edges',
    description: 'Apex geometry supports efficient insertion and improved torque control during placement.',
  },
  {
    id: 'neck',
    number: '04',
    title: 'Ultra-Slim Neck',
    description: 'A refined neck profile helps reduce crestal stress while supporting biological harmony.',
  },
];

const NAV_ITEMS = [
  { label: 'Overview', href: '#overview', id: 'overview' },
  { label: 'Implant Family', href: '#implant-family', id: 'implant-family' },
  { label: 'Engineering', href: '#engineering', id: 'engineering' },
  { label: 'PACE Ecosystem', href: '#ecosystem', id: 'ecosystem' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

function useActiveSection() {
  const [activeSection, setActiveSection] = React.useState('overview');

  React.useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.18, 0.32, 0.5, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return activeSection;
}

function Nav() {
  const activeSection = useActiveSection();

  return (
    <nav className="site-nav">
      <a className="pace-logo-shell" href="/" aria-label="PACE Implant home">
        <img src={PACE_LOGO} alt="PACE Swiss" className="pace-logo" />
      </a>
      <div className="site-nav-links">
        {NAV_ITEMS.map((item) => (
          <a key={item.id} href={item.href} className={`site-nav-link ${activeSection === item.id ? 'site-nav-link-active' : ''}`}>
            {item.label}
          </a>
        ))}
      </div>
      <div className="site-nav-actions">
        <a href="#contact" className="quote-button">
          Get a Quote
        </a>
        <a href="#contact" className="contact-button">
          Contact Us
        </a>
      </div>
    </nav>
  );
}

function HotspotMarker({
  hotspot,
  active,
  onActivate,
  onDeactivate,
}: {
  hotspot: Hotspot;
  active: boolean;
  onActivate: (id: HotspotId) => void;
  onDeactivate: () => void;
}) {
  return (
    <button
      className={`hotspot ${active ? 'hotspot-active' : ''}`}
      style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
      onMouseEnter={() => onActivate(hotspot.id)}
      onMouseLeave={onDeactivate}
      onPointerEnter={() => onActivate(hotspot.id)}
      onPointerLeave={onDeactivate}
      onPointerDown={() => onActivate(hotspot.id)}
      onFocus={() => onActivate(hotspot.id)}
      onBlur={onDeactivate}
      aria-label={hotspot.label}
    >
      <span className="hotspot-core" />
      <span className="hotspot-ring" />
    </button>
  );
}

function FeatureCallout({ hotspot, active }: { hotspot: Hotspot; active: boolean }) {
  const cardX =
    hotspot.id === 'apex' ? hotspot.x - 11 : hotspot.card === 'left' ? hotspot.x - 20 : hotspot.x + 7;
  const cardY = hotspot.y + (hotspot.id === 'apex' ? 6 : 7);

  return (
    <div
      className={`feature-callout feature-callout-${hotspot.id} ${hotspot.card === 'left' ? 'feature-left' : 'feature-right'} ${
        active ? 'feature-callout-active' : ''
      }`}
      style={
        {
          '--hotspot-x': `${hotspot.x}%`,
          '--hotspot-y': `${hotspot.y}%`,
          '--card-x': `${Math.max(7, Math.min(72, cardX))}%`,
          '--card-y': `${Math.max(20, Math.min(72, cardY))}%`,
        } as React.CSSProperties
      }
    >
      <span className="feature-line" />
      <article className="feature-card">
        <p className="feature-kicker">{hotspot.label}</p>
        <h3>{hotspot.title}</h3>
        <p>{hotspot.description}</p>
      </article>
    </div>
  );
}

function Hero() {
  const [activeHotspot, setActiveHotspot] = React.useState<HotspotId | null>(null);
  const active = HOTSPOTS.find((item) => item.id === activeHotspot);

  return (
    <main className="min-h-screen bg-black text-white">
      <Nav />
      <section id="overview" className="pace-hero">
        <video
          className="hero-video"
          src={HERO_VIDEO}
          poster={HERO_POSTER}
          autoPlay
          muted
          loop
          playsInline
          aria-label="Floating titanium PACE dental implant"
        />
        <div className="hero-grade" />
        <div
          className={`feature-glow ${active ? 'feature-glow-active' : ''}`}
          style={{ left: `${active?.x ?? 50}%`, top: `${active?.y ?? 50}%` }}
        />

        <div className="hero-copy">
          <p className="eyebrow">PACE Implant System</p>
          <h1>Precision-engineered stability for immediate confidence.</h1>
          <p>
            Inspect the ultra-slim neck, progressive thread geometry, and self-cutting apex engineered for demanding
            implant protocols.
          </p>
        </div>

        <div className="inspection-layer" aria-label="Interactive implant feature inspection">
          {HOTSPOTS.map((hotspot) => (
            <React.Fragment key={hotspot.id}>
              <HotspotMarker
                hotspot={hotspot}
                active={activeHotspot === hotspot.id}
                onActivate={setActiveHotspot}
                onDeactivate={() => setActiveHotspot(null)}
              />
              <FeatureCallout hotspot={hotspot} active={activeHotspot === hotspot.id} />
            </React.Fragment>
          ))}
        </div>

        <div className="hero-footer">
          <span>Swiss medical technology</span>
          <span>High primary stability</span>
          <span>Biological harmony</span>
        </div>
      </section>
      <ImplantFamily />
    </main>
  );
}

function ImplantFamily() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const implantRef = React.useRef<HTMLDivElement | null>(null);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [selectedLength, setSelectedLength] = React.useState('10 mm');
  const [scanKey, setScanKey] = React.useState(0);
  const [parallax, setParallax] = React.useState({ x: 0, y: 0 });
  const selected = DIAMETERS[selectedIndex];
  const availableLengths = AVAILABLE_LENGTHS[selected.value] ?? [];

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.set('.family-copy, .implant-stage, .configurator-controls, .family-lengths', { autoAlpha: 0 });
      gsap.set('.implant-stage', { y: 42, scale: 0.96 });
      gsap.set('.configurator-controls, .family-lengths', { y: 18 });

      const animateIn = () => {
        gsap.to('.family-copy', { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out' });
        gsap.to('.implant-stage', { autoAlpha: 1, y: 0, scale: 1, duration: 1.1, ease: 'power3.out', delay: 0.12 });
        gsap.to('.configurator-controls', { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.52 });
        gsap.to('.family-lengths', { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.7 });
      };

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            animateIn();
            observer.disconnect();
          }
        },
        { threshold: 0.28 },
      );

      observer.observe(section);
      return () => observer.disconnect();
    }, section);

    return () => ctx.revert();
  }, []);

  React.useEffect(() => {
    if (!implantRef.current) return;
    gsap.fromTo(
      implantRef.current.querySelector('.implant-render-active'),
      { autoAlpha: 0, scale: 0.94, y: 12 },
      { autoAlpha: 1, scale: 1.04, y: 0, duration: 0.5, ease: 'power3.out' },
    );
  }, [selected]);

  const handleMove = (event: React.PointerEvent<HTMLElement> | React.MouseEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setParallax({
      x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
      y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
    });
  };

  const changeDiameter = (direction: -1 | 1) => {
    setSelectedIndex((current) => {
      const next = (current + direction + DIAMETERS.length) % DIAMETERS.length;
      return next;
    });
    setScanKey((current) => current + 1);
  };

  const isLengthAvailable = (length: string) => availableLengths.includes(length);

  const handleLength = (length: string) => {
    if (isLengthAvailable(length)) setSelectedLength(length);
  };

  return (
    <>
      <section id="implant-family" ref={sectionRef} className="implant-family" onPointerMove={handleMove} onMouseMove={handleMove}>
        <video className="family-bg-video" src={FAMILY_SMOKE_VIDEO} autoPlay muted loop playsInline />
        <div className="family-bg-overlay" />
        <div className="family-copy">
          <p className="eyebrow">Implant Family</p>
          <h2>PACE Implant Family</h2>
          <p>Choose the optimal diameter and length for your clinical needs.</p>
        </div>

        <div
          className="implant-stage"
          style={
            {
              '--px': `${parallax.x}`,
              '--py': `${parallax.y}`,
            } as React.CSSProperties
          }
        >
          <div ref={implantRef} className="family-implant-wrap">
            <div className="implant-red-glow" />
            <img
              key={selected.value}
              src={RENDERS[selected.render]}
              alt={`${selected.label} PACE implant render`}
              className="family-implant implant-render-active"
            />
            <span key={scanKey} className="scan-sweep scan-sweep-active" />
          </div>

          <div className="configurator-controls" aria-label="Diameter selector">
            <button
              className="diameter-arrow"
              onClick={() => changeDiameter(-1)}
              aria-label="Previous diameter"
              type="button"
            >
              <span aria-hidden="true">‹</span>
              Previous Diameter
            </button>
            <div className="diameter-readout" aria-live="polite">
              {selected.label}
            </div>
            <button className="diameter-arrow" onClick={() => changeDiameter(1)} aria-label="Next diameter" type="button">
              Next Diameter
              <span aria-hidden="true">›</span>
            </button>
          </div>

          <div className="family-lengths" aria-label="Length selector">
            <span className="lengths-label">Lengths</span>
            {LENGTHS.map((length) => {
              const available = isLengthAvailable(length);
              const selectedAvailable = selectedLength === length && available;

              return (
                <button
                  key={length}
                  className={`length-pill ${available ? 'length-pill-available' : 'length-pill-unavailable'} ${
                    selectedAvailable ? 'length-pill-active' : ''
                  }`}
                  onClick={() => handleLength(length)}
                  disabled={!available}
                  type="button"
                >
                  {length}
                </button>
              );
            })}
          </div>
        </div>
      </section>
      <SizeMatrix />
    </>
  );
}

function SizeMatrix() {
  return (
    <>
      <section id="protocols" className="size-matrix-section">
      <video className="family-bg-video" src={FAMILY_SMOKE_VIDEO} autoPlay muted loop playsInline />
      <div className="family-bg-overlay" />
      <div className="matrix-content">
        <div className="matrix-heading">
          <p className="eyebrow">Complete Range</p>
          <h2>All PACE implant sizes</h2>
          <p>Diameter and length references for surgical planning.</p>
        </div>
        <div className="matrix-scroll">
          <table className="size-matrix">
            <thead>
              <tr>
                <th>Length</th>
                {DIAMETERS.map((diameter) => (
                  <th key={diameter.value}>{diameter.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SIZE_MATRIX.map((row) => (
                <tr key={row.length}>
                  <th>{row.length}</th>
                  {DIAMETERS.map((diameter) => (
                    <td key={diameter.value} data-label={diameter.label}>
                      <span>{row.skus[diameter.value]}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </section>
      <EngineeringSection />
      <PaceEcosystem />
    </>
  );
}

function EngineeringSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const visualRef = React.useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = React.useState<EngineeringFeatureId>('stability');
  const activeFeature = ENGINEERING_FEATURES.find((feature) => feature.id === activeId) ?? ENGINEERING_FEATURES[0];

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.set('.engineering-panel, .engineering-visual', { autoAlpha: 0, y: 26 });
      gsap.set('.engineering-feature', { autoAlpha: 0, x: -16 });

      const animateIn = () => {
        gsap.to('.engineering-panel', { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out' });
        gsap.to('.engineering-visual', { autoAlpha: 1, y: 0, duration: 1.05, ease: 'power3.out', delay: 0.12 });
        gsap.to('.engineering-feature', {
          autoAlpha: 1,
          x: 0,
          duration: 0.62,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.26,
        });
      };

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            animateIn();
            observer.disconnect();
          }
        },
        { threshold: 0.25 },
      );

      observer.observe(section);
      return () => observer.disconnect();
    }, section);

    return () => ctx.revert();
  }, []);

  React.useEffect(() => {
    if (!visualRef.current) return;
    gsap.fromTo(
      visualRef.current,
      { rotateZ: -1.2, rotateY: -3, scale: 0.985 },
      { rotateZ: 0, rotateY: 0, scale: 1, duration: 0.65, ease: 'power3.out' },
    );
    gsap.fromTo('.engineering-highlight-active', { autoAlpha: 0, scale: 0.82 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' });
    gsap.fromTo('.engineering-pulse', { scale: 0.72, autoAlpha: 0.85 }, { scale: 1.45, autoAlpha: 0, duration: 1, ease: 'power2.out' });
  }, [activeId]);

  return (
    <section id="engineering" ref={sectionRef} className="engineering-section">
      <video className="family-bg-video" src={FAMILY_SMOKE_VIDEO} autoPlay muted loop playsInline />
      <div className="engineering-bg" />
      <div className="engineering-particles" />
      <div className="engineering-inner">
        <div className="engineering-panel">
          <p className="eyebrow">Engineering</p>
          <h2>Swiss Engineering for Immediate Loading</h2>
          <div className="engineering-list" role="tablist" aria-label="Engineering features">
            {ENGINEERING_FEATURES.map((feature) => (
              <button
                key={feature.id}
                className={`engineering-feature ${activeId === feature.id ? 'engineering-feature-active' : ''}`}
                onMouseEnter={() => setActiveId(feature.id)}
                onFocus={() => setActiveId(feature.id)}
                onClick={() => setActiveId(feature.id)}
                type="button"
                role="tab"
                aria-selected={activeId === feature.id}
              >
                <span>{feature.number}</span>
                <strong>{feature.title}</strong>
                <em>{feature.description}</em>
              </button>
            ))}
          </div>
        </div>

        <div className="engineering-visual" ref={visualRef}>
          <div className="engineering-light" />
          <img src={RENDERS.medium} alt="PACE implant engineering detail" />
          <div className={`engineering-highlight engineering-${activeFeature.id} engineering-highlight-active`}>
            <span className="engineering-pulse" />
          </div>
          {activeId === 'load' && (
            <div className="load-flow" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          )}
          <p>{activeFeature.title}</p>
        </div>
      </div>
    </section>
  );
}

function PaceEcosystem() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const productRef = React.useRef<HTMLDivElement | null>(null);
  const contentRef = React.useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = React.useState<EcosystemKey>('implants');
  const activeProduct = ECOSYSTEM_PRODUCTS.find((product) => product.id === activeId) ?? ECOSYSTEM_PRODUCTS[0];

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.set('.ecosystem-heading, .ecosystem-tabs, .ecosystem-stage, .ecosystem-copy', { autoAlpha: 0, y: 24 });

      const animateIn = () => {
        gsap.to('.ecosystem-heading', { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' });
        gsap.to('.ecosystem-tabs', { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.12 });
        gsap.to('.ecosystem-stage', { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.24 });
        gsap.to('.ecosystem-copy', { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.36 });
        gsap.fromTo('.ecosystem-spotlight', { scale: 0.74, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.1, ease: 'power3.out', delay: 0.24 });
      };

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            animateIn();
            observer.disconnect();
          }
        },
        { threshold: 0.24 },
      );

      observer.observe(section);
      return () => observer.disconnect();
    }, section);

    return () => ctx.revert();
  }, []);

  React.useEffect(() => {
    if (!productRef.current || !contentRef.current) return;
    gsap.fromTo(productRef.current, { autoAlpha: 0, y: 22, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.56, ease: 'power3.out' });
    gsap.fromTo(contentRef.current, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.46, ease: 'power3.out', delay: 0.08 });
    gsap.fromTo('.ecosystem-spotlight', { scale: 0.84, autoAlpha: 0.55 }, { scale: 1, autoAlpha: 1, duration: 0.62, ease: 'power3.out' });
  }, [activeId]);

  return (
    <>
      <section id="ecosystem" ref={sectionRef} className="ecosystem-section">
        <video className="family-bg-video" src={FAMILY_SMOKE_VIDEO} autoPlay muted loop playsInline />
        <div className="family-bg-overlay" />
        <div className="ecosystem-inner">
          <div className="ecosystem-heading">
            <p className="eyebrow">Unified Platform</p>
            <h2>
              <span className="pace-wordmark-text">PACE</span> <span>Ecosystem</span>
            </h2>
            <p>
              A complete implant ecosystem engineered for immediate protocols, restorative flexibility, surgical precision
              and digital integration.
            </p>
          </div>

          <div className="ecosystem-tabs" role="tablist" aria-label="PACE ecosystem categories">
            {ECOSYSTEM_PRODUCTS.map((product) => (
              <button
                key={product.id}
                role="tab"
                aria-selected={activeId === product.id}
                className={`ecosystem-tab ${activeId === product.id ? 'ecosystem-tab-active' : ''}`}
                onClick={() => setActiveId(product.id)}
                type="button"
              >
                {product.tab}
              </button>
            ))}
          </div>

          <div className="ecosystem-showcase">
            <div className="ecosystem-stage">
              <div className="ecosystem-spotlight" />
              <div ref={productRef} key={activeProduct.id} className={`ecosystem-product ecosystem-product-${activeProduct.id}`}>
                <img src={ECOSYSTEM_ASSETS[activeProduct.id]} alt={activeProduct.title} />
                {activeProduct.id === 'kit' && <span className="kit-reflection" />}
              </div>
            </div>
            <div ref={contentRef} key={`${activeProduct.id}-copy`} className="ecosystem-copy">
              <p>{activeProduct.tab}</p>
              <h3>{activeProduct.title}</h3>
              <span>{activeProduct.description}</span>
              <button type="button">Learn More</button>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}

function SiteFooter() {
  return (
    <footer id="contact" className="site-footer">
      <video className="family-bg-video" src={FAMILY_SMOKE_VIDEO} autoPlay muted loop playsInline />
      <div className="family-bg-overlay" />
      <div className="footer-inner">
        <div className="footer-column footer-brand">
          <img src={PACE_LOGO} alt="PACE Swiss" />
          <address>
            Y-PARC Technopole
            <br />
            Avenue des Sciences 11
            <br />
            CH-1400 Yverdon-les-Bains
            <br />
            Switzerland
          </address>
        </div>
        <nav className="footer-column" aria-label="Company links">
          <a href="#overview">About Us</a>
          <a href="#protocols">System Specifications</a>
          <a href="#contact">Privacy Policy</a>
        </nav>
        <nav className="footer-column" aria-label="Product links">
          <a href="#implant-family">Implants</a>
          <a href="#ecosystem">Impression Components</a>
          <a href="#ecosystem">Surgical Kit</a>
        </nav>
        <nav className="footer-column" aria-label="Partner links">
          <a href="#contact">Events</a>
          <a href="#contact">Headquarters</a>
          <a href="#contact">Official Partners</a>
          <a href="#contact">Become a Dealer</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <div>
          <p>© 2026 PACE by ImplantSwiss. All Rights Reserved.</p>
          <span>PACE is a product of ImplantSwiss.</span>
        </div>
        <div className="footer-socials" aria-label="Social media links">
          <a href="#" aria-label="LinkedIn">in</a>
          <a href="#" aria-label="Instagram">ig</a>
          <a href="#" aria-label="YouTube">yt</a>
        </div>
      </div>
    </footer>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Hero />
  </React.StrictMode>,
);
