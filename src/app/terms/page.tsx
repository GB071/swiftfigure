import type { Metadata } from "next";
import { description, html, title } from "@/content/info/terms";
import { socialMeta } from "@/site/seo";
import { SITE } from "@/site/config";

export const metadata: Metadata = {
  title: { absolute: `Terms of Use - ${SITE.name} Calculators and Tools` },
  description,
  alternates: { canonical: "/terms" },
  ...socialMeta({ title: `Terms of Use - ${SITE.name} Calculators and Tools`, description: description, path: "/terms" }),
};

export default function Page() {
  return <main dangerouslySetInnerHTML={{ __html: html }} />;
}
