import Calculator from "@/calculators/seo/utm-builder";
import content from "@/content/seo/utm-builder";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "seo/utm-builder";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
