import Calculator from "@/calculators/text/html-text";
import content from "@/content/text/html-text";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "text/html-text";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
