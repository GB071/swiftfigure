import { CategoryPage, categoryMetadata } from "@/components/category-page";

export const metadata = categoryMetadata("time");

export default function Page() {
  return <CategoryPage id="time" />;
}
