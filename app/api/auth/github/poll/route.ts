import { pollDeviceFlow, setGithubSession } from "@/lib/auth/github";
import { cookies } from "next/headers";

// POST /api/auth/github/poll
// The client calls this every `interval` seconds after /start returns.
// On success we mint the session cookie server-side and return the user info.
export async function POST() {
  const device_code = cookies().get("moonshift.gh.dc")?.value;
  if (!device_code) {
    return Response.json(
      { error: "no device flow in progress", code: "NO_DEVICE" },
      { status: 400 },
    );
  }
  const result = await pollDeviceFlow(device_code);
  switch (result.status) {
    case "pending":
      return Response.json({ status: "pending" });
    case "slow_down":
      return Response.json({ status: "slow_down", interval: result.interval });
    case "expired":
      cookies().delete("moonshift.gh.dc");
      return Response.json({ status: "expired" });
    case "denied":
      cookies().delete("moonshift.gh.dc");
      return Response.json({ status: "denied" });
    case "ok": {
      const session = await setGithubSession(result.token, result.scopes);
      cookies().delete("moonshift.gh.dc");
      return Response.json({
        status: "ok",
        user: { login: session.login, id: session.id, avatar: session.avatar },
        scopes: session.scopes,
      });
    }
  }
}
