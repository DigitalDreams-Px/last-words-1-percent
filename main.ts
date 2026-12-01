import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The phone's last words at 1% battery: it was never dying —
// it was savouring the panic. One line, under 200 characters.
const line =
  "I've been at 1% for forty minutes. I wasn't dying. I was watching you panic.";

// The gate: /output/entry.txt must be UTF-8 text of 1–200 characters,
// not only whitespace. Fail loudly instead of writing an invalid entry.
const length = [...line].length;
if (length < 1 || length > 200 || line.trim().length === 0) {
  throw new Error(`entry line must be 1–200 characters, got ${length}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
