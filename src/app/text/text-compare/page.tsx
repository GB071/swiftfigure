import Calculator from "@/calculators/text/text-compare";
import content from "@/content/text/text-compare";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "text/text-compare";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
