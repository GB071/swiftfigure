import Calculator from "@/calculators/time/business-days";
import content from "@/content/time/business-days";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "time/business-days";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
