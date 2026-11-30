import Calculator from "@/calculators/time/time-duration-calculator";
import content from "@/content/time/time-duration-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "time/time-duration-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
