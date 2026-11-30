import Calculator from "@/calculators/productivity/pomodoro-timer";
import content from "@/content/productivity/pomodoro-timer";
import { ToolPage, toolMetadata } from "@/components/tool-page";

const ID = "productivity/pomodoro-timer";
export const metadata = toolMetadata(ID, content);

export default function Page() {
  return (
    <ToolPage id={ID} content={content}>
      <Calculator />
    </ToolPage>
  );
}
