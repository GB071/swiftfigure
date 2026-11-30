import Calculator from "@/calculators/seo/meta-description";
import content from "@/content/seo/meta-description";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "seo/meta-description";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
