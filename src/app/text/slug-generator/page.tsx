import Calculator from "@/calculators/text/slug-generator";
import content from "@/content/text/slug-generator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "text/slug-generator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
