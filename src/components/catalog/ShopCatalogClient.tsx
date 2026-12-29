"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Grid2X2,
  List,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { demoProducts } from "@/data/products";
import { collections } from "@/data/collections";
import { queryCatalogProducts } from "@/services/api/client";
import type { ProductFilterQuery } from "@/services/api/contracts";
import { ProductCard } from "@/components/products/ProductCard";
import { cn } from "@/lib/utils";

interface ShopCatalogClientProps {
  initialCategory?: string;
  initialCollection?: string;
  onlyNew?: boolean;
}

const ALL_SIZES = ["30", "32", "34", "36"];
const ALL_COLORS = Array.from(
  new Map(
    demoProducts.flatMap((p) => p.colors.map((c) => [c.name, c.hex]))
  ).entries()
);

export function ShopCatalogClient({
  initialCategory = "all",
  initialCollection = "all",
  onlyNew = false,
}: ShopCatalogClientProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [collection, setCollection] = useState(initialCollection);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(800);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<NonNullable<ProductFilterQuery["sort"]>>(
    onlyNew ? "newest" : "featured"
  );
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const toggleItem = (
    list: string[],
    value: string,
    setter: (v: string[]) => void
  ) => {
    setter(
      list.includes(value) ? list.filter((x) => x !== value) : [...list, value]
    );
  };

  const results = useMemo(() => {
    const res = queryCatalogProducts({
      search,
      category,
      collection,
      sizes: selectedSizes,
      colors: selectedColors,
      maxPriceEgp: maxPrice,
      inStockOnly,
      sort,
    }).data;
    return onlyNew ? res.filter((p) => p.isNew) : res;
  }, [
    search,
    category,
    collection,
    selectedSizes,
    selectedColors,
    maxPrice,
    inStockOnly,
    sort,
    onlyNew,
  ]);

  const activeChips: Array<{ label: string; onClear: () => void }> = [];
  if (search.trim()) {
    activeChips.push({
      label: `Search: "${search.trim()}"`,
      onClear: () => setSearch(""),
    });
  }
  if (category !== "all") {
    activeChips.push({
      label: `Fit: ${category}`,
      onClear: () => setCategory("all"),
    });
  }
  if (collection !== "all") {
    const col = collections.find((c) => c.slug === collection);
    activeChips.push({
      label: `Collection: ${col?.title ?? collection}`,
      onClear: () => setCollection("all"),
    });
  }
  selectedSizes.forEach((size) =>
    activeChips.push({
      label: `Size ${size}`,
      onClear: () => toggleItem(selectedSizes, size, setSelectedSizes),
    })
  );
  selectedColors.forEach((color) =>
    activeChips.push({
      label: color,
      onClear: () => toggleItem(selectedColors, color, setSelectedColors),
    })
  );
  if (maxPrice < 800) {
    activeChips.push({
      label: `Up to ${maxPrice} EGP`,
      onClear: () => setMaxPrice(800),
    });
  }
  if (inStockOnly) {
    activeChips.push({
      label: "Demo Available Only",
      onClear: () => setInStockOnly(false),
    });
  }

  const clearAll = () => {
    setSearch("");
    setCategory(initialCategory === "all" ? "all" : "all");
    setCollection("all");
    setSelectedSizes([]);
    setSelectedColors([]);
    setMaxPrice(800);
    setInStockOnly(false);
    setSort("featured");
  };

  const filterControls = (
    <div className="space-y-7">
      {/* Search inside catalog */}
      <div>
        <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F0ECE5]">
          Search Catalog
        </p>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#A5A19C]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Baggy, ecru, jet black..."
            className="h-10 w-full border border-[#F0ECE5]/15 bg-[#090909] pl-9 pr-3 text-xs text-[#F0ECE5] placeholder:text-[#A5A19C]/70 focus:border-[#741E25] focus:outline-none"
          />
        </div>
      </div>

      {/* Category / Fit */}
      <div>
        <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F0ECE5]">
          Silhouette / Fit
        </p>
        <div className="flex flex-col gap-1.5">
          {[
            { value: "all", label: "All Fits" },
            { value: "baggy", label: "Baggy Pants" },
            { value: "straight", label: "Straight Pants" },
            { value: "wide-leg", label: "Wide Leg Pants" },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setCategory(opt.value)}
              className={cn(
                "flex items-center justify-between px-3 py-2 text-left text-xs font-semibold uppercase tracking-[0.12em] transition-colors",
                category === opt.value
                  ? "bg-[#741E25] text-[#F0ECE5]"
                  : "border border-[#F0ECE5]/10 bg-[#121212] text-[#A5A19C] hover:border-[#F0ECE5]/30 hover:text-[#F0ECE5]"
              )}
            >
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Collections */}
      <div>
        <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F0ECE5]">
          Collection
        </p>
        <div className="flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => setCollection("all")}
            className={cn(
              "px-3 py-2 text-left text-xs font-semibold uppercase tracking-[0.12em]",
              collection === "all"
                ? "bg-[#741E25] text-[#F0ECE5]"
                : "border border-[#F0ECE5]/10 bg-[#121212] text-[#A5A19C] hover:text-[#F0ECE5]"
            )}
          >
            All Collections
          </button>
          {collections.map((col) => (
            <button
              key={col.slug}
              type="button"
              onClick={() => setCollection(col.slug)}
              className={cn(
                "px-3 py-2 text-left text-xs font-semibold uppercase tracking-[0.12em]",
                collection === col.slug
                  ? "bg-[#741E25] text-[#F0ECE5]"
                  : "border border-[#F0ECE5]/10 bg-[#121212] text-[#A5A19C] hover:text-[#F0ECE5]"
              )}
            >
              {col.title}
            </button>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F0ECE5]">
          Sample Size
        </p>
        <div className="grid grid-cols-4 gap-1.5">
          {ALL_SIZES.map((size) => {
            const active = selectedSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleItem(selectedSizes, size, setSelectedSizes)}
                className={cn(
                  "min-h-[38px] border text-xs font-bold transition-colors",
                  active
                    ? "border-[#741E25] bg-[#741E25] text-[#F0ECE5]"
                    : "border-[#F0ECE5]/15 bg-[#121212] text-[#A5A19C] hover:text-[#F0ECE5]"
                )}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Colors */}
      <div>
        <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F0ECE5]">
          Wash / Color
        </p>
        <div className="flex flex-wrap gap-2">
          {ALL_COLORS.map(([name, hex]) => {
            const active = selectedColors.includes(name);
            return (
              <button
                key={name}
                type="button"
                onClick={() =>
                  toggleItem(selectedColors, name, setSelectedColors)
                }
                className={cn(
                  "inline-flex items-center gap-2 border px-2.5 py-1.5 text-[11px] font-medium transition-colors",
                  active
                    ? "border-[#741E25] bg-[#481319]/40 text-[#F0ECE5]"
                    : "border-[#F0ECE5]/12 bg-[#121212] text-[#A5A19C] hover:text-[#F0ECE5]"
                )}
              >
                <span
                  className="h-3 w-3 rounded-full border border-[#F0ECE5]/30"
                  style={{ backgroundColor: hex }}
                />
                <span>{name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Ceiling */}
      <div>
        <div className="mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em]">
          <span className="text-[#F0ECE5]">Max Sample Price</span>
          <span className="tabular-nums text-[#A82C36]">{maxPrice} EGP</span>
        </div>
        <input
          type="range"
          min={680}
          max={800}
          step={10}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#741E25]"
        />
        <div className="mt-1 flex justify-between text-[10px] text-[#A5A19C]">
          <span>680 EGP</span>
          <span>800 EGP</span>
        </div>
      </div>

      {/* Availability */}
      <label className="flex cursor-pointer items-center gap-2.5 border-t border-[#F0ECE5]/10 pt-5 text-xs text-[#F0ECE5]">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="h-4 w-4 accent-[#741E25]"
        />
        <span>Hide limited preview badges</span>
      </label>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0ECE5]/10 pb-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="inline-flex min-h-[40px] items-center gap-2 border border-[#F0ECE5]/20 bg-[#121212] px-4 text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#741E25]" />
            <span>Filters</span>
          </button>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A5A19C]">
            Showing <span className="text-[#F0ECE5]">{results.length}</span>{" "}
            demo {results.length === 1 ? "item" : "items"}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="catalog-sort" className="sr-only">
            Sort products
          </label>
          <select
            id="catalog-sort"
            value={sort}
            onChange={(e) =>
              setSort(e.target.value as NonNullable<ProductFilterQuery["sort"]>)
            }
            className="h-10 border border-[#F0ECE5]/15 bg-[#121212] px-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="newest">Sort: Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>

          <div className="hidden items-center border border-[#F0ECE5]/15 sm:flex">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center",
                viewMode === "grid"
                  ? "bg-[#741E25] text-[#F0ECE5]"
                  : "bg-[#121212] text-[#A5A19C]"
              )}
            >
              <Grid2X2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center",
                viewMode === "list"
                  ? "bg-[#741E25] text-[#F0ECE5]"
                  : "bg-[#121212] text-[#A5A19C]"
              )}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeChips.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.onClear}
              className="inline-flex items-center gap-1.5 border border-[#741E25]/60 bg-[#481319]/30 px-3 py-1 text-[11px] font-semibold text-[#F0ECE5] hover:bg-[#741E25]"
            >
              <span>{chip.label}</span>
              <X className="h-3 w-3" />
            </button>
          ))}
          <button
            type="button"
            onClick={clearAll}
            className="ml-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C] underline underline-offset-4 hover:text-[#F0ECE5]"
          >
            Clear All
          </button>
        </div>
      )}

      {/* Main Catalog Grid + Desktop Sidebar */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 border border-[#F0ECE5]/10 bg-[#101010] p-5">
            {filterControls}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {results.length === 0 ? (
            <div className="border border-[#F0ECE5]/10 bg-[#121212] px-6 py-16 text-center">
              <p className="display-headline text-3xl text-[#F0ECE5]">
                NO MATCHING ITEMS
              </p>
              <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#A5A19C]">
                No demo catalog items matched your current combination of
                filters. Reset filters to view the full LUXIANO lineup.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-6 bg-[#741E25] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:bg-[#8B242D]"
              >
                Reset All Filters
              </button>
            </div>
          ) : viewMode === "list" ? (
            <div className="space-y-4">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} layout="list" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} layout="grid" />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Catalog filters"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="absolute inset-0 bg-black/80"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.28 }}
              className="relative flex h-full w-[86%] max-w-sm flex-col border-r border-[#F0ECE5]/12 bg-[#0E0E0E]"
            >
              <div className="flex items-center justify-between border-b border-[#F0ECE5]/10 px-5 py-4">
                <span className="font-display text-2xl uppercase tracking-wider text-[#F0ECE5]">
                  FILTERS
                </span>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filters"
                  className="p-2 text-[#A5A19C] hover:text-[#F0ECE5]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">{filterControls}</div>
              <div className="flex gap-2 border-t border-[#F0ECE5]/10 p-4">
                <button
                  type="button"
                  onClick={clearAll}
                  className="flex-1 border border-[#F0ECE5]/20 py-3 text-xs font-bold uppercase tracking-wider text-[#F0ECE5]"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="flex-1 bg-[#741E25] py-3 text-xs font-bold uppercase tracking-wider text-[#F0ECE5]"
                >
                  Show ({results.length})
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
