import Calculator from "@/calculators/seo/schema-markup-generator";
import content from "@/content/seo/schema-markup-generator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "seo/schema-markup-generator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
