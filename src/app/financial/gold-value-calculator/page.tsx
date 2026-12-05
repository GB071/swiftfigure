import Calculator from "@/calculators/financial/gold-value-calculator";
import content from "@/content/financial/gold-value-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/gold-value-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
