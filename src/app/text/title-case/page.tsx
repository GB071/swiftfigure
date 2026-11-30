import Calculator from "@/calculators/text/title-case";
import content from "@/content/text/title-case";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "text/title-case";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
