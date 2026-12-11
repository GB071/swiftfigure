import Calculator from "@/calculators/energy/ev-vs-petrol-calculator";
import content from "@/content/energy/ev-vs-petrol-calculator";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "energy/ev-vs-petrol-calculator";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
