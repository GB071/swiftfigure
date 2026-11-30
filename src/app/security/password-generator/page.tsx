import Calculator from "@/calculators/security/password-generator";
import content from "@/content/security/password-generator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "security/password-generator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
