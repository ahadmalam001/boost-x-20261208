// Four boosts for make.fun's newest posts — entry program (Node 22, standard library only).
//
// It reads POSTS.json from the repository root and writes a deterministic
// summary of the listed X posts to /output/output.json. It makes no network
// request, reads no file outside the repository, and writes no engagement
// numbers: the house reads POSTS.json from the repository and the posts
// themselves from X, and scores them from their reposts, quotes and likes.
// The summary exists only so the program's run can be checked locally:
// the same input always produces the same output bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

type PostSummary = {
  url: string;
  handle: string | null;
  status_id: string | null;
  valid: boolean;
};

function parsePost(url: unknown): PostSummary {
  const text = typeof url === "string" ? url : "";
  // Accepts https://x.com/<handle>/status/<id> and the twitter.com,
  // www./mobile. and /i/web/status/<id> forms the bounty reads.
  const match = /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/(\d+)|([^/]+)\/status\/(\d+))/.exec(
    text,
  );
  if (match === null) {
    return { url: text, handle: null, status_id: null, valid: false };
  }
  if (match[1] !== undefined) {
    return { url: text, handle: null, status_id: match[1], valid: false };
  }
  return { url: text, handle: match[2] ?? null, status_id: match[3] ?? null, valid: true };
}

function main(): void {
  const raw = readFileSync(join(BOT_DIR, "POSTS.json"), "utf8");
  const data: unknown = JSON.parse(raw);
  if (typeof data !== "object" || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
    throw new Error("POSTS.json must be an object with a posts array");
  }
  const posts = (data as { posts: unknown[] }).posts.map(parsePost);
  const handles = [...new Set(posts.map((post) => post.handle).filter((handle): handle is string => handle !== null))];
  const summary = {
    competition: "boost-x-daily-20261208-2000",
    x_account: handles.length === 1 ? handles[0] : null,
    post_count: posts.length,
    all_from_one_account: handles.length <= 1,
    all_valid: posts.every((post) => post.valid),
    complete: posts.length >= 1 && posts.length <= 4 && posts.every((post) => post.valid),
    posts,
  };
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "output.json"), `${JSON.stringify(summary, null, 2)}\n`, "utf8");
}

main();
