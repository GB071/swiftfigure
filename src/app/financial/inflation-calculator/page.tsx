import Calculator from "@/calculators/financial/inflation-calculator";
import content from "@/content/financial/inflation-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/inflation-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
