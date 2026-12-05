import Calculator from "@/calculators/financial/cagr-calculator";
import content from "@/content/financial/cagr-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/cagr-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
