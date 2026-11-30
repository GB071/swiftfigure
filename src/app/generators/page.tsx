import { CategoryPage, categoryMetadata } from "@/components/category-page";

export const metadata = categoryMetadata("generators");

export default function Page() {
  return <CategoryPage id="generators" />;
}
