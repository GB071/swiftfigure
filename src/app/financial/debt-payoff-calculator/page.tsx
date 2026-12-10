import Calculator from "@/calculators/financial/debt-payoff-calculator";
import content from "@/content/financial/debt-payoff-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/debt-payoff-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
