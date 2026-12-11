import Calculator from "@/calculators/conversion/weight-converter";
import content from "@/content/conversion/weight-converter";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "conversion/weight-converter";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
