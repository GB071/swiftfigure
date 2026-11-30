import Calculator from "@/calculators/health/bmr-calculator";
import content from "@/content/health/bmr-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "health/bmr-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
