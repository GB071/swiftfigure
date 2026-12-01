import Calculator from "@/calculators/financial/savings-goal-calculator";
import content from "@/content/financial/savings-goal-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/savings-goal-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
