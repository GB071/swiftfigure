import Calculator from "@/calculators/math/volume-calculator";
import content from "@/content/math/volume-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "math/volume-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
