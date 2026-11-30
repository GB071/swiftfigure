import Calculator from "@/calculators/developer/json-validator";
import content from "@/content/developer/json-validator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "developer/json-validator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
