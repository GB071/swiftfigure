import Calculator from "@/calculators/financial/uk-take-home-pay-calculator";
import content from "@/content/financial/uk-take-home-pay-calculator";
import { EmbedPage, embedMetadata } from "@/components/embed";

const ID = "financial/uk-take-home-pay-calculator";
export const metadata = embedMetadata(ID, content);

export default function Page() {
  return (
    <EmbedPage id={ID}>
      <Calculator />
    </EmbedPage>
  );
}
