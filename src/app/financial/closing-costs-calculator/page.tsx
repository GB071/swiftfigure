import Calculator from "@/calculators/financial/closing-costs-calculator";
import content from "@/content/financial/closing-costs-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/closing-costs-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
