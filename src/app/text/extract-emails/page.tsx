import Calculator from "@/calculators/text/extract-emails";
import content from "@/content/text/extract-emails";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "text/extract-emails";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
