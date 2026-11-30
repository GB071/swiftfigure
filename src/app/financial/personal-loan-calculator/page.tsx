import Calculator from "@/calculators/financial/personal-loan-calculator";
import content from "@/content/financial/personal-loan-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/personal-loan-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
