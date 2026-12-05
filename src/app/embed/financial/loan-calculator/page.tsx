import Calculator from "@/calculators/financial/loan-calculator";
import content from "@/content/financial/loan-calculator";
import { EmbedPage, embedMetadata } from "@/components/embed";

const ID = "financial/loan-calculator";
export const metadata = embedMetadata(ID, content);

export default function Page() {
  return (
    <EmbedPage id={ID}>
      <Calculator />
    </EmbedPage>
  );
}
