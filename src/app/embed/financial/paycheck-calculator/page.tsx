import Calculator from "@/calculators/financial/paycheck-calculator";
import content from "@/content/financial/paycheck-calculator";
import { EmbedPage, embedMetadata } from "@/components/embed";

const ID = "financial/paycheck-calculator";
export const metadata = embedMetadata(ID, content);

export default function Page() {
  return (
    <EmbedPage id={ID}>
      <Calculator />
    </EmbedPage>
  );
}
