import { CategoryPage, categoryMetadata } from "@/components/category-page";

export const metadata = categoryMetadata("developer");

export default function Page() {
  return <CategoryPage id="developer" />;
}
