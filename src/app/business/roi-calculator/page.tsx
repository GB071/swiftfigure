import Calculator from "@/calculators/business/roi-calculator";
import content from "@/content/business/roi-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "business/roi-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
