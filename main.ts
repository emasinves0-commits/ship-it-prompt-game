// SHIP IT! — entry program for the make.fun post-x bounty.
// The post on X is the entry; this program's one job is to hand the house
// POST.json (the post's address) in the output directory, unchanged.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");
const src = join(here, "POST.json");
const dst = join(outDir, "POST.json");

function looksLikeXPost(url: unknown): boolean {
  if (typeof url !== "string") return false;
  const m = url.match(
    /^https?:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15}|i\/web)\/status\/(\d+)/
  );
  return m !== null;
}

function main(): void {
  if (!existsSync(src)) {
    console.error("POST.json missing beside main.ts — nothing to hand in");
    process.exitCode = 1;
    return;
  }
  mkdirSync(outDir, { recursive: true });
  copyFileSync(src, dst);

  // Report what was handed in; the house reads the post itself, so a
  // malformed file is flagged here in the log but still delivered.
  let note = "unreadable";
  try {
    const parsed: unknown = JSON.parse(readFileSync(src, "utf8"));
    if (parsed && typeof parsed === "object" && "url" in parsed) {
      const url = (parsed as { url: unknown }).url;
      note = looksLikeXPost(url) ? `ok ${String(url)}` : `suspicious url ${String(url)}`;
    } else {
      note = "no url field";
    }
  } catch {
    note = "not JSON";
  }
  console.log(`POST.json -> ${dst} (${note})`);
}

main();
