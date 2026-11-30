// Figures for src/content/text/remove-duplicate-lines.ts.
// Run: node tools/figures/remove-duplicate-lines.mts
// Uses the same function as the tool component.
import { removeDuplicateLines, DEDUPE_DEFAULTS } from "../../src/formulas/text-lines.ts";

const show = (label: string, text: string, opts = {}) => {
  const r = removeDuplicateLines(text, { ...DEDUPE_DEFAULTS, ...opts });
  console.log(`-- ${label} ${JSON.stringify(opts)}`);
  console.log(JSON.stringify(r.output.split("\n")), `before=${r.before} after=${r.after} removed=${r.removed} repeated=${r.repeated}`);
};

const list = "apple\nbanana\nApple\ncherry\nbanana\n  cherry\ndate";
console.log("== Sample list:", JSON.stringify(list.split("\n")));
show("defaults (case-sensitive, trim on, keep first)", list);
show("ignore case", list, { caseInsensitive: true });
show("no trim", list, { trim: false });
show("ignore case, keep last", list, { caseInsensitive: true, keep: "last" });

const emails = "ana@example.com\nben@example.com\nANA@example.com\ncara@example.com\nben@example.com \nana@example.com";
console.log("\n== Email list:", JSON.stringify(emails.split("\n")));
show("defaults", emails);
show("ignore case", emails, { caseInsensitive: true });

const para = "Intro\n\nPoint A\n\nPoint A\n\nEnd";
console.log("\n== Blank lines:", JSON.stringify(para.split("\n")));
show("defaults", para);
show("keep all blank lines", para, { ignoreEmpty: true });

const log = "08:00 start\n08:01 ping\n08:02 ping\n08:01 ping\n08:03 stop";
console.log("\n== Log:", JSON.stringify(log.split("\n")));
show("defaults", log);
