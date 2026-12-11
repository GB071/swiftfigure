import Calculator from "@/calculators/seo/meta-tag-generator";
import content from "@/content/seo/meta-tag-generator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "seo/meta-tag-generator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
