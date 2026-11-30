import Calculator from "@/calculators/health/water-intake";
import content from "@/content/health/water-intake";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "health/water-intake";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
