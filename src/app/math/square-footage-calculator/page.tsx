import Calculator from "@/calculators/math/square-footage-calculator";
import content from "@/content/math/square-footage-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "math/square-footage-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
