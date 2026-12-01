import Calculator from "@/calculators/image/convert-image";
import content from "@/content/image/convert-image";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "image/convert-image";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
