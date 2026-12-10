import Calculator from "@/calculators/financial/ireland-take-home-pay-calculator";
import content from "@/content/financial/ireland-take-home-pay-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/ireland-take-home-pay-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
