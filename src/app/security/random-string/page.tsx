import Calculator from "@/calculators/security/random-string";
import content from "@/content/security/random-string";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "security/random-string";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
