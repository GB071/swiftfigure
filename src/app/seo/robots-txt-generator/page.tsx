import Calculator from "@/calculators/seo/robots-txt-generator";
import content from "@/content/seo/robots-txt-generator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "seo/robots-txt-generator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
