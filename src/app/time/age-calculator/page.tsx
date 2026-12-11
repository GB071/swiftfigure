import Calculator from "@/calculators/time/age-calculator";
import content from "@/content/time/age-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "time/age-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
