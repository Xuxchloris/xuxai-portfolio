import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, Mail, Menu, Phone, Sparkles } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profile } from './data/profile';
import FaultyTerminal from './components/FaultyTerminal';
import GlassCursor from './components/GlassCursor';
import BorderGlow from './components/BorderGlow';

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Strengths', href: '#strengths' },
  { label: 'Contact', href: '#contact' },
];

const projectVisuals = {
  signal: {
    label: 'Agent Pipeline',
    metric: '11',
    unit: 'Skills',
    chips: ['Lead', 'RAG', 'Quote'],
  },
  motion: {
    label: 'Motion Data',
    metric: '200+',
    unit: 'Frames',
    chips: ['Angle', 'Velocity', 'Kinematics'],
  },
  forecast: {
    label: 'RMSLE',
    metric: '0.569',
    unit: 'Score',
    chips: ['LightGBM', 'Prophet', 'Split'],
  },
};

function App() {
  const rootRef = useRef(null);
  const [navFloating, setNavFloating] = useState(false);

  useEffect(() => {
    const context = gsap.context(() => {
      const isTestRuntime = import.meta.env.MODE === 'test';
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (isTestRuntime || prefersReducedMotion) {
        gsap.set('.opening-animation', { display: 'none' });
        gsap.set('[data-motion-title] > *, [data-motion-card], [data-motion-visual], .site-nav, .hero-footer > *', {
          clearProps: 'all',
          opacity: 1,
        });
        return;
      }

      gsap.set('.opening-animation', { autoAlpha: 1 });
      gsap.set('.opening-panel', { scaleY: 1, transformOrigin: 'top center' });
      gsap.set('.opening-panel--bottom', { transformOrigin: 'bottom center' });
      gsap.set('.opening-line', { scaleX: 0, transformOrigin: 'left center' });
      gsap.set('.opening-copy span', { yPercent: 0 });
      gsap.set('.site-nav', { y: -92, opacity: 0 });
      gsap.set('.hero-video', { scale: 1.12, opacity: 0.82 });
      gsap.set('.hero-title', { clipPath: 'inset(0 0 100% 0)' });
      gsap.set('.hero-title-caption', { yPercent: 130, opacity: 0 });
      gsap.set('.hero-title-word', {
        yPercent: 116,
        scaleX: 0.58,
        skewX: -7,
        opacity: 0,
        transformOrigin: 'left center',
      });
      gsap.set('.hero-footer > *', { y: 54, opacity: 0, clipPath: 'inset(0 0 100% 0)' });

      const opening = gsap.timeline({ defaults: { ease: 'expo.inOut' } });
      opening
        .to('.opening-line', { scaleX: 1, duration: 1.15, ease: 'power3.inOut' })
        .to('.opening-copy span', { yPercent: -112, duration: 0.92, stagger: 0.08 }, '<0.12')
        .to('.opening-panel--top', { scaleY: 0, duration: 1.22 }, '>-0.08')
        .to('.opening-panel--bottom', { scaleY: 0, duration: 1.22 }, '<')
        .to('.opening-animation', { autoAlpha: 0, duration: 0.24, pointerEvents: 'none' }, '>-0.04')
        .to('.hero-video', { scale: 1, opacity: 1, duration: 1.8 }, '<-0.55')
        .to('.site-nav', { y: 0, opacity: 1, duration: 1.1, ease: 'power4.out' }, '<0.24')
        .to('.hero-title', { clipPath: 'inset(0 0 0% 0)', duration: 1.24, ease: 'power4.inOut' }, '<0.1')
        .to(
          '.hero-title-word',
          { yPercent: 0, scaleX: 1, skewX: 0, opacity: 1, duration: 1.46, ease: 'expo.out' },
          '<0.16',
        )
        .to('.hero-title-caption', { yPercent: 0, opacity: 1, duration: 0.9, ease: 'power4.out' }, '<0.48')
        .to(
          '.hero-footer > *',
          { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 1.15, stagger: 0.14, ease: 'power4.out' },
          '<0.58',
        );

      gsap.utils.toArray('[data-motion-section]').forEach((section) => {
        const titleParts = section.querySelectorAll('[data-motion-title] > *');
        const cards = section.querySelectorAll('[data-motion-card]');
        const visuals = section.querySelectorAll('[data-motion-visual]');
        const revealMasks = section.querySelectorAll('.project-visual-reveal');

        gsap.set(titleParts, {
          y: 96,
          x: (index) => (index === 1 ? -160 : 0),
          scaleX: (index) => (index === 1 ? 0.72 : 1),
          opacity: 0,
          clipPath: 'inset(0 0 100% 0)',
          transformOrigin: 'left center',
        });
        gsap.set(cards, {
          y: 110,
          opacity: 0,
          clipPath: 'inset(18% 0 0 0)',
          transformOrigin: 'center top',
        });
        gsap.set(visuals, { yPercent: 10, scale: 1.08 });
        gsap.set(revealMasks, { scaleX: 1, transformOrigin: 'right center' });

        const sectionTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            once: true,
          },
          defaults: { ease: 'power4.out' },
        });

        sectionTimeline
          .to(titleParts, {
            y: 0,
            x: 0,
            scaleX: 1,
            opacity: 1,
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.15,
            stagger: 0.12,
          })
          .to(
            cards,
            {
              y: 0,
              opacity: 1,
              clipPath: 'inset(0% 0 0 0)',
              duration: 1.05,
              stagger: 0.16,
            },
            '-=0.34',
          )
          .to(
            visuals,
            {
              yPercent: 0,
              scale: 1,
              duration: 1.25,
              stagger: 0.12,
              ease: 'expo.out',
            },
            '-=1',
          )
          .to(
            revealMasks,
            {
              scaleX: 0,
              duration: 1.1,
              stagger: 0.12,
              ease: 'expo.inOut',
            },
            '-=1.05',
          );
      });

      gsap.utils.toArray('[data-motion-visual]').forEach((visual) => {
        const art = visual.querySelector('.project-visual-art');
        if (!art) return;

        gsap.to(art, {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: visual,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        });
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  useEffect(() => {
    let frame = 0;

    const updateNav = () => {
      frame = 0;
      setNavFloating(window.scrollY > window.innerHeight * 0.72);
    };

    const requestNavUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateNav);
    };

    updateNav();
    window.addEventListener('scroll', requestNavUpdate, { passive: true });
    window.addEventListener('resize', requestNavUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestNavUpdate);
      window.removeEventListener('resize', requestNavUpdate);
    };
  }, []);

  return (
    <main ref={rootRef}>
      <GlassCursor />
      <OpeningAnimation />
      <Hero navFloating={navFloating} />
      <div className="content-terminal-shell">
        <div
          className="terminal-background"
          data-testid="terminal-background"
          data-webgl-performance="capped"
          aria-hidden="true"
        >
          <FaultyTerminal
            scale={1.35}
            gridMul={[2.4, 1.2]}
            digitSize={1.18}
            timeScale={0.24}
            scanlineIntensity={0.28}
            glitchAmount={1.04}
            flickerAmount={0.48}
            noiseAmp={0.12}
            chromaticAberration={0.22}
            dither={0.22}
            curvature={0.12}
            tint="#ff2e1f"
            mouseReact={false}
            frameRate={24}
            dpr={1}
            pageLoadAnimation={false}
            brightness={0.42}
          />
        </div>
        <div className="content-terminal-overlay" />
        <div className="content-terminal-inner">
          <Experience />
          <Projects />
          <Strengths />
          <Contact />
        </div>
      </div>
    </main>
  );
}

