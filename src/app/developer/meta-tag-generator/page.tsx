import Calculator from "@/calculators/developer/meta-tag-generator";
import content from "@/content/developer/meta-tag-generator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "developer/meta-tag-generator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
