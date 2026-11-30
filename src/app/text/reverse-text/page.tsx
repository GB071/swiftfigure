import Calculator from "@/calculators/text/reverse-text";
import content from "@/content/text/reverse-text";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "text/reverse-text";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
