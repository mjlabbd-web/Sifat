import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { STORE_WHATSAPP_DISPLAY, getWhatsAppUrl } from '../data/catalog';
import { OrderRecord, Product } from '../types/store';
import {
  CategoryOilBottleIcon,
  CategorySprocketIcon,
  CategoryToolsIcon,
  WhatsAppIcon,
} from './BrandIcons';

interface ProductModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onToggleWishlist: (product: Product) => void;
  onPlaceDirectOrder: (payload: {
    product: Product;
    quantity: number;
    name: string;
    phone: string;
    address: string;
  }) => OrderRecord;
  onTrackOrder: (orderId: string) => void;
}

export function ProductModal({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
  onPlaceDirectOrder,
  onTrackOrder,
}: ProductModalProps) {
  const [qty, setQty] = useState(1);
  const [step, setStep] = useState<'actions' | 'buy' | 'confirmed'>('actions');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (product) {
      setQty(1);
      setStep('actions');
      setConfirmedOrder(null);
    }
  }, [product]);

  if (!product) return null;

  const totalPrice = product.price * qty;

  const handleDirectOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim()) return;
    const order = onPlaceDirectOrder({
      product,
      quantity: qty,
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
    });
    setConfirmedOrder(order);
    setStep('confirmed');
    setName('');
    setPhone('');
    setAddress('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-3xl bg-white rounded-[12px] border border-[#E5E5E5] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#E5E5E5] bg-[#F5F5F5]">
          <button
            type="button"
            onClick={() => {
              if (step === 'buy') {
                setStep('actions');
              } else {
                onClose();
              }
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E5E5E5] hover:border-[#E60012] text-xs font-bold text-[#111111] hover:text-[#E60012] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="p-1.5 rounded-full bg-white border border-[#E5E5E5] text-[#111111] hover:bg-[#E60012] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-white p-6 sm:p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#E5E5E5]">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full max-h-[300px] object-contain"
              />
            ) : product.visualFallback === 'oil-svg' ? (
              <CategoryOilBottleIcon className="w-44 h-44" />
            ) : product.visualFallback === 'sprocket-svg' ? (
              <CategorySprocketIcon className="w-44 h-44" />
            ) : (
              <CategoryToolsIcon className="w-44 h-44" />
            )}
          </div>

          <div className="p-6 sm:p-7 flex flex-col justify-between">
            {step === 'confirmed' && confirmedOrder ? (
              <div className="py-4 text-center space-y-4 my-auto">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-neutral-500">Demo Order Confirmation</p>
                  <h2 className="text-xl font-extrabold text-[#111111] mt-1">
                    Order #{confirmedOrder.id} Confirmed
                  </h2>
                  <p className="text-sm text-neutral-600 mt-1">
                    {product.name} × {qty} will be delivered to {confirmedOrder.address}.
                  </p>
                </div>
                <div className="bg-[#F5F5F5] border border-[#E5E5E5] rounded-[10px] p-3.5 text-left text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Total (COD Demo)</span>
                    <span className="font-extrabold text-[#E60012] tabular-nums">
                      ৳ {confirmedOrder.total.toLocaleString('en-US')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Delivery</span>
                    <span className="font-bold text-emerald-700">Free Across Bangladesh</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const id = confirmedOrder.id;
                    onClose();
                    onTrackOrder(id);
                  }}
                  className="w-full py-3 rounded-full bg-[#E60012] hover:bg-[#C80010] text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Track Order #{confirmedOrder.id}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : step === 'buy' ? (
              <form onSubmit={handleDirectOrderSubmit} className="space-y-3.5 my-auto">
                <div>
                  <h2 className="text-lg font-extrabold text-[#111111]">
                    Buy This Parts — {product.name}
                  </h2>
                  <p className="text-sm font-extrabold text-[#E60012] tabular-nums mt-0.5">
                    Total: ৳ {totalPrice.toLocaleString('en-US')} ({qty} pcs · Free Delivery)
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Arifur Rahman"
                    className="w-full px-3 py-2 text-sm border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#E60012]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={STORE_WHATSAPP_DISPLAY}
                    className="w-full px-3 py-2 text-sm border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#E60012]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    Delivery Address (Bangladesh)
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House, Road, Area, District..."
                    className="w-full px-3 py-2 text-sm border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#E60012]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-5 rounded-full bg-[#E60012] hover:bg-[#C80010] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Confirm Demo Order</span>
                </button>
              </form>
            ) : (
              <>
                <div>
                  <div className="flex items-center gap-2 text-xs text-neutral-500">
                    <span>{product.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.brand}</span>
                    <span aria-hidden="true">·</span>
                    <span>SKU: {product.sku}</span>
                  </div>

                  <h2 className="mt-1.5 text-xl sm:text-2xl font-extrabold text-[#111111]">
                    {product.name}
                  </h2>

                  <div className="mt-2 flex items-center gap-3">
                    <span className="text-2xl font-extrabold text-[#E60012] tabular-nums">
                      ৳ {product.price.toLocaleString('en-US')}
                    </span>
                    <div className="flex items-center gap-1 text-xs">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="font-bold text-[#111111] tabular-nums">
                        {product.rating.toFixed(1)}
                      </span>
                      <span className="text-neutral-500 tabular-nums">
                        ({product.reviews} reviews)
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-neutral-700 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="mt-3 text-xs text-neutral-600">
                    <span className="font-bold text-[#111111]">Fitment:</span> {product.compatibility}
                  </div>

                  <ul className="mt-3 space-y-1.5">
                    {product.specs.map((spec) => (
                      <li key={spec} className="text-xs text-neutral-700 flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#E60012] shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E5E5] space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#E5E5E5] rounded-full">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#111111] hover:text-[#E60012] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-sm font-bold tabular-nums">{qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#111111] hover:text-[#E60012] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product)}
                      className={`px-3.5 py-1.5 rounded-full border text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                        isWishlisted
                          ? 'border-[#E60012] bg-[#E60012]/10 text-[#E60012]'
                          : 'border-[#E5E5E5] text-neutral-600 hover:border-[#E60012] hover:text-[#E60012]'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-[#E60012]' : ''}`} />
                      <span>{isWishlisted ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>

                  {/* Add to Cart + Buy This Parts + Contact WhatsApp */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onAddToCart(product, qty);
                        onClose();
                      }}
                      className="py-2.5 px-4 rounded-full bg-[#E60012] hover:bg-[#C80010] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                    >
                      <ShoppingCart className="w-4 h-4 shrink-0" />
                      <span>Add to Cart</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep('buy')}
                      className="py-2.5 px-4 rounded-full bg-[#111111] hover:bg-neutral-800 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4 shrink-0" />
                      <span>Buy This Parts</span>
                    </button>
                  </div>

                  <a
                    href={getWhatsAppUrl(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Contact WhatsApp ({STORE_WHATSAPP_DISPLAY})</span>
                  </a>

                  <div className="flex items-center justify-between text-[11px] text-neutral-600">
                    <span className="inline-flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5 text-[#E60012]" />
                      Free Delivery All Over Bangladesh
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#E60012]" />
                      100% Genuine Guaranteed
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
