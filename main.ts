import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const filePath = join(botDir, "POSTS.json");
const raw = readFileSync(filePath, "utf8");
const data = JSON.parse(raw);

if (!data || typeof data !== "object" || !Array.isArray(data.posts)) {
  throw new Error("Invalid format: POSTS.json must be an object with a 'posts' array.");
}

const posts = data.posts;

if (posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must contain between 1 and 4 URLs.");
}

const urlPattern = /^https:\/\/x\.com\/[a-zA-Z0-9_]+\/status\/\d+$/;

for (const url of posts) {
  if (typeof url !== "string" || !urlPattern.test(url)) {
    throw new Error(`Invalid URL format: ${url}`);
  }
}

mkdirSync(outDir, { recursive: true });
copyFileSync(filePath, join(outDir, "POSTS.json"));

console.log(`Validated ${posts.length} URL(s).`);
