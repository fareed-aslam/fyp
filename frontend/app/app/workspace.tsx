"use client";

import { FormEvent, useEffect, useState } from "react";

type User = { full_name: string; scopes: string[] };
type Payload = { founder_name: string; bio: string; skills_text: string; category: string; available_hours: number; budget_usd: number; time_horizon_months: number };
type Result = { status: string; human_checkpoint: unknown; [key: string]: unknown };
const initial: Payload = { founder_name: "", bio: "", skills_text: "", category: "WORKFLOW_AUTOMATION", available_hours: 15, budget_usd: 500, time_horizon_months: 6 };
const sections = {
  scorecard: "Opportunity scorecard", human_checkpoint: "Founder checkpoint", founder_decision_memo: "Founder Decision Memo",
  value_diagnosis: "Value diagnosis", product_suite: "Product suite", profile: "Founder profile", decomposition: "Skills analysis",
  run_log: "Run log", optimization_audit: "Optimization audit",
};
const label = (value: string) => value.toLowerCase().replaceAll("_", " ");

async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`/api/v1/${url}`, init);
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    const detail = body?.detail;
    throw new Error(typeof detail === "string" ? detail : Array.isArray(detail) ? detail.map((item) => item.msg).join(" · ") : `FastAPI returned HTTP ${response.status}.`);
  }
  return body as T;
}

function ResultData({ value }: { value: unknown }) {
  if (value == null) return null;
  if (Array.isArray(value)) return <ul>{value.map((item, i) => <li key={i}><ResultData value={item}/></li>)}</ul>;
  if (typeof value === "object") return <dl>{Object.entries(value).filter(([, item]) => item != null).map(([key, item]) => <div key={key}><dt>{label(key)}</dt><dd><ResultData value={item}/></dd></div>)}</dl>;
  return <>{typeof value === "boolean" ? (value ? "Yes" : "No") : String(value)}</>;
}

