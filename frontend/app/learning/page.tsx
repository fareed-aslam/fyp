import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../../components/site-shell";
import Lesson from "./lesson";
import { RecallTimer } from "./study-tools";
import "./learning.css";

const title = "Building Businesses Around Fundamental Human Needs";
const description = "Explore Maslow’s hierarchy, how enduring needs shape markets, and a flashcard deck to practice applying the framework.";

export const metadata: Metadata = {
  title: `${title} | Agentic Entrepreneur OS`,
  description,
  alternates: process.env.SITE_URL ? { canonical: "/learning" } : undefined,
};

const topics = [
  ["#needs", "Hierarchy of needs"],
  ["#markets", "Enduring markets"],
  ["#application", "From need to business"],
  ["#recall", "Recall flashcards"],
  ["#journal", "Journal exercise"],
];

export default function LearningPage() {
  return <div className="landing learning-page">
    <a href="#main" className="skip-link">Skip to content</a>
    <SiteHeader isLanding={false} />
    <main id="main">
      <header className="learning-hero">
        <div className="shell">
          <p className="learning-kicker">Learning module</p>
          <h1>{title}</h1>
          <p>Every successful business starts by solving a problem. Technology and trends change, but many human needs remain constant. Maslow’s hierarchy offers a framework for understanding those needs and why certain markets stay relevant.</p>
          <a href="#needs" className="button button-primary">Start the lesson</a>
        </div>
      </header>
      <div className="shell lesson-layout">
        <aside className="lesson-sidebar">
          <nav aria-label="Lesson contents">
            <h2>In this lesson</h2>
            {topics.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <RecallTimer />
        </aside>
        <Lesson />
      </div>
    </main>
    <SiteFooter isLanding={false} />
  </div>;
}
