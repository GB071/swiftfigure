import type { Metadata } from "next";
import { description, html, title } from "@/content/info/privacy";
import { SITE } from "@/site/config";

export const metadata: Metadata = {
  title: { absolute: `${title} - ${SITE.name}` },
  description,
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return <main dangerouslySetInnerHTML={{ __html: html }} />;
}
