import Calculator from "@/calculators/construction/square-footage-calculator";
import content from "@/content/construction/square-footage-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "construction/square-footage-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
