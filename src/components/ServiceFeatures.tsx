import React from 'react';
import { Headset, Package, ShieldCheck, Truck } from 'lucide-react';

export function ServiceFeatures() {
  const features = [
    {
      icon: Truck,
      title: 'Fast Delivery',
      subtitle: 'Across Bangladesh',
    },
    {
      icon: ShieldCheck,
      title: '100% Genuine',
      subtitle: 'Products',
    },
    {
      icon: Headset,
      title: '24/7 Support',
      subtitle: 'Always Here',
    },
    {
      icon: Package,
      title: 'Easy Return',
      subtitle: 'Policy',
    },
  ];

  return (
    <section className="max-w-[1280px] mx-auto px-3 sm:px-6 py-5 sm:py-6">
      <div className="bg-[#F5F5F5] border border-[#E5E5E5] rounded-[12px] grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5E5E5]">
        {features.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="px-3 sm:px-5 py-3.5 sm:py-4 flex items-center justify-center gap-2.5 sm:gap-3.5">
              <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-[#E60012] shrink-0 stroke-[2]" />
              <div className="text-left">
                <h3 className="text-xs sm:text-sm font-extrabold text-[#111111] leading-tight">
                  {item.title}
                </h3>
                <p className="text-[11px] sm:text-xs font-medium text-neutral-600 mt-0.5">
                  {item.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
