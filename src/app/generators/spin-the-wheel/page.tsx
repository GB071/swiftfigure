import Calculator from "@/calculators/generators/spin-the-wheel";
import content from "@/content/generators/spin-the-wheel";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "generators/spin-the-wheel";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
