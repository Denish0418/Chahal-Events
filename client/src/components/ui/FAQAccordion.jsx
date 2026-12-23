import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.id || item.question}
            className={`glass-panel overflow-hidden rounded-2xl transition-colors duration-200 ${
              isOpen ? 'border-[#D4AF37]/40 bg-[#131720]/90' : 'hover:border-white/20'
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-6 sm:py-5 cursor-pointer"
            >
              <span className="text-sm font-semibold leading-snug text-[#F8FAFC] sm:text-base">
                {item.question}
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isOpen
                    ? 'rotate-180 border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#E5C76B]'
                    : 'border-white/10 bg-white/5 text-[#94A3B8]'
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="border-t border-white/8 px-5 pb-5 pt-4 text-sm leading-relaxed text-[#94A3B8] sm:px-6">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
