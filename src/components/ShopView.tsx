import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { CategorySlug, Product } from '../types/store';
import { RacingSlashAccent } from './BrandIcons';
import { ProductCard } from './ProductCard';

interface ShopViewProps {
  activeCategory: CategorySlug;
  searchQuery: string;
  wishlistIds: Set<string>;
  onResetFilters: () => void;
  onSearchChange: (q: string) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export function ShopView({
  activeCategory,
  searchQuery,
  wishlistIds,
  onResetFilters,
  onSearchChange,
  onAddToCart,
  onToggleWishlist,
  onSelectProduct,
}: ShopViewProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const categoryTitle = useMemo(() => {
    if (activeCategory === 'all') return 'All Motor Parts & Accessories';
    return CATEGORIES.find((c) => c.id === activeCategory)?.name ?? 'Motor Parts';
  }, [activeCategory]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catMatch = activeCategory === 'all' || p.category === activeCategory;
      const searchMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <section className="max-w-[1280px] mx-auto px-3 sm:px-6 py-6 sm:py-8">
      {/* Page Header (No category strip above products; category cards stay on Home page only) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2">
            <RacingSlashAccent className="w-6 h-5 shrink-0" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111111]">{categoryTitle}</h1>
          </div>
          <p className="text-sm text-neutral-600 mt-1">
            Showing {filteredProducts.length} genuine products · Free Delivery All Over Bangladesh
          </p>
        </div>

        <div className="flex items-center gap-3">
          {searchQuery.trim() !== '' && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="px-3 py-2 text-xs font-semibold border border-[#E5E5E5] rounded-lg bg-[#F5F5F5] text-[#111111] inline-flex items-center gap-1.5 hover:border-[#E60012] cursor-pointer"
            >
              <span>Search: &ldquo;{searchQuery}&rdquo;</span>
              <X className="w-3.5 h-3.5 text-[#E60012]" />
            </button>
          )}
          <div className="flex items-center gap-2 bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg px-3 py-2">
            <SlidersHorizontal className="w-4 h-4 text-[#E60012]" />
            <label htmlFor="shop-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-transparent text-xs sm:text-sm font-semibold text-[#111111] focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="bg-[#F5F5F5] border border-[#E5E5E5] rounded-[12px] py-14 px-6 text-center">
          <Search className="w-10 h-10 text-neutral-400 mx-auto mb-3" />
          <h2 className="text-lg font-bold text-[#111111]">No matching motor parts found</h2>
          <p className="text-sm text-neutral-600 mt-1">
            Try clearing your search keyword to view all products.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 px-5 py-2.5 rounded-full bg-[#E60012] text-white text-sm font-bold hover:bg-[#C80010] cursor-pointer"
          >
            Show All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.has(product.id)}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      )}
    </section>
  );
}
