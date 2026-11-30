import Calculator from "@/calculators/developer/hex-rgb";
import content from "@/content/developer/hex-rgb";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "developer/hex-rgb";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
