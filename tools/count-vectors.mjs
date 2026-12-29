#!/usr/bin/env node
// Counts the golden vectors: the top-level keys of golden.json, the hostile adv_* inputs among them, and the
// non-normative example vectors of golden-examples.json. docs/vectors.md ("The count") quotes this output.
//
//   node tools/count-vectors.mjs           print the counts
//   node tools/count-vectors.mjs --check   also fail when docs/vectors.md does not quote the current output
//
// Node 18 or newer, no dependency. It only reads the vector files.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..");
const keys = (file) => Object.keys(JSON.parse(readFileSync(join(repo, file), "utf8")));

const golden = keys("golden.json");
const hostile = golden.filter((k) => k.startsWith("adv_")).length;
const examples = keys("golden-examples.json").length;

const output = [
  `golden.json: ${golden.length} vectors, ${hostile} of them hostile adv_* inputs`,
  `golden-examples.json: ${examples} example vectors (non-normative)`,
].join("\n");
console.log(output);

if (process.argv.includes("--check")) {
  const doc = readFileSync(join(repo, "docs", "vectors.md"), "utf8");
  if (!doc.includes(output)) {
    console.error("docs/vectors.md does not quote these counts: paste the output above into its section \"The count\"");
    process.exit(1);
  }
}
