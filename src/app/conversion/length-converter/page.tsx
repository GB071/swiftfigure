import Calculator from "@/calculators/conversion/length-converter";
import content from "@/content/conversion/length-converter";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "conversion/length-converter";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
