import Calculator from "@/calculators/text/extract-urls";
import content from "@/content/text/extract-urls";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "text/extract-urls";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
