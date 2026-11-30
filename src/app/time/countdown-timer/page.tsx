import Calculator from "@/calculators/time/countdown-timer";
import content from "@/content/time/countdown-timer";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "time/countdown-timer";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
