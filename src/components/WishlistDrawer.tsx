import React from 'react';
import { Heart, ShoppingCart, Trash2, X } from 'lucide-react';
import { getWhatsAppUrl } from '../data/catalog';
import { Product } from '../types/store';
import {
  CategoryOilBottleIcon,
  CategorySprocketIcon,
  CategoryToolsIcon,
  WhatsAppIcon,
} from './BrandIcons';

interface WishlistDrawerProps {
  isOpen: boolean;
  items: Product[];
  onClose: () => void;
  onMoveToCart: (product: Product) => void;
  onRemove: (product: Product) => void;
}

export function WishlistDrawer({
  isOpen,
  items,
  onClose,
  onMoveToCart,
  onRemove,
}: WishlistDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Wishlist">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="px-5 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#E60012] fill-[#E60012]" />
            <h2 className="text-lg font-extrabold text-[#111111]">Saved Wishlist</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Wishlist"
            className="p-1.5 rounded-lg text-neutral-500 hover:text-[#111111] hover:bg-[#F5F5F5] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <Heart className="w-12 h-12 text-neutral-300 mb-3" />
              <h3 className="text-base font-bold text-[#111111]">No saved items yet</h3>
              <p className="text-sm text-neutral-500 mt-1 max-w-xs">
                Tap the heart icon on any product to save your favorite motor parts for later.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {items.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-3 p-3 border border-[#E5E5E5] rounded-[12px] bg-white"
                >
                  <div className="w-16 h-16 rounded-lg bg-[#F5F5F5] flex items-center justify-center shrink-0 p-1">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="max-w-full max-h-full object-contain"
                      />
                    ) : product.visualFallback === 'oil-svg' ? (
                      <CategoryOilBottleIcon className="w-11 h-11" />
                    ) : product.visualFallback === 'sprocket-svg' ? (
                      <CategorySprocketIcon className="w-11 h-11" />
                    ) : (
                      <CategoryToolsIcon className="w-11 h-11" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-[#111111] truncate">{product.name}</h4>
                    <p className="text-xs font-bold text-[#E60012] tabular-nums mt-0.5">
                      ৳ {product.price.toLocaleString('en-US')}
                    </p>
                    <div className="mt-2 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onMoveToCart(product)}
                        className="px-3 py-1.5 rounded-full bg-[#E60012] hover:bg-[#C80010] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </button>
                      <a
                        href={getWhatsAppUrl(product)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Contact WhatsApp about ${product.name}`}
                        className="w-7 h-7 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white inline-flex items-center justify-center"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onRemove(product)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="p-1.5 text-neutral-400 hover:text-[#E60012] cursor-pointer ml-auto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
