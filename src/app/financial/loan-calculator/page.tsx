import Calculator from "@/calculators/financial/loan-calculator";
import content from "@/content/financial/loan-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/loan-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
