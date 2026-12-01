import Calculator from "@/calculators/financial/paycheck-calculator";
import content from "@/content/financial/paycheck-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/paycheck-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
