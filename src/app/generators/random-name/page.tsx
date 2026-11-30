import Calculator from "@/calculators/generators/random-name";
import content from "@/content/generators/random-name";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "generators/random-name";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
