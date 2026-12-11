import Calculator from "@/calculators/physics/speed-distance-time";
import content from "@/content/physics/speed-distance-time";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "physics/speed-distance-time";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
