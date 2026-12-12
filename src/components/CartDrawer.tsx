import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { STORE_WHATSAPP_DISPLAY } from '../data/catalog';
import { CartItem, OrderRecord } from '../types/store';
import { CategoryOilBottleIcon, CategorySprocketIcon, CategoryToolsIcon } from './BrandIcons';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onPlaceDemoOrder: (customer: {
    name: string;
    phone: string;
    address: string;
  }) => OrderRecord;
  onTrackNewOrder: (orderId: string) => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceDemoOrder,
  onTrackNewOrder,
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'form' | 'confirmed'>('cart');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleClose = () => {
    if (checkoutStep === 'confirmed') {
      setCheckoutStep('cart');
      setConfirmedOrder(null);
    }
    onClose();
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim()) return;
    const order = onPlaceDemoOrder({
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
    });
    setConfirmedOrder(order);
    setCheckoutStep('confirmed');
    setName('');
    setPhone('');
    setAddress('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Cart">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
        onClick={handleClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="px-5 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#E60012]" />
            <h2 className="text-lg font-extrabold text-[#111111]">
              {checkoutStep === 'cart'
                ? 'Your Cart'
                : checkoutStep === 'form'
                  ? 'Delivery Details'
                  : 'Order Placed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Cart"
            className="p-1.5 rounded-lg text-neutral-500 hover:text-[#111111] hover:bg-[#F5F5F5] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {checkoutStep === 'confirmed' && confirmedOrder ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <p className="text-xs font-semibold text-neutral-500">Demo Order Confirmation</p>
                <h3 className="text-xl font-extrabold text-[#111111] mt-1">
                  Order #{confirmedOrder.id} Confirmed
                </h3>
                <p className="text-sm text-neutral-600 mt-1">
                  Preparing your parts for delivery to {confirmedOrder.address}.
                </p>
              </div>
              <div className="bg-[#F5F5F5] border border-[#E5E5E5] rounded-[12px] p-4 text-left text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-neutral-600">Customer</span>
                  <span className="font-bold text-[#111111]">{confirmedOrder.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Total (COD Demo)</span>
                  <span className="font-bold text-[#E60012] tabular-nums">
                    ৳ {confirmedOrder.total.toLocaleString('en-US')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Delivery Charge</span>
                  <span className="font-bold text-emerald-700">Free Across Bangladesh</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const id = confirmedOrder.id;
                  handleClose();
                  onTrackNewOrder(id);
                }}
                className="w-full py-3 rounded-full bg-[#E60012] hover:bg-[#C80010] text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Track Order #{confirmedOrder.id}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-12 h-12 text-neutral-300 mb-3" />
              <h3 className="text-base font-bold text-[#111111]">Your cart is empty</h3>
              <p className="text-sm text-neutral-500 mt-1 max-w-xs">
                Browse genuine helmets, engine oils, and bike parts to add items to your cart.
              </p>
            </div>
          ) : checkoutStep === 'form' ? (
            <form id="demo-checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
              <div className="bg-[#F5F5F5] border border-[#E5E5E5] rounded-[12px] p-3.5 text-xs text-neutral-700 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#E60012] shrink-0 mt-0.5" />
                <span>
                  Local Demo Checkout: No live payment is charged. Submitting generates a trackable
                  demo order ID for your session.
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#111111] mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Arifur Rahman"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#E60012]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#111111] mb-1">Mobile Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={`e.g. ${STORE_WHATSAPP_DISPLAY}`}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#E60012]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#111111] mb-1">
                  Delivery Address (All Over Bangladesh)
                </label>
                <textarea
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House, Road, Area, District..."
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#E60012]"
                />
              </div>

              <div className="border-t border-[#E5E5E5] pt-3 space-y-1.5 text-sm">
                <div className="flex justify-between text-neutral-600">
                  <span>Items ({items.reduce((s, i) => s + i.quantity, 0)})</span>
                  <span className="tabular-nums">৳ {subtotal.toLocaleString('en-US')}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Delivery</span>
                  <span className="font-semibold text-emerald-700">Free</span>
                </div>
                <div className="flex justify-between font-extrabold text-[#111111] text-base pt-1">
                  <span>Total (Cash on Delivery)</span>
                  <span className="text-[#E60012] tabular-nums">
                    ৳ {subtotal.toLocaleString('en-US')}
                  </span>
                </div>
              </div>
            </form>
          ) : (
            <div className="space-y-3.5">
              {items.map(({ product, quantity }) => (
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
                    <div className="mt-2 flex items-center gap-2">
                      <div className="inline-flex items-center border border-[#E5E5E5] rounded-full">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="w-7 h-7 flex items-center justify-center text-[#111111] hover:text-[#E60012] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2 text-xs font-bold tabular-nums">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="w-7 h-7 flex items-center justify-center text-[#111111] hover:text-[#E60012] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`Remove ${product.name}`}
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

        {items.length > 0 && checkoutStep !== 'confirmed' && (
          <div className="p-5 border-t border-[#E5E5E5] bg-[#F5F5F5]/60 space-y-3">
            {checkoutStep === 'cart' ? (
              <>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-neutral-600">Subtotal (Free Delivery)</span>
                  <span className="text-lg font-extrabold text-[#E60012] tabular-nums">
                    ৳ {subtotal.toLocaleString('en-US')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setCheckoutStep('form')}
                  className="w-full py-3 rounded-full bg-[#E60012] hover:bg-[#C80010] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('cart')}
                  className="px-4 py-3 rounded-full border border-[#E5E5E5] bg-white text-sm font-bold text-[#111111] hover:bg-[#F5F5F5] cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="demo-checkout-form"
                  className="flex-1 py-3 rounded-full bg-[#E60012] hover:bg-[#C80010] text-white font-bold text-sm cursor-pointer shadow-md"
                >
                  Place Demo Order
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
