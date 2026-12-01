import Calculator from "@/calculators/financial/401k-calculator";
import content from "@/content/financial/401k-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/401k-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
