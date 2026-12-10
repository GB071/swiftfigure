import Calculator from "@/calculators/financial/solar-payback-calculator";
import content from "@/content/financial/solar-payback-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/solar-payback-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
