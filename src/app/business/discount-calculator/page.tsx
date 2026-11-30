import Calculator from "@/calculators/business/discount-calculator";
import content from "@/content/business/discount-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "business/discount-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
