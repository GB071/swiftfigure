import Calculator from "@/calculators/business/overtime-calculator";
import content from "@/content/business/overtime-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "business/overtime-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
