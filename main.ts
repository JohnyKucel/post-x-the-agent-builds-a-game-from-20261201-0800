import { copyFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

// Copy POST.json (the X post address) from the repo into the grader's output dir.
// Stdlib only, no network, deterministic: the same input bytes come out.
const botDir = resolve(process.env.MAKEFUN_BOT_DIR ?? ".");
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));
console.log(`POST.json -> ${join(outDir, "POST.json")}`);
