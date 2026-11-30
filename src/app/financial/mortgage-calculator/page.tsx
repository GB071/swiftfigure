import Calculator from "@/calculators/financial/mortgage-calculator";
import content from "@/content/financial/mortgage-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/mortgage-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
