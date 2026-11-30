import Calculator from "@/calculators/business/salary-calculator";
import content from "@/content/business/salary-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "business/salary-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
