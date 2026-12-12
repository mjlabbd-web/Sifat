import React from 'react';
import { ArrowRight, Headset, ShieldCheck, Tag } from 'lucide-react';
import { ASSETS, getWhatsAppUrl } from '../data/catalog';
import { WhatsAppIcon } from './BrandIcons';

interface HeroBannerProps {
  onShopNow: () => void;
}

export function HeroBanner({ onShopNow }: HeroBannerProps) {
  return (
    <section className="relative w-full bg-white overflow-hidden">
      <div className="relative w-full bg-white overflow-hidden border-b border-[#E5E5E5]">
        {/* Diagonal corner racing accents matching the screenshot */}
        <div
          className="absolute -left-8 -top-8 w-20 h-20 sm:w-28 sm:h-28 bg-[#E60012] -rotate-45 pointer-events-none z-20"
          aria-hidden="true"
        />
        <div
          className="absolute -left-10 -bottom-10 w-20 h-20 sm:w-28 sm:h-28 bg-[#111111] -rotate-45 pointer-events-none z-20"
          aria-hidden="true"
        />

        {/* Right/Center Artwork Layer from user's banner (visible on both mobile & desktop like the screenshot!) */}
        <div className="hidden sm:block absolute inset-y-0 right-0 w-[64%] lg:w-[63%] xl:w-[62%] pointer-events-none">
          <img
            src={ASSETS.heroBanner}
            alt="Sifat Motor Sports Motorcycle, Yamalube, HIPRO MX5, Motul Engine Oil and Founder Portrait"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-right select-none"
          />
          <div
            className="absolute inset-y-0 left-0 w-28 sm:w-36 lg:w-44 xl:w-52 bg-gradient-to-r from-white via-white/95 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Main Content Container */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-3 sm:px-6 min-h-[230px] sm:min-h-[300px] lg:min-h-[390px] xl:min-h-[430px] flex items-center">
          {/* Left Side Copy & CTA */}
          <div className="w-[54%] sm:w-[45%] py-4 sm:py-8 lg:py-10 flex flex-col items-start">
            <h1 className="font-display italic font-extrabold tracking-tight text-2xl sm:text-4xl lg:text-5xl xl:text-[56px] leading-[1.02]">
              <span className="text-[#111111]">Sifat </span>
              <span className="text-[#E60012]">Motor</span>
            </h1>

            <p className="mt-1 text-xs sm:text-base lg:text-xl font-bold text-[#111111] tracking-tight">
              Your Trusted Motor Parts Store
            </p>

            <p className="mt-1 sm:mt-2 text-[10px] sm:text-xs lg:text-sm font-medium text-[#111111]/85">
              Premium Quality <span className="text-neutral-400 mx-0.5">|</span> Best Price{' '}
              <span className="text-neutral-400 mx-0.5">|</span> Expert Support
            </p>

            {/* 3 Feature Items */}
            <div className="mt-3 sm:mt-5 grid grid-cols-3 gap-1.5 sm:gap-5 w-full max-w-[350px]">
              <div className="flex flex-col items-start gap-0.5 sm:gap-1">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#E60012]/10 text-[#E60012] flex items-center justify-center">
                  <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
                </div>
                <span className="text-[9.5px] sm:text-xs font-bold text-[#111111] leading-tight">
                  Genuine
                  <br />
                  Products
                </span>
              </div>

              <div className="flex flex-col items-start gap-0.5 sm:gap-1">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#E60012]/10 text-[#E60012] flex items-center justify-center">
                  <Tag className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
                </div>
                <span className="text-[9.5px] sm:text-xs font-bold text-[#111111] leading-tight">
                  Best
                  <br />
                  Price
                </span>
              </div>

              <div className="flex flex-col items-start gap-0.5 sm:gap-1">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#111111]/10 text-[#111111] flex items-center justify-center">
                  <Headset className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
                </div>
                <span className="text-[9.5px] sm:text-xs font-bold text-[#111111] leading-tight">
                  Expert
                  <br />
                  Support
                </span>
              </div>
            </div>

            {/* Primary Red CTA Button */}
            <div className="mt-3.5 sm:mt-6">
              <button
                type="button"
                onClick={onShopNow}
                className="bg-[#E60012] hover:bg-[#C80010] text-white font-bold text-xs sm:text-sm lg:text-base px-4 sm:px-7 py-2 sm:py-3 rounded-full shadow-[0_6px_18px_rgba(230,0,18,0.28)] hover:shadow-[0_8px_22px_rgba(230,0,18,0.38)] inline-flex items-center gap-1.5 sm:gap-2 transition-all duration-150 cursor-pointer active:scale-[0.98]"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Narrow Mobile (< sm) Right Side Artwork matching the screenshot side-by-side */}
          <div className="sm:hidden absolute inset-y-0 right-0 w-[55%] pointer-events-none">
            <img
              src={ASSETS.heroBanner}
              alt="Sifat Motor Sports Motorcycle, Engine Oil and Portrait"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-right select-none"
            />
            <div
              className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white via-white/90 to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Centered Slider Dots + Green "Contact on WhatsApp" Pill exactly as shown in user's screenshot */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-2.5 pb-1 flex flex-col items-center justify-center gap-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-[#E60012]" />
          <span className="w-2 h-2 rounded-full bg-neutral-300" />
          <span className="w-2 h-2 rounded-full bg-neutral-300" />
        </div>

        <a
          href={getWhatsAppUrl(null)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 px-7 sm:px-9 py-2.5 sm:py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm sm:text-base shadow-[0_6px_18px_rgba(37,211,102,0.34)] transition-all duration-150 active:scale-[0.98]"
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0" />
          <span>Contact on WhatsApp</span>
        </a>
      </div>
    </section>
  );
}
