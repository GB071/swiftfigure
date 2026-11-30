import Calculator from "@/calculators/financial/savings-calculator";
import content from "@/content/financial/savings-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/savings-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
