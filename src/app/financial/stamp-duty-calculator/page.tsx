import Calculator from "@/calculators/financial/stamp-duty-calculator";
import content from "@/content/financial/stamp-duty-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/stamp-duty-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
