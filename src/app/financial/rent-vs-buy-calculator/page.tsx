import Calculator from "@/calculators/financial/rent-vs-buy-calculator";
import content from "@/content/financial/rent-vs-buy-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/rent-vs-buy-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
