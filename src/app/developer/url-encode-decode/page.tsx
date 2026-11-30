import Calculator from "@/calculators/developer/url-encode-decode";
import content from "@/content/developer/url-encode-decode";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "developer/url-encode-decode";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
