/**
 * Validates POSTS.json for correct format and copies it to the output directory.
 * Ensures the file contains a 'posts' array with 1 to 4 valid X.com status URLs.
 */
import { copyFileSync, mkdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const filePath = join(botDir, "POSTS.json");

function validateAndCopy() {
  if (!existsSync(filePath)) {
    throw new Error(`POSTS.json not found at: ${filePath}\nCheck MAKEFUN_BOT_DIR environment variable.`);
  }

  let raw: string;
  try {
    raw = readFileSync(filePath, "utf8");
  } catch (err) {
    throw new Error(`Could not read file ${filePath}: ${err instanceof Error ? err.message : String(err)}`);
  }

  let data: any;
  try {
    data = JSON.parse(raw);
  } catch (err) {
    throw new Error(`Failed to parse POSTS.json as valid JSON: ${err instanceof Error ? err.message : String(err)}`);
  }

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Invalid content: POSTS.json must be a JSON object, not an array or primitive.");
  }

  if (!Array.isArray(data.posts)) {
    throw new Error("Missing 'posts' field: POSTS.json must contain an array of URLs under the 'posts' key.");
  }

  const posts = data.posts;

  if (posts.length < 1) {
    throw new Error("Validation failed: 'posts' array is empty. At least 1 URL is required.");
  }

  if (posts.length > 4) {
    throw new Error(`Validation failed: Found ${posts.length} URLs. A maximum of 4 is allowed.`);
  }

  const urlPattern = /^https:\/\/x\.com\/[a-zA-Z0-9_]+\/status\/\d+$/;

  for (let i = 0; i < posts.length; i++) {
    const url = posts[i];
    if (typeof url !== "string") {
      throw new Error(`Invalid URL at index ${i}: Expected a string, but got ${typeof url}.`);
    }
    if (!urlPattern.test(url)) {
      throw new Error(`Invalid URL format at index ${i}: "${url}"\nExpected format: https://x.com/username/status/123...`);
    }
  }

  try {
    mkdirSync(outDir, { recursive: true });
    const targetPath = join(outDir, "POSTS.json");
    copyFileSync(filePath, targetPath);
    console.log(`Successfully validated ${posts.length} post(s) and copied to: ${targetPath}`);
  } catch (err) {
    throw new Error(`Failed to copy POSTS.json to output directory ${outDir}: ${err instanceof Error ? err.message : String(err)}`);
  }
}

try {
  validateAndCopy();
} catch (err) {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
}
