import Calculator from "@/calculators/math/weight-converter";
import content from "@/content/math/weight-converter";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "math/weight-converter";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
