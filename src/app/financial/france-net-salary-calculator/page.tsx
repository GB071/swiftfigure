import Calculator from "@/calculators/financial/france-net-salary-calculator";
import content from "@/content/financial/france-net-salary-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/france-net-salary-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
