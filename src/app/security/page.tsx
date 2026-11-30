import { CategoryPage, categoryMetadata } from "@/components/category-page";

export const metadata = categoryMetadata("security");

export default function Page() {
  return <CategoryPage id="security" />;
}
