import Calculator from "@/calculators/financial/pay-raise-calculator";
import content from "@/content/financial/pay-raise-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/pay-raise-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
