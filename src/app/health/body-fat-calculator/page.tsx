import Calculator from "@/calculators/health/body-fat-calculator";
import content from "@/content/health/body-fat-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "health/body-fat-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
