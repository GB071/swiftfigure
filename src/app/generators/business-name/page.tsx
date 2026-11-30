import Calculator from "@/calculators/generators/business-name";
import content from "@/content/generators/business-name";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "generators/business-name";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
