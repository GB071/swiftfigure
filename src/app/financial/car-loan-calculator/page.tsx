import Calculator from "@/calculators/financial/car-loan-calculator";
import content from "@/content/financial/car-loan-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/car-loan-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
