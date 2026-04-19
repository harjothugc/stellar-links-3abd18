"use client";

// <GitHubSignIn /> — drop-in component the frontend agent can import when
// planner.spec.auth_providers includes "github".
//
// Behaviour:
//   - Shows "Sign in with GitHub" button when no session.
//   - Click → calls /api/auth/github/start, opens a dialog with the user code
//     + a button that opens github.com/login/device in a new tab.
//   - Polls /api/auth/github/poll every `interval` seconds.
//   - On success, closes dialog, re-hydrates user info, fires onChange(user).
//   - When signed in, shows avatar + login + "Sign out".
//
// Styling: intentionally unopinionated wrapper classes so the frontend agent's
// aesthetic direction can override with Tailwind arbitrary values / CSS vars
// without fighting this component. Do not inline colours here.

import { useCallback, useEffect, useRef, useState } from "react";

type User = { login: string; id: number; avatar: string | null } | null;

interface Props {
  onChange?: (user: User) => void;
  className?: string;
  label?: string;
}

export default function GitHubSignIn({ onChange, className, label = "Sign in with GitHub" }: Props) {
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [userCode, setUserCode] = useState<string | null>(null);
  const [verificationUri, setVerificationUri] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const pollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Hydrate from cookie on mount.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const r = await fetch("/api/auth/github/me", { cache: "no-store" });
        if (r.ok && !cancelled) {
          const data = (await r.json()) as { user: User };
          setUser(data.user);
          onChange?.(data.user);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
      if (pollTimer.current) clearTimeout(pollTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stopPolling = useCallback(() => {
    if (pollTimer.current) {
      clearTimeout(pollTimer.current);
      pollTimer.current = null;
    }
  }, []);

  const poll = useCallback(
    async (intervalSec: number) => {
      try {
        const r = await fetch("/api/auth/github/poll", { method: "POST" });
        const data = (await r.json()) as
          | { status: "pending" }
          | { status: "slow_down"; interval: number }
          | { status: "expired" | "denied" }
          | { status: "ok"; user: User };
        if (data.status === "ok") {
          setUser(data.user);
          setDialogOpen(false);
          setUserCode(null);
          setVerificationUri(null);
          setStatus(null);
          onChange?.(data.user);
          return;
        }
        if (data.status === "expired") {
          setStatus("Code expired — please try again.");
          return;
        }
        if (data.status === "denied") {
          setStatus("Authorization denied.");
          return;
        }
        const next = data.status === "slow_down" ? data.interval : intervalSec;
        pollTimer.current = setTimeout(() => poll(next), next * 1000);
      } catch {
        pollTimer.current = setTimeout(() => poll(intervalSec), intervalSec * 1000);
      }
    },
    [onChange],
  );

  const startFlow = useCallback(async () => {
    stopPolling();
    setStatus(null);
    setDialogOpen(true);
    try {
      const r = await fetch("/api/auth/github/start", { method: "POST" });
      if (!r.ok) {
        const body = await r.json().catch(() => ({}));
        setStatus((body as { error?: string }).error ?? "Failed to start sign-in.");
        return;
      }
      const data = (await r.json()) as {
        user_code: string;
        verification_uri: string;
        interval: number;
      };
      setUserCode(data.user_code);
      setVerificationUri(data.verification_uri);
      pollTimer.current = setTimeout(() => poll(data.interval), data.interval * 1000);
    } catch {
      setStatus("Network error — please try again.");
    }
  }, [poll, stopPolling]);

  const signOut = useCallback(async () => {
    await fetch("/api/auth/github/me", { method: "DELETE" });
    setUser(null);
    onChange?.(null);
  }, [onChange]);

  if (loading) return null;

  if (user) {
    return (
      <div className={`flex items-center gap-3 ${className ?? ""}`} data-testid="gh-signed-in">
        {user.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.avatar} alt="" className="h-6 w-6 rounded-full" />
        ) : null}
        <span className="text-sm">@{user.login}</span>
        <button
          type="button"
          onClick={signOut}
          className="text-xs underline opacity-70 hover:opacity-100"
          data-testid="gh-sign-out"
        >
          sign out
        </button>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={startFlow}
        className={className}
        data-testid="gh-sign-in"
      >
        {label}
      </button>
      {dialogOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => {
            stopPolling();
            setDialogOpen(false);
          }}
        >
          <div
            className="w-full max-w-md rounded-xl border border-white/10 bg-neutral-950 p-6 text-neutral-100"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-semibold">Authorize with GitHub</h2>
            <p className="mt-1 text-sm opacity-70">
              Enter this code at <span className="font-mono">{verificationUri ?? "github.com/login/device"}</span>
            </p>
            {userCode ? (
              <div className="mt-4 rounded-lg bg-white/5 p-4 text-center font-mono text-3xl tracking-widest" data-testid="gh-user-code">
                {userCode}
              </div>
            ) : (
              <div className="mt-4 text-sm opacity-70">Preparing…</div>
            )}
            <div className="mt-4 flex items-center gap-2">
              {verificationUri ? (
                <a
                  href={verificationUri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md bg-white px-3 py-2 text-sm font-medium text-black"
                >
                  Open GitHub
                </a>
              ) : null}
              <button
                type="button"
                className="text-sm opacity-70 hover:opacity-100"
                onClick={() => {
                  stopPolling();
                  setDialogOpen(false);
                }}
              >
                Cancel
              </button>
              {status ? <span className="ml-auto text-xs text-red-400">{status}</span> : null}
            </div>
            <p className="mt-4 text-xs opacity-60">
              After you paste the code, this dialog will close automatically.
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
