import Calculator from "@/calculators/math/temperature-converter";
import content from "@/content/math/temperature-converter";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "math/temperature-converter";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
