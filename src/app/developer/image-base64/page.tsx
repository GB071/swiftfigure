import Calculator from "@/calculators/developer/image-base64";
import content from "@/content/developer/image-base64";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "developer/image-base64";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
