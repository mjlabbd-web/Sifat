import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { CategorySlug } from '../types/store';
import {
  CategoryOilBottleIcon,
  CategorySprocketIcon,
  CategoryToolsIcon,
  RacingSlashAccent,
} from './BrandIcons';

interface CategorySectionProps {
  onSelectCategory: (category: CategorySlug) => void;
  onViewAll: () => void;
}

export function CategorySection({ onSelectCategory, onViewAll }: CategorySectionProps) {
  return (
    <section className="max-w-[1280px] mx-auto px-3 sm:px-6 pt-4 pb-3">
      {/* Section Heading */}
      <div className="flex items-center justify-between gap-4 mb-3.5 sm:mb-4">
        <div className="flex items-center gap-2">
          <RacingSlashAccent className="w-5 h-4 sm:w-6 sm:h-5 shrink-0" />
          <h2 className="text-lg sm:text-2xl font-extrabold text-[#111111] tracking-tight">
            Our Categories
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="text-xs sm:text-sm font-bold text-[#E60012] hover:text-[#C80010] inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <span>View All Categories</span>
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>

      {/* 6 Category Cards matching screenshot on both desktop & mobile */}
      <div className="grid grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-4">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(cat.id)}
            className="group bg-white border border-[#E5E5E5] rounded-[12px] p-2.5 sm:p-3.5 flex flex-col items-center justify-between text-center shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)] hover:border-[#E60012]/40 hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
          >
            {/* Visual Container */}
            <div className="w-full h-16 sm:h-24 flex items-center justify-center mb-1.5 sm:mb-2 overflow-hidden">
              {cat.visualType === 'image' && cat.image ? (
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
                />
              ) : cat.visualType === 'oil-svg' ? (
                <CategoryOilBottleIcon className="w-14 h-14 sm:w-20 sm:h-20 group-hover:scale-105 transition-transform duration-200" />
              ) : cat.visualType === 'sprocket-svg' ? (
                <CategorySprocketIcon className="w-14 h-14 sm:w-20 sm:h-20 group-hover:scale-105 transition-transform duration-200" />
              ) : (
                <CategoryToolsIcon className="w-14 h-14 sm:w-20 sm:h-20 group-hover:scale-105 transition-transform duration-200" />
              )}
            </div>

            {/* Name + Count + Red Circular Arrow */}
            <div className="w-full">
              <h3 className="text-[11px] sm:text-sm font-bold text-[#111111] leading-tight group-hover:text-[#E60012] transition-colors">
                {cat.name}
              </h3>
              <div className="mt-1 sm:mt-1.5 flex items-center justify-center gap-1 sm:gap-2">
                <span className="text-[10px] sm:text-xs font-medium text-neutral-600 tabular-nums whitespace-nowrap">
                  {cat.countLabel}
                </span>
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#E60012] text-white inline-flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[2.75]" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
