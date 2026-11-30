import Calculator from "@/calculators/text/remove-duplicate-lines";
import content from "@/content/text/remove-duplicate-lines";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "text/remove-duplicate-lines";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
