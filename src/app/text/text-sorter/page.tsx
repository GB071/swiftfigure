import Calculator from "@/calculators/text/text-sorter";
import content from "@/content/text/text-sorter";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "text/text-sorter";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
