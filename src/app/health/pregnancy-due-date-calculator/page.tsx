import Calculator from "@/calculators/health/pregnancy-due-date-calculator";
import content from "@/content/health/pregnancy-due-date-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "health/pregnancy-due-date-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
