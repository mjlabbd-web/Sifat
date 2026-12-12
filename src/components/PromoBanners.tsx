import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/catalog';
import { CategorySlug } from '../types/store';

interface PromoBannersProps {
  onSelectCategory: (category: CategorySlug) => void;
}

export function PromoBanners({ onSelectCategory }: PromoBannersProps) {
  return (
    <section className="max-w-[1280px] mx-auto px-3 sm:px-6 py-3 sm:py-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
        {/* Left Banner: Premium Helmet */}
        <div className="relative overflow-hidden rounded-[12px] bg-[#141414] racing-stripes-dark border border-[#262626] min-h-[175px] sm:min-h-[225px] flex items-center shadow-[0_4px_16px_rgba(0,0,0,0.08)]">
          <div
            className="absolute -right-10 -bottom-10 w-32 h-32 bg-[#E60012] rotate-45 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -left-10 -top-10 w-24 h-24 bg-[#E60012]/80 -rotate-45 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full grid grid-cols-12 items-center px-4 sm:px-7 py-4 gap-2 sm:gap-3">
            <div className="col-span-5 sm:col-span-6 flex items-center justify-center">
              <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-full bg-white/95 p-2.5 flex items-center justify-center shadow-[0_0_32px_rgba(230,0,18,0.28)]">
                <img
                  src={ASSETS.helmet}
                  alt="Black and Red Full Face Motorcycle Helmet"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="col-span-7 sm:col-span-6 flex flex-col items-start text-left">
              <p className="font-display italic font-bold text-white text-lg sm:text-2xl leading-none">
                Premium
              </p>
              <h3 className="font-display italic font-extrabold text-[#E60012] text-3xl sm:text-5xl leading-none mt-0.5">
                Helmet
              </h3>
              <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm italic text-neutral-200 font-medium">
                Safety First, Ride Better...
              </p>

              <button
                type="button"
                onClick={() => onSelectCategory('helmet')}
                className="mt-3 sm:mt-4 bg-white hover:bg-neutral-100 text-[#111111] font-bold text-xs sm:text-sm px-4 sm:px-5 py-1.5 sm:py-2 rounded-full inline-flex items-center gap-1.5 shadow-sm transition-all cursor-pointer active:scale-[0.98]"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Banner: High Quality Engine Oil */}
        <div className="relative overflow-hidden rounded-[12px] bg-white border border-[#E5E5E5] min-h-[175px] sm:min-h-[225px] flex items-center shadow-[0_4px_16px_rgba(0,0,0,0.05)]">
          <img
            src={ASSETS.engineOilPour}
            alt="Golden synthetic engine oil pouring into a motorcycle engine"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-right pointer-events-none"
          />
          <div
            className="absolute inset-y-0 left-0 w-[62%] bg-gradient-to-r from-white via-white/95 to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -right-10 -bottom-10 w-28 h-28 bg-[#E60012] rotate-45 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -left-10 -bottom-10 w-20 h-20 bg-[#111111] rotate-45 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 px-5 sm:px-8 py-4 max-w-[65%]">
            <p className="font-display italic font-extrabold text-[#111111] text-lg sm:text-2xl leading-none">
              High Quality
            </p>
            <h3 className="font-display italic font-extrabold text-[#E60012] text-2xl sm:text-[42px] leading-[1.02] mt-0.5">
              Engine Oil
            </h3>
            <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm italic font-semibold text-[#111111] leading-snug">
              Keep Your Engine
              <br />
              Healthy &amp; Powerful
            </p>

            <button
              type="button"
              onClick={() => onSelectCategory('mobil')}
              className="mt-3 sm:mt-4 bg-[#E60012] hover:bg-[#C80010] text-white font-bold text-xs sm:text-sm px-4 sm:px-5 py-1.5 sm:py-2 rounded-full inline-flex items-center gap-1.5 shadow-[0_4px_12px_rgba(230,0,18,0.28)] transition-all cursor-pointer active:scale-[0.98]"
            >
              <span>Buy Now</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
