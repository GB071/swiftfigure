import Calculator from "@/calculators/financial/capital-gains-tax-calculator";
import content from "@/content/financial/capital-gains-tax-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/capital-gains-tax-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
