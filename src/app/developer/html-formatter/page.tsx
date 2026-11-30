import Calculator from "@/calculators/developer/html-formatter";
import content from "@/content/developer/html-formatter";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "developer/html-formatter";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
