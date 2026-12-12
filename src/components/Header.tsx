import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  Headset,
  Heart,
  Home,
  Menu,
  Search,
  ShieldCheck,
  ShoppingCart,
  Truck,
  User,
} from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { CategorySlug, NavPage } from '../types/store';
import {
  BrandLogo,
  FacebookIcon,
  TikTokIcon,
  YouTubeIcon,
} from './BrandIcons';

interface HeaderProps {
  activePage: NavPage;
  activeCategory: CategorySlug;
  searchQuery: string;
  cartCount: number;
  wishlistCount: number;
  onNavigate: (page: NavPage) => void;
  onBack: () => void;
  onSelectCategory: (category: CategorySlug) => void;
  onSearchChange: (q: string) => void;
  onSearchSubmit: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onSocialClick: (platform: string) => void;
}

export function Header({
  activePage,
  activeCategory,
  searchQuery,
  cartCount,
  wishlistCount,
  onNavigate,
  onBack,
  onSelectCategory,
  onSearchChange,
  onSearchSubmit,
  onOpenCart,
  onOpenWishlist,
  onSocialClick,
}: HeaderProps) {
  const [catMenuOpen, setCatMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setCatMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems: { id: NavPage; label: string; hasHomeIcon?: boolean }[] = [
    { id: 'home', label: 'Home', hasHomeIcon: true },
    { id: 'shop', label: 'Shop' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact Us' },
    { id: 'track', label: 'Track Order' },
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <header className="w-full sticky top-0 z-40 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
      {/* 1. Top Announcement Bar (Exact match to screenshot) */}
      <div className="bg-[#111111] text-white text-[11px] sm:text-xs">
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 py-1.5 sm:py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-x-3 sm:gap-x-4 overflow-x-auto">
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <Truck className="w-3.5 h-3.5 text-white shrink-0" />
              <span>Free Delivery All Over Bangladesh</span>
            </div>
            <span className="hidden sm:inline-block text-neutral-600" aria-hidden="true">
              |
            </span>
            <div className="hidden sm:flex items-center gap-1.5 whitespace-nowrap">
              <ShieldCheck className="w-3.5 h-3.5 text-white shrink-0" />
              <span>100% Genuine Products</span>
            </div>
            <span className="hidden md:inline-block text-neutral-600" aria-hidden="true">
              |
            </span>
            <div className="hidden md:flex items-center gap-1.5 whitespace-nowrap">
              <Headset className="w-3.5 h-3.5 text-white shrink-0" />
              <span>24/7 Customer Support</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="text-neutral-200 hidden sm:inline whitespace-nowrap">Follow Us:</span>
            <button
              type="button"
              onClick={() => onSocialClick('Facebook')}
              aria-label="Follow SS AutoSolution on Facebook"
              className="w-5 h-5 rounded-full bg-white text-[#111111] flex items-center justify-center hover:bg-[#E60012] hover:text-white transition-colors cursor-pointer"
            >
              <FacebookIcon className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => onSocialClick('YouTube')}
              aria-label="Follow SS AutoSolution on YouTube"
              className="w-5 h-5 rounded-full bg-white text-[#111111] flex items-center justify-center hover:bg-[#E60012] hover:text-white transition-colors cursor-pointer"
            >
              <YouTubeIcon className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => onSocialClick('TikTok')}
              aria-label="Follow SS AutoSolution on TikTok"
              className="w-5 h-5 rounded-full bg-white text-[#111111] flex items-center justify-center hover:bg-[#E60012] hover:text-white transition-colors cursor-pointer"
            >
              <TikTokIcon className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Header (Logo + Search + Account / Wishlist / Cart) */}
      <div className="bg-white">
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Back Icon (on sub-pages) + SS AutoSolution Logo */}
          <div className="flex items-center gap-2 shrink-0">
            {activePage !== 'home' && (
              <button
                type="button"
                onClick={onBack}
                aria-label="Go Back"
                title="Back"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#F5F5F5] hover:bg-[#E60012] text-[#111111] hover:text-white border border-[#E5E5E5] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-left focus-visible:outline-2 focus-visible:outline-[#E60012] rounded-lg cursor-pointer shrink-0"
              aria-label="SS AutoSolution Home"
            >
              <BrandLogo variant="light" />
            </button>
          </div>

          {/* Center: Desktop Search Bar */}
          <form
            onSubmit={handleFormSubmit}
            className="hidden md:flex flex-1 max-w-[460px] mx-4 items-center bg-[#F5F5F5] border border-[#E5E5E5] rounded-[10px] overflow-hidden focus-within:border-[#E60012] focus-within:ring-2 focus-within:ring-[#E60012]/15 transition-all"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search for motor parts..."
              aria-label="Search for motor parts"
              className="flex-1 bg-transparent px-4 py-2.5 text-sm text-[#111111] placeholder:text-neutral-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="bg-[#E60012] hover:bg-[#C80010] text-white px-5 py-2.5 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <Search className="w-5 h-5" />
            </button>
          </form>

          {/* Right: Account, Wishlist, Cart (exact match to screenshot) */}
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('account')}
              className={`flex flex-col items-center gap-0.5 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer ${
                activePage === 'account'
                  ? 'text-[#E60012]'
                  : 'text-[#111111] hover:text-[#E60012]'
              }`}
            >
              <User className="w-5 h-5 stroke-[1.75]" />
              <span className="whitespace-nowrap">Account</span>
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              className="relative flex flex-col items-center gap-0.5 text-[11px] sm:text-xs font-medium text-[#111111] hover:text-[#E60012] transition-colors cursor-pointer"
              aria-label={`Wishlist (${wishlistCount} items)`}
            >
              <div className="relative">
                <Heart className="w-5 h-5 stroke-[1.75]" />
                <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#E60012] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {wishlistCount}
                </span>
              </div>
              <span className="whitespace-nowrap">Wishlist</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative flex flex-col items-center gap-0.5 text-[11px] sm:text-xs font-medium text-[#111111] hover:text-[#E60012] transition-colors cursor-pointer"
              aria-label={`Shopping Cart (${cartCount} items)`}
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5 stroke-[1.75]" />
                <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#E60012] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              </div>
              <span className="whitespace-nowrap">Cart</span>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-3 pb-2.5">
          <form
            onSubmit={handleFormSubmit}
            className="flex items-center bg-[#F5F5F5] border border-[#E5E5E5] rounded-[10px] overflow-hidden focus-within:border-[#E60012]"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search for motor parts..."
              aria-label="Search for motor parts"
              className="flex-1 bg-transparent px-3.5 py-2 text-sm text-[#111111] placeholder:text-neutral-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="bg-[#E60012] hover:bg-[#C80010] text-white px-4 py-2 flex items-center justify-center cursor-pointer shrink-0"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* 3. Navigation Bar (Same on both Desktop and Mobile just like screenshot!) */}
      <nav className="bg-white border-t border-b border-[#E5E5E5]">
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 flex items-center gap-3 sm:gap-6 py-1.5 sm:py-2">
          {/* Red All Categories Dropdown Button */}
          <div className="relative shrink-0" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setCatMenuOpen((prev) => !prev)}
              aria-expanded={catMenuOpen}
              className="bg-[#E60012] hover:bg-[#C80010] text-white font-semibold text-xs sm:text-sm px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-[8px] flex items-center gap-1.5 sm:gap-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Menu className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>All Categories</span>
              <ChevronDown
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform duration-150 ${
                  catMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {catMenuOpen && (
              <div className="absolute left-0 top-full mt-2 w-60 bg-white border border-[#E5E5E5] rounded-[12px] shadow-xl py-2 z-50">
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('all');
                    setCatMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm font-medium flex items-center justify-between hover:bg-[#F5F5F5] cursor-pointer ${
                    activeCategory === 'all' && activePage === 'shop'
                      ? 'text-[#E60012] font-semibold'
                      : 'text-[#111111]'
                  }`}
                >
                  <span>All Products</span>
                  <span className="text-xs text-neutral-500">12 Items</span>
                </button>
                <div className="my-1 border-t border-[#E5E5E5]" />
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.id);
                      setCatMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between hover:bg-[#F5F5F5] cursor-pointer ${
                      activeCategory === cat.id && activePage === 'shop'
                        ? 'text-[#E60012] font-semibold'
                        : 'text-[#111111]'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-xs text-neutral-500">{cat.countLabel}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Horizontal Navigation Links (visible on mobile & desktop exactly like screenshot) */}
          <div className="flex items-center gap-4 sm:gap-7 lg:gap-9 overflow-x-auto no-scrollbar">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative py-1.5 text-xs sm:text-sm font-semibold flex items-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive ? 'text-[#E60012]' : 'text-[#111111] hover:text-[#E60012]'
                  }`}
                >
                  {item.hasHomeIcon && <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />}
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-[7px] sm:-bottom-[9px] h-[2.5px] bg-[#E60012] rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
