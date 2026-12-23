import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { env, exit } from 'node:process';

/**
 * Validated Entry Point for make.fun Boost X
 * Validates POSTS.json structure and URL format before copying.
 */

const botDir = env.MAKEFUN_BOT_DIR || '.';
const outputDir = env.MAKEFUN_OUTPUT_DIR || 'out';

const sourcePath = join(botDir, 'POSTS.json');
const targetPath = join(outputDir, 'POSTS.json');

const X_URL_PATTERN = /^https:\/\/x\.com\/[a-zA-Z0-9_]+\/status\/\d+$/;

function validateAndCopy() {
  try {
    // 1. Read and parse POSTS.json
    const rawContent = readFileSync(sourcePath, 'utf-8');
    const data = JSON.parse(rawContent);

    // 2. Validate "posts-object" format
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('POSTS.json must be a JSON object.');
    }

    const posts = data.posts;
    if (!Array.isArray(posts)) {
      throw new Error('POSTS.json must contain a "posts" array.');
    }

    // 3. Validate URL count (1 to 4)
    if (posts.length === 0) {
      throw new Error('POSTS.json must contain at least 1 URL.');
    }
    if (posts.length > 4) {
      throw new Error(`POSTS.json contains ${posts.length} URLs, but a maximum of 4 is allowed.`);
    }

    // 4. Validate each URL format
    for (const [index, url] of posts.entries()) {
      if (typeof url !== 'string' || !X_URL_PATTERN.test(url)) {
        throw new Error(`Invalid URL at index ${index}: "${url}". Must match https://x.com/<handle>/status/<digits>`);
      }
    }

    // 5. Ensure output directory exists and copy
    mkdirSync(outputDir, { recursive: true });
    copyFileSync(sourcePath, targetPath);

    console.log(`Validated ${posts.length} URLs. Copied ${sourcePath} to ${targetPath}`);
  } catch (error) {
    console.error(`Validation Failed: ${error instanceof Error ? error.message : String(error)}`);
    exit(1);
  }
}

validateAndCopy();
