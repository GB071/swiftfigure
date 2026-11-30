import Calculator from "@/calculators/security/base64";
import content from "@/content/security/base64";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "security/base64";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
