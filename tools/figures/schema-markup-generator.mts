// Examples for src/content/seo/schema-markup-generator.ts.
// Run: node tools/figures/schema-markup-generator.mts
import { buildSchema, emptyForm, type SchemaType } from "../../src/formulas/schema.ts";

const make = (type: SchemaType, fields: Record<string, string>, items?: { a: string; b: string }[]) => {
  const f = emptyForm(type);
  Object.assign(f.fields, fields);
  if (items) f.items = items;
  const r = buildSchema(type, f);
  console.log(`== ${type}\n${r.script}\nerrors ${JSON.stringify(r.errors)} warnings ${JSON.stringify(r.warnings)}\n`);
};
make("FAQPage", {}, [
  { a: "Do you ship to the UK?", b: "Yes. UK orders usually arrive in 2 to 4 business days." },
  { a: "Can I return an item?", b: "You can return unused items within 30 days." },
]);
make("Product", { name: "Trail Running Shoe", brand: "Example Outdoors", price: "89.99", currency: "USD", availability: "InStock" });
make("BreadcrumbList", {}, [
  { a: "Home", b: "https://www.example.com/" },
  { a: "Guides", b: "https://www.example.com/guides/" },
  { a: "Wet-weather shoes", b: "" },
]);
make("LocalBusiness", { name: "Corner Coffee", subtype: "CafeOrCoffeeShop", hours: "Mo-Fr 07:00-18:00\nSa,Su 08:00-16:00", locality: "Springfield" });
make("Article", { headline: "Use </script> safely" });
make("Article", { headline: "" });
