import type { Metadata } from "next";
import Link from "next/link";
import { Brand } from "../landing";
import Workspace from "./workspace";

export const metadata: Metadata = {
  title: "Founder Workspace | Agentic Entrepreneur OS",
  robots: { index: false, follow: false },
};

export default function WorkspacePage() {
  return <>
    <header className="site-header"><nav className="shell nav-inner" aria-label="Workspace navigation"><Brand/><Link href="/" className="button button-small button-outline">Back to home</Link></nav></header>
    <main className="shell workspace">
      <div className="eyebrow">Opportunity discovery</div>
      <h1>Founder workspace</h1>
      <p className="section-intro">Run the AI pipeline with your skills, market, and available resources.</p>
      <Workspace />
    </main>
  </>;
}
