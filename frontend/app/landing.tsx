"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, BriefcaseBusiness, Check, ChevronDown, CircleHelp, Compass, FileText, Layers3, Menu, MessageSquare, PanelTop, Search, Star, X } from "lucide-react";

const signals = [
  { icon: MessageSquare, type: "Forum", title: "Intake lives in email", color: "mint", phase: "Before the handoff", note: "Project details arrive across separate threads. The account lead has to pull them together before work can start.", implication: "Give the buyer a single intake checklist before kickoff." },
  { icon: Star, type: "Product review", title: "Approvals are hard to track", color: "iris", phase: "After the handoff", note: "Teams can see when a file was uploaded, but still follow up manually to find out who approved it.", implication: "Build approval ownership and reminders into the offer." },
  { icon: BriefcaseBusiness, type: "Job posting", title: "Coordinators chase missing files", color: "sand", phase: "During the handoff", note: "The work includes tracking client assets and reminding multiple people to send the right documents.", implication: "Remove recurring follow-up work from the delivery process." },
  { icon: FileText, type: "Industry report", title: "Repeated steps slow delivery", color: "blue", phase: "Across the workflow", note: "Standardizing routine onboarding work can make handoffs easier to measure and improve.", implication: "Start with one repeatable onboarding flow and measure turnaround." },
];

const steps = [
  { icon: Layers3, title: "Map your strengths", text: "Start with your skills, background, time, and budget. The pipeline finds capabilities that can work together." },
  { icon: Search, title: "Compare buyer evidence", text: "Review where buyers get stuck and what they're already doing to solve the problem." },
  { icon: FileText, title: "Shape an offer", text: "See which outcome to sell, what could make it hard to deliver, and how to test the offer." },
];

const questions = [
  ["What do I need for an analysis?", "A short bio, a list of skills, a market category, and an estimate of the time and budget you can commit."],
  ["Where does the evidence come from?", "The current pipeline retrieves from a seeded corpus spanning forums, product reviews, job postings, and industry reports. Coverage varies by category."],
  ["When do I get the Founder Decision Memo?", "After reviewing the analysis, eligible users can confirm the checkpoint. The pipeline then generates the memo with trade-offs and a suggested next step."],
];

export function Brand() {
  return <Link href="/" className="brand"><span className="brand-mark"><Compass size={20} strokeWidth={2.35} /></span>Agentic<span className="brand-os">OS</span></Link>;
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

export default function Landing() {
  const root = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const [menu, setMenu] = useState(false);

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
        gsap.from(item, { y: 14, opacity: 0.82, duration: 0.48, ease: "power2.out", scrollTrigger: { trigger: item, start: "top 92%", once: true } });
      });
    }, root);
    return () => context.revert();
  }, [reducedMotion]);

  return <div ref={root} className="landing">
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="site-header">
      <nav className="shell nav-inner" aria-label="Main navigation" onKeyDown={(event) => {
        if (event.key === "Escape" && menu) {
          setMenu(false);
          menuButton.current?.focus();
        }
      }}>
        <Brand />
        <button ref={menuButton} className="menu-btn" type="button" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="site-links" onClick={() => setMenu(!menu)}>{menu ? <X size={21} /> : <Menu size={21} />}</button>
        <div id="site-links" className={`nav-links ${menu ? "is-open" : ""}`}>
          <a href="#workflow" onClick={() => setMenu(false)}>How it works</a>
          <a href="#evidence" onClick={() => setMenu(false)}>Evidence preview</a>
          <a href="/learning">Learning module</a>
        </div>
        <Link href="/app" className="button button-primary button-small nav-cta" aria-label="Open workspace"><span><span className="nav-cta-verb">Open </span>workspace</span></Link>
      </nav>
    </header>

    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div aria-hidden="true" className="hero-field" />
        <div className="shell">
          <motion.div className="hero-copy" initial={reducedMotion ? false : { y: 12 }} animate={{ y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.5, ease: "easeOut" }}>
            <h1 id="hero-title">Turn your skills into<br className="hero-break" /> a business opportunity.</h1>
            <p>Find buyer problems you can solve, shape an offer around the evidence, and decide what to build first.</p>
            <div className="hero-actions flex flex-wrap justify-center gap-2.5">
              <Link href="/app" className="button button-primary">Start an analysis</Link>
              <a href="#evidence" className="button button-outline">Explore an example</a>
            </div>
          </motion.div>

          <motion.div id="evidence" className="hero-demo" initial={reducedMotion ? false : { y: 16 }} animate={{ y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.52, delay: reducedMotion ? 0 : 0.08, ease: "easeOut" }}>
            <div className="demo-caption"><span>Example opportunity</span><strong>Client onboarding for small agencies</strong></div>
            <EvidencePreview reduce={reducedMotion} />
          </motion.div>
        </div>
      </section>

      <section className="section shell workflow" id="workflow" aria-labelledby="workflow-title">
        <div className="workflow-intro" data-reveal>
          <h2 id="workflow-title">Build the case for your offer.</h2>
          <p>Follow the research from founder fit to a problem worth testing.</p>
          <a className="button button-outline" href="/learning"><BookOpen size={17} /> Explore the learning module</a>
        </div>
        <ol className="workflow-list" data-reveal>{steps.map(({ icon: Icon, title, text }) => <li key={title}>
          <span className="workflow-icon"><Icon size={22} /></span><div><h3>{title}</h3><p>{text}</p></div>
        </li>)}</ol>
      </section>

      <section className="decision" aria-labelledby="decision-title">
        <div className="shell decision-inner">
          <div data-reveal>
            <h2 id="decision-title">Make your next decision with the evidence in front of you.</h2>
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

      <section className="section shell faq" aria-labelledby="faq-title">
        <div data-reveal><CircleHelp size={27} className="faq-icon" /><h2 id="faq-title">Before you start</h2></div>
        <div data-reveal>{questions.map(([question, answer]) => <details key={question}>
          <summary>{question}<ChevronDown size={19} /></summary><p>{answer}</p>
        </details>)}</div>
      </section>
    </main>

    <footer className="footer">
      <div className="shell footer-inner">
        <div><Brand /><p>Agentic Entrepreneur OS · FAST NUCES Karachi FYP</p></div>
        <div className="footer-links"><a href="#workflow">Workflow</a><a href="/learning">Learning module</a><Link href="/app">Workspace</Link></div>
      </div>
    </footer>
  </div>;
}
