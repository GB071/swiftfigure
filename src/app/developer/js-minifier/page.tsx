import Calculator from "@/calculators/developer/js-minifier";
import content from "@/content/developer/js-minifier";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "developer/js-minifier";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
