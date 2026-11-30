import Calculator from "@/calculators/security/uuid-generator";
import content from "@/content/security/uuid-generator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "security/uuid-generator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
