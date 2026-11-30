import Calculator from "@/calculators/time/unix-timestamp";
import content from "@/content/time/unix-timestamp";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "time/unix-timestamp";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
