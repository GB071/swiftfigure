import Calculator from "@/calculators/everyday/discount-calculator";
import content from "@/content/everyday/discount-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "everyday/discount-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
