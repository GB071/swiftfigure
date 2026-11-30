import Calculator from "@/calculators/math/area-calculator";
import content from "@/content/math/area-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "math/area-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
