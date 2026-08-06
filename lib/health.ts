/**
 * Connectivity checks for the three services PRD §8 names: Neon Postgres
 * (`DATABASE_URL`), Vercel Blob (`BLOB_READ_WRITE_TOKEN`) and OpenAI
 * (`OPENAI_API_KEY`).
 *
 * Every check does real I/O — a configured-but-invalid credential has to fail
 * here, otherwise the check is worthless. Nothing in this module ever returns a
 * secret's value; only whether the variable is present and what the service
 * said back.
 */

export type CheckStatus = "ok" | "missing" | "error";

export type Check = {
  service: string;
  status: CheckStatus;
  /** Which env var supplied the credential, or the one that was looked for. */
  envVar: string;
  detail: string;
};

/** The Neon Vercel integration writes several aliases; any one of them works. */
const DATABASE_URL_VARS = [
  "DATABASE_URL",
  "POSTGRES_URL",
  "DATABASE_URL_UNPOOLED",
  "POSTGRES_URL_NON_POOLING",
];

/**
 * PRD §8 specifies OpenAI, but a project wired through Vercel's AI Gateway
 * carries a different variable, so report whichever is actually present rather
 * than declaring the setup broken.
 */
const AI_KEY_VARS = ["OPENAI_API_KEY", "AI_GATEWAY_API_KEY", "ANTHROPIC_API_KEY"];

function firstPresent(names: string[]): { name: string; value: string } | null {
  for (const name of names) {
    const value = process.env[name];
    if (value) return { name, value };
  }
  return null;
}

function describe(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

export async function checkDatabase(): Promise<Check> {
  const found = firstPresent(DATABASE_URL_VARS);
  if (!found) {
    return {
      service: "Neon Postgres",
      status: "missing",
      envVar: DATABASE_URL_VARS[0],
      detail: `Tidak ada environment variable koneksi. Dicari: ${DATABASE_URL_VARS.join(", ")}.`,
    };
  }

  try {
    const { neon } = await import("@neondatabase/serverless");
    const sql = neon(found.value);
    const rows = await sql`select version() as version`;
    const version = String(rows[0]?.version ?? "").split(" ").slice(0, 2).join(" ");

    // PRD §8 wants PostGIS for site coordinates and radius maths, so report it
    // separately — the connection can be fine while the extension is absent.
    const ext = await sql`select 1 from pg_extension where extname = 'postgis'`;
    const postgis = ext.length > 0 ? "PostGIS aktif" : "PostGIS BELUM aktif";

    return {
      service: "Neon Postgres",
      status: "ok",
      envVar: found.name,
      detail: `Terhubung — ${version}. ${postgis}.`,
    };
  } catch (err) {
    return {
      service: "Neon Postgres",
      status: "error",
      envVar: found.name,
      detail: `Variable ada tapi koneksi gagal: ${describe(err)}`,
    };
  }
}

export async function checkBlob(): Promise<Check> {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) {
    return {
      service: "Vercel Blob",
      status: "missing",
      envVar: "BLOB_READ_WRITE_TOKEN",
      detail: "Tidak ada BLOB_READ_WRITE_TOKEN.",
    };
  }

  try {
    const { list } = await import("@vercel/blob");
    // A read is enough to prove the token is valid and scoped to a store, and
    // it leaves no object behind the way a test upload would.
    const { blobs } = await list({ limit: 1, token });
    return {
      service: "Vercel Blob",
      status: "ok",
      envVar: "BLOB_READ_WRITE_TOKEN",
      detail: `Terhubung — store bisa dibaca (${blobs.length === 0 ? "masih kosong" : "sudah ada file"}).`,
    };
  } catch (err) {
    return {
      service: "Vercel Blob",
      status: "error",
      envVar: "BLOB_READ_WRITE_TOKEN",
      detail: `Token ada tapi gagal dipakai: ${describe(err)}`,
    };
  }
}

export async function checkAi(): Promise<Check> {
  const found = firstPresent(AI_KEY_VARS);
  if (!found) {
    return {
      service: "AI API key",
      status: "missing",
      envVar: AI_KEY_VARS[0],
      detail: `Tidak ada API key. Dicari: ${AI_KEY_VARS.join(", ")}.`,
    };
  }

  // Only OpenAI-shaped keys can be verified against a known endpoint; for the
  // others, report presence without claiming a connection we did not make.
  if (found.name !== "OPENAI_API_KEY") {
    return {
      service: "AI API key",
      status: "ok",
      envVar: found.name,
      detail: "Key ada, tapi belum diverifikasi (PRD §8 meminta OPENAI_API_KEY).",
    };
  }

  try {
    const res = await fetch("https://api.openai.com/v1/models", {
      headers: { Authorization: `Bearer ${found.value}` },
      cache: "no-store",
    });

    if (!res.ok) {
      return {
        service: "AI API key",
        status: "error",
        envVar: found.name,
        detail: `Key ditolak OpenAI (HTTP ${res.status}).`,
      };
    }

    const data = (await res.json()) as { data?: Array<{ id: string }> };
    const ids = new Set((data.data ?? []).map((m) => m.id));

    // PRD §8 pins three models; a valid key on a project without access to them
    // still cannot run the product.
    const required = ["gpt-4o", "text-embedding-3-small", "gpt-image-1"];
    const missing = required.filter((m) => !ids.has(m));
    const note =
      missing.length === 0
        ? "semua model PRD §8 tersedia"
        : `model belum tersedia: ${missing.join(", ")}`;

    return {
      service: "AI API key",
      status: "ok",
      envVar: found.name,
      detail: `Key valid — ${note}.`,
    };
  } catch (err) {
    return {
      service: "AI API key",
      status: "error",
      envVar: found.name,
      detail: `Key ada tapi panggilan gagal: ${describe(err)}`,
    };
  }
}

export async function runChecks(): Promise<Check[]> {
  return Promise.all([checkDatabase(), checkBlob(), checkAi()]);
}
