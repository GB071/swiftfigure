import Calculator from "@/calculators/financial/uk-mortgage-calculator";
import content from "@/content/financial/uk-mortgage-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/uk-mortgage-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