function OpeningAnimation() {
  return (
    <div className="opening-animation" data-testid="opening-animation" aria-hidden="true">
      <div className="opening-panel opening-panel--top" />
      <div className="opening-panel opening-panel--bottom" />
      <div className="opening-line" />
      <div className="opening-copy">
        <span>AI DESIGNER</span>
        <span>PORTFOLIO 2026</span>
      </div>
    </div>
  );
}

function Hero({ navFloating }) {
  return (
    <section className="hero" id="top">
      <video className="hero-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
        <source src="/media/hero-aigc.mp4" type="video/mp4" />
      </video>
      <div className="hero-shade" />
      <header className={`site-nav${navFloating ? ' is-floating' : ''}`}>
        <a className="brand" href="#top" aria-label="回到首页">
          LX
        </a>
        <nav aria-label="主导航">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="nav-contact" href={`mailto:${profile.contact.email}`}>
          <Mail size={17} />
          联系
        </a>
        <button className="nav-menu" type="button" aria-label="打开菜单">
          <Menu size={18} />
        </button>
      </header>

      <div className="hero-content">
        <h1 className="hero-title">
          <span className="hero-title-caption">
            {profile.name} / {profile.title}
          </span>
          <span className="hero-title-word">XUXAI</span>
        </h1>

        <div className="hero-footer">
          <div className="hero-proof">
            <strong>87%</strong>
            <span>workflow efficiency improved</span>
          </div>
          <div className="hero-actions">
            <p className="hero-action-copy">{profile.subtitle}</p>
            <a className="primary-action" href="#projects">
              查看项目
              <ArrowUpRight size={18} />
            </a>
            <a className="secondary-action" href={`https://${profile.contact.blog}`}>
              {profile.contact.blog}
            </a>
          </div>
          <div className="hero-manifesto">
            <strong>AI IS NOT MAGIC</strong>
            <span>IT IS PRODUCTIZED WORKFLOW</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section section-grid" id="experience" data-motion-section>
      <div className="section-heading section-reveal" data-motion-title>
        <p>Profile</p>
        <h2>个人经历</h2>
      </div>
      <BorderGlow className="profile-panel section-reveal border-glow-profile" backgroundColor="#090909" data-motion-card>
        <div className="portrait" aria-label="刘旭人物视觉占位">
          <span>AI</span>
          <Sparkles size={28} />
        </div>
        <div className="profile-copy">
          <p>{profile.summary}</p>
          <div className="contact-grid">
            <span>
              <Phone size={16} />
              {profile.contact.phone}
            </span>
            <span>
              <Mail size={16} />
              {profile.contact.email}
            </span>
            <span>
              <ExternalLink size={16} />
              {profile.contact.github}
            </span>
          </div>
        </div>
      </BorderGlow>
      <div className="timeline section-reveal">
        <BorderGlow className="timeline-card" backgroundColor="#0b0909" data-motion-card>
          <article>
            <span>{profile.education.period}</span>
            <h3>{profile.education.school}</h3>
            <p>{profile.education.major}</p>
          </article>
        </BorderGlow>
        {profile.experience.map((item) => (
          <BorderGlow className="timeline-card" backgroundColor="#0b0909" key={item.company} data-motion-card>
            <article>
              <span>{item.period}</span>
              <h3>{item.company}</h3>
              <p>{item.role}</p>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </BorderGlow>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects" data-motion-section>
      <div className="section-heading section-reveal" data-motion-title>
        <p>Selected Work</p>
        <h2>精选项目</h2>
      </div>
      <div className="project-grid">
        {profile.projects.map((project, index) => (
          <BorderGlow className="project-card section-reveal" backgroundColor="#080606" key={project.name} data-motion-card>
            <ProjectVisual project={project} index={index} />
            <div className="project-content">
              <div>
                <p>{project.type}</p>
                <h3>{project.name}</h3>
              </div>
              <p>{project.description}</p>
              <footer>
                <span>{project.stack}</span>
                <a href={project.link.startsWith('github') ? `https://${project.link}` : '#top'}>
                  {project.link}
                  <ArrowUpRight size={16} />
                </a>
              </footer>
            </div>
          </BorderGlow>
        ))}
      </div>
    </section>
  );
}

function ProjectVisual({ project, index }) {
  const visual = projectVisuals[project.imageTone];

  return (
    <div className={`project-visual ${project.imageTone}`} data-motion-visual>
      <div className="project-visual-reveal" aria-hidden="true" />
      <span className="project-index">0{index + 1}</span>
      <div className="project-visual-copy">
        <p>{visual.label}</p>
        <strong>{visual.metric}</strong>
        <small>{visual.unit}</small>
      </div>
      <div className="project-visual-tags">
        {visual.chips.map((chip) => (
          <em key={chip}>{chip}</em>
        ))}
      </div>
      <div className="project-visual-art" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

function Strengths() {
  return (
    <section className="section" id="strengths" data-motion-section>
      <div className="section-heading section-reveal" data-motion-title>
        <p>Capability</p>
        <h2>个人优势</h2>
      </div>
      <div className="strength-grid">
        {profile.strengths.map((strength) => (
          <BorderGlow className="strength-card section-reveal" backgroundColor="#0b0909" key={strength.title} data-motion-card>
            <article>
              <span />
              <h3>{strength.title}</h3>
              <p>{strength.detail}</p>
            </article>
          </BorderGlow>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact" data-motion-section>
      <div className="contact-inner section-reveal" data-motion-card>
        <p>Available for AI product, agent workflow and intelligent automation work.</p>
        <h2>让复杂的 AI 流程，变成可交付的系统。</h2>
        <div>
          <a href={`mailto:${profile.contact.email}`}>
            {profile.contact.email}
            <ArrowUpRight size={20} />
          </a>
          <a href={`https://${profile.contact.blog}`}>{profile.contact.blog}</a>
        </div>
      </div>
    </section>
  );
}

export default App;
