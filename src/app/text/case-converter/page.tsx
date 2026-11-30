import Calculator from "@/calculators/text/case-converter";
import content from "@/content/text/case-converter";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "text/case-converter";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
