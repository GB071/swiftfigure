import Calculator from "@/calculators/financial/mortgage-calculator";
import content from "@/content/financial/mortgage-calculator";
import { EmbedPage, embedMetadata } from "@/components/embed";

const ID = "financial/mortgage-calculator";
export const metadata = embedMetadata(ID, content);

export default function Page() {
  return (
    <EmbedPage id={ID}>
      <Calculator />
    </EmbedPage>
  );
}
