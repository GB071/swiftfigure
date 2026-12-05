import Calculator from "@/calculators/business/pay-raise-calculator";
import content from "@/content/business/pay-raise-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "business/pay-raise-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
