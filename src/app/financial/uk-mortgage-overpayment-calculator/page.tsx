import Calculator from "@/calculators/financial/uk-mortgage-overpayment-calculator";
import content from "@/content/financial/uk-mortgage-overpayment-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/uk-mortgage-overpayment-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
