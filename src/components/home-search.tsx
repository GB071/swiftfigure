"use client";

// Homepage search field: opens the site's search sheet.
import { Search } from "lucide-react";
import { openSearch } from "@/components/app-shell";
import s from "@/app/home.module.css";

export function HomeSearch() {
  return (
    <button type="button" className={s.search} onClick={() => openSearch()} aria-label="Search all tools">
      <span className={s.searchText}>Search calculators and tools...</span>
      <Search size={22} aria-hidden="true" />
    </button>
  );
}
