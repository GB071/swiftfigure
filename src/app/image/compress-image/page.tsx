import Calculator from "@/calculators/image/compress-image";
import content from "@/content/image/compress-image";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "image/compress-image";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
