import Calculator from "@/calculators/financial/credit-card-payoff-calculator";
import content from "@/content/financial/credit-card-payoff-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/credit-card-payoff-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
