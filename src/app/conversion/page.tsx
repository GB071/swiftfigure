import { CategoryPage, categoryMetadata } from "@/components/category-page";

export const metadata = categoryMetadata("conversion");

export default function Page() {
  return <CategoryPage id="conversion" />;
}
