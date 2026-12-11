import Calculator from "@/calculators/conversion/temperature-converter";
import content from "@/content/conversion/temperature-converter";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "conversion/temperature-converter";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
