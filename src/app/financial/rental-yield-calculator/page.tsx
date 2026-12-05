import Calculator from "@/calculators/financial/rental-yield-calculator";
import content from "@/content/financial/rental-yield-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/rental-yield-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
