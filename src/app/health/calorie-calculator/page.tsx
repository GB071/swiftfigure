import Calculator from "@/calculators/health/calorie-calculator";
import content from "@/content/health/calorie-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "health/calorie-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
