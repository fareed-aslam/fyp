"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, BriefcaseBusiness, Check, ChevronDown, CircleHelp, Compass, FileText, Layers3, Menu, MessageSquare, PanelTop, Search, Star, X } from "lucide-react";

const signals = [
  { icon: MessageSquare, type: "Forum", title: "Intake lives in email", color: "peach", phase: "Before the handoff", note: "Project details arrive across separate threads. The account lead has to pull them together before work can start.", implication: "Give the buyer a single intake checklist before kickoff." },
  { icon: Star, type: "Product review", title: "Approvals are hard to track", color: "iris", phase: "After the handoff", note: "Teams can see when a file was uploaded, but still follow up manually to find out who approved it.", implication: "Build approval ownership and reminders into the offer." },
  { icon: BriefcaseBusiness, type: "Job posting", title: "Coordinators chase missing files", color: "sand", phase: "During the handoff", note: "The work includes tracking client assets and reminding multiple people to send the right documents.", implication: "Remove recurring follow-up work from the delivery process." },
  { icon: FileText, type: "Industry report", title: "Repeated steps slow delivery", color: "blue", phase: "Across the workflow", note: "Standardizing routine onboarding work can make handoffs easier to measure and improve.", implication: "Start with one repeatable onboarding flow and measure turnaround." },
];

const steps = [
  {
    icon: Layers3, label: "Founder fit", title: "Start with what you can build.",
    text: "Enter your experience, skills, and constraints. The pipeline groups related capabilities and shows where they fit together.",
    panel: "Founder profile", sample: "Automation engineer",
    rows: [["Skills", "Python, FastAPI, n8n"], ["Capacity", "15 hours per week"], ["Starting budget", "$500"]],
  },
  {
    icon: Search, label: "Buyer evidence", title: "Find the problem buyers keep running into.",
    text: "Compare signals from forums, reviews, job postings, and industry reports. See where the buyer gets stuck during a workflow.",
    panel: "Buyer obstacle chain", sample: "Agency onboarding",
    rows: [["Before", "Intake details arrive in separate threads"], ["During", "Missing files delay the handoff"], ["After", "Approvals need manual follow-up"]],
  },
  {
    icon: FileText, label: "Offer design", title: "Turn the research into an offer.",
    text: "Define an outcome you can deliver. Use the offer diagnosis and your constraints to choose a small test.",
    panel: "Sample product suite", sample: "Client onboarding kit",
    rows: [["Lead magnet", "Intake checklist"], ["Core offer", "Onboarding setup sprint"], ["Recurring support", "Workflow maintenance"]],
  },
];

const productLinks = [
  { icon: PanelTop, href: "#evidence", title: "Product preview", text: "Explore a sample buyer signal." },
  { icon: Layers3, href: "#workflow", title: "How it works", text: "Follow the research from skills to offer." },
  { icon: FileText, href: "#decision", title: "Founder memo", text: "See how the approval checkpoint works." },
];

const resourceLinks = [
  { icon: BookOpen, href: "/learning", title: "Learning module", text: "Learn how to frame a business opportunity." },
  { icon: CircleHelp, href: "#faq", title: "FAQ", text: "Find out what to bring to your first run." },
];

const navGroups = [
  { label: "Product", links: productLinks },
  { label: "Resources", links: resourceLinks },
];

const enter = {
  from: { opacity: 0.6, y: 14 },
  to: { opacity: 1, y: 0 },
};

const questions = [
  ["What do I need for an analysis?", "A short bio, a list of skills, a market category, and an estimate of the time and budget you can commit."],
  ["Where does the evidence come from?", "The current pipeline retrieves from a seeded corpus spanning forums, product reviews, job postings, and industry reports. Coverage varies by category."],
  ["When do I get the Founder Decision Memo?", "After reviewing the analysis, eligible users can confirm the checkpoint. The pipeline then generates the memo with trade-offs and a suggested next step."],
];

export function Brand() {
  return <Link href="/" className="brand"><span className="brand-mark"><Compass size={17} strokeWidth={2.25} /></span><span>Agentic OS</span></Link>;
}

