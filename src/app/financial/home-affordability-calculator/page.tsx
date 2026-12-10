import Calculator from "@/calculators/financial/home-affordability-calculator";
import content from "@/content/financial/home-affordability-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "financial/home-affordability-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
