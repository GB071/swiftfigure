import Calculator from "@/calculators/time/date-calculator";
import content from "@/content/time/date-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "time/date-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
