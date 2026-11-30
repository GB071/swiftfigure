import Calculator from "@/calculators/text/sentence-counter";
import content from "@/content/text/sentence-counter";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "text/sentence-counter";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
