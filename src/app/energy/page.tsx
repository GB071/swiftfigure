import { CategoryPage, categoryMetadata } from "@/components/category-page";

export const metadata = categoryMetadata("energy");

export default function Page() {
  return <CategoryPage id="energy" />;
}
