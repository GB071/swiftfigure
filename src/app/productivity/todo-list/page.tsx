import Calculator from "@/calculators/productivity/todo-list";
import content from "@/content/productivity/todo-list";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "productivity/todo-list";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
