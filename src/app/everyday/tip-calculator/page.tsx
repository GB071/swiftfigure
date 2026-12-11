import Calculator from "@/calculators/everyday/tip-calculator";
import content from "@/content/everyday/tip-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "everyday/tip-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
