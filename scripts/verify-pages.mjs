import { access, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { portfolioPaths } from "./pages-config.mjs";

const output = "dist/client";
for (const path of portfolioPaths) {
  await access(join(output, path.slice(1), "index.html"));
}
await writeFile(join(output, ".nojekyll"), "");
console.log(`Verified ${portfolioPaths.length} static portfolio pages in ${output}.`);
