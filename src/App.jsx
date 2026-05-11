import React, { useState, useEffect, useRef } from "react";

// --- CONTENT DATA ---
const PROJECTS = [
  { id: "01", name: "NOVA FINTECH", tags: "Brand Identity · Web Design · Motion", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop" },
  { id: "02", name: "TERRA STUDIO", tags: "E-Commerce · UX Design · Development", img: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop" },
  { id: "03", name: "ECLIPSE APPAREL", tags: "Brand Identity · Lookbook · Campaign", img: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=800&auto=format&fit=crop" }
];

const BENTO = [
  { size: "large", title: "Web Design", copy: "We obsess over pixels, hierarchy, and the 2am moments when a layout finally clicks.", icon: "🖥️" },
  { size: "small", title: "Brand Identity", copy: "Logos that work at 16px and 16 feet." },
  { size: "small", title: "Motion & Animation", copy: "Scroll. Hover. Delight." },
  { size: "small", title: "E-Commerce", copy: "Stores that convert." },
  { size: "small", title: "SEO & Performance", copy: "Fast. Crawlable. Found." },
  { size: "large", title: "Development", copy: "Built in React. Deployed globally. Maintained obsessively.", extra: "Every site we build scores 95+ on Google PageSpeed." }
];

// --- CSS INJECTION ---
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Playfair+Display:ital,wght@0,400;0,600;1,400;1,600&family=Space+Grotesk:wght@400;500;600;700&display=swap');

:root {
  --bg: #0a0a0a;
  --surface: #111111;
  --elevated: #1a1a1a;
  --text: #f0ece4;
  --muted: #666666;
  --accent: #e8ff3b;
  --border: rgba(240, 236, 228, 0.08);
  --font-display: 'Bebas Neue', sans-serif;
  --font-editorial: 'Playfair Display', serif;
  --font-sans: 'Space Grotesk', sans-serif;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}

* { box-sizing: border-box; margin: 0; padding: 0; cursor: none !important; }
body { font-family: var(--font-sans); background: var(--bg); color: var(--text); -webkit-font-smoothing: antialiased; overflow-x: hidden; }

/* Custom Cursor */
#custom-cursor { position: fixed; top: 0; left: 0; width: 12px; height: 12px; border: 1px solid var(--text); border-radius: 50%; pointer-events: none; z-index: 9999; transform: translate(-50%, -50%); transition: width 0.2s, height 0.2s, background 0.2s, border-color 0.2s; }
#custom-cursor.hover { width: 40px; height: 40px; background: rgba(232,255,59,0.15); border-color: var(--accent); }
@media (pointer: coarse) { #custom-cursor { display: none; } * { cursor: auto !important; } }

/* Scroll Reveals */
.reveal { opacity: 0; transform: translateY(32px); transition: all 0.8s var(--ease); }
.reveal.visible { opacity: 1; transform: translateY(0); }
.delay-1 { transition-delay: 0.1s; } .delay-2 { transition-delay: 0.2s; }

/* Typography Basics */
h1, h2, .display { font-family: var(--font-display); font-weight: normal; line-height: 0.9; }
.editorial { font-family: var(--font-editorial); }
.label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.18em; color: var(--muted); }

/* Marquees */
.marquee-container { width: 100%; overflow: hidden; display: flex; white-space: nowrap; border-bottom: 1px solid var(--border); padding: 12px 0; }
.marquee-content { display: flex; animation: scroll-left 20s linear infinite; font-size: 11px; letter-spacing: 0.1em; color: var(--muted); }
.marquee-content span { padding-right: 2rem; }
@keyframes scroll-left { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

/* Navigation */
.nav { position: fixed; top: 0; width: 100%; padding: 1.5rem 4vw; display: flex; justify-content: space-between; align-items: center; z-index: 100; transition: all 0.3s ease; }
.nav.scrolled { background: rgba(10, 10, 10, 0.9); backdrop-filter: blur(20px); border-bottom: 1px solid var(--border); padding: 1rem 4vw; }
.logo { font-size: 1.2rem; font-weight: 700; display: flex; align-items: center; text-decoration: none; color: var(--text); }
.logo span { color: var(--accent); }
.nav-links { display: none; }
@media (min-width: 768px) { .nav-links { display: flex; gap: 3rem; font-size: 13px; font-weight: 500; } }
.nav-link { position: relative; overflow: hidden; height: 16px; display: inline-block; text-decoration: none; color: var(--text); }
.nav-link span { display: block; transition: transform 0.3s var(--ease); }
.nav-link::after { content: attr(data-text); position: absolute; top: 100%; left: 0; display: block; transition: transform 0.3s var(--ease); color: var(--accent); }
.nav-link.hover-trigger:hover span { transform: translateY(-100%); }
.nav-link.hover-trigger:hover::after { transform: translateY(-100%); }

.cta-nav { font-size: 13px; font-weight: 500; text-decoration: none; color: var(--text); position: relative; }
.cta-nav::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 1px; background: var(--accent); transition: width 0.3s var(--ease); }
.cta-nav.hover-trigger:hover::after { width: 100%; }

/* Mobile Menu */
.hamburger { display: block; background: none; border: none; color: var(--text); font-size: 24px; z-index: 101; }
@media (min-width: 768px) { .hamburger { display: none; } }
.mobile-menu { position: fixed; inset: 0; background: var(--accent); color: var(--bg); z-index: 100; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 2rem; transform: translateY(-100%); transition: transform 0.6s var(--ease); }
.mobile-menu.open { transform: translateY(0); }
.mobile-menu a { font-family: var(--font-display); font-size: 4rem; text-decoration: none; color: var(--bg); }

/* Hero */
.hero { height: 100vh; display: flex; flex-direction: column; position: relative; }
.hero-content { flex-grow: 1; display: flex; flex-direction: column; justify-content: center; padding: 0 4vw; }
.hero-title { font-size: clamp(4rem, 12vw, 12rem); display: flex; flex-direction: column; margin-bottom: 2rem; }
.stroke-text { -webkit-text-stroke: 1px var(--text); color: transparent; transition: color 0.4s ease; }
.stroke-text.hover-trigger:hover { color: var(--accent); -webkit-text-stroke: 1px var(--accent); }
.hero-sub { font-size: 16px; color: var(--muted); max-width: 400px; line-height: 1.6; margin-bottom: 4rem; }
.hero-bottom { display: flex; justify-content: space-between; align-items: flex-end; padding-bottom: 2rem; }
.scroll-indicator { font-size: 11px; color: var(--muted); animation: bounce 2s infinite; }
@keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(5px); } }
.hero-stats { display: flex; gap: 3rem; }
.stat { display: flex; flex-direction: column; }
.stat-num { font-family: var(--font-display); font-size: 2rem; }

/* Rotating Badge */
.badge-wrap { position: absolute; bottom: 2vw; right: 4vw; width: 120px; height: 120px; display: flex; align-items: center; justify-content: center; }
.badge-svg { animation: rotate 12s linear infinite; }
@keyframes rotate { to { transform: rotate(360deg); } }
.badge-dot { position: absolute; width: 6px; height: 6px; background: var(--accent); border-radius: 50%; }

/* Featured Statement */
.statement-sec { padding: 150px 4vw; display: flex; border-bottom: 1px solid var(--border); }
@media (max-width: 768px) { .statement-sec { flex-direction: column; gap: 2rem; } }
.big-num { font-family: var(--font-display); font-size: clamp(8rem, 15vw, 200px); color: var(--elevated); line-height: 0.8; width: 30%; }
.statement-text { font-size: clamp(2rem, 4vw, 4.5rem); line-height: 1.1; max-width: 900px; }
.statement-text em { font-family: var(--font-editorial); font-weight: 400; color: var(--accent); }

/* Selected Work */
.work-sec { padding: 150px 0; }
.sec-label { padding: 0 4vw; margin-bottom: 3rem; }
.project-row { display: flex; align-items: center; padding: 3rem 4vw; border-bottom: 1px solid var(--border); transition: background 0.3s; position: relative; }
.project-row:first-of-type { border-top: 1px solid var(--border); }
.project-row:hover { background: var(--surface); }
.p-num { font-family: var(--font-display); font-size: 80px; color: #1e1e1e; width: 15%; transition: color 0.3s; }
.project-row:hover .p-num { color: var(--muted); }
.p-main { flex-grow: 1; transition: transform 0.4s var(--ease); }
.project-row:hover .p-main { transform: translateX(16px); }
.p-title { font-size: clamp(2rem, 4vw, 4rem); font-weight: 700; }
.p-tags { color: var(--accent); font-size: 11px; text-transform: uppercase; margin-top: 0.5rem; letter-spacing: 0.1em; }
.p-link { color: var(--muted); font-size: 14px; margin-right: 2rem; display: none; }
@media (min-width: 768px) { .p-link { display: block; } }
.p-thumb { width: 120px; height: 90px; background: var(--elevated); border-radius: 4px; overflow: hidden; }

/* The Cursor Image Follower */
#follower-image { position: fixed; top: 0; left: 0; width: 350px; height: 260px; pointer-events: none; opacity: 0; transform: translate(-50%, -50%) scale(0.8); transition: opacity 0.3s, transform 0.3s; z-index: 90; background-size: cover; background-position: center; border-radius: 8px; }
#follower-image.visible { opacity: 1; transform: translate(-50%, -50%) scale(1); transition: opacity 0.3s, transform 0.1s linear; }

/* Bento Grid */
.bento-sec { padding: 100px 4vw; }
.bento-grid { display: grid; grid-template-columns: 1fr; gap: 1rem; }
@media (min-width: 768px) { .bento-grid { grid-template-columns: repeat(4, 1fr); } }
.bento-card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 2rem; transition: all 0.3s ease; }
.bento-card.large { grid-column: span 1; }
@media (min-width: 768px) { .bento-card.large { grid-column: span 2; } }
.bento-card.hover-trigger:hover { border-color: rgba(232,255,59,0.3); transform: scale(1.01); background: #141414; }
.bento-title { font-size: 1.5rem; margin-bottom: 1rem; }
.bento-copy { color: var(--muted); line-height: 1.6; font-size: 0.95rem; }
.bento-extra { color: var(--accent); font-size: 0.85rem; margin-top: 2rem; font-weight: 500; }

/* Process Strip */
.process-sec { padding: 100px 0 100px 4vw; }
.process-strip { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; gap: 2rem; padding-right: 4vw; margin-top: 3rem; }
.process-strip::-webkit-scrollbar { display: none; }
.process-card { min-width: 300px; height: 100px; display: flex; align-items: center; border-left: 1px solid var(--border); padding-left: 2rem; scroll-snap-align: start; }
.pr-num { font-family: var(--font-display); font-size: 2rem; color: var(--accent); margin-right: 1rem; }
.pr-desc { font-size: 13px; color: var(--muted); }

/* Manifesto & Stats */
.manifesto-sec { padding: 150px 4vw; display: flex; border-top: 1px solid var(--border); }
@media (max-width: 768px) { .manifesto-sec { flex-direction: column; } }
.manifesto-content { max-width: 800px; }
.m-title { font-size: clamp(1.8rem, 3.5vw, 3.5rem); line-height: 1.2; margin-bottom: 2rem; }
.m-title em { font-family: var(--font-editorial); color: var(--text); font-style: italic; font-weight: 400; }
.m-body { color: var(--muted); font-size: 1.1rem; line-height: 1.6; margin-bottom: 4rem; max-width: 600px; }
.big-stats { display: flex; gap: 4rem; }
.b-stat-num { font-family: var(--font-display); font-size: clamp(4rem, 8vw, 80px); color: var(--accent); }

/* Testimonial Marquee */
.test-sec { background: var(--surface); padding: 4rem 0; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); overflow: hidden; }
.test-content { display: flex; animation: scroll-left 30s linear infinite; white-space: nowrap; }
.test-item { font-family: var(--font-editorial); font-size: 24px; font-style: italic; padding-right: 3rem; display: flex; align-items: center; gap: 1rem; }
.test-author { font-family: var(--font-sans); font-size: 12px; font-style: normal; color: var(--muted); text-transform: uppercase; }

/* CTA */
.cta-sec { height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; position: relative; overflow: hidden; }
.glow { position: absolute; width: 600px; height: 600px; background: radial-gradient(circle, rgba(232,255,59,0.08) 0%, rgba(10,10,10,0) 70%); top: 50%; left: 50%; transform: translate(-50%, -50%); pointer-events: none; }
.cta-title { font-size: clamp(3rem, 9vw, 9rem); z-index: 1; line-height: 0.9; margin-bottom: 3rem; }
.btn { background: var(--accent); color: var(--bg); font-family: var(--font-sans); font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; padding: 20px 50px; border: none; border-radius: 2px; z-index: 1; transition: all 0.2s ease; }
.btn.hover-trigger:hover { background: #fff; transform: scale(1.03); }

/* Footer */
.footer { padding: 4rem 4vw 2rem; border-top: 1px solid var(--border); display: flex; flex-direction: column; gap: 4rem; }
.f-top { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 3rem; }
.f-cols { display: flex; gap: clamp(2rem, 6vw, 6rem); flex-wrap: wrap; }
.f-col { display: flex; flex-direction: column; gap: 1rem; }
.f-link { color: var(--muted); text-decoration: none; font-size: 14px; transition: color 0.2s; }
.f-link.hover-trigger:hover { color: var(--text); }
.f-bot { text-align: center; color: var(--muted); font-size: 12px; font-family: var(--font-editorial); font-style: italic; }
`;

export default function VoidStudio() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  
  // Refs for direct DOM manipulation (high performance)
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const followerPos = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    // --- SCROLL NAV ---
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);

    // --- CUSTOM CURSOR & FOLLOWER ---
    const handleMouseMove = (e) => {
      // Main cursor (instant)
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
      // Set targets for follower image
      followerPos.current.targetX = e.clientX;
      followerPos.current.targetY = e.clientY;
    };

    // Hover states delegation
    const handleMouseOver = (e) => {
      if (e.target.closest('.hover-trigger')) {
        cursorRef.current?.classList.add('hover');
      }
    };
    const handleMouseOut = (e) => {
      if (e.target.closest('.hover-trigger')) {
        cursorRef.current?.classList.remove('hover');
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    // Follower Animation Loop (Lerp)
    let reqId;
    const animateFollower = () => {
      const pos = followerPos.current;
      // Lerp logic: current = current + (target - current) * factor
      pos.x += (pos.targetX - pos.x) * 0.15;
      pos.y += (pos.targetY - pos.y) * 0.15;
      
      if (followerRef.current && followerRef.current.classList.contains('visible')) {
        followerRef.current.style.left = `${pos.x}px`;
        followerRef.current.style.top = `${pos.y}px`;
      }
      reqId = requestAnimationFrame(animateFollower);
    };
    animateFollower();

    // --- SCROLL REVEALS ---
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Only reveal once
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      cancelAnimationFrame(reqId);
      observer.disconnect();
    };
  }, []);

  // Handlers for Project Row Hover
  const handleProjectEnter = (imgSrc) => {
    if (followerRef.current) {
      followerRef.current.style.backgroundImage = `url(${imgSrc})`;
      followerRef.current.classList.add('visible');
    }
  };
  const handleProjectLeave = () => {
    if (followerRef.current) followerRef.current.classList.remove('visible');
  };

  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      
      {/* CUSTOM CURSOR & FOLLOWER */}
          <div id="custom-cursor" ref={cursorRef}></div>
      <div id="follower-image" ref={followerRef}></div>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <button className="hamburger hover-trigger" style={{ position:'absolute', top:'1.5rem', right:'4vw', color:'#0a0a0a' }} onClick={() => setMenuOpen(false)}>✕</button>
        <a href="#work" onClick={() => setMenuOpen(false)}>WORK</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>ABOUT</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>CONTACT</a>
      </div>

      {/* NAV */}
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a href="#" className="logo hover-trigger">V<span>Ø</span>ID</a>
        <div className="nav-links">
          <a href="#work" className="nav-link hover-trigger" data-text="Work"><span>Work</span></a>
          <a href="#about" className="nav-link hover-trigger" data-text="About"><span>About</span></a>
          <a href="#contact" className="nav-link hover-trigger" data-text="Contact"><span>Contact</span></a>
        </div>
        <a href="#contact" className="cta-nav hover-trigger">Start a project →</a>
        <button className="hamburger hover-trigger" onClick={() => setMenuOpen(true)}>☰</button>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="marquee-container">
            <div className="marquee-content">
              <span>WEB DESIGN · BRAND IDENTITY · MOTION · DEVELOPMENT ·</span>
              <span>WEB DESIGN · BRAND IDENTITY · MOTION · DEVELOPMENT ·</span>
              <span>WEB DESIGN · BRAND IDENTITY · MOTION · DEVELOPMENT ·</span>
              <span>WEB DESIGN · BRAND IDENTITY · MOTION · DEVELOPMENT ·</span>
            </div>
          </div>
          
          <div className="hero-content">
            <h1 className="hero-title reveal">
              <span>WE BUILD</span>
              <span>DIGITAL</span>
              <span className="stroke-text hover-trigger">EXPERIENCES</span>
            </h1>
            <p className="hero-sub reveal delay-1">
              A boutique studio crafting obsessive digital work for brands that refuse to be ordinary.
            </p>
          </div>

          <div className="hero-bottom reveal delay-2" style={{ padding: '0 4vw' }}>
            <div className="scroll-indicator">Scroll to explore ↓</div>
            <div className="hero-stats">
              <div className="stat"><span className="stat-num">47</span><span className="label">Projects</span></div>
              <div className="stat"><span className="stat-num">06</span><span className="label">Years</span></div>
              <div className="stat"><span className="stat-num">03</span><span className="label">Continents</span></div>
            </div>
          </div>

          <div className="badge-wrap">
            <svg className="badge-svg" viewBox="0 0 100 100" width="100" height="100">
              <defs><path id="circle" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" /></defs>
              <text fontSize="10.5" fill="var(--muted)" letterSpacing="2">
                <textPath href="#circle">AVAILABLE FOR NEW PROJECTS · 2026 · </textPath>
              </text>
            </svg>
            <div className="badge-dot"></div>
          </div>
        </section>

        {/* STATEMENT */}
        <section className="statement-sec">
          <div className="big-num reveal">01</div>
          <h2 className="statement-text reveal delay-1">
            We don't do average. <em>We do work</em> that wins.
          </h2>
        </section>

        {/* SELECTED WORK */}
        <section id="work" className="work-sec">
          <div className="label sec-label reveal">SELECTED WORK</div>
          <div className="projects-container">
            {PROJECTS.map((p, i) => (
              <div 
                key={p.id} 
                className="project-row hover-trigger reveal"
                style={{ transitionDelay: `${i * 0.1}s` }}
                onMouseEnter={() => handleProjectEnter(p.img)}
                onMouseLeave={handleProjectLeave}
              >
                <div className="p-num">{p.id}</div>
                <div className="p-main">
                  <div className="p-title">{p.name}</div>
                  <div className="p-tags">{p.tags}</div>
                </div>
                <div className="p-link">View case →</div>
                <div className="p-thumb" style={{ backgroundImage: `url(${p.img})`, backgroundSize: 'cover' }}></div>
              </div>
            ))}
          </div>
        </section>

        {/* BENTO GRID */}
        <section className="bento-sec">
          <div className="label sec-label reveal">WHAT WE DO</div>
          <div className="bento-grid">
            {BENTO.map((item, i) => (
              <div key={i} className={`bento-card hover-trigger ${item.size} reveal`} style={{ transitionDelay: `${i * 0.1}s` }}>
                <h3 className="bento-title">{item.title} {item.icon}</h3>
                <p className="bento-copy">{item.copy}</p>
                {item.extra && <p className="bento-extra">{item.extra}</p>}
              </div>
            ))}
          </div>
        </section>

        {/* PROCESS STRIP */}
        <section className="process-sec">
          <div className="label reveal">HOW IT WORKS</div>
          <div className="process-strip reveal delay-1">
            <div className="process-card"><span className="pr-num">01</span><span className="pr-desc">Discovery & Audit</span></div>
            <div className="process-card"><span className="pr-num">02</span><span className="pr-desc">Digital Strategy</span></div>
            <div className="process-card"><span className="pr-num">03</span><span className="pr-desc">Design & Prototyping</span></div>
            <div className="process-card"><span className="pr-num">04</span><span className="pr-desc">Development & Launch</span></div>
          </div>
        </section>

        {/* MANIFESTO / ABOUT */}
        <section id="about" className="manifesto-sec">
          <div className="big-num reveal">02</div>
          <div className="manifesto-content reveal delay-1">
            <h2 className="m-title">
              We started VØID because the internet <em>deserves better</em> than templates.
            </h2>
            <p className="m-body">
              We are a collective of designers and engineers who believe that digital spaces should make you feel something. We build from scratch. We obsess over the micro-interactions. We do not compromise on speed.
            </p>
            <div className="big-stats">
              <div>
                <div className="b-stat-num">£2.4M+</div>
                <div className="label" style={{ marginTop: '0.5rem' }}>Revenue driven for clients</div>
              </div>
              <div>
                <div className="b-stat-num">100%</div>
                <div className="label" style={{ marginTop: '0.5rem' }}>Client retention rate</div>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIAL MARQUEE */}
        <section className="test-sec reveal">
          <div className="test-content">
            <div className="test-item">"VØID transformed how we think about digital presence." <span className="test-author">— Noah K., NOVA</span> · </div>
            <div className="test-item">"The attention to detail is unlike anything we've experienced." <span className="test-author">— Amara S., Terra</span> · </div>
            <div className="test-item">"We doubled conversion in 3 months." <span className="test-author">— Kai L., Eclipse</span> · </div>
            {/* Duplicated for smooth infinite scroll */}
            <div className="test-item">"VØID transformed how we think about digital presence." <span className="test-author">— Noah K., NOVA</span> · </div>
            <div className="test-item">"The attention to detail is unlike anything we've experienced." <span className="test-author">— Amara S., Terra</span> · </div>
            <div className="test-item">"We doubled conversion in 3 months." <span className="test-author">— Kai L., Eclipse</span> · </div>
          </div>
        </section>

        {/* CTA */}
        <section id="contact" className="cta-sec">
          <div className="glow"></div>
          <h2 className="cta-title reveal">
            READY TO<br/>BUILD SOMETHING<br/>UNREASONABLE?
          </h2>
          <button className="btn hover-trigger reveal delay-1">START A PROJECT</button>
          <div className="label reveal delay-2" style={{ marginTop: '2rem' }}>Or just say hello — studio@voidstudio.co</div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer reveal">
        <div className="f-top">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="logo">V<span style={{color:'var(--accent)'}}>Ø</span>ID</div>
            <div className="label" style={{ textTransform: 'none' }}>© 2026 VØID Studio. All rights reserved.</div>
            <div className="label" style={{ textTransform: 'none' }}>Johannesburg · London · Remote</div>
          </div>
          <div className="f-cols">
            <div className="f-col">
              <span className="label" style={{ color: 'var(--text)', marginBottom: '0.5rem' }}>Studio</span>
              <a href="#" className="f-link hover-trigger">About</a>
              <a href="#" className="f-link hover-trigger">Work</a>
              <a href="#" className="f-link hover-trigger">Process</a>
              <a href="#" className="f-link hover-trigger">Journal</a>
            </div>
            <div className="f-col">
              <span className="label" style={{ color: 'var(--text)', marginBottom: '0.5rem' }}>Connect</span>
              <a href="#" className="f-link hover-trigger">Instagram</a>
              <a href="#" className="f-link hover-trigger">LinkedIn</a>
              <a href="#" className="f-link hover-trigger">Twitter/X</a>
              <a href="#" className="f-link hover-trigger">Dribbble</a>
            </div>
            <div className="f-col">
              <span className="label" style={{ color: 'var(--text)', marginBottom: '0.5rem' }}>Legal</span>
              <a href="#" className="f-link hover-trigger">Privacy</a>
              <a href="#" className="f-link hover-trigger">Terms</a>
              <a href="#" className="f-link hover-trigger">Cookies</a>
            </div>
          </div>
        </div>
        <div className="f-bot">
          Designed & built with intent.
        </div>
      </footer>
    </div>
  );
}