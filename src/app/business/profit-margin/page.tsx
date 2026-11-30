import Calculator from "@/calculators/business/profit-margin";
import content from "@/content/business/profit-margin";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "business/profit-margin";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
