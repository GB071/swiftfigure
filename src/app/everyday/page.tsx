import { CategoryPage, categoryMetadata } from "@/components/category-page";

export const metadata = categoryMetadata("everyday");

export default function Page() {
  return <CategoryPage id="everyday" />;
}
