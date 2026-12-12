import React, { useState } from 'react';
import { ChevronRight, Heart, Send } from 'lucide-react';
import { STORE_WHATSAPP_DISPLAY, getWhatsAppUrl } from '../data/catalog';
import { NavPage } from '../types/store';
import {
  BrandLogo,
  FacebookIcon,
  TikTokIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from './BrandIcons';

interface FooterProps {
  onNavigate: (page: NavPage) => void;
  onSocialClick: (platform: string) => void;
}

export function Footer({ onNavigate, onSocialClick }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubscribedEmail(trimmed);
    setEmail('');
  };

  const quickLinks: { id: NavPage; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact Us' },
  ];

  return (
    <footer className="relative bg-[#111111] text-white overflow-hidden mt-6">
      <div
        className="hidden sm:block absolute -right-12 bottom-6 w-36 h-36 bg-[#E60012] -rotate-45 opacity-90 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="hidden sm:block absolute -right-4 -bottom-10 w-24 h-24 bg-[#1F1F1F] -rotate-45 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-8 items-start">
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-left cursor-pointer"
              aria-label="SS AutoSolution Home"
            >
              <BrandLogo variant="dark" />
            </button>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white mb-3">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-xs sm:text-sm text-neutral-300 hover:text-[#E60012] inline-flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#E60012]" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white mb-3">Follow Us</h3>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onSocialClick('Facebook')}
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-white text-[#111111] hover:bg-[#E60012] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <FacebookIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSocialClick('YouTube')}
                aria-label="YouTube"
                className="w-8 h-8 rounded-full bg-white text-[#111111] hover:bg-[#E60012] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <YouTubeIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSocialClick('TikTok')}
                aria-label="TikTok"
                className="w-8 h-8 rounded-full bg-white text-[#111111] hover:bg-[#E60012] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <TikTokIcon className="w-4 h-4" />
              </button>
              <a
                href={getWhatsAppUrl(null)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp (${STORE_WHATSAPP_DISPLAY})`}
                className="w-8 h-8 rounded-full bg-white text-[#111111] hover:bg-[#25D366] hover:text-white flex items-center justify-center transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold text-white mb-3">Subscribe to our Newsletter</h3>
            <form
              onSubmit={handleSubscribe}
              className="flex items-center bg-white rounded-[8px] overflow-hidden max-w-md"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email Address"
                aria-label="Your Email Address"
                className="flex-1 bg-transparent px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-neutral-500 focus:outline-none min-w-0"
              />
              <button
                type="submit"
                aria-label="Subscribe to Newsletter"
                className="bg-[#E60012] hover:bg-[#C80010] text-white px-4 py-2.5 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            {subscribedEmail && (
              <p className="mt-2 text-xs text-emerald-400">
                Subscribed {subscribedEmail} to SS AutoSolution demo updates.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10 bg-[#0B0B0B]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-300">
          <p>© 2025 SS AutoSolution. All Rights Reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            <span>Designed with</span>
            <Heart className="w-3.5 h-3.5 fill-[#E60012] text-[#E60012]" aria-label="love" />
            <span>for Riders</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
