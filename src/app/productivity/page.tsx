import { CategoryPage, categoryMetadata } from "@/components/category-page";

export const metadata = categoryMetadata("productivity");

export default function Page() {
  return <CategoryPage id="productivity" />;
}
