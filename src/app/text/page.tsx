import { CategoryPage, categoryMetadata } from "@/components/category-page";

export const metadata = categoryMetadata("text");

export default function Page() {
  return <CategoryPage id="text" />;
}
