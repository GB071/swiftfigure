import { CategoryPage, categoryMetadata } from "@/components/category-page";

export const metadata = categoryMetadata("construction");

export default function Page() {
  return <CategoryPage id="construction" />;
}
