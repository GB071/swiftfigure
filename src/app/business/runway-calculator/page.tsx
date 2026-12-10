import Calculator from "@/calculators/business/runway-calculator";
import content from "@/content/business/runway-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "business/runway-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
