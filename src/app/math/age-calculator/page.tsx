import Calculator from "@/calculators/math/age-calculator";
import content from "@/content/math/age-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "math/age-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
