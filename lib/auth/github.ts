// GitHub OAuth Device Flow + signed-cookie session.
//
// Why device flow: each generated Moonshift app lives at its own vercel.app
// URL, and GitHub OAuth Apps accept only ONE callback URL per app. Device flow
// needs zero callback URL — the user types a short code at github.com/login/device
// and the app polls for the resulting token. Same flow `gh` CLI and VS Code use.
//
// Required env (provisioned by the deployer):
//   GITHUB_OAUTH_CLIENT_ID       — client_id of the Moonshift GitHub OAuth App
//   GITHUB_OAUTH_CLIENT_SECRET   — client_secret of that app (server-only)
//   GITHUB_SESSION_SECRET        — 32+ random bytes, per-run, used to sign
//                                   the session cookie so another run can't
//                                   read this run's cookies.
//
// Minimum scopes: `read:user` + `public_repo`. Add more scopes by passing
// `scope` to startDeviceFlow; keep the default narrow to avoid spooking users.

import { cookies } from "next/headers";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "moonshift.gh";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 14; // 14 days

export interface GithubSession {
  token: string; // GitHub access_token
  login: string;
  id: number;
  avatar: string | null;
  scopes: string[];
  issued_at: number;
}

// -------------------- device flow -----------------------------------------

export interface DeviceStart {
  device_code: string; // server-only, never leaks to client
  user_code: string; // shown to user
  verification_uri: string; // "https://github.com/login/device"
  expires_in: number; // seconds until device_code expires
  interval: number; // seconds to wait between polls
}

// Accept either name — some runs use the OAuth-flow convention (`GITHUB_CLIENT_ID`
// from Better Auth / GitHub's own dashboard), others the device-flow-scoped
// alias the deployer pushes (`GITHUB_OAUTH_CLIENT_ID`). The deployer mirrors
// whichever one the operator set into both so this lookup always wins.
function requireClientId(): string {
  const id = process.env.GITHUB_OAUTH_CLIENT_ID || process.env.GITHUB_CLIENT_ID;
  if (!id) throw new Error("GITHUB_OAUTH_CLIENT_ID or GITHUB_CLIENT_ID not configured");
  return id;
}

function requireClientSecret(): string {
  const s = process.env.GITHUB_OAUTH_CLIENT_SECRET || process.env.GITHUB_CLIENT_SECRET;
  if (!s) throw new Error("GITHUB_OAUTH_CLIENT_SECRET or GITHUB_CLIENT_SECRET not configured");
  return s;
}

function requireSessionSecret(): string {
  const s = process.env.GITHUB_SESSION_SECRET;
  if (!s || s.length < 16) throw new Error("GITHUB_SESSION_SECRET missing or too short");
  return s;
}

export async function startDeviceFlow(scope = "read:user public_repo"): Promise<DeviceStart> {
  const res = await fetch("https://github.com/login/device/code", {
    method: "POST",
    headers: { accept: "application/json", "content-type": "application/json" },
    body: JSON.stringify({ client_id: requireClientId(), scope }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`github device code ${res.status}: ${body.slice(0, 200)}`);
  }
  const data = (await res.json()) as DeviceStart;
  return data;
}

export type PollResult =
  | { status: "pending" }
  | { status: "slow_down"; interval: number }
  | { status: "expired" }
  | { status: "denied" }
  | { status: "ok"; token: string; scopes: string[] };

export async function pollDeviceFlow(device_code: string): Promise<PollResult> {
  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { accept: "application/json", "content-type": "application/json" },
    body: JSON.stringify({
      client_id: requireClientId(),
      device_code,
      grant_type: "urn:ietf:params:oauth:grant-type:device_code",
    }),
  });
  const data = (await res.json()) as {
    access_token?: string;
    scope?: string;
    error?: string;
    interval?: number;
  };
  if (data.access_token) {
    return {
      status: "ok",
      token: data.access_token,
      scopes: (data.scope ?? "").split(/[ ,]+/).filter(Boolean),
    };
  }
  switch (data.error) {
    case "authorization_pending":
      return { status: "pending" };
    case "slow_down":
      return { status: "slow_down", interval: data.interval ?? 10 };
    case "expired_token":
      return { status: "expired" };
    case "access_denied":
      return { status: "denied" };
    default:
      return { status: "pending" };
  }
}

// -------------------- signed-cookie session -------------------------------
//
// We keep the session client-side in a HMAC-signed HttpOnly cookie. No DB write
// needed — the token itself lives in the cookie value. For higher assurance
// you'd store server-side and keep only a session id in the cookie, but that
// requires a session table the db agent may or may not have created, so this
// path is the portable default.

function sign(payload: string): string {
  const h = createHmac("sha256", requireSessionSecret()).update(payload).digest("base64url");
  return `${payload}.${h}`;
}

function verify(signed: string): string | null {
  const dot = signed.lastIndexOf(".");
  if (dot < 0) return null;
  const payload = signed.slice(0, dot);
  const sig = signed.slice(dot + 1);
  const expected = createHmac("sha256", requireSessionSecret()).update(payload).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return null;
  return timingSafeEqual(a, b) ? payload : null;
}

function encode(session: GithubSession): string {
  return Buffer.from(JSON.stringify(session), "utf8").toString("base64url");
}

function decode(b64: string): GithubSession | null {
  try {
    return JSON.parse(Buffer.from(b64, "base64url").toString("utf8")) as GithubSession;
  } catch {
    return null;
  }
}

export async function setGithubSession(token: string, scopes: string[]): Promise<GithubSession> {
  // Hydrate the user profile so the client doesn't need a second round-trip.
  const r = await fetch("https://api.github.com/user", {
    headers: { authorization: `Bearer ${token}`, accept: "application/vnd.github+json" },
  });
  if (!r.ok) throw new Error(`github /user ${r.status}`);
  const user = (await r.json()) as { login: string; id: number; avatar_url: string | null };

  const session: GithubSession = {
    token,
    login: user.login,
    id: user.id,
    avatar: user.avatar_url,
    scopes,
    issued_at: Date.now(),
  };
  const signed = sign(encode(session));
  cookies().set(COOKIE_NAME, signed, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
  return session;
}

export function getGithubSession(): GithubSession | null {
  const raw = cookies().get(COOKIE_NAME)?.value;
  if (!raw) return null;
  const payload = verify(raw);
  if (!payload) return null;
  return decode(payload);
}

export function clearGithubSession(): void {
  cookies().delete(COOKIE_NAME);
}

// Convenience for backend routes that need to make authenticated GitHub calls.
// Throws a typed error you can catch + convert to a 401 response.
export class GithubAuthRequired extends Error {
  constructor() {
    super("github_auth_required");
    this.name = "GithubAuthRequired";
  }
}

export function requireGithubSession(): GithubSession {
  const s = getGithubSession();
  if (!s) throw new GithubAuthRequired();
  return s;
}

// Common helper: call the GitHub API as the logged-in user. Throws on 4xx/5xx.
export async function githubFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const session = requireGithubSession();
  return fetch(`https://api.github.com${path}`, {
    ...init,
    headers: {
      accept: "application/vnd.github+json",
      "x-github-api-version": "2022-11-28",
      ...(init.headers ?? {}),
      authorization: `Bearer ${session.token}`,
    },
  });
}
