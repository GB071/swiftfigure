import Calculator from "@/calculators/financial/mutual-fund-calculator";
import content from "@/content/financial/mutual-fund-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/mutual-fund-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
