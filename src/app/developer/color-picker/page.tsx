import Calculator from "@/calculators/developer/color-picker";
import content from "@/content/developer/color-picker";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "developer/color-picker";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
