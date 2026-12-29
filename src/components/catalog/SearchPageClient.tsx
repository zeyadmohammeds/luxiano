"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { Clock, Search, Trash2 } from "lucide-react";
import { queryCatalogProducts } from "@/services/api/client";
import { useStore } from "@/components/layout/StoreProvider";
import { ProductCard } from "@/components/products/ProductCard";
import { collections } from "@/data/collections";

const POPULAR_QUERIES = [
  "Baggy",
  "Wide Leg",
  "Straight",
  "Jet Black",
  "Warm Ecru",
  "Espresso",
];

export function SearchPageClient() {
  const { recentSearches, recordSearchTerm, clearRecentSearches } = useStore();
  const [query, setQuery] = useState("");

  const results = useMemo(
    () => queryCatalogProducts({ search: query }).data,
    [query]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) recordSearchTerm(query);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <form onSubmit={handleSubmit} className="max-w-2xl">
        <label htmlFor="full-search-input" className="sr-only">
          Search LUXIANO catalog
        </label>
        <div className="flex border border-[#F0ECE5]/20 bg-[#121212] focus-within:border-[#741E25]">
          <span className="flex items-center pl-4 text-[#A5A19C]">
            <Search className="h-5 w-5" />
          </span>
          <input
            id="full-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search silhouettes, washes, fits (e.g. Baggy, Ecru, Charcoal)..."
            className="h-14 w-full bg-transparent px-4 text-sm text-[#F0ECE5] placeholder:text-[#A5A19C]/70 focus:outline-none"
          />
          <button
            type="submit"
            className="bg-[#741E25] px-6 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:bg-[#8B242D]"
          >
            Search
          </button>
        </div>
      </form>

      {/* Suggestions & Recent Terms */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A5A19C]">
          Try:
        </span>
        {POPULAR_QUERIES.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => {
              setQuery(term);
              recordSearchTerm(term);
            }}
            className="border border-[#F0ECE5]/12 bg-[#141414] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F0ECE5] hover:border-[#741E25]"
          >
            {term}
          </button>
        ))}
      </div>

      {recentSearches.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A5A19C]">
            <Clock className="h-3 w-3" />
            Recent:
          </span>
          {recentSearches.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="border border-[#F0ECE5]/10 bg-[#101010] px-2.5 py-1 text-xs text-[#A5A19C] hover:text-[#F0ECE5]"
            >
              {term}
            </button>
          ))}
          <button
            type="button"
            onClick={clearRecentSearches}
            className="ml-2 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#A5A19C] hover:text-[#F0ECE5]"
          >
            <Trash2 className="h-3 w-3" />
            Clear
          </button>
        </div>
      )}

      {/* Results */}
      <div className="mt-10">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#A5A19C]">
          {query.trim()
            ? `${results.length} demo ${results.length === 1 ? "result" : "results"} for "${query.trim()}"`
            : `All Demo Items (${results.length})`}
        </p>

        {results.length === 0 ? (
          <div className="border border-[#F0ECE5]/10 bg-[#121212] p-12 text-center">
            <p className="display-headline text-3xl text-[#F0ECE5]">
              NO RESULTS FOUND
            </p>
            <p className="mx-auto mt-2 max-w-md text-xs text-[#A5A19C]">
              Nothing in the demo lineup matched &ldquo;{query}&rdquo;. Explore
              our core collections below or reset your search.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {collections.map((c) => (
                <Link
                  key={c.slug}
                  href={`/collections/${c.slug}`}
                  className="border border-[#F0ECE5]/20 bg-[#171717] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5] hover:border-[#741E25]"
                >
                  {c.title}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {results.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
