import type { Metadata } from "next";
import { description, html, title } from "@/content/info/terms";
import { socialMeta } from "@/site/seo";
import { SITE } from "@/site/config";

export const metadata: Metadata = {
  title: { absolute: `${title} - ${SITE.name}` },
  description,
  alternates: { canonical: "/terms" },
  ...socialMeta({ title: `${title} - ${SITE.name}`, description: description, path: "/terms" }),
};

export default function Page() {
  return <main dangerouslySetInnerHTML={{ __html: html }} />;
}
