import Calculator from "@/calculators/time/timezone-converter";
import content from "@/content/time/timezone-converter";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "time/timezone-converter";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
