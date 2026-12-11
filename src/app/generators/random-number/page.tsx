import Calculator from "@/calculators/generators/random-number";
import content from "@/content/generators/random-number";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "generators/random-number";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
