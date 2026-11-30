import Calculator from "@/calculators/text/word-counter";
import content from "@/content/text/word-counter";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "text/word-counter";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
