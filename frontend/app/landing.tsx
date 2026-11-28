"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Activity, BookOpen, Box, Check, ChevronDown, CircleDot, Layers3, Menu, Radar, Sparkles, X } from "lucide-react";

const steps = [
  { name: "Map your strengths", description: "Group your skills and find combinations you can build a business around.", icon: Layers3 },
  { name: "Find buyer friction", description: "Compare evidence from forums, reviews, job postings, and industry reports.", icon: Radar },
  { name: "Shape your offer", description: "Find what slows buyers down and design an offer around a concrete outcome.", icon: Box },
  { name: "Make the call", description: "Review the trade-offs and approve a Founder Decision Memo for your next step.", icon: Check },
];

const questions = [
  ["What do I need to get started?", "Bring a short bio, a list of skills, and an estimate of how much time and money you can commit."],
  ["Where does the market evidence come from?", "The current pipeline retrieves from a seeded corpus spanning forums, reviews, job postings, and reports. Coverage varies by category."],
  ["What do I get at the end?", "You can review a scorecard, an offer diagnosis, a product suite, and a Founder Decision Memo after confirming the checkpoint."],
];

export function Brand() {
  return <Link href="/" className="brand"><span className="brand-mark"><Layers3 size={18} /></span> Agentic<span className="brand-os">OS</span></Link>;
}

export default function Landing() {
  const root = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const oauth = params.get("oauth_token");
    if (oauth) {
      window.history.replaceState(null, "", window.location.pathname);
      sessionStorage.setItem("agentic_os_token", oauth);
      window.location.replace("/app");
    }
  }, []);
  useEffect(() => {
    if (reduce || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((item) => {
        gsap.from(item, { y: 30, opacity: 0, duration: 0.7, ease: "power2.out", scrollTrigger: { trigger: item, start: "top 92%", once: true } });
      });
    }, root);
    return () => context.revert();
  }, [reduce]);

  return <div ref={root}>
    <header className="site-header">
      <nav className="shell nav-inner" aria-label="Main navigation">
        <Brand />
        <button className="menu-btn" type="button" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="site-links" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        <div id="site-links" className={`nav-links ${menu ? "is-open" : ""}`}>
          <a href="#workflow" onClick={() => setMenu(false)}>Workflow</a>
          <a href="#evidence" onClick={() => setMenu(false)}>Evidence</a>
          <a href="/learning">Learning module</a>
        </div>
        <Link href="/app" className="button button-small button-outline">Open workspace</Link>
      </nav>
    </header>
    <main>
      <section className="hero">
        <div className="hero-lines" aria-hidden="true" />
        <div className="shell hero-inner">
          <motion.div className="hero-copy" initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.65 }}>
            <div className="eyebrow"><Sparkles size={15} /> AI opportunity discovery</div>
            <h1>Find a business<br className="desktop-break" /> <em>worth building.</em></h1>
            <p>Turn what you know into a business opportunity grounded in buyer evidence, with a concrete offer and a plan to test it.</p>
            <div className="actions"><Link href="/app" className="button button-primary">Run your first analysis</Link><a className="button button-outline" href="#workflow">See how it works</a></div>
          </motion.div>
          <motion.div className="preview" aria-label="Illustrative opportunity workspace" initial={reduce ? false : { opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.15 }}>
            <div className="preview-top"><span><CircleDot size={16} /> Opportunity workspace</span><span className="example">Illustrative example</span></div>
            <div className="preview-body">
              <div className="preview-sidebar"><span>DISCOVERY PIPELINE</span>{steps.map(({name, icon: Icon}, i) => <div className={i === 1 ? "selected" : ""} key={name}><Icon size={16} />{name}</div>)}</div>
              <div className="preview-content">
                <div className="preview-label"><Activity size={15}/> WORKFLOW AUTOMATION</div>
                <h2>Automate client onboarding</h2>
                <p>Small agencies lose time collecting files and chasing approvals by email.</p>
                <div className="signal-grid"><div><span>Buyer friction</span><strong>Manual handoffs</strong></div><div><span>Offer direction</span><strong>Onboarding kit</strong></div></div>
                <div className="preview-note"><Check size={17}/> Review the evidence before committing resources.</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="source-strip" aria-label="Market evidence sources"><div className="shell"><span>MARKET EVIDENCE FROM</span><div><span>Forums</span><span>Product reviews</span><span>Job postings</span><span>Industry reports</span></div></div></section>

      <section className="shell section" id="workflow">
        <div data-reveal><div className="eyebrow">The workflow</div><h2>From skills to a decision.</h2><p className="section-intro">Follow the evidence through every step of the founder workflow.</p></div>
        <div className="step-grid">{steps.map(({name, description, icon: Icon}) => <motion.article whileHover={reduce ? undefined : { y: -5 }} key={name} className="step"><div className="icon-box"><Icon size={22}/></div><h3>{name}</h3><p>{description}</p></motion.article>)}</div>
      </section>

      <section id="evidence" className="evidence section"><div className="shell evidence-grid">
        <div data-reveal><div className="eyebrow">Evidence and judgment</div><h2>See what buyers struggle with.</h2><p className="section-intro">Explore what happens before, during, and after a buyer tries to solve a problem. Use that sequence to decide where your offer can make a difference.</p><a href="/learning" className="button button-outline"><BookOpen size={17}/> Explore the learning module</a></div>
        <div className="evidence-card" data-reveal><span className="example">Example obstacle chain</span><ol>{[["Before","Intake details are scattered across email."],["During","A missing document blocks the handoff."],["After","The agency chases approvals manually."]].map(([phase, text]) => <li key={phase}><CircleDot size={18}/><div><strong>{phase}</strong><p>{text}</p></div></li>)}</ol></div>
      </div></section>

      <section className="shell section faq" data-reveal><div><div className="eyebrow">FAQ</div><h2>Before you start.</h2></div><div>{questions.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={18}/></summary><p>{answer}</p></details>)}</div></section>

      <section className="shell section cta-wrap"><div className="cta" data-reveal><div className="eyebrow"><Sparkles size={16}/> Founder workspace</div><h2>Turn your research into<br/>a plan you can test.</h2><Link href="/app" className="button button-primary">Open workspace</Link></div></section>
    </main>
    <footer className="shell footer"><div><Brand/><p>Agentic Entrepreneur OS · FAST NUCES Karachi FYP</p></div><div><a href="#workflow">Workflow</a><a href="/learning">Learning module</a><Link href="/app">Workspace</Link></div></footer>
  </div>;
}
