import Calculator from "@/calculators/text/lorem-ipsum";
import content from "@/content/text/lorem-ipsum";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "text/lorem-ipsum";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
