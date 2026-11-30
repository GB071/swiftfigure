import Calculator from "@/calculators/text/character-counter";
import content from "@/content/text/character-counter";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "text/character-counter";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
