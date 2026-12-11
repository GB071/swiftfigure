import Calculator from "@/calculators/energy/heat-pump-calculator";
import content from "@/content/energy/heat-pump-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "energy/heat-pump-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
