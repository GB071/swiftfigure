import Calculator from "@/calculators/security/pin-generator";
import content from "@/content/security/pin-generator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "security/pin-generator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
