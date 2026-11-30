import Calculator from "@/calculators/math/length-converter";
import content from "@/content/math/length-converter";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "math/length-converter";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
