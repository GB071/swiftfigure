import Calculator from "@/calculators/math/scientific-calculator";
import content from "@/content/math/scientific-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "math/scientific-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
