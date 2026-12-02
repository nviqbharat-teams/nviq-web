// Fails the build when a TODO(owner) placeholder could render on a page.
//
// Placeholders for facts only the owner can supply (profile URLs, certificate numbers...)
// live as `null` values with a `// TODO(owner): ...` comment, and the page hides the block
// while the value is null. A "TODO(owner)" anywhere but a comment means it could be shown.
// Runs before `next build` (npm "prebuild"); plain Node, no dependencies.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../src", import.meta.url).pathname;
const hits = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|jsx?|mdx?|json)$/.test(name)) {
      readFileSync(p, "utf8")
        .split("\n")
        .forEach((line, i) => {
          if (!line.includes("TODO(owner)")) return;
          const t = line.trim();
          const comment = t.startsWith("//") || t.startsWith("*") || t.startsWith("/*") || /\s\/\/\s*TODO\(owner\)/.test(line);
          if (!comment) hits.push(`${p.replace(root, "src")}:${i + 1}: ${t}`);
        });
    }
  }
}

walk(root);
if (hits.length) {
  console.error(`TODO(owner) placeholder outside a comment (it could render on a page):\n${hits.join("\n")}`);
  process.exit(1);
}
console.log("check-placeholders: OK (TODO(owner) only in comments)");
