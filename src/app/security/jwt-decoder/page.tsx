import Calculator from "@/calculators/security/jwt-decoder";
import content from "@/content/security/jwt-decoder";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "security/jwt-decoder";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
