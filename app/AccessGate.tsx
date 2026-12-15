"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function AccessGate() {
  const [password, setPassword] = useState("");
  const [acknowledged, setAcknowledged] = useState(false);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [opening, setOpening] = useState(false);
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pending = busy || opening;

  useEffect(() => {
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!password || !acknowledged || pending) return;
    setBusy(true);
    setStatus("");
    try {
      const response = await fetch("/api/access", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, acknowledged }), credentials: "same-origin", cache: "no-store",
      });
      if (!response.ok) {
        if (response.status === 401) {
          setPassword("");
          setStatus("Incorrect password. Try again.");
          input.current?.focus();
        } else if (response.status === 429) {
          setStatus("Too many attempts. Try again in a minute.");
        } else {
          setStatus("Couldn’t unlock the portfolio. Please try again.");
        }
        return;
      }
      setPassword("");
      setOpening(true);
      const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 420;
      timer.current = setTimeout(() => router.refresh(), delay);
    } catch {
      setStatus("Couldn’t connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className={`gate${opening ? " is-leaving" : ""}`} aria-labelledby="access-title">
      <form className="gate-inner" method="post" action="/api/access" onSubmit={submit} aria-busy={pending}>
        <h1 id="access-title">This portfolio is private.</h1>
        <label className="sr-only" htmlFor="portfolio-password">Password</label>
        <div className="gate-field">
          <input ref={input} id="portfolio-password" name="password" type="password"
            autoComplete="current-password" autoCapitalize="none" autoCorrect="off" spellCheck={false}
            placeholder="Password" value={password} maxLength={256} required readOnly={pending}
            aria-describedby="access-status" onChange={event => { setPassword(event.target.value); setStatus(""); }} />
          <button type="submit" className="gate-submit" aria-label="Unlock portfolio" disabled={!password || !acknowledged || pending}>
            {pending ? <span className="gate-spinner" aria-hidden="true" /> :
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7" /></svg>}
          </button>
        </div>
        <label className="gate-check">
          <input type="checkbox" checked={acknowledged} onChange={event => setAcknowledged(event.target.checked)} required disabled={pending} />
          <span className="gate-box" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="m4 10 4 4 8-8" /></svg></span>
          <span>I agree to keep this portfolio private.</span>
        </label>
        <p className="gate-context">Contact me directly to request access.</p>
        <p className="gate-status" id="access-status" role="status">{status}</p>
      </form>
    </main>
  );
}
