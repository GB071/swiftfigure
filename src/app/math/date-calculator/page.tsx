import Calculator from "@/calculators/math/date-calculator";
import content from "@/content/math/date-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "math/date-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
