import Calculator from "@/calculators/energy/solar-payback-calculator";
import content from "@/content/energy/solar-payback-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "energy/solar-payback-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
