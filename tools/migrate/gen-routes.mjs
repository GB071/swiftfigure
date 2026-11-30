// Migration helper: create one route file per tool, plus a placeholder
// calculator for any tool not ported yet. Never overwrites an existing file.
//   node tools/migrate/gen-routes.mjs
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const src = fs.readFileSync(path.join(ROOT, "src/site/tools.ts"), "utf8");
const ids = [...src.matchAll(/"id": "([a-z]+\/[a-z0-9-]+)"/g)].map((m) => m[1]);

let routes = 0;
let placeholders = 0;
for (const id of ids) {
  const route = path.join(ROOT, "src/app", id, "page.tsx");
  if (!fs.existsSync(route)) {
    fs.mkdirSync(path.dirname(route), { recursive: true });
    fs.writeFileSync(
      route,
      `import Calculator from "@/calculators/${id}";
import content from "@/content/${id}";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "${id}";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
`,
    );
    routes++;
  }
  const calc = path.join(ROOT, "src/calculators", id + ".tsx");
  if (!fs.existsSync(calc)) {
    fs.mkdirSync(path.dirname(calc), { recursive: true });
    fs.writeFileSync(
      calc,
      `// PLACEHOLDER: not ported yet. Source: the static page listed for this id in tools/migrate/legacy-map.json.
export default function Calculator() {
  return (
    <div className="calc-layout">
      <div className="calc-form">
        <p>This tool is being moved to the new site.</p>
      </div>
    </div>
  );
}
`,
    );
    placeholders++;
  }
}
console.log(`${ids.length} tools: ${routes} route(s) and ${placeholders} placeholder(s) created`);
