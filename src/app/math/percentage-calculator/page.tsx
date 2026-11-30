import Calculator from "@/calculators/math/percentage-calculator";
import content from "@/content/math/percentage-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "math/percentage-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
