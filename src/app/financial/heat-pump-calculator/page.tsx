import Calculator from "@/calculators/financial/heat-pump-calculator";
import content from "@/content/financial/heat-pump-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/heat-pump-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
