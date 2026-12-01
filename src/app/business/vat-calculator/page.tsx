import Calculator from "@/calculators/business/vat-calculator";
import content from "@/content/business/vat-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "business/vat-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
