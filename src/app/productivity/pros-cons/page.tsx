import Calculator from "@/calculators/productivity/pros-cons";
import content from "@/content/productivity/pros-cons";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "productivity/pros-cons";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
