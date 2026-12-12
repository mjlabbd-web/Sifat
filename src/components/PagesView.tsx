import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Headset,
  Heart,
  Mail,
  MapPin,
  Package,
  Phone,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  Truck,
  User,
} from 'lucide-react';
import { ASSETS, STORE_WHATSAPP_DISPLAY, getWhatsAppUrl } from '../data/catalog';
import { NavPage, OrderRecord } from '../types/store';
import { RacingSlashAccent, WhatsAppIcon } from './BrandIcons';

export function AboutUsView({ onNavigate }: { onNavigate: (p: NavPage) => void }) {
  return (
    <section className="max-w-[1280px] mx-auto px-3 sm:px-6 py-6 sm:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-white border border-[#E5E5E5] rounded-[12px] p-6 sm:p-8 shadow-sm">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2">
            <RacingSlashAccent className="w-6 h-5" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111111]">
              About <span className="text-[#E60012]">SS AutoSolution</span>
            </h1>
          </div>
          <p className="text-base font-bold text-[#111111]">
            Drive Better. Go Further — Your Trusted Motor Parts Store Across Bangladesh.
          </p>
          <p className="text-sm text-neutral-700 leading-relaxed">
            Founded for passionate riders and everyday commuters alike, SS AutoSolution supplies 100%
            genuine motorcycle helmets, synthetic engine oils (Yamalube, HIPRO MX5, Motul, NIPRO),
            CNC accessories, sprockets, and workshop equipment with doorstep delivery across all 64
            districts of Bangladesh.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="bg-[#F5F5F5] rounded-[12px] p-4 border border-[#E5E5E5]">
              <ShieldCheck className="w-6 h-6 text-[#E60012] mb-1.5" />
              <p className="text-sm font-extrabold text-[#111111]">100% Genuine</p>
              <p className="text-xs text-neutral-600 mt-0.5">Verified authentic OEM &amp; racing parts</p>
            </div>
            <div className="bg-[#F5F5F5] rounded-[12px] p-4 border border-[#E5E5E5]">
              <Truck className="w-6 h-6 text-[#E60012] mb-1.5" />
              <p className="text-sm font-extrabold text-[#111111]">Nationwide Reach</p>
              <p className="text-xs text-neutral-600 mt-0.5">Fast delivery all over Bangladesh</p>
            </div>
            <div className="bg-[#F5F5F5] rounded-[12px] p-4 border border-[#E5E5E5]">
              <Headset className="w-6 h-6 text-[#E60012] mb-1.5" />
              <p className="text-sm font-extrabold text-[#111111]">24/7 Rider Support</p>
              <p className="text-xs text-neutral-600 mt-0.5">Fitment advice before you buy</p>
            </div>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="px-6 py-2.5 rounded-full bg-[#E60012] hover:bg-[#C80010] text-white text-sm font-bold cursor-pointer"
            >
              Explore Our Catalog
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[12px] overflow-hidden border border-[#E5E5E5] bg-[#F5F5F5]">
            <img
              src={ASSETS.heroBanner}
              alt="SS AutoSolution Motorcycle and Genuine Parts Collection"
              referrerPolicy="no-referrer"
              className="w-full h-64 sm:h-72 object-cover object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactUsView() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <section className="max-w-[1280px] mx-auto px-3 sm:px-6 py-6 sm:py-8">
      <div className="flex items-center gap-2 mb-6">
        <RacingSlashAccent className="w-6 h-5" />
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111111]">Contact Us</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 space-y-4">
            <h2 className="text-lg font-extrabold text-[#111111]">SS AutoSolution Support Desk</h2>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#E60012] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-[#111111]">Showroom &amp; Dispatch Center</p>
                <p className="text-xs text-neutral-600 mt-0.5">
                  Bangshal Motor Parts Market, Dhaka 1100, Bangladesh
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#E60012] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-[#111111]">WhatsApp &amp; Rider Helpline</p>
                <p className="text-xs text-neutral-600 mt-0.5 tabular-nums">
                  {STORE_WHATSAPP_DISPLAY}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#E60012] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-[#111111]">Email Support</p>
                <p className="text-xs text-neutral-600 mt-0.5">support@ssautosolution.demo</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#E60012] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-[#111111]">Service Hours</p>
                <p className="text-xs text-neutral-600 mt-0.5">
                  Saturday – Thursday: 9:30 AM – 9:00 PM
                </p>
              </div>
            </div>

            <a
              href={getWhatsAppUrl(null)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat on WhatsApp ({STORE_WHATSAPP_DISPLAY})</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#E5E5E5] rounded-[12px] p-6">
          <h2 className="text-lg font-extrabold text-[#111111] mb-4">Send Us a Message</h2>
          {sent ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-[12px] p-5 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <p className="text-sm font-bold text-[#111111]">
                Demo inquiry received by SS AutoSolution Support
              </p>
              <p className="text-xs text-neutral-600">
                Thank you for reaching out. A parts specialist will assist with your bike model.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-2 px-4 py-2 rounded-full bg-[#111111] text-white text-xs font-bold cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#E60012]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={STORE_WHATSAPP_DISPLAY}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#E60012]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#111111] mb-1">
                  Part / Bike Model Inquiry
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us your motorcycle model and which part or engine oil you need..."
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#E60012]"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#E60012] hover:bg-[#C80010] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function TrackOrderView({
  orders,
  initialOrderId,
}: {
  orders: OrderRecord[];
  initialOrderId?: string;
}) {
  const [orderInput, setOrderInput] = useState(initialOrderId || orders[0]?.id || 'SM-2025-1042');
  const [searchedId, setSearchedId] = useState(initialOrderId || orders[0]?.id || 'SM-2025-1042');

  const matchedOrder = orders.find(
    (o) => o.id.toLowerCase() === searchedId.trim().toLowerCase()
  );

  const steps = ['Order Placed', 'Packed & Checked', 'Dispatched', 'Out for Delivery', 'Delivered'];

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchedId(orderInput.trim());
  };

  return (
    <section className="max-w-[1280px] mx-auto px-3 sm:px-6 py-6 sm:py-8">
      <div className="flex items-center gap-2 mb-5">
        <RacingSlashAccent className="w-6 h-5" />
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111111]">Track Order</h1>
      </div>

      <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 sm:p-7 space-y-6">
        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3 max-w-xl">
          <input
            type="text"
            value={orderInput}
            onChange={(e) => setOrderInput(e.target.value)}
            placeholder="Enter Order ID (e.g. SM-2025-1042)"
            aria-label="Order ID"
            className="flex-1 px-4 py-2.5 text-sm border border-[#E5E5E5] rounded-lg bg-[#F5F5F5] focus:bg-white focus:outline-none focus:border-[#E60012]"
          />
          <button
            type="submit"
            className="px-6 py-2.5 rounded-lg bg-[#E60012] hover:bg-[#C80010] text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Track Order</span>
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-neutral-500 font-semibold">Recent Demo Orders:</span>
          {orders.map((ord) => (
            <button
              key={ord.id}
              type="button"
              onClick={() => {
                setOrderInput(ord.id);
                setSearchedId(ord.id);
              }}
              className={`px-3 py-1 rounded-md font-bold tabular-nums cursor-pointer transition-colors ${
                searchedId.toLowerCase() === ord.id.toLowerCase()
                  ? 'bg-[#111111] text-white'
                  : 'bg-[#F5F5F5] text-[#111111] hover:bg-neutral-200'
              }`}
            >
              {ord.id}
            </button>
          ))}
        </div>

        {matchedOrder ? (
          <div className="border-t border-[#E5E5E5] pt-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-neutral-500 font-medium">
                  Order #{matchedOrder.id} · Placed {matchedOrder.date}
                </p>
                <h2 className="text-lg font-extrabold text-[#111111] mt-0.5">
                  {matchedOrder.estimatedDelivery}
                </h2>
              </div>
              <div className="text-right">
                <p className="text-xs text-neutral-500">Order Total</p>
                <p className="text-lg font-extrabold text-[#E60012] tabular-nums">
                  ৳ {matchedOrder.total.toLocaleString('en-US')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {steps.map((label, idx) => {
                const completed = idx <= matchedOrder.statusStep;
                return (
                  <div
                    key={label}
                    className={`p-3 rounded-[10px] border text-left ${
                      completed
                        ? 'border-[#E60012] bg-[#E60012]/5'
                        : 'border-[#E5E5E5] bg-[#F5F5F5]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center tabular-nums ${
                          completed
                            ? 'bg-[#E60012] text-white'
                            : 'bg-neutral-300 text-neutral-700'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      {completed && <CheckCircle2 className="w-4 h-4 text-[#E60012]" />}
                    </div>
                    <p
                      className={`text-xs font-bold ${
                        completed ? 'text-[#111111]' : 'text-neutral-500'
                      }`}
                    >
                      {label}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="bg-[#F5F5F5] border border-[#E5E5E5] rounded-[12px] p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <p className="font-bold text-[#111111] mb-1">Delivery Recipient</p>
                <p className="text-neutral-700">{matchedOrder.customerName}</p>
                <p className="text-neutral-600">{matchedOrder.phone}</p>
                <p className="text-neutral-600 mt-0.5">{matchedOrder.address}</p>
              </div>
              <div>
                <p className="font-bold text-[#111111] mb-1">Items in Shipment</p>
                <ul className="space-y-1">
                  {matchedOrder.items.map((item) => (
                    <li key={item.name} className="flex justify-between text-neutral-700">
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-bold tabular-nums">
                        ৳ {(item.price * item.quantity).toLocaleString('en-US')}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-[#F5F5F5] border border-[#E5E5E5] rounded-[12px] p-6 text-center">
            <Package className="w-9 h-9 text-neutral-400 mx-auto mb-2" />
            <p className="text-sm font-bold text-[#111111]">
              No order found matching &ldquo;{searchedId}&rdquo;
            </p>
            <p className="text-xs text-neutral-600 mt-1">
              Select one of the demo orders above or place a new order.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export function AccountView({
  orders,
  wishlistCount,
  cartCount,
  onOpenCart,
  onOpenWishlist,
  onTrackOrder,
}: {
  orders: OrderRecord[];
  wishlistCount: number;
  cartCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onTrackOrder: (orderId: string) => void;
}) {
  return (
    <section className="max-w-[1280px] mx-auto px-3 sm:px-6 py-6 sm:py-8 space-y-6">
      <div className="flex items-center gap-2">
        <RacingSlashAccent className="w-6 h-5" />
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111111]">Rider Account</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white border border-[#E5E5E5] rounded-[12px] p-6 space-y-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-full bg-[#E60012]/10 text-[#E60012] flex items-center justify-center shrink-0">
              <User className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-[#111111]">Guest Rider Profile</h2>
              <p className="text-xs text-neutral-500">Local Demo Session · Dhaka, Bangladesh</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenCart}
              className="p-3 rounded-[10px] bg-[#F5F5F5] border border-[#E5E5E5] text-left hover:border-[#E60012] cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#E60012] mb-1" />
              <p className="text-lg font-extrabold text-[#111111] tabular-nums">{cartCount}</p>
              <p className="text-xs text-neutral-600">Cart Items</p>
            </button>
            <button
              type="button"
              onClick={onOpenWishlist}
              className="p-3 rounded-[10px] bg-[#F5F5F5] border border-[#E5E5E5] text-left hover:border-[#E60012] cursor-pointer"
            >
              <Heart className="w-4 h-4 text-[#E60012] mb-1" />
              <p className="text-lg font-extrabold text-[#111111] tabular-nums">{wishlistCount}</p>
              <p className="text-xs text-neutral-600">Saved Wishlist</p>
            </button>
          </div>
        </div>

        <div className="lg:col-span-8 bg-white border border-[#E5E5E5] rounded-[12px] p-6">
          <h2 className="text-base font-extrabold text-[#111111] mb-4">Recent Orders (Demo)</h2>
          <div className="space-y-3">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-[10px] border border-[#E5E5E5] bg-[#F5F5F5]/50"
              >
                <div>
                  <p className="text-sm font-extrabold text-[#111111] tabular-nums">
                    Order #{ord.id}
                  </p>
                  <p className="text-xs text-neutral-600">
                    {ord.date} · {ord.items.length} item(s) · {ord.estimatedDelivery}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-extrabold text-[#E60012] tabular-nums">
                    ৳ {ord.total.toLocaleString('en-US')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onTrackOrder(ord.id)}
                    className="px-3.5 py-1.5 rounded-full bg-[#111111] hover:bg-[#E60012] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Track
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
