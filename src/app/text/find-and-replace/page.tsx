import Calculator from "@/calculators/text/find-and-replace";
import content from "@/content/text/find-and-replace";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "text/find-and-replace";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
