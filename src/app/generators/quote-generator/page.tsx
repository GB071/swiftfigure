import Calculator from "@/calculators/generators/quote-generator";
import content from "@/content/generators/quote-generator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "generators/quote-generator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
