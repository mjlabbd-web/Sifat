/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { RacingSlashAccent } from './components/BrandIcons';
import { CartDrawer } from './components/CartDrawer';
import { CategorySection } from './components/CategorySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import {
  AboutUsView,
  AccountView,
  ContactUsView,
  TrackOrderView,
} from './components/PagesView';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { PromoBanners } from './components/PromoBanners';
import { ServiceFeatures } from './components/ServiceFeatures';
import { ShopView } from './components/ShopView';
import { WishlistDrawer } from './components/WishlistDrawer';
import { DEMO_ORDERS, PRODUCTS } from './data/catalog';
import { CartItem, CategorySlug, NavPage, OrderRecord, Product } from './types/store';

const STORAGE_KEYS = {
  cart: 'ss_autosolution_cart_v1',
  wishlist: 'ss_autosolution_wishlist_v1',
  orders: 'ss_autosolution_orders_v1',
};

export default function App() {
  const [pageHistory, setPageHistory] = useState<NavPage[]>(['home']);
  const activePage = pageHistory[pageHistory.length - 1] ?? 'home';

  const [activeCategory, setActiveCategory] = useState<CategorySlug>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [trackOrderId, setTrackOrderId] = useState<string | undefined>(undefined);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.cart);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.wishlist);
      return raw ? (JSON.parse(raw) as Product[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.orders);
      return raw ? (JSON.parse(raw) as OrderRecord[]) : DEMO_ORDERS;
    } catch {
      return DEMO_ORDERS;
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const featuredProducts = useMemo(() => PRODUCTS.filter((p) => p.featured).slice(0, 5), []);
  const wishlistIds = useMemo(() => new Set(wishlist.map((p) => p.id)), [wishlist]);
  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const navigateTo = (page: NavPage) => {
    setPageHistory((prev) => {
      if (page === 'home') return ['home'];
      if (prev[prev.length - 1] === page) return prev;
      return [...prev, page];
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setPageHistory((prev) => {
      if (prev.length <= 1) return ['home'];
      return prev.slice(0, -1);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category: CategorySlug) => {
    setActiveCategory(category);
    navigateTo('shop');
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
  };

  const handleSearchSubmit = () => {
    navigateTo('shop');
  };

  const handleAddToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    showToast(`${product.name} added to cart`);
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        showToast(`${product.name} removed from wishlist`);
        return prev.filter((p) => p.id !== product.id);
      }
      showToast(`${product.name} saved to wishlist`);
      return [...prev, product];
    });
  };

  const handlePlaceCartOrder = (customer: {
    name: string;
    phone: string;
    address: string;
  }): OrderRecord => {
    const newId = `SM-2025-${Math.floor(1100 + Math.random() * 8800)}`;
    const newOrder: OrderRecord = {
      id: newId,
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      customerName: customer.name,
      phone: customer.phone,
      address: customer.address,
      items: cart.map((c) => ({
        name: c.product.name,
        quantity: c.quantity,
        price: c.product.price,
      })),
      total: cart.reduce((s, c) => s + c.product.price * c.quantity, 0),
      statusStep: 1,
      estimatedDelivery: 'Preparing Shipment · Delivery in 24–48 hrs',
      isDemo: true,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const handlePlaceDirectOrder = ({
    product,
    quantity,
    name,
    phone,
    address,
  }: {
    product: Product;
    quantity: number;
    name: string;
    phone: string;
    address: string;
  }): OrderRecord => {
    const newId = `SM-2025-${Math.floor(1100 + Math.random() * 8800)}`;
    const newOrder: OrderRecord = {
      id: newId,
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      customerName: name,
      phone,
      address,
      items: [
        {
          name: product.name,
          quantity,
          price: product.price,
        },
      ],
      total: product.price * quantity,
      statusStep: 1,
      estimatedDelivery: 'Preparing Shipment · Delivery in 24–48 hrs',
      isDemo: true,
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const handleTrackOrderId = (orderId: string) => {
    setTrackOrderId(orderId);
    navigateTo('track');
  };

  const handleSocialClick = (platform: string) => {
    showToast(`SS AutoSolution ${platform} channel selected`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <Header
        activePage={activePage}
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        cartCount={totalCartItems}
        wishlistCount={wishlist.length}
        onNavigate={navigateTo}
        onBack={handleBack}
        onSelectCategory={handleSelectCategory}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onSocialClick={handleSocialClick}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            {/* Hero Banner + Centered Contact on WhatsApp */}
            <HeroBanner onShopNow={() => handleSelectCategory('all')} />

            {/* Our Categories (6 cards) */}
            <CategorySection
              onSelectCategory={handleSelectCategory}
              onViewAll={() => handleSelectCategory('all')}
            />

            {/* Two Promotional Banners */}
            <PromoBanners onSelectCategory={handleSelectCategory} />

            {/* Featured Products (5 cards) */}
            <section className="max-w-[1280px] mx-auto px-3 sm:px-6 pt-4 pb-2">
              <div className="flex items-center justify-between gap-4 mb-3.5 sm:mb-4">
                <div className="flex items-center gap-2">
                  <RacingSlashAccent className="w-5 h-4 sm:w-6 sm:h-5 shrink-0" />
                  <h2 className="text-lg sm:text-2xl font-extrabold text-[#111111] tracking-tight">
                    Featured Products
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectCategory('all')}
                  className="text-xs sm:text-sm font-bold text-[#E60012] hover:text-[#C80010] inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <span>View All Products</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                {featuredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlistIds.has(product.id)}
                    onAddToCart={(p) => handleAddToCart(p, 1)}
                    onToggleWishlist={handleToggleWishlist}
                    onSelectProduct={setSelectedProduct}
                  />
                ))}
              </div>
            </section>

            {/* Service Features Bar */}
            <ServiceFeatures />
          </>
        )}

        {activePage === 'shop' && (
          <>
            <ShopView
              activeCategory={activeCategory}
              searchQuery={searchQuery}
              wishlistIds={wishlistIds}
              onResetFilters={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              onSearchChange={setSearchQuery}
              onAddToCart={(p) => handleAddToCart(p, 1)}
              onToggleWishlist={handleToggleWishlist}
              onSelectProduct={setSelectedProduct}
            />
            <ServiceFeatures />
          </>
        )}

        {activePage === 'about' && (
          <>
            <AboutUsView onNavigate={navigateTo} />
            <ServiceFeatures />
          </>
        )}

        {activePage === 'contact' && (
          <>
            <ContactUsView />
            <ServiceFeatures />
          </>
        )}

        {activePage === 'track' && (
          <>
            <TrackOrderView orders={orders} initialOrderId={trackOrderId} />
            <ServiceFeatures />
          </>
        )}

        {activePage === 'account' && (
          <AccountView
            orders={orders}
            wishlistCount={wishlist.length}
            cartCount={totalCartItems}
            onOpenCart={() => setCartOpen(true)}
            onOpenWishlist={() => setWishlistOpen(true)}
            onTrackOrder={handleTrackOrderId}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} onSocialClick={handleSocialClick} />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceDemoOrder={handlePlaceCartOrder}
        onTrackNewOrder={handleTrackOrderId}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        items={wishlist}
        onClose={() => setWishlistOpen(false)}
        onMoveToCart={(product) => {
          handleAddToCart(product, 1);
          setWishlistOpen(false);
          setCartOpen(true);
        }}
        onRemove={handleToggleWishlist}
      />

      <ProductModal
        product={selectedProduct}
        isWishlisted={selectedProduct ? wishlistIds.has(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        onPlaceDirectOrder={handlePlaceDirectOrder}
        onTrackOrder={handleTrackOrderId}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#111111] text-white px-4 py-2.5 rounded-full shadow-lg border border-white/15 flex items-center gap-2 text-xs sm:text-sm font-semibold"
        >
          <CheckCircle2 className="w-4 h-4 text-[#E60012] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
