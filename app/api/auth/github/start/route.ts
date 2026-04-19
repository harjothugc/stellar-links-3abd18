import { startDeviceFlow } from "@/lib/auth/github";
import { cookies } from "next/headers";

// POST /api/auth/github/start
// Kicks off GitHub Device Flow. Returns the user-facing code + verification URL.
// Stores the device_code in a short-lived HttpOnly cookie so the poll endpoint
// can exchange it without the browser ever seeing it.
export async function POST() {
  try {
    const flow = await startDeviceFlow();
    cookies().set("moonshift.gh.dc", flow.device_code, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: flow.expires_in,
    });
    return Response.json({
      user_code: flow.user_code,
      verification_uri: flow.verification_uri,
      expires_in: flow.expires_in,
      interval: flow.interval,
    });
  } catch (e) {
    return Response.json(
      { error: (e as Error).message, code: "DEVICE_START_FAILED" },
      { status: 500 },
    );
  }
}
