import Calculator from "@/calculators/financial/compound-interest-calculator";
import content from "@/content/financial/compound-interest-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/compound-interest-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
