import { runChecks } from "@/lib/health";

// Every check does live I/O against an external service, so the response must
// never be prerendered or cached.
export const dynamic = "force-dynamic";

export async function GET() {
  const checks = await runChecks();
  const ok = checks.every((c) => c.status === "ok");

  return Response.json(
    { ok, checks },
    {
      status: ok ? 200 : 503,
      headers: { "cache-control": "no-store" },
    },
  );
}
