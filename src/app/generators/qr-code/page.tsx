import Calculator from "@/calculators/generators/qr-code";
import content from "@/content/generators/qr-code";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "generators/qr-code";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
