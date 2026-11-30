import Calculator from "@/calculators/seo/meta-title";
import content from "@/content/seo/meta-title";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "seo/meta-title";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
