import Calculator from "@/calculators/financial/uk-student-loan-calculator";
import content from "@/content/financial/uk-student-loan-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/uk-student-loan-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
