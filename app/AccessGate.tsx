"use client";

import { useRouter } from "next/navigation";
import { startTransition, useEffect, useRef, useState } from "react";

const messages = {
  incorrect: "Incorrect password. Try again.",
  limited: "Too many attempts. Try in a minute.",
  unavailable: "Couldn’t unlock. Please try again.",
  offline: "Couldn’t connect. Please try again.",
  session: "Allow cookies and try again.",
};

export default function AccessGate() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<keyof typeof messages | null>(null);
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
    if (!password || pending) return;
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/access", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }), credentials: "same-origin", cache: "no-store",
      });
      if (!response.ok) {
        if (response.status === 401) {
          setPassword("");
          setError("incorrect");
          input.current?.focus({ preventScroll: true });
        } else if (response.status === 429) {
          setError("limited");
        } else {
          setError("unavailable");
        }
        return;
      }
      input.current?.blur();
      setPassword("");
      setOpening(true);
      // Let the last layer clear before switching to the signed-in view.
      const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 760;
      timer.current = setTimeout(() => {
        startTransition(() => {
          router.refresh();
          // These updates are visible only if the refreshed page is still locked.
          setOpening(false);
          setError("session");
        });
      }, delay);
    } catch {
      setError("offline");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className={`gate${opening ? " is-leaving" : ""}`} aria-labelledby="access-title">
      <form className="gate-inner" method="post" action="/api/access" onSubmit={submit} aria-busy={pending}>
        <h1 id="access-title">This portfolio is private.</h1>
        <label className="sr-only" htmlFor="portfolio-password">Password</label>
        <div className={error === "incorrect" ? "gate-field is-invalid" : "gate-field"}>
          <input ref={input} id="portfolio-password" name="password" type="password"
            autoComplete="current-password" autoCapitalize="none" autoCorrect="off" spellCheck={false}
            placeholder={opening ? "Opening…" : "Password"} value={password} maxLength={256} required readOnly={pending}
            aria-invalid={error === "incorrect"} aria-describedby="access-status access-note"
            onChange={event => { setPassword(event.target.value); setError(null); }} />
          <button type="submit" className="gate-submit" aria-label={opening ? "Opening portfolio" : "Unlock portfolio"} disabled={!password || pending}>
            {busy ? <span className="gate-spinner" aria-hidden="true" /> :
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={opening ? "m4 12 5 5L20 6" : "M4 12h16m-7-7 7 7-7 7"} /></svg>}
          </button>
        </div>
        <p className="gate-status" id="access-status" role="status">{error && messages[error]}</p>
        <p className="gate-context" id="access-note">Access is by invitation only. To request a password, contact me where you received this link.</p>
      </form>
    </main>
  );
}
