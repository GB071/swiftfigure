import Calculator from "@/calculators/text/markdown-html";
import content from "@/content/text/markdown-html";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "text/markdown-html";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
