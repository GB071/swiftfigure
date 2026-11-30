import Calculator from "@/calculators/business/tip-calculator";
import content from "@/content/business/tip-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "business/tip-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
