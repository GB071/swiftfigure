import Calculator from "@/calculators/financial/cd-calculator";
import content from "@/content/financial/cd-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/cd-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
