import Calculator from "@/calculators/developer/json-to-csv";
import content from "@/content/developer/json-to-csv";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "developer/json-to-csv";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
