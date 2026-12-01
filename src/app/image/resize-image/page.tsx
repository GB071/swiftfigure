import Calculator from "@/calculators/image/resize-image";
import content from "@/content/image/resize-image";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "image/resize-image";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
