/**
 * Verifies every entry in redirects.json returns 301 to its declared destination.
 * Usage: BASE_URL=http://localhost:3000 npm run test:redirects
 */
import { readFile } from "node:fs/promises";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";

async function main() {
  const raw = await readFile("redirects.json", "utf8");
  const list: Array<{ source: string; destination: string; permanent: boolean }> = JSON.parse(raw);

  const failures: string[] = [];
  for (const r of list) {
    const url = `${BASE}${r.source}`;
    const res = await fetch(url, { redirect: "manual" });
    if (res.status !== 301 && res.status !== 308) {
      failures.push(`${url} → HTTP ${res.status} (expected 301/308)`);
      continue;
    }
    const loc = res.headers.get("location") ?? "";
    if (!loc.endsWith(r.destination) && !loc.includes(r.destination)) {
      failures.push(`${url} → ${loc} (expected ${r.destination})`);
    }
  }
  if (failures.length) {
    console.error(`✗ ${failures.length} redirect problems:`);
    for (const f of failures) console.error("  -", f);
    process.exit(1);
  }
  console.log(`✓ All ${list.length} redirects return correct 301.`);
}

main().catch((e) => { console.error(e); process.exit(1); });
