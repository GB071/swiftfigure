import Calculator from "@/calculators/financial/overtime-calculator";
import content from "@/content/financial/overtime-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/overtime-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
