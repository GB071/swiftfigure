import Calculator from "@/calculators/security/hash-generator";
import content from "@/content/security/hash-generator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "security/hash-generator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
