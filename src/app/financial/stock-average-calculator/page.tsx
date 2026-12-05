import Calculator from "@/calculators/financial/stock-average-calculator";
import content from "@/content/financial/stock-average-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/stock-average-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
