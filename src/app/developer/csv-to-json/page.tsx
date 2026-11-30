import Calculator from "@/calculators/developer/csv-to-json";
import content from "@/content/developer/csv-to-json";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "developer/csv-to-json";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
