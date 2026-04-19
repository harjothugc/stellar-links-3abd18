import { getGithubSession, clearGithubSession } from "@/lib/auth/github";

// GET /api/auth/github/me → current session (or 401)
export async function GET() {
  const s = getGithubSession();
  if (!s) {
    return Response.json({ error: "not authenticated", code: "UNAUTHENTICATED" }, { status: 401 });
  }
  return Response.json({
    user: { login: s.login, id: s.id, avatar: s.avatar },
    scopes: s.scopes,
    issued_at: s.issued_at,
  });
}

// DELETE /api/auth/github/me → sign out
export async function DELETE() {
  clearGithubSession();
  return Response.json({ status: "ok" });
}
