import Calculator from "@/calculators/financial/gold-value-calculator";
import content from "@/content/financial/gold-value-calculator";
import { EmbedPage, embedMetadata } from "@/components/embed";

const ID = "financial/gold-value-calculator";
export const metadata = embedMetadata(ID, content);

export default function Page() {
  return (
    <EmbedPage id={ID}>
      <Calculator />
    </EmbedPage>
  );
}
