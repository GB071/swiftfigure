import Calculator from "@/calculators/financial/mortgage-payoff-calculator";
import content from "@/content/financial/mortgage-payoff-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/mortgage-payoff-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
