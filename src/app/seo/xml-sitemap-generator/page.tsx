import Calculator from "@/calculators/seo/xml-sitemap-generator";
import content from "@/content/seo/xml-sitemap-generator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "seo/xml-sitemap-generator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
