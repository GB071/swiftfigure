import Calculator from "@/calculators/developer/xml-formatter";
import content from "@/content/developer/xml-formatter";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "developer/xml-formatter";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