export default function Workspace() {
  const [token, setToken] = useState("");
  const [user, setUser] = useState<User>();
  const [register, setRegister] = useState(false);
  const [authBusy, setAuthBusy] = useState(true);
  const [authError, setAuthError] = useState("");
  const [pipelineError, setPipelineError] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [profile, setProfile] = useState(initial);
  const [submitted, setSubmitted] = useState<Payload>();
  const [result, setResult] = useState<Result>();
  const [busy, setBusy] = useState(false);

  async function openSession(accessToken: string) {
    const current = await api<User>("auth/me", { headers: { Authorization: `Bearer ${accessToken}` } });
    sessionStorage.setItem("agentic_os_token", accessToken);
    setToken(accessToken);
    setUser(current);
    setProfile((value) => ({ ...value, founder_name: value.founder_name || current.full_name }));
  }

  useEffect(() => {
    const stored = sessionStorage.getItem("agentic_os_token");
    void (stored ? openSession(stored).catch((error: Error) => {
      setAuthError(error.message);
    }) : Promise.resolve()).finally(() => setAuthBusy(false));
    void api<string[]>("corpus/categories").then((items) => {
      setCategories(items);
      setProfile((value) => items.includes(value.category) ? value : { ...value, category: items[0] ?? "" });
    }).catch((error: Error) => setPipelineError(error.message));
  }, []);

  async function authenticate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    setAuthBusy(true);
    setAuthError("");
    try {
      const response = await api<{ access_token: string }>(register ? "auth/register" : "auth/token", {
        method: "POST",
        headers: { "Content-Type": register ? "application/json" : "application/x-www-form-urlencoded" },
        body: register ? JSON.stringify({ email, password, full_name: String(form.get("full_name") ?? "").trim() }) : new URLSearchParams({ username: email, password }),
      });
      await openSession(response.access_token);
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : "Sign-in failed.");
    } finally {
      setAuthBusy(false);
    }
  }

  function signOut() {
    sessionStorage.removeItem("agentic_os_token");
    setToken(""); setUser(undefined); setProfile(initial); setResult(undefined); setSubmitted(undefined);
  }

  async function run(payload: Payload, confirm: boolean) {
    setBusy(true);
    setPipelineError("");
    try {
      const next = await api<Result>("pipeline/run", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...payload, confirm_checkpoint: confirm }),
      });
      setSubmitted(payload);
      setResult(next);
    } catch (error) {
      setPipelineError(error instanceof Error ? error.message : "Could not run the analysis.");
    } finally {
      setBusy(false);
    }
  }

  function update<K extends keyof Payload>(key: K, value: Payload[K]) {
    setProfile((previous) => ({ ...previous, [key]: value }));
  }

  return <>
    {!user && <section className="workspace-panel max-w-xl" aria-labelledby="auth-title">
      <h2 id="auth-title">{register ? "Create your account" : "Sign in to the workspace"}</h2>
      <form onSubmit={authenticate} className="grid gap-3">
        {register && <label className="field">Full name<input name="full_name" autoComplete="name" required /></label>}
        <label className="field">Email<input name="email" type="email" autoComplete="email" required /></label>
        <label className="field">Password<input name="password" type="password" autoComplete={register ? "new-password" : "current-password"} minLength={register ? 6 : undefined} required /></label>
        <div className="flex flex-wrap items-center gap-3"><button className="button button-primary" disabled={authBusy}>{authBusy ? "Checking…" : register ? "Create account" : "Sign in"}</button><button type="button" className="button button-outline" onClick={() => { setRegister(!register); setAuthError(""); }}>{register ? "Back to sign in" : "Create account"}</button></div>
      </form>
      <div className="mt-4 flex flex-wrap gap-3">{["Google","GitHub"].map((provider) => <a key={provider} className="button button-outline" href={`/api/v1/auth/oauth2/${provider.toLowerCase()}/login?redirect=true`}>{provider} OAuth demo</a>)}</div>
      {authError && <p role="alert" className="error-text">{authError}</p>}
    </section>}
    {user && <section className="workspace-panel" aria-labelledby="profile-title">
      <div className="flex flex-wrap justify-between gap-3"><h2 id="profile-title">Founder profile</h2><button className="button button-small button-outline" disabled={busy} onClick={signOut}>Sign out</button></div>
      <form className="mt-4 grid gap-4 md:grid-cols-2" onSubmit={(event) => { event.preventDefault(); void run(profile, false); }}>
        <label className="field">Founder name<input required maxLength={100} value={profile.founder_name} onChange={(event) => update("founder_name", event.target.value)} /></label>
        <label className="field">Market category<select value={profile.category} onChange={(event) => update("category", event.target.value)}>{categories.map((category) => <option key={category} value={category} className="capitalize">{label(category)}</option>)}</select></label>
        <label className="field">Background<textarea required value={profile.bio} placeholder="Share your professional background" onChange={(event) => update("bio", event.target.value)} /></label>
        <label className="field">Skills<textarea required value={profile.skills_text} placeholder="Python, customer research, automation…" onChange={(event) => update("skills_text", event.target.value)} /></label>
        {([["available_hours", "Hours per week", 1, 100, "any"], ["budget_usd", "Budget (USD)", 0, undefined, "any"], ["time_horizon_months", "Time horizon (months)", 1, 60, 1]] as const).map(([key, caption, min, max, step]) => <label className="field" key={key}>{caption}<input required type="number" min={min} max={max} step={step} defaultValue={profile[key]} onChange={(event) => update(key, event.target.valueAsNumber)} /></label>)}
        <div className="flex items-end"><button className="button button-primary" disabled={busy || categories.length === 0}>Run opportunity analysis</button></div>
      </form>
    </section>}
    {busy && <p role="status" className="mt-4">Analysis in progress…</p>}
    {pipelineError && <p role="alert" className="error-text">{pipelineError}</p>}
    {result && <section className="workspace-panel" aria-labelledby="results-title">
      <h2 id="results-title">Analysis results</h2><p role="status" className="capitalize">{label(result.status)}</p>
      {Boolean(result.human_checkpoint) && !result.founder_decision_memo && submitted && !user?.scopes.includes("memo:approve") && <p className="mt-3">Your account does not have permission to approve the memo.</p>}
      {(Object.entries(sections)).map(([key, title]) => result[key] != null && <details key={key} open={["scorecard", "human_checkpoint", "founder_decision_memo"].includes(key) || undefined} className="mt-4 border-t border-[var(--border)] pt-3"><summary className="cursor-pointer font-semibold">{title}</summary><div className="result-data mt-3"><ResultData value={result[key]}/></div>{key === "human_checkpoint" && !result.founder_decision_memo && submitted && user?.scopes.includes("memo:approve") && <button className="button button-primary mt-4" disabled={busy} onClick={() => void run(submitted, true)}>Confirm and generate memo</button>}</details>)}
    </section>}
  </>;
}
