import Calculator from "@/calculators/business/business-loan-calculator";
import content from "@/content/business/business-loan-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "business/business-loan-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
