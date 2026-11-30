import Calculator from "@/calculators/seo/keyword-density";
import content from "@/content/seo/keyword-density";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "seo/keyword-density";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
