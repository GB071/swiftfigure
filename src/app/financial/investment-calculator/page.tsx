import Calculator from "@/calculators/financial/investment-calculator";
import content from "@/content/financial/investment-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/investment-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
