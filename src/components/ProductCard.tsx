import React, { useState } from 'react';
import { Check, Heart, ShoppingCart, Star } from 'lucide-react';
import { Product } from '../types/store';
import {
  CategoryOilBottleIcon,
  CategorySprocketIcon,
  CategoryToolsIcon,
} from './BrandIcons';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
  onSelectProduct,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      onClick={() => onSelectProduct(product)}
      className="group bg-white border border-[#E5E5E5] rounded-[12px] p-3 sm:p-3.5 flex flex-col justify-between shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
    >
      {/* Image Area */}
      <div className="relative">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className={`absolute top-1 right-1 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            isWishlisted
              ? 'bg-[#E60012]/10 text-[#E60012]'
              : 'bg-white/90 text-neutral-400 hover:text-[#E60012] opacity-80 group-hover:opacity-100'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#E60012]' : ''}`} />
        </button>

        <div className="w-full h-32 sm:h-40 flex items-center justify-center bg-white rounded-lg overflow-hidden">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
            />
          ) : product.visualFallback === 'oil-svg' ? (
            <CategoryOilBottleIcon className="w-24 h-24" />
          ) : product.visualFallback === 'sprocket-svg' ? (
            <CategorySprocketIcon className="w-24 h-24" />
          ) : (
            <CategoryToolsIcon className="w-24 h-24" />
          )}
        </div>
      </div>

      {/* Product Info (Exact match to screenshot: Name, Red Price, Yellow Star Rating, Red Add to Cart button) */}
      <div className="mt-2.5 sm:mt-3 flex flex-col items-center text-center flex-1 justify-end">
        <h3 className="text-xs sm:text-sm font-bold text-[#111111] group-hover:text-[#E60012] transition-colors line-clamp-2">
          {product.name}
        </h3>

        <p className="mt-1 text-sm sm:text-base font-extrabold text-[#E60012] tabular-nums">
          ৳ {product.price.toLocaleString('en-US')}
        </p>

        <div className="mt-1 flex items-center justify-center gap-1 text-[11px] sm:text-xs">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
          <span className="font-bold text-[#111111] tabular-nums">{product.rating.toFixed(1)}</span>
          <span className="text-neutral-500 tabular-nums">({product.reviews})</span>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`mt-2.5 sm:mt-3 w-full py-1.5 sm:py-2 px-3 rounded-full text-xs sm:text-[13px] font-bold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-[0.98] ${
            justAdded
              ? 'bg-[#111111] text-white'
              : 'bg-[#E60012] hover:bg-[#C80010] text-white shadow-[0_3px_10px_rgba(230,0,18,0.22)]'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5 stroke-[2.75]" />
              <span>Added</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-3.5 h-3.5 stroke-[2.25]" />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
