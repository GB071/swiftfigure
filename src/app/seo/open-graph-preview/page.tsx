import Calculator from "@/calculators/seo/open-graph-preview";
import content from "@/content/seo/open-graph-preview";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "seo/open-graph-preview";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
