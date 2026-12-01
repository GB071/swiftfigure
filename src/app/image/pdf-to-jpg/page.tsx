import Calculator from "@/calculators/image/pdf-to-jpg";
import content from "@/content/image/pdf-to-jpg";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "image/pdf-to-jpg";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
