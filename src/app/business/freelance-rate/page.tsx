import Calculator from "@/calculators/business/freelance-rate";
import content from "@/content/business/freelance-rate";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "business/freelance-rate";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
