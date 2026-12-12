import React from 'react';
import { ArrowRight, Headset, ShieldCheck, Tag } from 'lucide-react';
import { ASSETS, getWhatsAppUrl } from '../data/catalog';
import { BrandLogo, WhatsAppIcon } from './BrandIcons';

interface HeroBannerProps {
  onShopNow: () => void;
}

export function HeroBanner({ onShopNow }: HeroBannerProps) {
  return (
    <section className="relative w-full bg-white overflow-hidden">
      <div className="relative w-full bg-gradient-to-b from-white via-[#FAFAFB] to-[#F4F4F6] overflow-hidden border-b border-[#E5E5E5]">
        {/* Diagonal corner racing accents */}
        <div
          className="absolute -left-8 -top-8 w-20 h-20 sm:w-28 sm:h-28 bg-[#E60012] -rotate-45 pointer-events-none z-20"
          aria-hidden="true"
        />
        <div
          className="absolute -left-10 -bottom-10 w-20 h-20 sm:w-28 sm:h-28 bg-[#111111] -rotate-45 pointer-events-none z-20"
          aria-hidden="true"
        />
        <div
          className="absolute -right-8 -top-8 w-20 h-20 sm:w-28 sm:h-28 bg-[#E60012] rotate-45 pointer-events-none z-20"
          aria-hidden="true"
        />
        <div
          className="absolute -right-10 -bottom-10 w-20 h-20 sm:w-28 sm:h-28 bg-[#111111] rotate-45 pointer-events-none z-20"
          aria-hidden="true"
        />

        {/* Subtle red & dark speed stripe accent across the floor */}
        <div
          className="hidden sm:block absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-neutral-200/45 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Main Content Container */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-3 sm:px-6 py-4 sm:py-6 lg:py-8 min-h-[290px] sm:min-h-[340px] lg:min-h-[410px] xl:min-h-[440px] flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 lg:gap-6">
          {/* Mobile (< sm) Top Showcase Row: Left Bike & Car + Right User Portrait */}
          <div className="w-full flex sm:hidden items-center justify-between gap-2 pt-1">
            <div className="w-[57%] flex items-center justify-start">
              <img
                src={ASSETS.heroBikeCar}
                alt="Sports Bike and Sports Car — SS AutoSolution"
                referrerPolicy="no-referrer"
                className="w-full h-32 object-contain object-left mix-blend-multiply select-none"
              />
            </div>

            <div className="w-[41%] flex flex-col items-center justify-center shrink-0">
              <div className="relative p-[3px] rounded-full bg-gradient-to-br from-[#E60012] via-[#111111] to-[#E60012] shadow-[0_10px_24px_rgba(17,17,17,0.2)]">
                <div className="p-[2.5px] rounded-full bg-white">
                  <div className="w-24 h-24 rounded-full overflow-hidden bg-white">
                    <img
                      src={ASSETS.userPortrait}
                      alt="SS AutoSolution Founder"
                      className="w-full h-full object-cover object-center scale-[1.12] contrast-[1.03] saturate-[1.04] select-none"
                    />
                  </div>
                </div>
              </div>
              <p className="mt-1 font-display italic font-bold text-[10.5px] tracking-tight text-[#111111] text-center">
                Ride with <span className="text-[#E60012]">Confidence</span>
              </p>
            </div>
          </div>

          {/* Desktop/Tablet Left Side: Bike & Car Photo Showcase */}
          <div className="hidden sm:flex sm:w-[37%] lg:w-[38%] xl:w-[39%] items-center justify-center relative shrink-0">
            <div
              className="absolute inset-4 rounded-full bg-[#E60012]/8 blur-2xl pointer-events-none"
              aria-hidden="true"
            />
            <img
              src={ASSETS.heroBikeCar}
              alt="Sports Motorcycle and Sports Car — SS AutoSolution"
              referrerPolicy="no-referrer"
              className="relative w-full max-h-[260px] lg:max-h-[330px] xl:max-h-[360px] object-contain object-center mix-blend-multiply drop-shadow-[0_14px_24px_rgba(17,17,17,0.12)] select-none"
            />
          </div>

          {/* Center Column: SS AutoSolution Brand Logo, Headline, Trust Items & CTA */}
          <div className="w-full sm:w-[35%] lg:w-[34%] flex flex-col items-center text-center py-1 sm:py-4">
            <div className="mb-1 sm:mb-2">
              <BrandLogo variant="light" />
            </div>

            <h1 className="font-display italic font-extrabold tracking-tight text-[26px] sm:text-3xl lg:text-[42px] xl:text-[48px] leading-[1.02]">
              <span className="text-[#111111]">SS </span>
              <span className="text-[#E60012]">AutoSolution</span>
            </h1>

            <p className="mt-1 text-xs sm:text-sm lg:text-lg font-bold text-[#111111] tracking-tight">
              Your Trusted Motor Parts Store
            </p>

            <p className="mt-1 sm:mt-1.5 text-[10.5px] sm:text-xs lg:text-sm font-medium text-[#111111]/80">
              Bike &amp; Car Parts <span className="text-[#E60012] font-bold mx-1">|</span> Genuine Oil{' '}
              <span className="text-[#E60012] font-bold mx-1">|</span> Best Price
            </p>

            {/* 3 Feature Items */}
            <div className="mt-2.5 sm:mt-4 grid grid-cols-3 gap-2 sm:gap-3 w-full max-w-[330px]">
              <div className="flex flex-col items-center gap-0.5 sm:gap-1">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#E60012]/10 text-[#E60012] flex items-center justify-center">
                  <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
                </div>
                <span className="text-[9.5px] sm:text-[11px] lg:text-xs font-bold text-[#111111] leading-tight">
                  Genuine
                  <br />
                  Products
                </span>
              </div>

              <div className="flex flex-col items-center gap-0.5 sm:gap-1">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#E60012]/10 text-[#E60012] flex items-center justify-center">
                  <Tag className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
                </div>
                <span className="text-[9.5px] sm:text-[11px] lg:text-xs font-bold text-[#111111] leading-tight">
                  Best
                  <br />
                  Price
                </span>
              </div>

              <div className="flex flex-col items-center gap-0.5 sm:gap-1">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#111111]/10 text-[#111111] flex items-center justify-center">
                  <Headset className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
                </div>
                <span className="text-[9.5px] sm:text-[11px] lg:text-xs font-bold text-[#111111] leading-tight">
                  Expert
                  <br />
                  Support
                </span>
              </div>
            </div>

            {/* Primary Red CTA Button */}
            <div className="mt-3 sm:mt-5">
              <button
                type="button"
                onClick={onShopNow}
                className="bg-[#E60012] hover:bg-[#C80010] text-white font-bold text-xs sm:text-sm lg:text-base px-6 sm:px-7 py-2 sm:py-3 rounded-full shadow-[0_6px_18px_rgba(230,0,18,0.28)] hover:shadow-[0_8px_22px_rgba(230,0,18,0.38)] inline-flex items-center gap-1.5 sm:gap-2 transition-all duration-150 cursor-pointer active:scale-[0.98]"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Desktop/Tablet Right Side Framed Portrait Matching Website & Banner Colors (Red / Black / White) */}
          <div className="hidden sm:flex sm:w-[25%] lg:w-[25%] xl:w-[24%] py-3 flex-col items-center justify-center shrink-0">
            <div className="relative flex items-center justify-center">
              <div
                className="absolute -inset-2 sm:-inset-3 rounded-full bg-gradient-to-tr from-[#E60012]/25 via-white/60 to-[#111111]/20 blur-md pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative p-[3.5px] lg:p-[4.5px] rounded-full bg-gradient-to-br from-[#E60012] via-[#111111] to-[#E60012] shadow-[0_14px_34px_rgba(17,17,17,0.22)]">
                <div className="p-[3px] lg:p-[4px] rounded-full bg-white">
                  <div className="w-36 h-36 md:w-44 md:h-44 lg:w-52 lg:h-52 xl:w-60 xl:h-60 rounded-full overflow-hidden bg-white">
                    <img
                      src={ASSETS.userPortrait}
                      alt="SS AutoSolution Founder"
                      className="w-full h-full object-cover object-center scale-[1.12] contrast-[1.03] saturate-[1.04] select-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-2 font-display italic font-bold text-sm lg:text-base tracking-tight text-[#111111] text-center">
              Ride with <span className="text-[#E60012]">Confidence</span>
            </p>
          </div>
        </div>
      </div>

      {/* Centered Slider Dots + Green "Contact on WhatsApp" Pill */}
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
