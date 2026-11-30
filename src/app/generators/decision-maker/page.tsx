import Calculator from "@/calculators/generators/decision-maker";
import content from "@/content/generators/decision-maker";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "generators/decision-maker";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
