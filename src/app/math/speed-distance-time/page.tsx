import Calculator from "@/calculators/math/speed-distance-time";
import content from "@/content/math/speed-distance-time";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "math/speed-distance-time";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
