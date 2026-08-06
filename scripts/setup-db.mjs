/**
 * Menjalankan db/schema.sql ke database Neon: mengaktifkan PostGIS dan membuat
 * tabel inti PRD §8. Idempotent — aman diulang.
 *
 *   npx vercel env pull .env.local     # ambil DATABASE_URL dari Vercel
 *   node --env-file=.env.local scripts/setup-db.mjs
 */
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { Client, neonConfig } from "@neondatabase/serverless";

const url =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.DATABASE_URL_UNPOOLED;

if (!url) {
  console.error(
    "DATABASE_URL tidak ditemukan.\n" +
      "Jalankan `npx vercel env pull .env.local` dulu, lalu ulangi dengan\n" +
      "`node --env-file=.env.local scripts/setup-db.mjs`.",
  );
  process.exit(1);
}

// Client berjalan di atas WebSocket. Node 22+ sudah punya WebSocket global;
// versi lama tidak, dan gagal dengan pesan yang tidak jelas kalau dibiarkan.
if (typeof globalThis.WebSocket === "undefined") {
  console.error(
    `Node ${process.versions.node} belum punya WebSocket bawaan. ` +
      "Pakai Node 22 atau lebih baru untuk menjalankan skrip ini.",
  );
  process.exit(1);
}
neonConfig.webSocketConstructor = globalThis.WebSocket;

const schemaPath = fileURLToPath(new URL("../db/schema.sql", import.meta.url));
const client = new Client({ connectionString: url });

try {
  const schema = await readFile(schemaPath, "utf8");
  await client.connect();

  // Dikirim sebagai satu query tanpa parameter, sehingga memakai simple query
  // protocol — satu-satunya jalur yang menerima banyak statement sekaligus.
  // Driver fetch (`neon()`) tidak bisa: ia hanya mengirim satu statement.
  await client.query(schema);

  const { rows } = await client.query(
    "select exists (select 1 from pg_extension where extname = 'postgis') as postgis",
  );
  console.log(
    rows[0].postgis
      ? "Selesai — PostGIS aktif dan tabel inti sudah dibuat."
      : "Tabel dibuat, tapi PostGIS gagal aktif. Cek hak akses di Neon.",
  );
} catch (err) {
  console.error(`Gagal menyiapkan database: ${err.message}`);
  process.exitCode = 1;
} finally {
  await client.end();
}
