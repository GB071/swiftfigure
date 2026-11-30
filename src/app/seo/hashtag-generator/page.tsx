import Calculator from "@/calculators/seo/hashtag-generator";
import content from "@/content/seo/hashtag-generator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "seo/hashtag-generator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
