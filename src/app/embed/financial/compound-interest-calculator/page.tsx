import Calculator from "@/calculators/financial/compound-interest-calculator";
import content from "@/content/financial/compound-interest-calculator";
import { EmbedPage, embedMetadata } from "@/components/embed";

const ID = "financial/compound-interest-calculator";
export const metadata = embedMetadata(ID, content);

export default function Page() {
  return (
    <EmbedPage id={ID}>
      <Calculator />
    </EmbedPage>
  );
}
