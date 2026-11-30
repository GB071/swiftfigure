import Calculator from "@/calculators/text/remove-extra-spaces";
import content from "@/content/text/remove-extra-spaces";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "text/remove-extra-spaces";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
