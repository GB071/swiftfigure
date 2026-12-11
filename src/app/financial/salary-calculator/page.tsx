import Calculator from "@/calculators/financial/salary-calculator";
import content from "@/content/financial/salary-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/salary-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
