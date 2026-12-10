import Calculator from "@/calculators/business/break-even-calculator";
import content from "@/content/business/break-even-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "business/break-even-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
