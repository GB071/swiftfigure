import Calculator from "@/calculators/health/bmi-calculator";
import content from "@/content/health/bmi-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "health/bmi-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
