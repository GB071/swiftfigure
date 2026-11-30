import Calculator from "@/calculators/seo/serp-preview";
import content from "@/content/seo/serp-preview";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "seo/serp-preview";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
