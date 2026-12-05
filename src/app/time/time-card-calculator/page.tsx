import Calculator from "@/calculators/time/time-card-calculator";
import content from "@/content/time/time-card-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "time/time-card-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
