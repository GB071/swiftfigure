import Calculator from "@/calculators/health/ideal-weight-calculator";
import content from "@/content/health/ideal-weight-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "health/ideal-weight-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
