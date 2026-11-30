import Calculator from "@/calculators/developer/css-minifier";
import content from "@/content/developer/css-minifier";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "developer/css-minifier";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
