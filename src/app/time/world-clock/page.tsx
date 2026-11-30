import Calculator from "@/calculators/time/world-clock";
import content from "@/content/time/world-clock";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "time/world-clock";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
