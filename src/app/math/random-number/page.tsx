import Calculator from "@/calculators/math/random-number";
import content from "@/content/math/random-number";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "math/random-number";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
