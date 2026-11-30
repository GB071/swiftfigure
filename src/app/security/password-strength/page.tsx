import Calculator from "@/calculators/security/password-strength";
import content from "@/content/security/password-strength";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "security/password-strength";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
