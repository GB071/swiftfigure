import Calculator from "@/calculators/developer/json-formatter";
import content from "@/content/developer/json-formatter";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "developer/json-formatter";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