function EvidencePreview({ reduce }: { reduce: boolean }) {
  const [active, setActive] = useState(0);
  const signal = signals[active];
  return <div className="desk">
    <div className="desk-bar">
      <span className="desk-name"><PanelTop size={17} /> Opportunity explorer</span>
      <span className="desk-example">Workflow automation</span>
    </div>
    <div className="desk-content">
      <div className="signal-list">
        <div className="signal-heading"><h2>Buyer signals</h2><span>{signals.length} sources</span></div>
        <ul aria-label="Sample evidence sources">
          {signals.map(({ icon: Icon, type, title, color }, index) => <li key={type}>
            <button type="button" aria-pressed={active === index} className="signal-choice" onClick={() => setActive(index)}>
              <span className={`signal-icon ${color}`}><Icon size={18} /></span>
              <span><strong>{title}</strong><small>{type}</small></span>
            </button>
          </li>)}
        </ul>
      </div>
      <div className="signal-detail" aria-live="polite" aria-atomic="true">
        <motion.div key={signal.type} initial={reduce ? false : { opacity: 0.7, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.18 }}>
          <span className={`signal-tag ${signal.color}`}>{signal.phase}</span>
          <h3>{signal.title}</h3>
          <p>{signal.note}</p>
          <div className="signal-implication">
            <Compass size={18} />
            <div><strong>What this suggests</strong><p>{signal.implication}</p></div>
          </div>
        </motion.div>
      </div>
    </div>
  </div>;
}

function WorkflowShowcase({ reduce }: { reduce: boolean }) {
  const [selected, setSelected] = useState(0);
  const stage = steps[selected];

  return <section className="section shell workflow" id="workflow" aria-labelledby="workflow-title">
    <div className="workflow-intro" data-reveal>
      <h2 id="workflow-title">From founder skills to an offer you can test.</h2>
      <p>See how Agentic OS builds a case across three stages.</p>
    </div>
    <div className="workflow-controls" role="group" aria-label="Explore workflow stages" data-reveal>
      {steps.map(({ icon: Icon, label }, index) => <button className="workflow-control" key={label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
        <Icon size={16} aria-hidden="true" /> {label}
      </button>)}
    </div>
    <div className="workflow-showcase" data-reveal>
      <motion.div key={stage.label} className="workflow-body" initial={reduce ? false : enter.from} animate={enter.to} transition={{ duration: reduce ? 0 : 0.24 }}>
        <div className="workflow-copy">
          <h3>{stage.title}</h3>
          <p>{stage.text}</p>
        </div>
        <div className="workflow-canvas">
          <div className="workflow-document">
            <div className="workflow-document-top"><stage.icon size={18} />{stage.panel}<span>Example</span></div>
            <strong className="workflow-document-title">{stage.sample}</strong>
            <dl>{stage.rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </div>
        </div>
      </motion.div>
    </div>
  </section>;
}

function sectionHref(href: string, isLanding: boolean) {
  return !isLanding && href.startsWith("#") ? `/${href}` : href;
}

export function SiteHeader({ reduce = false, isLanding = true }: { reduce?: boolean; isLanding?: boolean }) {
  const menuButton = useRef<HTMLButtonElement>(null);
  const groupButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const [menu, setMenu] = useState(false);
  const [group, setGroup] = useState<number>();
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const measure = () => setCompact(window.scrollY > 96);
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    return () => window.removeEventListener("scroll", measure);
  }, []);

  function close() {
    setGroup(undefined);
    setMenu(false);
  }

  return <header className="site-header" data-compact={compact}>
    <nav className="shell nav-inner" aria-label="Main navigation" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) close();
    }} onKeyDown={(event) => {
      if (event.key !== "Escape") return;
      if (group !== undefined) {
        setGroup(undefined);
        groupButtons.current[group]?.focus();
      } else if (menu) {
        close();
        menuButton.current?.focus();
      }
    }}>
      <Brand />
      <button ref={menuButton} className="menu-btn" type="button" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="site-links" onClick={() => { setGroup(undefined); setMenu(!menu); }}>{menu ? <X size={21} /> : <Menu size={21} />}</button>
      <div id="site-links" className={`nav-links ${menu ? "is-open" : ""}`}>
        {navGroups.map(({ label, links }, index) => <div className="nav-group" key={label}>
          <button ref={(element) => { groupButtons.current[index] = element; }} type="button" className="nav-trigger" aria-expanded={group === index} aria-controls={`nav-panel-${index}`} onClick={() => setGroup(group === index ? undefined : index)}>
            {label} <ChevronDown size={14} aria-hidden="true" />
          </button>
          <div id={`nav-panel-${index}`} hidden={group !== index}>
            {group === index && <motion.div className="nav-panel" initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.16 }}>
              {links.filter(({ href }) => href !== "#workflow").map(({ icon: Icon, href, title, text }) => <a className="nav-panel-link" href={sectionHref(href, isLanding)} key={href} onClick={close}>
                <span className="nav-panel-icon"><Icon size={18} /></span><span><strong>{title}</strong><small>{text}</small></span>
              </a>)}
            </motion.div>}
          </div>
        </div>)}
        <a className="nav-section-link" href={sectionHref("#workflow", isLanding)} onClick={close}>How it works</a>
      </div>
      <div className="nav-actions">
        <a href={sectionHref("#evidence", isLanding)} className="button button-soft button-small nav-preview" onClick={close}>View example</a>
        <Link href="/app" className="button button-primary button-small nav-cta" aria-label="Open workspace"><span><span className="nav-cta-verb">Open </span>workspace</span></Link>
      </div>
    </nav>
  </header>;
}

