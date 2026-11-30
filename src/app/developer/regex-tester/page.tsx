import Calculator from "@/calculators/developer/regex-tester";
import content from "@/content/developer/regex-tester";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "developer/regex-tester";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