export function SiteFooter({ isLanding = true }: { isLanding?: boolean } = {}) {
  return <footer className="footer">
    <div className="shell footer-inner" data-reveal>
      <div className="footer-brand"><Brand /><p>Opportunity discovery for early-stage founders.</p></div>
      <nav className="footer-nav" aria-label="Footer navigation">
        {navGroups.map(({label, links}) => <div className="footer-group" key={label}>
          <strong>{label}</strong>
          {links.map(({href, title}) => <a href={sectionHref(href, isLanding)} key={href}>{title}</a>)}
        </div>)}
        <div className="footer-group"><strong>Get started</strong><Link href="/app">Founder workspace</Link></div>
      </nav>
    </div>
    <div className="shell footer-base"><span>Agentic Entrepreneur OS</span><span>FAST NUCES Karachi &middot; Final Year Project</span></div>
  </footer>;
}

export default function Landing() {
  const root = useRef<HTMLDivElement>(null);
  const reducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const oauth = new URLSearchParams(window.location.search).get("oauth_token");
    if (oauth) {
      window.history.replaceState(null, "", window.location.pathname);
      sessionStorage.setItem("agentic_os_token", oauth);
      window.location.replace("/app");
    }
  }, []);

  useEffect(() => {
    if (reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((item) => {
        gsap.from(item, { y: 22, opacity: 0.45, duration: 0.62, ease: "power2.out", scrollTrigger: { trigger: item, start: "top 94%", once: true } });
      });
    }, root);
    return () => context.revert();
  }, [reducedMotion]);

  return <div ref={root} className="landing">
    <a href="#main" className="skip-link">Skip to content</a>
    <SiteHeader reduce={reducedMotion} />

    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div aria-hidden="true" className="hero-field" />
        <div className="shell">
          <motion.div className="hero-copy" initial={reducedMotion ? false : "from"} animate="to" variants={{ from: {}, to: { transition: { staggerChildren: reducedMotion ? 0 : 0.09 } } }}>
            <motion.h1 id="hero-title" variants={enter}>Find a business idea<br className="hero-break" /> worth testing.</motion.h1>
            <motion.p variants={enter}>Find buyer problems you can solve, shape an offer around the evidence, and decide what to build first.</motion.p>
            <motion.div className="hero-actions flex flex-wrap justify-center gap-2.5" variants={enter}>
              <Link href="/app" className="button button-primary">Start an analysis</Link>
              <a href="#evidence" className="button button-outline">Explore an example</a>
            </motion.div>
          </motion.div>

          <motion.div id="evidence" className="hero-demo" initial={reducedMotion ? false : { opacity: 0.55, y: 24 }} animate={enter.to} transition={{ duration: reducedMotion ? 0 : 0.58, delay: reducedMotion ? 0 : 0.18, ease: "easeOut" }}>
            <div className="demo-caption"><span>Example opportunity</span><strong>Client onboarding for small agencies</strong></div>
            <EvidencePreview reduce={reducedMotion} />
          </motion.div>
        </div>
      </section>

      <WorkflowShowcase reduce={reducedMotion} />

      <section className="decision" id="decision" aria-labelledby="decision-title">
        <div className="shell decision-inner">
          <div data-reveal>
            <h2 id="decision-title">Put your next decision in writing.</h2>
            <p>Review the trade-offs and approve the checkpoint to generate your Founder Decision Memo.</p>
            <Link href="/app" className="button button-accent">Open founder workspace</Link>
          </div>
          <div className="memo" data-reveal>
            <div className="memo-top"><FileText size={21} /><span>Sample memo outline</span></div>
            <h3>Founder Decision Memo</h3>
            <ul>{["Opportunity and buyer problem", "Offer and key assumptions", "Budget, constraints, and next step"].map((item) => <li key={item}><Check size={17} /> {item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section shell faq" id="faq" aria-labelledby="faq-title">
        <div data-reveal><CircleHelp size={27} className="faq-icon" /><h2 id="faq-title">Before you start</h2></div>
        <div data-reveal>{questions.map(([question, answer]) => <details key={question}>
          <summary>{question}<ChevronDown size={19} /></summary><p>{answer}</p>
        </details>)}</div>
      </section>

      <section className="closing" aria-labelledby="closing-title">
        <div className="shell closing-inner" data-reveal>
          <h2 id="closing-title">Find the first idea worth your time.</h2>
          <p>Bring your skills and constraints. Start with one market to explore.</p>
          <Link href="/app" className="button button-light">Start an analysis</Link>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>;
}
